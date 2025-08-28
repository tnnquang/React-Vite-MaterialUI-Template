import * as t from '@babel/types'
import { visit } from 'recast'

function isPascalCase(name) {
  return /^[A-Z][a-zA-Z0-9]*$/.test(name)
}

function capitalize(str) {
  if (!str) return ''
  return str.charAt(0).toUpperCase() + str.slice(1)
}

/**
 * Helper function to create and insert type alias for TSTypeLiteral
 * and return the TSTypeReference to it.
 * @param {object} typeLiteralNode - The TSTypeLiteral node.
 * @param {string} baseName - Base name for the new type (e.g., component name or function name).
 * @param {string} suffix - Suffix for the new type name (e.g., "Props" or "Params").
 * @param {Array} newNodesToInsert - Array to collect new type alias nodes.
 * @returns {object} A TSTypeReference node to the new type alias.
 */
function extractAndCreateTypeAlias(typeLiteralNode, baseName, suffix, newNodesToInsert) {
  if (!t.isTSTypeLiteral(typeLiteralNode) || typeLiteralNode.members.length === 0) {
    return null // Not a non-empty TSTypeLiteral
  }

  const newTypeName = `${capitalize(baseName)}${suffix}`
  const newTypeAliasNode = t.tsTypeAliasDeclaration(
    t.identifier(newTypeName),
    null, // typeParameters for the alias itself
    t.cloneNode(typeLiteralNode, true) // Clone the type literal to avoid modifying original
  )
  newNodesToInsert.push(newTypeAliasNode)
  return t.tsTypeReference(t.identifier(newTypeName))
}

export function convertArrowToFunctionDeclaration(ast, options = {}) {
  const { componentOnly = false, extractTypes = false } = options
  const newNodesCreatedInAST = [] // To track top-level nodes like type aliases added via fallback

  visit(ast, {
    visitVariableDeclaration(path) {
      // Ensure we are dealing with a single declaration: const foo = () => {}
      if (path.node.declarations.length !== 1) return false

      const decl = path.node.declarations[0]
      // Ensure it's an identifier and its init is an arrow or function expression
      if (
        !decl ||
        !t.isIdentifier(decl.id) ||
        !(t.isArrowFunctionExpression(decl.init) || t.isFunctionExpression(decl.init))
      ) {
        return false
      }

      const { id, init: targetFunction } = decl
      const componentOrFunctionName = id.name
      const isComponent = isPascalCase(componentOrFunctionName)

      // Determine if the variable declaration is effectively at a top-level scope
      // (e.g., direct child of Program, or part of an export statement)
      const parentNodeType = path.parentPath.node.type
      const isEffectivelyTopLevel =
        parentNodeType === 'Program' ||
        parentNodeType === 'ExportNamedDeclaration' ||
        parentNodeType === 'ExportDefaultDeclaration'

      // Skip if not top-level, or if componentOnly is true and it's not a component name
      if (!isEffectivelyTopLevel || (componentOnly && !isComponent)) return false

      const localNewNodesToInsert = [] // Collect new type alias nodes to be inserted before this function

      // 1. Handle Type Extraction for React.FC<INLINE_OBJECT_TYPE> on the variable itself
      if (extractTypes && id.typeAnnotation && t.isTSTypeAnnotation(id.typeAnnotation)) {
        const varTypeNode = id.typeAnnotation.typeAnnotation // e.g., TSTypeReference for React.FC
        if (
          t.isTSTypeReference(varTypeNode) &&
          t.isTSQualifiedName(varTypeNode.typeName) &&
          varTypeNode.typeName.left.name === 'React' &&
          varTypeNode.typeName.right.name === 'FC' &&
          varTypeNode.typeParameters &&
          varTypeNode.typeParameters.params.length > 0
        ) {
          const propsTypeNode = varTypeNode.typeParameters.params[0]
          if (t.isTSTypeLiteral(propsTypeNode) && propsTypeNode.members.length > 0) {
            const newPropsTypeRef = extractAndCreateTypeAlias(
              propsTypeNode,
              componentOrFunctionName,
              'Props', // Suffix for props type
              localNewNodesToInsert
            )
            if (newPropsTypeRef) {
              // Replace inline TSTypeLiteral with TSTypeReference to the new alias
              varTypeNode.typeParameters.params[0] = newPropsTypeRef
            }
          }
        }
      }

      // 2. Prepare function parameters, potentially extracting types from inline TSTypeLiterals
      const newFunctionParams = targetFunction.params.map((originalParam, index) => {
        const paramClone = t.cloneNode(originalParam, true) // Work with a clone

        if (
          extractTypes &&
          paramClone.typeAnnotation && // Check if param has a type annotation
          t.isTSTypeAnnotation(paramClone.typeAnnotation)
        ) {
          const paramTypeLiteral = paramClone.typeAnnotation.typeAnnotation
          if (
            t.isTSTypeLiteral(paramTypeLiteral) && // Check if the type annotation is an inline object type
            paramTypeLiteral.members.length > 0 // And it's not empty
          ) {
            let paramBaseName = 'Param' // Default base name
            if (t.isIdentifier(paramClone)) {
              paramBaseName = paramClone.name
            } else if (t.isObjectPattern(paramClone) && index === 0 && isComponent) {
              // For a destructured first param of a component, could be 'Props'
              // but to avoid conflict with React.FC extraction, use a generic name
              paramBaseName = `Arg${index}`
            } else {
              paramBaseName = `Arg${index}` // Generic name for other cases
            }

            const newParamTypeRef = extractAndCreateTypeAlias(
              paramTypeLiteral,
              componentOrFunctionName, // Base name from the function itself
              `${capitalize(paramBaseName)}Type`, // Suffix like "ParamType" or "Arg0Type"
              localNewNodesToInsert
            )
            if (newParamTypeRef) {
              // Replace inline TSTypeLiteral with TSTypeReference to the new alias
              paramClone.typeAnnotation.typeAnnotation = newParamTypeRef
            }
          }
        }
        return paramClone
      })

      // 3. Create the function declaration node
      const functionBody = t.isBlockStatement(targetFunction.body)
        ? targetFunction.body // Use existing block statement
        : t.blockStatement([t.returnStatement(targetFunction.body)]) // Wrap expression in block & return

      const functionNode = t.functionDeclaration(
        t.identifier(componentOrFunctionName), // Function name
        newFunctionParams, // Processed parameters
        functionBody, // Function body
        targetFunction.generator || false, // Preserve generator status
        targetFunction.async || false // Preserve async status
      )

      // Preserve type parameters (generics) from the original arrow function
      functionNode.typeParameters = targetFunction.typeParameters
        ? t.cloneNode(targetFunction.typeParameters, true)
        : null
      // Preserve return type from the original arrow function
      if (targetFunction.returnType) {
        functionNode.returnType = t.cloneNode(targetFunction.returnType, true)
      }

      // 4. Apply type from variable (e.g., React.FC<ExtractedProps>) to the first parameter of the new function
      // This is mainly for components typed with React.FC where props type is on the variable.
      if (
        id.typeAnnotation &&
        t.isTSTypeAnnotation(id.typeAnnotation) &&
        functionNode.params.length > 0 // Ensure there's a first parameter
      ) {
        const firstParam = functionNode.params[0]
        const originalFirstParamNode = targetFunction.params[0] // Check original param's state

        // Apply only if the first param didn't initially have a type annotation,
        // or if its original annotation was an inline TSTypeLiteral (which might have been extracted or not).
        // This logic prioritizes an explicit React.FC type if present on the variable.
        if (
          (!originalFirstParamNode.typeAnnotation ||
            (originalFirstParamNode.typeAnnotation &&
              t.isTSTypeLiteral(originalFirstParamNode.typeAnnotation.typeAnnotation))) &&
          // Check if the first parameter is an identifier, object pattern, or assignment pattern (common for props)
          (t.isIdentifier(firstParam) ||
            t.isObjectPattern(firstParam) ||
            (t.isAssignmentPattern(firstParam) &&
              (t.isIdentifier(firstParam.left) || t.isObjectPattern(firstParam.left))))
        ) {
          const varActualType = id.typeAnnotation.typeAnnotation // This could be React.FC<NewPropsTypeName> or original
          if (
            t.isTSTypeReference(varActualType) &&
            t.isTSQualifiedName(varActualType.typeName) &&
            varActualType.typeName.left.name === 'React' &&
            varActualType.typeName.right.name === 'FC' &&
            varActualType.typeParameters &&
            varActualType.typeParameters.params.length > 0
          ) {
            const propsTypeForParam = varActualType.typeParameters.params[0] // This is TSTypeReference(NewPropsTypeName) or original

            // Assign or update the first parameter's type annotation
            if (!firstParam.typeAnnotation) {
              firstParam.typeAnnotation = t.tsTypeAnnotation(propsTypeForParam)
            } else {
              firstParam.typeAnnotation.typeAnnotation = propsTypeForParam
            }
          }
        }
      }

      // Preserve comments from the original variable declaration or its declarator
      functionNode.leadingComments = decl.leadingComments || path.node.leadingComments || null
      functionNode.trailingComments = decl.trailingComments || path.node.trailingComments || null
      if (!functionNode.comments && path.node.comments) {
        // Inner comments
        functionNode.comments = path.node.comments
      }

      // Insert all newly created type alias nodes before the current declaration
      if (localNewNodesToInsert.length > 0) {
        let insertionPointPath = path // Default to inserting before the VariableDeclaration path

        // If the VariableDeclaration is part of an export, insert types before the export statement
        if (parentNodeType === 'ExportNamedDeclaration' || parentNodeType === 'ExportDefaultDeclaration') {
          insertionPointPath = path.parentPath
        }

        if (insertionPointPath && typeof insertionPointPath.insertBefore === 'function') {
          localNewNodesToInsert.forEach((aliasNode) => {
            insertionPointPath.insertBefore(aliasNode)
          })
        } else {
          // Fallback: try to insert at the beginning of the program body if other methods fail
          let progPath = path
          while (progPath && progPath.node.type !== 'Program') {
            if (!progPath.parentPath) {
              progPath = null
              break
            } // Safety break
            progPath = progPath.parentPath
          }
          if (progPath && progPath.node && progPath.node.body && typeof progPath.node.body.unshift === 'function') {
            ;[...localNewNodesToInsert].reverse().forEach((aliasNode) => {
              // Insert in order
              progPath.node.body.unshift(aliasNode)
            })
            newNodesCreatedInAST.push(...localNewNodesToInsert)
          } else {
            console.error('Fallback insertion failed for new types in VariableDeclaration:', componentOrFunctionName)
          }
        }
      }

      // Replace the VariableDeclaration node with the new FunctionDeclaration node
      // Use path.replace() as per ast-types API
      path.replace(functionNode)

      return false // Stop traversal for this node by this visitor pass, as it's been replaced
    },

    visitFunctionDeclaration(path) {
      if (!extractTypes) return false // Only proceed if type extraction is enabled

      const functionNode = path.node
      const functionName = functionNode.id ? functionNode.id.name : 'anonymousFunction'
      const localNewNodesToInsert = [] // Collect new type alias nodes for this function's params

      functionNode.params.forEach((param, index) => {
        // Check if param can have a typeAnnotation and if it's an inline TSTypeLiteral
        if (
          (t.isIdentifier(param) ||
            t.isObjectPattern(param) ||
            t.isAssignmentPattern(param) ||
            t.isRestElement(param)) &&
          param.typeAnnotation &&
          t.isTSTypeAnnotation(param.typeAnnotation)
        ) {
          const paramTypeLiteral = param.typeAnnotation.typeAnnotation
          if (
            t.isTSTypeLiteral(paramTypeLiteral) &&
            paramTypeLiteral.members.length > 0 // Ensure it's a non-empty inline object type
          ) {
            let paramBaseName = 'Param' // Default base name
            if (t.isIdentifier(param)) {
              paramBaseName = param.name
            } else if (t.isAssignmentPattern(param) && t.isIdentifier(param.left)) {
              // For params like { foo = 'bar' }: Type
              paramBaseName = param.left.name
            } else {
              // For ObjectPattern or other complex params
              paramBaseName = `Arg${index}`
            }

            const newParamTypeRef = extractAndCreateTypeAlias(
              paramTypeLiteral,
              functionName, // Base name from the function itself
              `${capitalize(paramBaseName)}Type`, // Suffix like "ParamType" or "Arg0Type"
              localNewNodesToInsert
            )
            if (newParamTypeRef) {
              // Modify the parameter's type annotation in place
              param.typeAnnotation.typeAnnotation = newParamTypeRef
            }
          }
        }
      })

      // Insert all newly created type alias nodes before the current function declaration
      if (localNewNodesToInsert.length > 0) {
        let insertionPointPath = path // Default to inserting before the FunctionDeclaration path
        const parentNodeType = path.parentPath.node.type

        // If the FunctionDeclaration is part of an export, insert types before the export statement
        if (parentNodeType === 'ExportNamedDeclaration' || parentNodeType === 'ExportDefaultDeclaration') {
          insertionPointPath = path.parentPath
        }

        if (insertionPointPath && typeof insertionPointPath.insertBefore === 'function') {
          localNewNodesToInsert.forEach((aliasNode) => {
            insertionPointPath.insertBefore(aliasNode)
          })
        } else {
          // Fallback: try to insert at the beginning of the program body
          let progPath = path
          while (progPath && progPath.node.type !== 'Program') {
            if (!progPath.parentPath) {
              progPath = null
              break
            } // Safety break
            progPath = progPath.parentPath
          }
          if (progPath && progPath.node && progPath.node.body && typeof progPath.node.body.unshift === 'function') {
            ;[...localNewNodesToInsert].reverse().forEach((aliasNode) => {
              // Insert in order
              progPath.node.body.unshift(aliasNode)
            })
            newNodesCreatedInAST.push(...localNewNodesToInsert)
          } else {
            console.error('Fallback insertion failed for new types in FunctionDeclaration:', functionName)
          }
        }
        // Note: If parameters were modified, Recast should pick up these changes.
        // An explicit path.replace(path.node) is sometimes used to be certain,
        // but often not needed for in-place modifications of node properties.
        // The commented-out line below was from the original user code.
        // path.replace(functionNode); // If uncommented, ensure it's path.replace()
      }
      return false // Stop further traversal for this node by this visitor pass
    }
  })

  // Optional: Reconcile AST body if direct unshift operations might not be perfectly reflected by the printer.
  // This might be needed if `newNodesCreatedInAST` were added via the fallback.
  // if (newNodesCreatedInAST.length > 0) {
  //   const uniqueNewNodes = newNodesCreatedInAST.filter((node, index, self) =>
  //       index === self.findIndex((n) => n === node));
  //   ast.program.body = [
  //       ...uniqueNewNodes,
  //       ...ast.program.body.filter(n => !uniqueNewNodes.includes(n))
  //   ];
  // }
  return ast
}

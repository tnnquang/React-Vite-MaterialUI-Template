export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'Enforce function declarations for top-level functions and components'
    },
    schema: [],
    messages: {
      arrowComponent:
        'React component "{{name}}" must be a function declaration unless wrapped in a HOC like memo() or forwardRef().',
      arrowFunction: 'Top-level function "{{name}}" must be a function declaration.'
    }
  },
  create(context) {
    function isPascalCase(name) {
      return /^[A-Z][a-zA-Z0-9]*$/.test(name)
    }

    return {
      VariableDeclaration(node) {
        // Only consider top-level declarations
        if (node.parent.type !== 'Program' && node.parent.type !== 'ExportNamedDeclaration') {
          return
        }

        for (const decl of node.declarations) {
          if (decl.type !== 'VariableDeclarator' || decl.id.type !== 'Identifier' || !decl.init) {
            continue
          }

          const name = decl.id.name
          const init = decl.init

          const isComponent = isPascalCase(name)

          // Allow HOC like: const Comp = memo(() => {})
          if (
            isComponent &&
            init.type === 'CallExpression' &&
            init.arguments.length > 0 &&
            (init.arguments[0].type === 'ArrowFunctionExpression' || init.arguments[0].type === 'FunctionExpression')
          ) {
            return
          }

          // Disallow top-level component arrow functions
          if (isComponent && (init.type === 'ArrowFunctionExpression' || init.type === 'FunctionExpression')) {
            context.report({
              node: decl,
              messageId: 'arrowComponent',
              data: { name }
            })
            return
          }

          // Disallow top-level utility arrow functions
          if (!isComponent && (init.type === 'ArrowFunctionExpression' || init.type === 'FunctionExpression')) {
            context.report({
              node: decl,
              messageId: 'arrowFunction',
              data: { name }
            })
          }
        }
      }
    }
  }
}

// eslint-plugin-no-react-namespace-import/index.js

/**
 * @fileoverview Disallows using the default React import as a namespace
 * and encourages direct named imports, with autofix.
 * For example, instead of `import React from "react"; React.useState()`,
 * it prefers `import { useState } from "react"; useState()`.
 */

export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'Disallow using default React import as a namespace, encourage named imports, and provide autofix.',
      category: 'Best Practices',
      recommended: true,
      url: 'https://example.com/docs/rules/no-react-namespace-import' // Thay thế bằng URL tài liệu của bạn nếu có
    },
    fixable: 'code', // Cho ESLint biết rule này có thể tự động sửa mã
    schema: [],
    messages: {
      noNamespaceUsage:
        "Không sử dụng default import '{{objectName}}' từ 'react' như một namespace cho '{{propertyName}}'. Hãy import trực tiếp '{{propertyName}}': `import { {{propertyName}} } from 'react';`.",
      noDefaultImportForNamespace:
        "Default import '{{importName}}' từ 'react' đang được sử dụng như một namespace. Ưu tiên sử dụng named imports (ví dụ: `import { useState, useEffect } from 'react';`)."
    }
  },
  create(context) {
    // Lưu trữ thông tin về các default React imports.
    // Mỗi phần tử sẽ là một object: { node: ASTNode, localName: string, isUsedAsNamespace: boolean, namespacedProperties: Set<string> }
    const reactDefaultImports = []

    return {
      /**
       * Visitor cho các node ImportDeclaration.
       * Kiểm tra `import React from 'react'` (hoặc default import tương tự từ 'react').
       * @param {ASTNode} node - Node ImportDeclaration.
       */
      ImportDeclaration(node) {
        if (node.source.value === 'react') {
          const defaultSpecifier = node.specifiers.find((s) => s.type === 'ImportDefaultSpecifier')

          if (defaultSpecifier && defaultSpecifier.local) {
            reactDefaultImports.push({
              node: node, // Lưu trữ chính node ImportDeclaration
              localName: defaultSpecifier.local.name, // ví dụ: "React"
              isUsedAsNamespace: false, // Ban đầu, chưa được đánh dấu là sử dụng như namespace
              namespacedProperties: new Set() // Lưu trữ các thuộc tính được truy cập qua namespace
            })
          }
        }
      },

      /**
       * Visitor cho các node MemberExpression.
       * Kiểm tra việc sử dụng như `React.useState` nơi `React` là một default import.
       * @param {ASTNode} node - Node MemberExpression.
       */
      MemberExpression(node) {
        if (node.object && node.object.type === 'Identifier' && node.property && node.property.type === 'Identifier') {
          const objectName = node.object.name // ví dụ: "React" trong React.useState
          const propertyName = node.property.name // ví dụ: "useState"

          const defaultImport = reactDefaultImports.find((imp) => imp.localName === objectName)

          if (defaultImport) {
            defaultImport.isUsedAsNamespace = true
            defaultImport.namespacedProperties.add(propertyName)

            context.report({
              node: node, // Báo lỗi tại MemberExpression (ví dụ: React.useState)
              messageId: 'noNamespaceUsage',
              data: {
                objectName: objectName,
                propertyName: propertyName
              },
              // Cung cấp hàm fix để sửa `React.useState` thành `useState`
              fix(fixer) {
                return fixer.replaceText(node, propertyName)
              }
            })
          }
        }
      },

      /**
       * Hàm này được gọi sau khi duyệt AST hoàn tất cho toàn bộ chương trình.
       * Nó lặp qua tất cả các default React import đã theo dõi và báo lỗi
       * trên chính khai báo import nếu nó được sử dụng như một namespace.
       * @param {ASTNode} programNode - Node Program (gốc của AST).
       */
      'Program:exit'(programNode) {
        const sourceCode = context.getSourceCode() // Lấy source code để làm việc với comments, tokens

        reactDefaultImports.forEach((imp) => {
          if (imp.isUsedAsNamespace) {
            context.report({
              node: imp.node, // Báo lỗi trên dòng `import React from 'react';`
              messageId: 'noDefaultImportForNamespace',
              data: {
                importName: imp.localName
              },
              // Cung cấp hàm fix để sửa đổi câu lệnh import
              fix(fixer) {
                // Lấy các named import hiện có (ví dụ: { useEffect, useCallback })
                const existingNamedImportSpecifiers = imp.node.specifiers.filter((s) => s.type === 'ImportSpecifier')

                const existingNamedImportNames = new Set(existingNamedImportSpecifiers.map((s) => s.imported.name))

                // Kết hợp các named import hiện có với các thuộc tính được sử dụng qua namespace
                const allNeededNamedImports = new Set([
                  ...existingNamedImportNames,
                  ...Array.from(imp.namespacedProperties)
                ])

                if (allNeededNamedImports.size === 0) {
                  // Trường hợp này không nên xảy ra nếu isUsedAsNamespace là true.
                  // Nếu React được import nhưng không có thuộc tính nào được sử dụng,
                  // và không có named import nào khác, có thể xóa toàn bộ import.
                  // Tuy nhiên, rule này tập trung vào việc chuyển đổi namespace.
                  // Nếu muốn xóa import không dùng, nên dùng rule `no-unused-vars`.
                  // Để an toàn, nếu không có gì để import, không làm gì cả (hoặc trả về null).
                  // Hoặc, nếu chắc chắn muốn xóa: return fixer.remove(imp.node);
                  // Hiện tại, chúng ta sẽ tạo import rỗng nếu không có gì, dù hơi lạ.
                  // Tốt hơn là đảm bảo allNeededNamedImports luôn có phần tử nếu isUsedAsNamespace true.
                  if (imp.namespacedProperties.size === 0 && existingNamedImportNames.size === 0) {
                    // Nếu không có gì để import, và không có default import nào được giữ lại,
                    // thì có thể xóa toàn bộ dòng import.
                    return fixer.remove(imp.node)
                  }
                }

                const sortedNamedImports = Array.from(allNeededNamedImports).sort()
                const newImportSpecifiersString = sortedNamedImports.join(', ')

                // Nếu không có named import nào cần thiết (rất hiếm nếu isUsedAsNamespace là true)
                // và chúng ta không muốn giữ lại default import, thì có thể xóa import.
                // Tuy nhiên, mục tiêu chính là chuyển đổi default import thành named import.
                if (sortedNamedImports.length === 0) {
                  // Nếu ban đầu chỉ có `import React from 'react'` và không có `React.something` nào được dùng,
                  // thì isUsedAsNamespace sẽ là false.
                  // Nếu có `React.something` thì sortedNamedImports sẽ không rỗng.
                  // Nếu chỉ có `import React, { foo } from 'react'` và `React.bar` được dùng,
                  // thì sẽ thành `import { foo, bar } from 'react'`.
                  // Nếu chỉ có `import React from 'react'` và `React.bar` được dùng,
                  // thì sẽ thành `import { bar } from 'react'`.
                  // Trường hợp này (sortedNamedImports.length === 0 && imp.isUsedAsNamespace)
                  // không nên xảy ra.
                  return fixer.remove(imp.node) // Xóa import nếu không còn gì để import
                }

                const newImportStatement = `import { ${newImportSpecifiersString} } from 'react';`
                return fixer.replaceText(imp.node, newImportStatement)
              }
            })
          }
        })
      }
    }
  }
}

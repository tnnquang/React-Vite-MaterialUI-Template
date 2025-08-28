import customComponentRule from './no-arrow-components.js'
import noNamespaceImport from './no-namespace-import.js'

export default {
  rules: {
    'no-arrow-react-component': customComponentRule,
    'no-namespace-import': noNamespaceImport
  }
}

#!/usr/bin/env node
import fs from 'fs'
import path from 'path'
import * as recast from 'recast'
import babelTsParser from 'recast/parsers/babel-ts.js'

import { convertArrowToFunctionDeclaration } from './transform.js'

// Function to get all files in a directory (recursive)
function getAllFiles(dirPath, arrayOfFiles = []) {
  const files = fs.readdirSync(dirPath)

  files.forEach(function (file) {
    const fullPath = path.join(dirPath, file)
    if (fs.statSync(fullPath).isDirectory()) {
      getAllFiles(fullPath, arrayOfFiles)
    } else {
      arrayOfFiles.push(fullPath)
    }
  })

  return arrayOfFiles
}

/**
 * Process the conversion for a specific file.
 * @param {string} filePath - Path to the file to process.
 * @param {object} options - Options for the conversion.
 */
function processFile(filePath, options) {
  if (!/\.(ts|tsx|js|jsx)$/.test(filePath)) {
    console.warn(`⚠️  Skipping unsupported file: ${filePath}`)
    return
  }

  let code = ''
  try {
    code = fs.readFileSync(filePath, 'utf8')
  } catch (err) {
    console.error(`❌ Cannot read file: ${filePath}\n`, err.message)
    return
  }

  let ast
  try {
    ast = recast.parse(code, {
      parser: babelTsParser
    })
  } catch (err) {
    console.error(`❌ Cannot parse file: ${filePath}\nDetailed error:`, err)
    return
  }

  try {
    const transformedAst = convertArrowToFunctionDeclaration(ast, options)
    const output = recast.print(transformedAst).code

    if (output !== code) {
      fs.writeFileSync(filePath, output, 'utf8')
      console.log(`✅ Transformed: ${filePath}`)
    } else {
      console.log(`ℹ️  No changes: ${filePath}`)
    }
  } catch (err) {
    console.error(`❌ Error during file transformation: ${filePath}\nDetailed error:`, err)
  }
}

// --- Main script logic ---
const args = process.argv.slice(2)
const inputPath = args.find((arg) => !arg.startsWith('--'))
const componentOnly = args.includes('--component-only')
const skipHOC = args.includes('--skip-hoc') // Keep this if you still use it
const extractTypes = args.includes('--extract-types') // New option

if (!inputPath) {
  console.error('❌ Please provide a path to a file or directory.')
  process.exit(1)
}

// Pass all options to the transform function
const transformOptions = { componentOnly, skipHOC, extractTypes }

try {
  const stats = fs.statSync(inputPath)

  if (stats.isDirectory()) {
    console.log(`📁 Scanning directory: ${inputPath}`)
    const allFiles = getAllFiles(inputPath)
    if (allFiles.length === 0) {
      console.log('ℹ️ No files found in directory.')
    } else {
      allFiles.forEach((file) => processFile(file, transformOptions))
      console.log('\n✨ Directory processing complete!')
    }
  } else if (stats.isFile()) {
    processFile(inputPath, transformOptions)
    console.log('\n✨ File processing complete!')
  } else {
    console.error(`❌ Invalid path (neither file nor directory): ${inputPath}`)
    process.exit(1)
  }
} catch (err) {
  if (err.code === 'ENOENT') {
    console.error(`❌ File or directory not found: ${inputPath}`)
  } else {
    console.error(`❌ Error occurred when accessing path: ${inputPath}\n`, err.message)
  }
  process.exit(1)
}

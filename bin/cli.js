#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const command = process.argv[2];

if (command === 'install') {
  installKiroFiles();
} else if (command === '--help' || command === '-h' || !command) {
  showHelp();
} else {
  console.error(`Unknown command: ${command}`);
  console.error('Run "npx kiro-agent-team --help" for usage information.');
  process.exit(1);
}

function installKiroFiles() {
  try {
    // Get the directory where this package is installed
    const packagePath = path.dirname(require.resolve('../package.json'));
    const sourceDir = path.join(packagePath, '.kiro');
    const targetDir = path.join(process.cwd(), '.kiro');

    // Check if source directory exists
    if (!fs.existsSync(sourceDir)) {
      console.error('Error: .kiro directory not found in package.');
      process.exit(1);
    }

    // Check if target directory already exists
    if (fs.existsSync(targetDir)) {
      console.warn('Warning: .kiro directory already exists in your project.');
      console.warn('This will merge/overwrite existing files.');
      
      // Ask for confirmation (in a non-interactive way, we'll proceed)
      // In a real scenario, you might want to use a library like readline or inquirer
    }

    // Create target directory if it doesn't exist
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    // Copy all files from source to target
    copyDirectory(sourceDir, targetDir);

    console.log('✓ Successfully installed .kiro directory to your project!');
    console.log(`  Location: ${targetDir}`);
  } catch (error) {
    console.error('Error installing .kiro files:', error.message);
    process.exit(1);
  }
}

function copyDirectory(source, target) {
  // Create target directory if it doesn't exist
  if (!fs.existsSync(target)) {
    fs.mkdirSync(target, { recursive: true });
  }

  // Read all items in source directory
  const items = fs.readdirSync(source);

  for (const item of items) {
    const sourcePath = path.join(source, item);
    const targetPath = path.join(target, item);
    const stat = fs.statSync(sourcePath);

    if (stat.isDirectory()) {
      // Recursively copy subdirectories
      copyDirectory(sourcePath, targetPath);
    } else {
      // Copy file
      fs.copyFileSync(sourcePath, targetPath);
      console.log(`  ✓ Copied: ${item}`);
    }
  }
}

function showHelp() {
  console.log(`
kiro-agent-team CLI

Usage:
  npx kiro-agent-team <command>

Commands:
  install    Install .kiro directory to your project

Examples:
  npx kiro-agent-team install

For more information, visit: https://github.com/your-org/kiro-agent-team
  `);
}

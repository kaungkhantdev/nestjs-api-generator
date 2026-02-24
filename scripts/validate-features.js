#!/usr/bin/env node

/**
 * Validate all features structure and deps.json
 */

const fs = require('fs-extra');
const path = require('path');
const chalk = require('chalk');

const FEATURES_DIR = path.join(__dirname, '../features');

function validateFeature(featureName) {
  console.log(chalk.cyan(`\n📦 Validating feature: ${featureName}`));

  const featurePath = path.join(FEATURES_DIR, featureName);
  const depsPath = path.join(featurePath, 'deps.json');
  const srcPath = path.join(featurePath, 'src');

  let hasErrors = false;

  // Check deps.json exists
  if (!fs.existsSync(depsPath)) {
    console.log(chalk.red('  ❌ deps.json not found'));
    return false;
  }

  // Parse and validate deps.json
  let deps;
  try {
    deps = JSON.parse(fs.readFileSync(depsPath, 'utf-8'));
  } catch (error) {
    console.log(chalk.red(`  ❌ Invalid JSON: ${error.message}`));
    return false;
  }

  // Validate required fields
  const requiredFields = {
    name: 'string',
    description: 'string',
    requires: 'array',
  };

  for (const [field, type] of Object.entries(requiredFields)) {
    if (!deps[field]) {
      console.log(chalk.red(`  ❌ Missing required field: ${field}`));
      hasErrors = true;
    } else if (type === 'array' && !Array.isArray(deps[field])) {
      console.log(chalk.red(`  ❌ Field '${field}' must be an array`));
      hasErrors = true;
    } else if (type === 'string' && typeof deps[field] !== 'string') {
      console.log(chalk.red(`  ❌ Field '${field}' must be a string`));
      hasErrors = true;
    } else {
      console.log(chalk.green(`  ✓ ${field}: ${JSON.stringify(deps[field])}`));
    }
  }

  // Validate optional fields
  if (deps.dependencies && typeof deps.dependencies !== 'object') {
    console.log(chalk.red('  ❌ dependencies must be an object'));
    hasErrors = true;
  } else if (deps.dependencies) {
    console.log(chalk.green(`  ✓ dependencies: ${Object.keys(deps.dependencies).length} packages`));
  }

  if (deps.devDependencies && typeof deps.devDependencies !== 'object') {
    console.log(chalk.red('  ❌ devDependencies must be an object'));
    hasErrors = true;
  } else if (deps.devDependencies) {
    console.log(chalk.green(`  ✓ devDependencies: ${Object.keys(deps.devDependencies).length} packages`));
  }

  if (deps.scripts && typeof deps.scripts !== 'object') {
    console.log(chalk.red('  ❌ scripts must be an object'));
    hasErrors = true;
  } else if (deps.scripts) {
    console.log(chalk.green(`  ✓ scripts: ${Object.keys(deps.scripts).length} scripts`));
  }

  if (deps.envVars && typeof deps.envVars !== 'object') {
    console.log(chalk.red('  ❌ envVars must be an object'));
    hasErrors = true;
  } else if (deps.envVars) {
    console.log(chalk.green(`  ✓ envVars: ${Object.keys(deps.envVars).length} variables`));
  }

  if (deps.imports && typeof deps.imports !== 'object') {
    console.log(chalk.red('  ❌ imports must be an object'));
    hasErrors = true;
  } else if (deps.imports) {
    console.log(chalk.green(`  ✓ imports: ${Object.keys(deps.imports).length} modules`));
  }

  // Check for src directory
  if (fs.existsSync(srcPath)) {
    const srcFiles = fs.readdirSync(srcPath);
    console.log(chalk.green(`  ✓ src/ directory exists (${srcFiles.length} items)`));
  } else {
    console.log(chalk.yellow('  ⚠️  No src/ directory (feature may only provide config)'));
  }

  // Validate dependencies exist
  if (deps.requires && deps.requires.length > 0) {
    const availableFeatures = fs.readdirSync(FEATURES_DIR);
    for (const req of deps.requires) {
      if (!availableFeatures.includes(req)) {
        console.log(chalk.red(`  ❌ Required feature '${req}' does not exist`));
        hasErrors = true;
      } else {
        console.log(chalk.green(`  ✓ requires: ${req} (exists)`));
      }
    }
  }

  return !hasErrors;
}

function main() {
  console.log(chalk.bold.cyan('\n🔍 Validating all features\n'));

  const features = fs.readdirSync(FEATURES_DIR).filter(f => {
    return fs.statSync(path.join(FEATURES_DIR, f)).isDirectory();
  });

  console.log(chalk.dim(`Found ${features.length} features: ${features.join(', ')}\n`));

  let allValid = true;
  const results = [];

  for (const feature of features) {
    const isValid = validateFeature(feature);
    results.push({ feature, isValid });
    if (!isValid) {
      allValid = false;
    }
  }

  // Summary
  console.log(chalk.bold.cyan('\n📊 Validation Summary\n'));
  const passed = results.filter(r => r.isValid).length;
  const failed = results.filter(r => !r.isValid).length;

  console.log(`${chalk.green(`✓ Passed: ${passed}`)}`);
  console.log(`${chalk.red(`✗ Failed: ${failed}`)}`);

  if (allValid) {
    console.log(chalk.green.bold('\n✅ All features are valid!\n'));
    process.exit(0);
  } else {
    console.log(chalk.red.bold('\n❌ Some features have errors\n'));
    process.exit(1);
  }
}

main();

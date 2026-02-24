#!/usr/bin/env node

/**
 * Interactive script to create a new feature skeleton
 * Usage: npm run create:feature
 */

const fs = require('fs-extra');
const path = require('path');
const readline = require('readline');
const chalk = require('chalk');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

function toKebabCase(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function toPascalCase(str) {
  return str
    .split(/[-_\s]+/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join('');
}

async function main() {
  console.log(chalk.bold.cyan('\n🚀 Create New Feature\n'));

  // Get feature name
  const rawName = await question('Feature name (e.g., redis-cache): ');
  const featureName = toKebabCase(rawName);

  if (!featureName) {
    console.log(chalk.red('❌ Feature name is required'));
    rl.close();
    return;
  }

  // Check if feature exists
  const featurePath = path.join(__dirname, '../features', featureName);
  if (fs.existsSync(featurePath)) {
    console.log(chalk.red(`❌ Feature '${featureName}' already exists`));
    rl.close();
    return;
  }

  // Get description
  const description = await question('Description: ');

  // Get npm packages
  const npmPackages = await question('npm packages (comma-separated, or press Enter to skip): ');
  const packages = npmPackages
    ? npmPackages.split(',').map(p => p.trim()).filter(Boolean)
    : [];

  // Get dependencies
  const requires = await question('Required features (comma-separated, or press Enter for base-setup only): ');
  const requiredFeatures = requires
    ? ['base-setup', ...requires.split(',').map(r => r.trim()).filter(Boolean)]
    : ['base-setup'];

  // Ask about structure
  const needsModule = await question('Create module structure? (Y/n): ');
  const createModule = !needsModule || needsModule.toLowerCase() === 'y';

  const needsConfig = await question('Create config file? (Y/n): ');
  const createConfig = !needsConfig || needsConfig.toLowerCase() === 'y';

  console.log(chalk.cyan('\n📦 Creating feature...\n'));

  try {
    // Create directories
    fs.ensureDirSync(path.join(featurePath, 'src'));

    if (createModule) {
      const modulePath = path.join(featurePath, 'src/modules', featureName);
      fs.ensureDirSync(modulePath);

      const pascalName = toPascalCase(featureName);

      // Create module file
      const moduleContent = `import { Module, Global } from '@nestjs/common';
import { ${pascalName}Service } from './${featureName}.service';
import { ${pascalName}Controller } from './${featureName}.controller';

@Global()
@Module({
  providers: [${pascalName}Service],
  controllers: [${pascalName}Controller],
  exports: [${pascalName}Service],
})
export class ${pascalName}Module {}
`;
      fs.writeFileSync(path.join(modulePath, `${featureName}.module.ts`), moduleContent);

      // Create service file
      const serviceContent = `import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class ${pascalName}Service {
  constructor(private configService: ConfigService) {}

  // Add your service methods here
}
`;
      fs.writeFileSync(path.join(modulePath, `${featureName}.service.ts`), serviceContent);

      // Create controller file
      const controllerContent = `import { Controller, Get } from '@nestjs/common';
import { ${pascalName}Service } from './${featureName}.service';

@Controller('${featureName}')
export class ${pascalName}Controller {
  constructor(private ${featureName}Service: ${pascalName}Service) {}

  // Add your controller methods here
}
`;
      fs.writeFileSync(path.join(modulePath, `${featureName}.controller.ts`), controllerContent);

      console.log(chalk.green(`✓ Created module structure`));
    }

    if (createConfig) {
      fs.ensureDirSync(path.join(featurePath, 'src/config'));

      const configContent = `export default () => ({
  ${featureName.replace(/-/g, '')}: {
    enabled: process.env.${featureName.toUpperCase().replace(/-/g, '_')}_ENABLED === 'true',
    // Add your config properties here
  },
});
`;
      fs.writeFileSync(
        path.join(featurePath, 'src/config', `${featureName}.config.ts`),
        configContent
      );

      console.log(chalk.green(`✓ Created config file`));
    }

    // Create deps.json
    const deps = {
      name: featureName,
      description: description || `${featureName} feature`,
      dependencies: {},
      devDependencies: {},
      requires: requiredFeatures,
      conflicts: [],
      envVars: {},
      imports: {}
    };

    // Add npm packages to dependencies
    packages.forEach(pkg => {
      deps.dependencies[pkg] = 'latest'; // User should update version
    });

    // Add env vars if config exists
    if (createConfig) {
      deps.envVars[`${featureName.toUpperCase().replace(/-/g, '_')}_ENABLED`] = 'true';
    }

    // Add module import if module exists
    if (createModule) {
      const pascalName = toPascalCase(featureName);
      deps.imports['app.module.ts'] = {
        add: `import { ${pascalName}Module } from './modules/${featureName}/${featureName}.module';`,
        module: `${pascalName}Module`
      };
    }

    fs.writeJsonSync(path.join(featurePath, 'deps.json'), deps, { spaces: 2 });
    console.log(chalk.green(`✓ Created deps.json`));

    // Success
    console.log(chalk.green.bold(`\n✅ Feature '${featureName}' created successfully!\n`));
    console.log(chalk.cyan('📁 Location:'), `features/${featureName}/`);
    console.log(chalk.cyan('\n📋 Next steps:'));
    console.log(chalk.white('  1. Edit deps.json to add proper package versions'));
    console.log(chalk.white('  2. Implement your feature logic'));
    console.log(chalk.white('  3. Validate: npm run validate'));
    console.log(chalk.white('  4. Test: npm run test:feature ' + featureName));
    console.log(chalk.white('\n💡 See docs/adding-new-feature.md for more info\n'));

  } catch (error) {
    console.error(chalk.red('❌ Error creating feature:'), error.message);
  }

  rl.close();
}

main().catch(error => {
  console.error(chalk.red('Fatal error:'), error);
  process.exit(1);
});

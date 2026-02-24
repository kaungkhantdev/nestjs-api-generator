#!/usr/bin/env node

const { program } = require('commander');
const prompts = require('prompts');
const chalk = require('chalk');
const ora = require('ora');
const fs = require('fs-extra');
const path = require('path');
const { execSync } = require('child_process');

const FEATURES = {
  prisma: {
    name: 'prisma',
    title: 'Prisma ORM',
    description: 'PostgreSQL database with Prisma ORM',
  },
  users: {
    name: 'users',
    title: 'Users Module',
    description: 'User management with CRUD operations',
  },
  auth: {
    name: 'auth',
    title: 'Authentication',
    description: 'JWT authentication with Passport',
  },
  swagger: {
    name: 'swagger',
    title: 'Swagger Documentation',
    description: 'OpenAPI/Swagger docs',
  },
  s3: {
    name: 's3',
    title: 'S3 Storage',
    description: 'AWS S3 file storage',
  },
};

// Note: base-setup is always included automatically

program
  .name('nestjs-api-generator')
  .description('Generate a production-ready NestJS API with configurable features')
  .argument('[project-name]', 'Name of the project')
  .option('-y, --yes', 'Skip prompts and use defaults')
  .action(async (projectName, options) => {
    console.log(chalk.bold.cyan('\n🚀 NestJS API Generator\n'));

    // Get project name
    if (!projectName) {
      const response = await prompts({
        type: 'text',
        name: 'projectName',
        message: 'Project name:',
        initial: 'my-nestjs-api',
        validate: (value) =>
          /^[a-z0-9-]+$/.test(value)
            ? true
            : 'Project name must be lowercase, alphanumeric, and dashes only',
      });
      projectName = response.projectName;
    }

    if (!projectName) {
      console.log(chalk.red('❌ Project name is required'));
      process.exit(1);
    }

    const projectPath = path.resolve(process.cwd(), projectName);

    // Check if directory exists
    if (fs.existsSync(projectPath)) {
      console.log(chalk.red(`❌ Directory "${projectName}" already exists`));
      process.exit(1);
    }

    // Select features
    let selectedFeatures = [];
    if (!options.yes) {
      const response = await prompts({
        type: 'multiselect',
        name: 'features',
        message: 'Select features to include:',
        choices: Object.values(FEATURES).map((f) => ({
          title: `${f.title} - ${f.description}`,
          value: f.name,
        })),
        hint: '- Space to select. Return to submit',
      });
      selectedFeatures = response.features || [];
    } else {
      selectedFeatures = ['prisma', 'users', 'auth', 'swagger'];
    }

    console.log(
      chalk.dim(
        `\n📦 Selected features: ${selectedFeatures.join(', ') || 'none'}\n`,
      ),
    );

    try {
      // Always include base-setup feature
      if (!selectedFeatures.includes('base-setup')) {
        selectedFeatures.unshift('base-setup');
      }

      // Resolve feature dependencies
      const featuresToInstall = resolveDependencies(selectedFeatures);
      console.log(
        chalk.dim(
          `📋 Installing: ${featuresToInstall.join(', ') || 'base only'}\n`,
        ),
      );

      // Create base NestJS project with nest new
      const spinner = ora('Creating NestJS project with nest new...').start();
      execSync(`npx -y @nestjs/cli@latest new ${projectName} --package-manager npm --skip-git`, {
        cwd: process.cwd(),
        stdio: 'ignore',
      });
      spinner.succeed('Base NestJS project created!');

      // Overlay features
      spinner.start('Adding features...');
      await overlayFeatures(projectPath, featuresToInstall);
      spinner.succeed('Features added!');

      // Install additional dependencies
      spinner.start('Installing dependencies...');
      execSync('npm install', { cwd: projectPath, stdio: 'ignore' });
      spinner.succeed('Dependencies installed!');

      // Run post-install hooks
      await runPostInstallHooks(projectPath, featuresToInstall);

      // Generate README.md
      spinner.start('Generating README...');
      generateReadme(projectPath, projectName, featuresToInstall);
      spinner.succeed('README generated!');

      // Success message
      console.log(chalk.green.bold('\n✅ Project created successfully!\n'));
      console.log(chalk.cyan('📁 Next steps:\n'));
      console.log(chalk.white(`  cd ${projectName}`));
      console.log(chalk.white(`  cp .env.example .env`));
      console.log(chalk.white(`  # Update .env with your configuration`));
      if (featuresToInstall.includes('prisma')) {
        console.log(chalk.white(`  npm run prisma:migrate:dev`));
      }
      console.log(chalk.white(`  npm run start:dev`));
      console.log(chalk.dim(`\n📖 See README.md for detailed documentation\n`));
    } catch (error) {
      console.error(chalk.red('\n❌ Error creating project:'), error.message);
      process.exit(1);
    }
  });

/**
 * Resolve feature dependencies
 */
function resolveDependencies(features) {
  const resolved = new Set();
  const toProcess = [...features];

  while (toProcess.length > 0) {
    const feature = toProcess.shift();
    if (resolved.has(feature)) continue;

    resolved.add(feature);

    // Read feature deps
    const featurePath = path.join(
      __dirname,
      '../../../features',
      feature,
      'deps.json',
    );
    if (fs.existsSync(featurePath)) {
      const deps = JSON.parse(fs.readFileSync(featurePath, 'utf-8'));
      if (deps.requires && deps.requires.length > 0) {
        toProcess.push(...deps.requires);
      }
    }
  }

  return Array.from(resolved);
}

/**
 * Build config/index.ts from all config files in the project
 */
function buildConfigIndex(projectPath) {
  const configDir = path.join(projectPath, 'src/config');
  if (!fs.existsSync(configDir)) return;

  const configFiles = fs
    .readdirSync(configDir)
    .filter((file) => file.endsWith('.config.ts'));

  if (configFiles.length === 0) return;

  const imports = configFiles
    .map((file) => {
      const configName = file.replace('.config.ts', '');
      const varName = `${configName}Config`;
      return `import ${varName} from './${file.replace('.ts', '')}';`;
    })
    .join('\n');

  const exports = configFiles
    .map((file) => {
      const configName = file.replace('.config.ts', '');
      const varName = `${configName}Config`;
      return varName;
    })
    .join(', ');

  const indexContent = `${imports}\n\nexport default [${exports}];\n`;

  fs.writeFileSync(path.join(configDir, 'index.ts'), indexContent);
}

/**
 * Overlay features on top of an existing NestJS project
 */
async function overlayFeatures(projectPath, features) {
  // Note: projectPath already has a nest new project

  // Merge package.json from all features
  const basePackageJson = JSON.parse(
    fs.readFileSync(path.join(projectPath, 'package.json'), 'utf-8'),
  );
  const mergedPackageJson = { ...basePackageJson };

  // Track imports and modules to add
  const importsToAdd = [];
  const modulesToAdd = [];

  // Create .env.example if it doesn't exist (nest new doesn't create it)
  const envExamplePath = path.join(projectPath, '.env.example');
  let envContent = '';
  if (fs.existsSync(envExamplePath)) {
    envContent = fs.readFileSync(envExamplePath, 'utf-8');
  }

  // Overlay each feature
  for (const feature of features) {
    const featurePath = path.join(__dirname, '../../../features', feature);
    const featureSrcPath = path.join(featurePath, 'src');
    const depsPath = path.join(featurePath, 'deps.json');

    // Read deps.json for merging
    let deps = null;
    if (fs.existsSync(depsPath)) {
      deps = JSON.parse(fs.readFileSync(depsPath, 'utf-8'));
    }

    // Copy feature files
    if (fs.existsSync(featureSrcPath)) {
      await fs.copy(featureSrcPath, path.join(projectPath, 'src'), {
        overwrite: true,
      });
    }

    // Copy other feature files (prisma/, etc.)
    const featureDirs = fs.readdirSync(featurePath);
    for (const dir of featureDirs) {
      if (dir !== 'src' && dir !== 'deps.json') {
        const sourcePath = path.join(featurePath, dir);
        const targetPath = path.join(projectPath, dir);
        if (fs.statSync(sourcePath).isDirectory()) {
          await fs.copy(sourcePath, targetPath, { overwrite: true });
        } else {
          await fs.copy(sourcePath, targetPath, { overwrite: true });
        }
      }
    }

    // Merge deps.json (already read above)
    if (deps) {

      // Merge dependencies
      if (deps.dependencies) {
        mergedPackageJson.dependencies = {
          ...mergedPackageJson.dependencies,
          ...deps.dependencies,
        };
      }
      if (deps.devDependencies) {
        mergedPackageJson.devDependencies = {
          ...mergedPackageJson.devDependencies,
          ...deps.devDependencies,
        };
      }

      // Merge scripts
      if (deps.scripts) {
        mergedPackageJson.scripts = {
          ...mergedPackageJson.scripts,
          ...deps.scripts,
        };
      }

      // Track imports
      if (deps.imports) {
        Object.entries(deps.imports).forEach(([file, config]) => {
          if (config.add) importsToAdd.push(config.add);
          if (config.module) modulesToAdd.push(config.module);
        });
      }

      // Merge env vars
      if (deps.envVars && Object.keys(deps.envVars).length > 0) {
        envContent += `\n# ${deps.name}\n`;
        Object.entries(deps.envVars).forEach(([key, value]) => {
          envContent += `${key}="${value}"\n`;
        });
      }
    }
  }

  // Write merged package.json
  fs.writeFileSync(
    path.join(projectPath, 'package.json'),
    JSON.stringify(mergedPackageJson, null, 2),
  );

  // Update .env.example
  fs.writeFileSync(path.join(projectPath, '.env.example'), envContent);

  // Build config/index.ts from all config files
  buildConfigIndex(projectPath);

  // Update app.module.ts with imports
  if (importsToAdd.length > 0 || modulesToAdd.length > 0) {
    let appModuleContent = fs.readFileSync(
      path.join(projectPath, 'src/app.module.ts'),
      'utf-8',
    );

    // First: Add import statements at the top (before we modify anything else)
    if (importsToAdd.length > 0) {
      // Find the position right after the last import statement
      const lines = appModuleContent.split('\n');
      let lastImportIndex = -1;
      for (let i = 0; i < lines.length; i++) {
        if (lines[i].trim().startsWith('import ')) {
          lastImportIndex = i;
        }
      }

      if (lastImportIndex >= 0) {
        lines.splice(lastImportIndex + 1, 0, ...importsToAdd);
        appModuleContent = lines.join('\n');
      }
    }

    // Second: Add modules to imports array
    if (modulesToAdd.length > 0) {
      const importsArrayMatch = appModuleContent.match(/imports:\s*\[/);
      if (importsArrayMatch) {
        const insertPoint = importsArrayMatch.index + importsArrayMatch[0].length;
        appModuleContent =
          appModuleContent.slice(0, insertPoint) +
          '\n    ' +
          modulesToAdd.join(',\n    ') +
          ',' +
          appModuleContent.slice(insertPoint);
      }
    }

    fs.writeFileSync(
      path.join(projectPath, 'src/app.module.ts'),
      appModuleContent,
    );
  }
}

/**
 * Run post-install hooks for features
 */
async function runPostInstallHooks(projectPath, features) {
  for (const feature of features) {
    const depsPath = path.join(
      __dirname,
      '../../../features',
      feature,
      'deps.json',
    );
    if (fs.existsSync(depsPath)) {
      const deps = JSON.parse(fs.readFileSync(depsPath, 'utf-8'));
      if (deps.hooks && deps.hooks.postInstall) {
        const spinner = ora(`Running ${feature} setup...`).start();
        try {
          execSync(deps.hooks.postInstall, {
            cwd: projectPath,
            stdio: 'ignore',
          });
          spinner.succeed(`${feature} setup complete`);
        } catch (error) {
          spinner.warn(`${feature} setup failed (non-critical)`);
        }
      }
    }
  }
}

/**
 * Generate README.md for the project
 */
function generateReadme(projectPath, projectName, features) {
  // Read README template from base-setup feature
  const readmeTemplatePath = path.join(
    __dirname,
    '../../../features/base-setup/README.md',
  );

  if (!fs.existsSync(readmeTemplatePath)) {
    // If template doesn't exist, skip README generation
    return;
  }

  let readmeContent = fs.readFileSync(readmeTemplatePath, 'utf-8');

  // Replace project name placeholder
  readmeContent = readmeContent.replace(/{{PROJECT_NAME}}/g, projectName);

  // Filter content based on selected features
  const hasPrisma = features.includes('prisma');
  const hasAuth = features.includes('auth');
  const hasSwagger = features.includes('swagger');

  // Remove Prisma-specific sections if not included
  if (!hasPrisma) {
    readmeContent = readmeContent.replace(
      /### 3\. Database Setup \(if using Prisma\)[\s\S]*?### 4\. Start Development Server/,
      '### 3. Start Development Server',
    );
    readmeContent = readmeContent.replace(
      /### Database \(Prisma\)[\s\S]*?(?=###|$)/m,
      '',
    );
    readmeContent = readmeContent.replace(
      /# Database \(if using Prisma\)[\s\S]*?(?=\n# |\n##)/,
      '',
    );
  }

  // Remove auth-specific sections if not included
  if (!hasAuth) {
    readmeContent = readmeContent.replace(
      /### Authentication \(if enabled\)[\s\S]*?(?=###|##)/,
      '',
    );
    readmeContent = readmeContent.replace(
      /# JWT Authentication \(if using auth\)[\s\S]*?(?=\n# |\n##)/,
      '',
    );
  }

  // Remove swagger-specific sections if not included
  if (!hasSwagger) {
    readmeContent = readmeContent.replace(
      /### 5\. Access API Documentation \(if using Swagger\)[\s\S]*?(?=##)/,
      '',
    );
  }

  // Clean up any double newlines
  readmeContent = readmeContent.replace(/\n{3,}/g, '\n\n');

  // Write README to project
  fs.writeFileSync(path.join(projectPath, 'README.md'), readmeContent);
}

program.parse();

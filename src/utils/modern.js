import fs from 'node:fs';
import path from 'node:path';
import versions from './modern-dependencies.json';

export const hasModernTemplate = (version) => /^24\./.test(version);
export const modernTemplateVersion = '24.1.1';

export const applyModernDependencies = (manifest, nxVersion) => {
  manifest.dependencies = { ...manifest.dependencies, ...versions.dependencies };
  manifest.devDependencies = { ...manifest.devDependencies, ...versions.devDependencies };
  // Nx 24.1.1's optional peer range stops at RN 0.84. Scope the npm
  // override to this plugin; leave peer checking enabled for other libraries.
  manifest.overrides = {
    ...manifest.overrides,
    '@nx/react-native': {
      ...manifest.overrides?.['@nx/react-native'],
      'react-native': '$react-native',
    },
  };
  for (const name of versions.removeDevDependencies) delete manifest.devDependencies[name];
  for (const section of [manifest.dependencies, manifest.devDependencies]) {
    for (const name of Object.keys(section)) {
      if (name === 'nx' || name.startsWith('@nx/')) section[name] = nxVersion;
    }
  }
};

export function addModernTargets(workspaceDirectory) {
  const app = path.join(workspaceDirectory, 'apps/mobile');
  const projectFile = path.join(app, 'project.json');
  const project = JSON.parse(fs.readFileSync(projectFile, 'utf8'));
  project.name = 'mobile';
  project.targets = {
    ...project.targets,
    test: {
      executor: 'nx:run-commands',
      options: { cwd: 'apps/mobile', command: 'jest --config jest.config.cjs --passWithNoTests' },
    },
  };
  fs.writeFileSync(projectFile, JSON.stringify(project, null, 2) + '\n');
  const tsconfigPath = path.join(app, 'tsconfig.app.json');
  const tsconfig = JSON.parse(fs.readFileSync(tsconfigPath, 'utf8'));
  tsconfig.compilerOptions.paths = { ...tsconfig.compilerOptions.paths, '@/*': ['./src/*'] };
  fs.writeFileSync(tsconfigPath, JSON.stringify(tsconfig, null, 2) + '\n');
}

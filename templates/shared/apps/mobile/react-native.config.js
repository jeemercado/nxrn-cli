const rootPkg = require('../../package.json');

// Dynamically read all dependencies from the root package.json
// so autolinking discovers native modules without duplicating deps here.
const allDeps = Object.keys({
  ...rootPkg.dependencies,
  ...rootPkg.devDependencies,
});

const dependencies = {};
for (const dep of allDeps) {
  // CLI 21 loads React Native as the platform provider, not as a native dependency.
  if (dep === 'react-native') continue;
  dependencies[dep] = {};
}

module.exports = {
  dependencies,
  project: {
    ios: {},
    android: {},
  },
  assets: ['./assets/fonts'],
};

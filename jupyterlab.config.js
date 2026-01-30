const path = require('path');

module.exports = {
  name: 'jupyterlab-browser-extension',
  version: require('./package.json').version,
  description: require('./package.json').description,
  main: 'lib/index.js',
  keywords: require('./package.json').keywords,
  homepage: require('./package.json').homepage,
  bugs: require('./package.json').bugs,
  license: require('./package.json').license,
  author: require('./package.json').author,
  files: require('./package.json').files,
  repository: {
    type: 'git',
    url: 'https://github.com/yourusername/jupyterlab-browser-extension'
  },
  scripts: require('./package.json').scripts,
  dependencies: require('./package.json').dependencies,
  peerDependencies: {},
  devDependencies: require('./package.json').devDependencies,
  jupyterlab: {
    extension: './extension.js',
    schema: './schema',
    outputDir: './jupyterlab_browser_extension',
    sharedPackages: {
      '@jupyterlab/apputils': { bundled: false },
      '@jupyterlab/coreutils': { bundled: false },
      '@jupyterlab/notebook': { bundled: false },
      '@jupyterlab/services': { bundled: false },
      '@jupyterlab/ui-components': { bundled: false },
      '@lumino/widgets': { bundled: false }
    }
  }
};

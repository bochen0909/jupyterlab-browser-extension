# Deployment Guide

This guide provides comprehensive instructions for deploying the JupyterLab Browser Extension to different platforms and environments.

## Table of Contents

1. [Preparation](#preparation)
2. [Building the Extension](#building-the-extension)
3. [Local Development Installation](#local-development-installation)
4. [Production Deployment](#production-deployment)
5. [Package Distribution](#package-distribution)
6. [CI/CD Pipeline](#cicd-pipeline)
7. [Registry Deployment](#registry-deployment)
8. [Troubleshooting](#troubleshooting)

## Preparation

### Prerequisites

- Node.js 16+ and npm
- Python 3.7+
- JupyterLab 4.0+
- Git
- CI/CD platform access (GitHub Actions, GitLab CI, etc.)

### Project Setup

Ensure you have the latest version of dependencies:

```bash
cd jupyterlab-browser-extension
jlpm install
jlpm run build
```

## Building the Extension

### Development Build

```bash
# Build the library
jlpm run build:lib

# Build the JupyterLab extension
jlpm run build:labextension

# Build for production
jlpm run build:prod
```

### Build Artifacts

After building, you'll have:

```
jupyterlab-browser-extension/
├── lib/                    # Compiled TypeScript
│   ├── index.js
│   ├── browser-widget.js
│   ├── browser-panel.js
│   ├── url-bar.js
│   └── tab-manager.js
├── jupyterlab_browser_extension/  # Lab extension
│   ├── package.json
│   ├── index.js
│   └── static/
│       ├── style/
│       │   └── browser.css
│       └── index.js
└── dist/                   # Distribution files
```

## Local Development Installation

### Option 1: Development Mode

```bash
# Install in development mode
jupyter labextension develop . --overwrite

# Start JupyterLab
jupyter lab
```

### Option 2: Symbolic Link

```bash
# Create symbolic link
ln -s "$(pwd)" "$HOME/.jupyter/lab/extensions/jupyterlab-browser-extension"

# Start JupyterLab
jupyter lab
```

### Option 3: Notebook Extensions

```python
# In Jupyter Notebook
from jupyterlab_browser_extension.browser_panel import BrowserPanel

# Create and display
browser = BrowserPanel()
browser.show()
```

## Production Deployment

### 1. Server Deployment

#### Linux/Unix System

```bash
# Build the extension
jlpm run build:prod

# Copy to server
scp -r jupyterlab_browser_extension user@server:/path/to/jupyter/lab/extensions/

# On server
cd /path/to/jupyter/lab/extensions/jupyterlab_browser_extension
jupyter labextension install .
```

#### Docker Container

Create `Dockerfile`:

```dockerfile
FROM jupyter/base-notebook:latest

# Install dependencies
RUN apt-get update && apt-get install -y \
    nodejs \
    npm \
    && rm -rf /var/lib/apt/lists/*

# Copy extension files
COPY jupyterlab-browser-extension /tmp/extension

# Build extension
RUN cd /tmp/extension && \
    npm install --global yarn && \
    yarn install && \
    yarn build

# Copy built extension to JupyterLab extensions
COPY --from=0 /tmp/extension/jupyterlab_browser_extension /opt/conda/share/jupyter/lab/extensions/

# Cleanup
RUN rm -rf /tmp/extension
```

Build and run:

```bash
# Build Docker image
docker build -t jupyterlab-browser-extension .

# Run container
docker run -p 8888:8888 jupyterlab-browser-extension
```

#### Kubernetes Deployment

Create `k8s-deployment.yaml`:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: jupyterlab-browser-extension
spec:
  replicas: 1
  selector:
    matchLabels:
      app: jupyterlab
  template:
    metadata:
      labels:
        app: jupyterlab
    spec:
      containers:
      - name: jupyterlab
        image: jupyterlab/browser-extension:latest
        ports:
        - containerPort: 8888
        volumeMounts:
        - name: extensions
          mountPath: /opt/conda/share/jupyter/lab/extensions
```

### 2. JupyterHub Deployment

```bash
# Install extension in JupyterHub
jupyter labextension install .

# Configure JupyterHub settings
# In jupyterhub_config.py
c.Spawner.default_url = '/lab'
c.Spawner.cmd = ['jupyter', 'lab']
```

### 3. Remote Server Configuration

```bash
# On remote server
cd /path/to/jupyter

# Clone extension
git clone https://github.com/yourusername/jupyterlab-browser-extension.git

# Build and install
cd jupyterlab-browser-extension
jlpm install
jlpm run build
jupyter labextension install .

# Start JupyterLab
jupyter lab --no-browser --ip=0.0.0.0 --port=8888
```

## Package Distribution

### npm Registry

1. **Configure npm**

```bash
npm login
npm config set registry https://registry.npmjs.org/
```

2. **Update package.json**

```json
{
  "name": "@yourusername/jupyterlab-browser-extension",
  "publishConfig": {
    "access": "public"
  }
}
```

3. **Publish to npm**

```bash
npm publish
```

### PyPI Distribution

1. **Create setup.py**

```python
from setuptools import setup, find_packages

setup(
    name='jupyterlab-browser-extension',
    version='0.1.0',
    packages=find_packages(),
    install_requires=[
        'jupyterlab>=4.0.0',
        'jupyterlab_server>=2.0.0'
    ],
    entry_points={
        'jupyterlab.browser_extensions': [
            'jupyterlab-browser-extension=jupyterlab_browser_extension:browser_extension'
        ]
    }
)
```

2. **Build and publish**

```bash
python setup.py sdist bdist_wheel
twine upload dist/*
```

### Docker Hub

1. **Create Dockerfile** (see above)

2. **Build and push**

```bash
# Login
docker login

# Tag image
docker tag jupyterlab-browser-extension:latest yourusername/jupyterlab-browser-extension:latest

# Push
docker push yourusername/jupyterlab-browser-extension:latest
```

### GitHub Releases

1. **Create release**

```bash
# Install gh CLI
npm install -g @cli/cli

# Create GitHub release
gh release create v0.1.0 \
  --repo yourusername/jupyterlab-browser-extension \
  --title "JupyterLab Browser Extension v0.1.0" \
  --notes "First release of JupyterLab Browser Extension"
```

2. **Attach build artifacts**

```bash
# Build artifacts
jlpm run build:prod

# Create tarball
tar -czf jupyterlab-browser-extension-v0.1.0.tar.gz \
  jupyterlab_browser_extension

# Upload
gh release upload v0.1.0 \
  jupyterlab-browser-extension-v0.1.0.tar.gz
```

## CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy JupyterLab Browser Extension

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - name: Install dependencies
        run: jlpm install
      - name: Run tests
        run: jlpm run test:coverage
      - name: Build extension
        run: jlpm run build:prod

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.event_name == 'push' && github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - name: Publish to npm
        run: |
          echo "//registry.npmjs.org/:_authToken=${{ secrets.NPM_TOKEN }}" > ~/.npmrc
          jlpm publish
      - name: Create release
        run: gh release create v${{ github.run_number }} --title "Release ${{ github.run_number }}"
```

### GitLab CI

Create `.gitlab-ci.yml`:

```yaml
stages:
  - test
  - build
  - deploy

variables:
  NODE_VERSION: "18"

test:
  stage: test
  image: node:${NODE_VERSION}
  script:
    - jlpm install
    - jlpm run test:coverage
  artifacts:
    paths:
      - coverage/

build:
  stage: build
  image: node:${NODE_VERSION}
  script:
    - jlpm install
    - jlpm run build:prod
  artifacts:
    paths:
      - jupyterlab_browser_extension/
      - dist/

deploy:npm:
  stage: deploy
  image: node:${NODE_VERSION}
  only:
    - main
  script:
    - echo "//registry.npmjs.org/:_authToken=${NPM_TOKEN}" > ~/.npmrc
    - jlpm publish
```

## Registry Deployment

### JupyterLab Registry

1. **Update package.json**

```json
{
  "name": "jupyterlab-browser-extension",
  "jupyterlab": {
    "extensionVersion": "4.6.3"
  }
}
```

2. **Create release on GitHub**

```bash
# Create release with version tag
git tag v0.1.0
git push origin v0.1.0

# Create GitHub release
gh release create v0.1.0 --title "JupyterLab Browser Extension v0.1.0"
```

3. **Manual Installation**

```bash
# Clone extension
git clone https://github.com/yourusername/jupyterlab-browser-extension.git

# Install
jupyter labextension install .
```

### PyPI Package Index

1. **Create PyPI account** (https://pypi.org/)

2. **Upload package**

```bash
# Install twine
pip install twine

# Upload to PyPI
twine upload dist/*
```

3. **Install via pip**

```bash
pip install jupyterlab-browser-extension
```

## Version Management

### Semantic Versioning

Follow Semantic Versioning (SemVer):

```
MAJOR.MINOR.PATCH
```

- **MAJOR**: Breaking changes
- **MINOR**: Backward-compatible features
- **PATCH**: Bug fixes

### Version Tagging

```bash
# Create version tag
git tag -a v0.2.0 -m "Release version 0.2.0"
git push origin v0.2.0

# Create GitHub release
gh release create v0.2.0 --title "JupyterLab Browser Extension v0.2.0"
```

### Update Version

Update version in:

1. `package.json`

```json
{
  "version": "0.2.0"
}
```

2. `jupyterlab_browser_extension/package.json`

```json
{
  "version": "0.2.0"
}
```

## Monitoring and Maintenance

### Health Checks

```bash
# Check JupyterLab status
jupyter lab --version

# Verify extension
jupyter labextension list | grep browser-extension
```

### Logs

```bash
# JupyterLab logs
tail -f ~/.jupyter/jupyter_lab.log

# Extension logs
tail -f ~/.jupyter/labextensions/jupyterlab_browser_extension/logs/
```

### Update Extension

```bash
# Update extension
jupyter labextension update jupyterlab-browser-extension

# Or reinstall
jupyter labextension install .
```

## Troubleshooting

### Common Issues

1. **Extension not loading**

```bash
# Check installation
jupyter labextension list

# Rebuild and reinstall
jlpm run build
jupyter labextension install . --force
```

2. **Permission denied**

```bash
# Check file permissions
ls -la jupyterlab_browser_extension/

# Fix permissions
chmod -R 755 jupyterlab_browser_extension/
```

3. **Node version issues**

```bash
# Check Node version
node --version
npm --version

# Use Node 16+
nvm install 16
nvm use 16
```

4. **Build errors**

```bash
# Clear cache
rm -rf node_modules
rm -f package-lock.json
rm -f yarn.lock
jlpm install
jlpm run build
```

### Getting Help

- Check [GitHub Issues](https://github.com/yourusername/jupyterlab-browser-extension/issues)
- Review [Documentation](https://github.com/yourusername/jupyterlab-browser-extension#readme)
- Open a new issue if problems persist

## Best Practices

1. **Regular Updates**: Keep dependencies updated with `jlpm update`
2. **Testing**: Always test in development before production
3. **Backups**: Maintain backups of built extensions
4. **Version Control**: Tag releases properly
5. **Documentation**: Update docs with each version
6. **Monitoring**: Monitor extension performance in production
7. **Security**: Keep dependencies secure with security audits

## Deployment Checklist

- [ ] Build extension with `jlpm run build:prod`
- [ ] Test extension locally with JupyterLab
- [ ] Update version numbers
- [ ] Create version tag
- [ ] Create GitHub release
- [ ] Build Docker image (if using Docker)
- [ ] Upload to npm registry (if applicable)
- [ ] Upload to PyPI (if applicable)
- [ ] Update documentation
- [ ] Test deployment on staging environment
- [ ] Monitor for issues
- [ ] Update deployment checklist for production

## Support

For deployment support, contact the development team or open an issue on GitHub.

## License

See LICENSE file for details.

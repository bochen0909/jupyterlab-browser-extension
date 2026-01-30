# Contributing to JupyterLab Browser Extension

Thank you for your interest in contributing to the JupyterLab Browser Extension! This guide will help you get started with contributing to the project.

## Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [Getting Started](#getting-started)
3. [Development Workflow](#development-workflow)
4. [Making a Contribution](#making-a-contribution)
5. [Code Style](#code-style)
6. [Testing](#testing)
7. [Pull Request Guidelines](#pull-request-guidelines)
8. [Project Structure](#project-structure)
9. [Frequently Asked Questions](#frequently-asked-questions)

## Code of Conduct

This project adheres to a code of conduct that outlines the expected behavior of all community members. By participating in this project, you agree to maintain a respectful and professional environment.

**Key Principles:**
- Be respectful and inclusive
- Focus on constructive feedback
- Assume positive intent
- Follow community guidelines
- Communicate openly and respectfully

## Getting Started

### Prerequisites

- **Node.js** 16+ and npm or yarn
- **Python** 3.7+
- **Git** for version control
- **JupyterLab** 4.0+ for testing
- Basic understanding of JavaScript/TypeScript

### Setup Development Environment

1. **Fork the repository**

   Go to https://github.com/yourusername/jupyterlab-browser-extension and click "Fork"

2. **Clone your fork**

   ```bash
   git clone https://github.com/yourusername/jupyterlab-browser-extension.git
   cd jupyterlab-browser-extension
   ```

3. **Install dependencies**

   ```bash
   jlpm install
   ```

4. **Build the extension**

   ```bash
   jlpm run build
   ```

5. **Start JupyterLab**

   ```bash
   jupyter lab
   ```

6. **Test the extension**

   Open JupyterLab and use the browser extension to verify it works

## Development Workflow

### Branch Naming Conventions

- **main**: Production-ready code
- **develop**: Development branch
- **feature/**: New features (e.g., `feature/bookmarks`)
- **bugfix/**: Bug fixes (e.g., `bugfix/memory-leak`)
- **hotfix/**: Critical production fixes (e.g., `hotfix/security-fix`)

### Standard Workflow

```bash
# 1. Create a new branch
git checkout -b feature/new-feature

# 2. Make your changes
# ...

# 3. Commit your changes
git add .
git commit -m "feat: add new feature description"

# 4. Push to your fork
git push origin feature/new-feature

# 5. Create a Pull Request
```

## Making a Contribution

### Finding Issues

- **Good first issues**: Beginner-friendly issues
- **Help wanted**: Issues that need community help
- **Bug reports**: Known issues and bugs
- **Feature requests**: Suggestions for new features

### How to Contribute

1. **Check for existing issues** to avoid duplicate work
2. **Select an issue** and add a comment saying you're working on it
3. **Create a branch** following naming conventions
4. **Make your changes** following the code style guidelines
5. **Write tests** for new functionality
6. **Update documentation** if needed
7. **Submit a pull request**

### Types of Changes

**New Features:**
- Add new functionality
- Enhance existing features
- Improve user experience

**Bug Fixes:**
- Fix reported bugs
- Resolve edge cases
- Improve error handling

**Documentation:**
- Update README
- Add usage examples
- Improve API documentation
- Update changelog

**Code Quality:**
- Refactor code
- Add type annotations
- Improve performance
- Security improvements

## Code Style

### TypeScript/JavaScript

Follow standard JavaScript/TypeScript style conventions:

```typescript
// Use const for variables that don't change
const MAX_TABS = 10;

// Use const for arrow functions when possible
const handler = (event: Event) => {
  console.log(event.target);
};

// Use descriptive variable names
const browserPanel = new BrowserPanel();
```

### TypeScript Best Practices

- Always add TypeScript types
- Use interfaces for object shapes
- Avoid `any` type when possible
- Use type guards for runtime checks

```typescript
// Good
interface BrowserOptions {
  maxTabs: number;
  timeout: number;
}

function initializeBrowser(options: BrowserOptions) {
  // Implementation
}

// Avoid
function initializeBrowser(options: any) {
  // Implementation
}
```

### CSS Styling

Follow JupyterLab's styling patterns:

```css
/* Use BEM-like naming */
.browser-panel__content {
  display: flex;
  flex-direction: column;
}

.browser-panel__tab {
  padding: 8px 12px;
}

/* Use JupyterLab theme variables */
.browser-panel {
  background-color: var(--jp-layout-0-color);
  color: var(--jp-content-font-color);
}
```

### Naming Conventions

- **Components**: PascalCase (e.g., `BrowserPanel`, `URLBar`)
- **Variables/Functions**: camelCase (e.g., `loadContent`, `isValidUrl`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `MAX_TABS`, `DEFAULT_TIMEOUT`)
- **Private methods/properties**: underscore prefix (e.g., `_internalMethod`)

### Formatting

- Use **Prettier** for code formatting
- Run `jlpm run prettier` before committing

## Testing

### Test Structure

```typescript
// Unit tests for individual components
describe('BrowserWidget', () => {
  let widget: BrowserWidget;

  beforeEach(() => {
    widget = new BrowserWidget();
  });

  describe('constructor', () => {
    it('should initialize with default settings', () => {
      expect(widget.timeout).toBe(30000);
    });
  });

  describe('navigation methods', () => {
    it('should navigate to valid URL', async () => {
      await widget.navigateTo('https://example.com');
      expect(widget.currentUrl).toBe('https://example.com');
    });
  });
});
```

### Running Tests

```bash
# Run all tests
jlpm run test

# Run tests in watch mode
jlpm run test:watch

# Run tests with coverage
jlpm run test:coverage

# Run specific test file
jlpm run test -- tests/browser-widget.test.ts
```

### Test Coverage Requirements

- **Unit Tests**: Cover all core functions and methods
- **Integration Tests**: Test component interactions
- **Edge Cases**: Test error scenarios and boundary conditions
- **Coverage**: Aim for 70%+ overall coverage

## Pull Request Guidelines

### Opening a Pull Request

1. **Title**: Clear and descriptive

   ```bash
   # Good
   feat: add bookmark management system
   fix: resolve memory leak in tab management
   docs: update deployment guide

   # Avoid
   update
   bug fix
   my changes
   ```

2. **Description**: Include:

   - Brief summary of changes
   - Motivation and context
   - Breaking changes (if any)
   - Screenshots (if applicable)

3. **Branch**: Ensure PR is from a feature branch

4. **Tests**: All tests must pass

5. **Code Review**: Address feedback and make requested changes

### PR Checklist

- [ ] Code follows project style guidelines
- [ ] Comments added to complex code blocks
- [ ] Self-review completed
- [ ] Tests added and passing
- [ ] Documentation updated
- [ ] No breaking changes (unless documented)
- [ ] CI/CD pipeline passes
- [ ] PR targets correct branch

### PR Template

```markdown
## Description
Brief description of changes

## Motivation
Why are these changes being made?

## Testing
Describe how you tested these changes

## Breaking Changes
List any breaking changes

## Screenshots
(If applicable, add screenshots)

## Related Issues
Closes #issue-number
```

## Project Structure

```
jupyterlab-browser-extension/
├── src/
│   ├── index.ts              # Extension entry point
│   ├── browser-widget.ts     # Main browser widget
│   ├── browser-panel.ts      # Panel container
│   ├── url-bar.ts            # URL input component
│   └── tab-manager.ts        # Tab management logic
├── style/
│   └── browser.css           # Styling
├── tests/
│   ├── unit/                 # Unit tests
│   ├── integration/          # Integration tests
│   └── e2e/                  # End-to-end tests
├── docs/
│   ├── API.md                # API documentation
│   ├── CONTRIBUTING.md       # This file
│   ├── DEPLOYMENT.md         # Deployment guide
│   └── USAGE.md              # Usage examples
├── .github/
│   └── workflows/            # CI/CD configuration
├── LICENSE                   # License file
├── README.md                 # Project README
└── package.json              # Project configuration
```

## Frequently Asked Questions

### I found a bug, how should I report it?

1. Search existing issues to see if it's already reported
2. Create a new issue with:
   - Clear title
   - Reproduction steps
   - Expected vs. actual behavior
   - Environment details
   - Screenshots (if applicable)

### How do I request a new feature?

1. Check if the feature is already discussed in issues
2. Open a new issue describing the feature
3. Include:
   - Use case and motivation
   - Proposed implementation
   - Alternative solutions considered

### Can I contribute to the documentation?

Yes! Documentation improvements are always welcome:
- Fix typos and grammar
- Add missing sections
- Update outdated information
- Improve clarity and readability
- Add examples and tutorials

### How do I update dependencies?

1. Check for security updates: `jlpm audit`
2. Update packages: `jlpm update`
3. Rebuild and test: `jlpm run build && jlpm run test`
4. Check for breaking changes in package updates

### Why do I see LSP errors in my editor?

LSP errors don't affect functionality. They're just type-checking warnings from your editor. The project builds successfully despite these warnings.

## Getting Help

- **Documentation**: Check the README and other docs
- **Issues**: Search or create GitHub issues
- **Discussions**: Use GitHub Discussions for general questions
- **Community**: Join JupyterLab community forums

## Recognition

Contributors are recognized in:
- Release notes
- Contributors list in README
- GitHub Contributors page
- Acknowledgments section

## Additional Resources

- [JupyterLab Extension Guide](https://jupyterlab.readthedocs.io/en/latest/extension/index.html)
- [JupyterLab Development](https://jupyterlab.readthedocs.io/en/stable/extension/extension-dev.html)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [JupyterLab Contributing Guide](https://jupyterlab.readthedocs.io/en/stable/contributing.html)

## License

By contributing, you agree that your contributions will be licensed under the BSD-3-Clause License.

## Commit Message Format

Follow [Conventional Commits](https://www.conventionalcommits.org/) format:

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation only
- **style**: Code style changes (formatting, etc.)
- **refactor**: Code refactoring
- **test**: Adding or updating tests
- **chore**: Maintenance tasks

### Examples

```
feat: add bookmark management system

- Implement bookmark CRUD operations
- Add bookmark sidebar panel
- Support bookmark persistence

Closes #123

fix: resolve memory leak in tab management

Fixed issue where tabs weren't properly closed.

Fixes #456

docs: update deployment guide

- Added Docker deployment instructions
- Added CI/CD pipeline examples
```

Thank you for contributing to the JupyterLab Browser Extension! 🎉

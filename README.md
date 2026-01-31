# JupyterLab Browser Extension

A custom JupyterLab extension that provides a built-in web browser interface for navigating URLs and viewing web content within the JupyterLab environment.

## Features

- **Integrated Browser Panel**: A fully functional browser panel within JupyterLab
- **Tab Management**: Create, switch, and close multiple browser tabs
- **URL Navigation**: Navigate to HTTP/HTTPS URLs with history tracking
- **Keyboard Shortcuts**: Quick access to browser functions
- **Responsive Design**: Seamless integration with JupyterLab's UI and styling
- **Local Storage Persistence**: Tabs and sessions are saved automatically

## Installation

### Prerequisites

- Python 3.7+
- Node.js 16+
- JupyterLab 4.4+

### Installation Steps

1. **Clone the repository**

```bash
git clone https://github.com/yourusername/jupyterlab-browser-extension.git
cd jupyterlab-browser-extension
```

2. **Install dependencies**

```bash
jlpm install
```

3. **Build the extension**

```bash
jlpm run build
```

This will:

- Compile TypeScript code to JavaScript
- Build the prebuilt extension bundle in the `static/` directory

4. **Create a symlink for persistence (recommended for SageMaker Studio)**

For development or environments where the system resets, create a symlink to your home directory:

```bash
mkdir -p ~/.jupyter/labextensions
ln -sf $(pwd) ~/.jupyter/labextensions/jupyterlab-browser-extension
```

This ensures the extension is loaded from your home directory, which persists across system restarts.

5. **Restart JupyterLab**

Restart JupyterLab for the extension to load:

```bash
# If running locally, stop the current instance (Ctrl+C) and restart
jupyter lab
```

For SageMaker Studio, do a hard refresh in the browser: `Ctrl+Shift+R` (or `Cmd+Shift+R` on Mac)

### Verify Installation

Check that the extension is properly installed:

```bash
jupyter labextension list
```

You should see `jupyterlab-browser-extension v0.1.0` in the output, marked as enabled and OK.

### Development Installation

For active development where you're modifying the code:

```bash
jlpm run watch
```

This will automatically recompile TypeScript and rebuild the extension when you make changes. After each rebuild, refresh JupyterLab (`Ctrl+Shift+R`).

Alternatively, for manual rebuilds:

```bash
jlpm run build
```

Then refresh JupyterLab in your browser.

### Troubleshooting Installation

**Extension not showing in JupyterLab:**

1. Ensure you ran `jlpm run build` - this creates the `static/` directory
2. Ensure you restarted JupyterLab completely
3. Check browser console (`F12`) for any error messages
4. Verify with: `jupyter labextension list`

**Dependency version mismatch:**
If you see compatibility errors, ensure your JupyterLab version matches the dependencies in `package.json`. Check your JupyterLab version:

```bash
jupyter lab --version
```

The extension is currently compatible with JupyterLab 4.4.10. Update the versions in `package.json` if needed and run `jlpm install && jlpm run build` again.

## Usage

### Opening the Browser Panel

The browser panel should automatically appear in JupyterLab's main area after installation and restart.

You can also access the browser functions via:

- **Command Palette**: Press `Ctrl+Shift+C` (or `Cmd+Shift+C` on Mac) and search for "Browser"
- **JavaScript Console**: `window.jupyterlabBrowserPanel` (when Developer Tools are open)

### Tab Management

- **New Tab**: Press `Ctrl+T` or click the "+ New Tab" button
- **Close Tab**: Press `Ctrl+W` or click the "×" button on the tab
- **Switch Tabs**: Click on the tab you want to view
- **Close All Tabs**: Click the "×" button in the tab manager header

### Current Keyboard Shortcuts

These shortcuts work when a notebook is active:

| Shortcut | Action              |
| -------- | ------------------- |
| `Ctrl+T` | New Browser Tab     |
| `Ctrl+W` | Close Browser Tab   |
| `Ctrl+R` | Reload Current Page |

### Navigating the Web

1. **Enter URL**: Type a URL in the URL bar at the top of the browser panel
2. **Navigate**: Press `Enter` to navigate to the URL
3. **Reload**: Use the `Ctrl+R` shortcut or click reload command
4. **View URLs**: Use the Command Palette to execute browser commands

**Note**: The extension uses iframes for displaying web content, so some websites with X-Frame-Options restrictions may not load.

## Configuration

This extension has minimal configuration requirements. It works out of the box once installed.

### Future Configuration Options

Future versions may include configuration for:

- Default home page
- Maximum number of tabs
- Browser history persistence
- Tab session recovery

For now, the extension uses sensible defaults and stores data in browser local storage.

## Development

### Project Structure

```
jupyterlab-browser-extension/
├── src/
│   ├── index.ts              # Extension entry point
│   ├── browser-widget.ts     # Main browser widget
│   ├── browser-panel.ts      # Panel container
│   ├── url-bar.ts            # URL input component
│   └── tab-manager.ts        # Tab management logic
├── style/
│   └── browser.css           # Styling for browser components
├── tests/
│   ├── browser-widget.test.ts
│   ├── tab-manager.test.ts
│   ├── url-bar.test.ts
│   ├── browser-panel.test.ts
│   ├── integration.test.ts
│   └── keyboard-shortcuts.test.ts
├── package.json
├── tsconfig.json
└── jest.config.js
```

### Building

```bash
# Build the library
jlpm run build:lib

# Build the JupyterLab extension
jlpm run build:labextension

# Build for production
jlpm run build:prod
```

### Testing

```bash
# Run all tests
jlpm run test

# Run tests in watch mode
jlpm run test:watch

# Run tests with coverage
jlpm run test:coverage
```

### Linting

```bash
# Check code with ESLint
jlpm run lint:check

# Fix code with ESLint
jlpm run lint:fix

# Check with Prettier
jlpm run prettier:check
```

## Troubleshooting

### Extension Not Loading

1. Ensure you've built the extension: `jlpm run build`
2. Ensure you've restarted JupyterLab completely (or done a hard refresh in SageMaker Studio: `Ctrl+Shift+R`)
3. Check browser console for error messages: Press `F12` and look at the Console tab
4. Verify installation: `jupyter labextension list` should show `jupyterlab-browser-extension v0.1.0` as enabled

### Extension Disappears After System Restart (SageMaker Studio)

This happens if you didn't create the symlink. Follow step 4 in the installation guide:

```bash
mkdir -p ~/.jupyter/labextensions
ln -sf $(pwd) ~/.jupyter/labextensions/jupyterlab-browser-extension
```

### Content Not Loading in Browser

1. Check if the URL supports iframe embedding (some sites block this with X-Frame-Options headers)
2. Try a different URL to test
3. Check the browser console for CORS or security errors
4. Some localhost URLs may require specific configuration

### Commands Not Working

- The keyboard shortcuts only work when a notebook is active
- Use the Command Palette (`Ctrl+Shift+C`) to execute commands manually
- If commands don't appear, verify the extension loaded: check `window.jupyterlabBrowserPanel` in browser console

## Browser Compatibility

The extension supports:

- Chrome/Chromium-based browsers (recommended)
- Firefox (limited features)
- Safari (with iframe restrictions)

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Run the test suite
6. Submit a pull request

## License

BSD-3-Clause

## Acknowledgments

- Built with [JupyterLab](https://jupyterlab.readthedocs.io/)
- Uses [Lumino widgets](https://github.com/jupyterlab/lumino) as the widget framework
- Inspired by the need for integrated web browsing in JupyterLab

## Additional Resources

- [JupyterLab Extension Development Guide](https://jupyterlab.readthedocs.io/en/latest/extension/index.html)
- [JupyterLab Widgets API](https://jupyterlab.readthedocs.io/en/stable/api/extension/interface-widgets.html)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [JupyterLab Community Examples](https://github.com/jupyterlab/jupyterlab-starter)

## Support

For issues, questions, or contributions, please visit the [GitHub repository](https://github.com/yourusername/jupyterlab-browser-extension/issues).

## Changelog

### Version 0.1.0 (2026-01-30)

- Initial release
- Basic browser panel functionality
- Tab management system
- URL navigation and history
- Keyboard shortcuts
- LocalStorage persistence
- Integration with JupyterLab UI

## Future Enhancements

- Bookmark management system
- Download file handling within browser
- Password management for websites
- Developer tools integration
- Multi-language support
- Mobile-responsive layout
- Integration with JupyterHub services
- Custom user agents
- Proxy configuration UI

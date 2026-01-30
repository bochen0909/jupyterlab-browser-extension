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
- JupyterLab 4.0+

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

4. **Install the extension**

```bash
jupyter labextension install .
```

### Development Installation

For development, you can run:

```bash
jlpm run watch
```

This will compile the TypeScript code and build the extension automatically.

## Usage

### Opening the Browser Panel

- **Menu**: Open the `Help` menu → `Launch Browser Extension` (if configured)
- **Command Palette**: Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac) and type "Browser"
- **Shortcut**: Press `Ctrl+Shift+B`

### Basic Navigation

1. **Navigate to a URL**: Enter a URL in the URL bar and press `Enter`
   - Supports HTTP and HTTPS protocols
   - Examples: `https://www.example.com` or `http://localhost:8000`

2. **Use Navigation Controls**:
   - **Back Button**: Go back to the previous page
   - **Forward Button**: Go forward to the next page
   - **Refresh Button**: Reload the current page
   - **Home Button**: Go to the default home page

### Tab Management

- **New Tab**: Press `Ctrl+T` or click the "+" button
- **Close Tab**: Click the "X" button on the tab or press `Ctrl+W`
- **Switch Tabs**: Click on the tab you want to view
- **Close All Tabs**: Click "Close All" button to close all tabs

## Keyboard Shortcuts

### Browser Controls

| Shortcut | Action |
|----------|--------|
| `Ctrl+L` | Focus URL bar |
| `Ctrl+T` | Open new tab |
| `Ctrl+W` | Close current tab |
| `Ctrl+Shift+T` | Reopen closed tab |
| `Ctrl+R` | Reload current page |
| `F5` | Reload current page |
| `Backspace` | Go back in history |
| `Alt+Left Arrow` | Go back in history |
| `Ctrl+Shift+R` | Hard reload (clear cache) |

### Tab Management

| Shortcut | Action |
|----------|--------|
| `Ctrl+Tab` | Switch to next tab |
| `Ctrl+Shift+Tab` | Switch to previous tab |
| `Ctrl+1` | Switch to tab 1 |
| `Ctrl+2` | Switch to tab 2 |
| `Ctrl+3` | Switch to tab 3 |
| `Ctrl+4` | Switch to tab 4 |
| `Ctrl+5` | Switch to tab 5 |

### URL Navigation

| Shortcut | Action |
|----------|--------|
| `Enter` | Navigate to current URL in bar |
| `Ctrl+U` | View URL in new tab |

## Configuration

### JupyterLab Settings

To customize the extension, you can add settings to your JupyterLab configuration file:

**Linux/Mac**: `~/.jupyter/jupyter_lab_config.py`

**Windows**: `%APPDATA%\jupyter\jupyter_lab_config.py`

Add the following configuration:

```python
# JupyterLab Browser Extension Configuration
from jupyterlab_browser_extension.browser_panel import BrowserPanel

# Configure browser settings
jupyterlab_browser_extension = {
    'default_home_page': 'https://example.com',
    'max_tabs': 10,
    'enable_history': True,
    'enable_bookmarks': False
}

# Enable the extension
c.JupyterLab.browser_extension = BrowserPanel
```

### Extension Settings

You can also customize settings through JupyterLab's settings UI:

1. Open the Command Palette (`Ctrl+Shift+P`)
2. Search for "Browser Extension Settings"
3. Configure your preferences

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
2. Check JupyterLab's console for error messages
3. Try reinstalling the extension: `jupyter labextension install . --force`

### Content Not Loading

1. Check if the URL supports iframe embedding
2. Look for "X-Frame-Options" header restrictions
3. Try a different URL to test
4. Check the browser console in JupyterLab

### Performance Issues

1. Close unused tabs to free memory
2. Disable history persistence if not needed
3. Check for memory leaks in the browser console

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

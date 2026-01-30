# Usage Examples

This document provides practical examples and use cases for the JupyterLab Browser Extension.

## Basic Examples

### Example 1: Navigating to a Website

```typescript
// In a Jupyter Notebook or Python script
import { BrowserPanel } from '@jupyterlab/browser-extension/browser-panel';

// Create a browser instance
const browser = new BrowserPanel();

// Navigate to a website
await browser.navigateTo('https://www.example.com');

// Wait for the page to load
await browser.waitForLoad();
```

### Example 2: Managing Multiple Tabs

```typescript
// In a Jupyter Notebook
const browser = new BrowserPanel();

// Open multiple websites in different tabs
await browser.openTab('https://www.github.com');
await browser.openTab('https://stackoverflow.com');
await browser.openTab('https://jupyter.org');

// Switch to a specific tab
await browser.switchTab(1); // Switch to second tab

// Close a specific tab
await browser.closeTab(1);

// Close all tabs
await browser.closeAllTabs();
```

### Example 3: Using Keyboard Shortcuts Programmatically

```typescript
const browser = new BrowserPanel();

// Simulate keyboard shortcuts
await browser.focusUrlBar();      // Focus URL bar
await browser.newTab();           // Open new tab
await browser.reloadPage();        // Reload current page
await browser.goBack();           // Go back in history
```

## Real-World Scenarios

### Scenario 1: Research Workflow

```typescript
// Research multiple sources in parallel
const browser = new BrowserPanel();

// Open research sources
const sources = [
  'https://arxiv.org',
  'https://ncbi.nlm.nih.gov',
  'https://scholar.google.com'
];

for (const source of sources) {
  await browser.openTab(source);
}

// Use the first source
await browser.switchTab(0);
// Navigate to a specific paper or article
```

### Scenario 2: Data Collection

```typescript
// Collect data from multiple pages
const browser = new BrowserPanel();

// Navigate to main page
await browser.navigateTo('https://example.com/data');

// Wait for content to load
await browser.waitForLoad();

// Extract data from the current page
const content = await browser.getContent();
console.log(content);

// Open related pages for comparison
await browser.openTab('https://example.com/comparison');
```

### Scenario 3: API Testing

```typescript
// Test REST API endpoints
const browser = new BrowserPanel();

// Configure headers if needed
browser.setHeaders({
  'Authorization': 'Bearer your-token',
  'Content-Type': 'application/json'
});

// Test API endpoints
const endpoints = [
  'https://api.example.com/users',
  'https://api.example.com/posts',
  'https://api.example.com/comments'
];

for (const endpoint of endpoints) {
  await browser.navigateTo(endpoint);
  await browser.waitForLoad();
  console.log(`Status: ${browser.getStatus()}`);
}
```

## Integration with JupyterLab

### Example 1: Adding Browser to Notebooks

```python
# In a Jupyter Notebook cell
from jupyterlab_browser_extension.browser_panel import BrowserPanel

# Create and display browser
browser = BrowserPanel()
browser.show()
```

### Example 2: Using in IPython Sessions

```python
# In an IPython session
from jupyterlab_browser_extension.browser_panel import BrowserPanel

browser = BrowserPanel()

# Perform research in the browser
browser.navigateTo('https://www.python.org')
browser.waitForLoad()

# Return results back to Python
result = browser.getContent()
print(f"Page title: {result['title']}")
```

### Example 3: Command Palette Integration

```javascript
// Register a command in your extension
JupyterLab.registerCommand({
  id: 'browser:open-url',
  label: 'Open URL in Browser',
  execute: async (args) => {
    const browser = new BrowserPanel();
    await browser.navigateTo(args.url);
    browser.show();
  }
});
```

## Advanced Usage

### Example 1: Custom Browser Configuration

```typescript
const browser = new BrowserPanel({
  defaultHomePage: 'https://custom-startpage.com',
  maxTabs: 5,
  enableHistory: true,
  timeout: 30000,
  sandbox: true
});

// Configure additional settings
browser.setSettings({
  disableImages: false,
  disableJavaScript: false,
  customHeaders: {
    'User-Agent': 'Custom User Agent'
  }
});
```

### Example 2: Error Handling

```typescript
const browser = new BrowserPanel();

try {
  await browser.navigateTo('https://example.com');
  await browser.waitForLoad();
  console.log('Page loaded successfully');
} catch (error) {
  console.error('Navigation failed:', error);
  // Handle error or retry
  await browser.navigateTo('https://example.com');
}
```

### Example 3: Monitoring Page Changes

```typescript
const browser = new BrowserPanel();

// Monitor page load status
const loadStatus = browser.onLoadStatusChanged;
loadStatus.subscribe((status) => {
  console.log(`Loading status: ${status}`);

  if (status === 'complete') {
    console.log('Page fully loaded');
  } else if (status === 'error') {
    console.log('Error loading page');
  }
});

// Navigate and wait for completion
await browser.navigateTo('https://example.com');
await browser.waitForCompletion();
```

## Common Workflows

### Workflow 1: Reading Documentation

```typescript
// Read documentation from multiple sources
const browser = new BrowserPanel();

const docs = [
  'https://jupyterlab.readthedocs.io',
  'https://www.python.org/doc/',
  'https://numpy.org/doc/'
];

for (const doc of docs) {
  await browser.openTab(doc);
}

// Use tabs to compare documentation
await browser.switchTab(0); // First source
await browser.navigateTo('#getting-started');

await browser.switchTab(1); // Second source
await browser.navigateTo('#installation');
```

### Workflow 2: Code Research and Exploration

```typescript
// Explore code libraries and examples
const browser = new BrowserPanel();

// Open GitHub repository
await browser.navigateTo('https://github.com/jupyterlab/jupyterlab');

// Look for specific examples
await browser.navigateTo('#examples');
await browser.scrollToElement('example-section');

// Open examples in new tabs
await browser.openTab('https://github.com/jupyterlab/jupyterlab/tree/master/examples');
```

### Workflow 3: Data Visualization Exploration

```typescript
// Explore data visualization libraries
const browser = new BrowserPanel();

// Open library documentation
await browser.navigateTo('https://matplotlib.org/stable/gallery/');

// Open examples in tabs
const examples = [
  'https://matplotlib.org/stable/gallery/line_1d_style.html',
  'https://matplotlib.org/stable/gallery/bar_chart/barh_demo.html',
  'https://matplotlib.org/stable/gallery/pie_and_polar_charts/pie_features.html'
];

for (const example of examples) {
  await browser.openTab(example);
}
```

## Best Practices

### 1. Use Tabs Efficiently

```typescript
// Good: Use tabs for different sources
await browser.openTab('https://source1.com');
await browser.openTab('https://source2.com');

// Bad: Keep many tabs open simultaneously
await browser.openTab('https://source1.com');
await browser.openTab('https://source2.com');
await browser.openTab('https://source3.com');
await browser.openTab('https://source4.com');
```

### 2. Handle Errors Gracefully

```typescript
// Always wrap navigation in try-catch
try {
  await browser.navigateTo(url);
  await browser.waitForLoad();
} catch (error) {
  console.error('Failed to load URL:', error);
  // Implement retry logic or fallback
}
```

### 3. Clean Up Resources

```typescript
// Close browser when done
const browser = new BrowserPanel();
// ... perform operations ...
await browser.closeAllTabs();
browser.dispose();
```

### 4. Use Keyboard Shortcuts

```typescript
// Navigate using shortcuts
await browser.focusUrlBar();
browser.urlInput.value = 'https://example.com';
await browser.triggerKeydown('Enter');

// Switch between tabs
await browser.triggerKeydown('Ctrl+Tab');
```

## Troubleshooting Examples

### Example 1: URL Loading Issues

```typescript
const browser = new BrowserPanel();

// Check if URL is valid
const isValid = browser.validateUrl('https://example.com');
if (!isValid) {
  console.error('Invalid URL');
}

// Try with timeout
try {
  await browser.navigateTo('https://example.com', { timeout: 5000 });
} catch (error) {
  console.log('Timeout or error occurred');
  // Try alternative URL
  await browser.navigateTo('https://example.org');
}
```

### Example 2: Tab Management Issues

```typescript
const browser = new BrowserPanel();

// Check current tab
const currentTab = browser.getCurrentTab();
console.log('Current tab:', currentTab);

// Verify tab count
const tabCount = browser.getTabCount();
if (tabCount > 10) {
  console.log('Too many tabs open, closing oldest');
  await browser.closeOldestTab();
}
```

## Integration Examples

### Example 1: With Pandas DataFrames

```python
import pandas as pd

# In Jupyter Notebook
browser = BrowserPanel()
browser.navigateTo('https://data.gov')

# Get data and display in Pandas
content = browser.getContent()
data = pd.read_html(content.html)[0]
display(data.head())
```

### Example 2: With Matplotlib

```python
import matplotlib.pyplot as plt

# Web search for plots
browser = BrowserPanel()
browser.navigateTo('https://matplotlib.org/gallery')

# Capture plot images
content = browser.getContent()
# Extract and display plots
```

## Performance Tips

1. **Limit Tab Count**: Keep the number of tabs reasonable (under 10)
2. **Use History**: Enable history tracking for back/forward navigation
3. **Clean Up**: Close unnecessary tabs to free memory
4. **Monitor Status**: Check loading status before operations
5. **Use Shortcuts**: Keyboard shortcuts are faster than mouse operations

## API Reference Examples

### BrowserPanel Class

```typescript
// Constructor options
const options = {
  defaultHomePage: string,
  maxTabs: number,
  enableHistory: boolean,
  timeout: number
};

const browser = new BrowserPanel(options);
```

### Browser Methods

```typescript
// Navigation methods
await browser.navigateTo(url: string): Promise<void>
await browser.reloadPage(): Promise<void>
await browser.goBack(): Promise<void>
await browser.goForward(): Promise<void>

// Tab methods
await browser.openTab(url?: string): Promise<void>
await browser.closeTab(index: number): Promise<void>
await browser.switchTab(index: number): Promise<void>

// Utility methods
browser.validateUrl(url: string): boolean
browser.getCurrentTab(): Tab
browser.getTabCount(): number
```

### Event Handling

```typescript
// Listen to load status changes
browser.onLoadStatusChanged.subscribe((status) => {
  console.log('Load status:', status);
});

// Listen to tab changes
browser.onTabChanged.subscribe((tab) => {
  console.log('Active tab:', tab);
});

// Listen to URL changes
browser.onUrlChanged.subscribe((url) => {
  console.log('Current URL:', url);
});
```

These examples cover common use cases and demonstrate how to effectively integrate and use the JupyterLab Browser Extension in your workflow.

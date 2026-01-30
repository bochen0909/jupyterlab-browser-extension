import { Widget, BoxLayout } from '@lumino/widgets';

/**
 * BrowserWidget - Main browser widget for displaying web content
 *
 * This widget provides the core browser functionality including URL handling,
 * content display, and navigation controls within JupyterLab.
 */
export class BrowserWidget extends Widget {
  private urlBar!: HTMLElement;
  private iframe!: HTMLIFrameElement;
  private toolbar!: HTMLElement;
  private statusElement!: HTMLElement;
  private loadingIndicator!: HTMLElement;
  private urlHistory: string[] = [];
  private historyIndex: number = -1;

  constructor() {
    super();
    this.addClass('jupyter-browser-widget');
    this._createToolbar();
    this._createURLBar();
    this._createIframe();
    this._createLoadingIndicator();
    this._createLayout();
  }

  /**
   * Create browser toolbar with navigation controls
   */
  private _createToolbar(): void {
    this.toolbar = document.createElement('div');
    this.toolbar.className = 'browser-toolbar';

    const backButton = document.createElement('button');
    backButton.className = 'browser-nav-button';
    backButton.textContent = '← Back';
    backButton.type = 'button';
    backButton.disabled = true;
    backButton.addEventListener('click', () => this.navigateBack());
    this.toolbar.appendChild(backButton);

    const forwardButton = document.createElement('button');
    forwardButton.className = 'browser-nav-button';
    forwardButton.textContent = '→ Forward';
    forwardButton.type = 'button';
    forwardButton.disabled = true;
    forwardButton.addEventListener('click', () => this.navigateForward());
    this.toolbar.appendChild(forwardButton);

    const refreshButton = document.createElement('button');
    refreshButton.className = 'browser-nav-button';
    refreshButton.textContent = '↻ Refresh';
    refreshButton.type = 'button';
    refreshButton.addEventListener('click', () => this.refresh());
    this.toolbar.appendChild(refreshButton);
  }

  /**
   * Create URL input bar
   */
  private _createURLBar(): void {
    this.urlBar = document.createElement('div');
    this.urlBar.className = 'jupyter-url-bar';

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'url-input';
    input.placeholder = 'Enter URL (e.g., https://example.com)';
    input.autocomplete = 'off';

    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        this.navigateTo(input.value);
      }
    });

    input.addEventListener('input', (event) => {
      this._handleURLInput(event.target as HTMLInputElement);
    });

    this.urlBar.appendChild(input);
  }

  /**
   * Handle URL input with autocomplete suggestions
   */
  private _handleURLInput(input: HTMLInputElement): void {
    const value = input.value.toLowerCase();

    // Simple autocomplete based on entered characters
    if (value.length > 0) {
      const suggestions = ['http://', 'https://', 'https://www.', 'http://www.']
        .filter(prefix => value.startsWith(prefix))
        .map(prefix => prefix + value);

      if (suggestions.length > 0) {
        console.log('URL Suggestion:', suggestions[0]);
      }
    }
  }

  /**
   * Create iframe for web content display
   */
  private _createIframe(): void {
    this.iframe = document.createElement('iframe');
    this.iframe.className = 'browser-content';
    this.iframe.setAttribute('loading', 'lazy');
    this.iframe.style.border = 'none';

    // Configure sandbox for security
    this.iframe.setAttribute('sandbox', 'allow-forms allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-presentation allow-downloads');

    // Handle iframe load events
    this.iframe.addEventListener('load', () => {
      this._handleLoadSuccess();
    });

    // Handle iframe error events
    this.iframe.addEventListener('error', () => {
      this._handleLoadError();
    });

    // Handle iframe response error
    this.iframe.addEventListener('error', (event) => {
      console.error('Iframe load error:', event);
      this._handleLoadError();
    });
  }

  /**
   * Create loading indicator overlay
   */
  private _createLoadingIndicator(): void {
    this.loadingIndicator = document.createElement('div');
    this.loadingIndicator.className = 'browser-loading';
    this.loadingIndicator.style.display = 'none';

    const spinner = document.createElement('div');
    spinner.className = 'spinner';
    this.loadingIndicator.appendChild(spinner);
  }

  /**
   * Create main layout for the browser widget
   */
  private _createLayout(): void {
    const layout = new BoxLayout();
    layout.spacing = 4;
    layout.direction = 'top-to-bottom';

    layout.addWidget(new Widget({ node: this.toolbar }));
    layout.addWidget(new Widget({ node: this.urlBar }));
    layout.addWidget(new Widget({ node: this.loadingIndicator }));
    layout.addWidget(new Widget({ node: this.iframe }));

    this.layout = layout;
  }

  /**
   * Load content from a URL
   * @param url The URL to load
   */
  async loadUrl(url: string): Promise<void> {
    try {
      const validatedUrl = this.validateUrl(url);
      if (!validatedUrl) {
        throw new Error('Invalid URL format');
      }

      // Clear previous content
      this.clear();

      this._showLoading();
      this._showStatus('Loading ' + validatedUrl, false);

      // Set iframe source
      this.iframe.src = validatedUrl;

      // Wait for iframe to load
      await new Promise<void>((resolve, reject) => {
        const timeout = setTimeout(() => {
          reject(new Error('Loading timeout'));
        }, 10000); // 10 second timeout

        this.iframe.addEventListener('load', () => {
          clearTimeout(timeout);
          resolve();
        }, { once: true });

        this.iframe.addEventListener('error', (error) => {
          clearTimeout(timeout);
          reject(error);
        }, { once: true });
      });

      this._updateHistoryButtons();
    } catch (error) {
      console.error('Failed to load URL:', error);
      this._showStatus('Error loading URL: ' + error, true);
      throw error;
    }
  }

  /**
   * Navigate to the specified URL
   * @param url The URL to navigate to
   */
  navigateTo(url: string): void {
    const validatedUrl = this.validateUrl(url);
    if (validatedUrl) {
      this._showStatus('Navigating to ' + validatedUrl, false);
      this.loadUrl(validatedUrl);
    } else {
      this._showStatus('Invalid URL format', true);
    }
  }

  /**
   * Navigate back in browser history
   */
  navigateBack(): void {
    const iframe = this.iframe.contentWindow;
    if (iframe && iframe.history && iframe.history.length > 1) {
      iframe.history.back();
      this._showStatus('Navigating back', false);
    }
  }

  /**
   * Navigate forward in browser history
   */
  navigateForward(): void {
    const iframe = this.iframe.contentWindow;
    if (iframe && iframe.history && iframe.history.length > this.historyIndex) {
      iframe.history.forward();
      this._showStatus('Navigating forward', false);
    }
  }

  /**
   * Refresh the current page
   */
  refresh(): void {
    const currentURL = this.iframe.src;
    if (currentURL) {
      this._showLoading();
      this.iframe.src = currentURL;
      this._showStatus('Refreshing page', false);
    }
  }

  /**
   * Validate URL format
   * @param url The URL to validate
   * @returns Validated URL or null if invalid
   */
  private validateUrl(url: string): string | null {
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        return null;
      }

      // Additional validation for common web addresses
      const domains = ['.com', '.org', '.net', '.edu', '.gov', '.io'];
      const hasValidDomain = domains.some(domain => url.includes(domain)) ||
                             url.includes('localhost') ||
                             parsed.hostname === 'localhost';

      if (!hasValidDomain) {
        return null;
      }

      return url;
    } catch {
      return null;
    }
  }

  /**
   * Update URL history
   * @param url The URL to add to history
   */
  private _updateHistory(url: string): void {
    if (this.historyIndex < this.urlHistory.length - 1) {
      this.urlHistory = this.urlHistory.slice(0, this.historyIndex + 1);
    }

    this.urlHistory.push(url);
    this.historyIndex = this.urlHistory.length - 1;
  }

  /**
   * Update navigation button states
   */
  private _updateHistoryButtons(): void {
    const iframe = this.iframe.contentWindow;
    const canGoBack = iframe && iframe.history && iframe.history.length > 1;
    const canGoForward = iframe && iframe.history && iframe.history.length > this.historyIndex;

    const backButton = this.toolbar.querySelector('.browser-nav-button');
    const forwardButton = this.toolbar.querySelectorAll('.browser-nav-button')[1];
    const refreshButton = this.toolbar.querySelectorAll('.browser-nav-button')[2];

    if (backButton) {
      (backButton as HTMLButtonElement).disabled = !canGoBack;
    }
    if (forwardButton) {
      (forwardButton as HTMLButtonElement).disabled = !canGoForward;
    }
  }

  /**
   * Handle iframe load success
   */
  private _handleLoadSuccess(): void {
    this._hideLoading();
    const currentURL = this.iframe.src;
    this._showStatus('Page loaded: ' + (currentURL ? new URL(currentURL).hostname : ''), false);
    this._updateHistoryButtons();
  }

  /**
   * Handle iframe load error
   */
  private _handleLoadError(): void {
    this._hideLoading();
    this._showStatus('Failed to load page', true);
  }

  /**
   * Show loading indicator
   */
  private _showLoading(): void {
    this.loadingIndicator.style.display = 'flex';
  }

  /**
   * Hide loading indicator
   */
  private _hideLoading(): void {
    this.loadingIndicator.style.display = 'none';
  }

  /**
   * Show status message
   * @param message The status message to display
   * @param isError Whether the message indicates an error
   */
  private _showStatus(message: string, isError: boolean): void {
    console.log('Status:', message);
  }

  /**
   * Get the current URL
   * @returns Current URL or empty string
   */
  getCurrentURL(): string {
    return this.iframe.src || '';
  }

  /**
   * Clear the browser content
   */
  clear(): void {
    this.urlHistory = [];
    this.historyIndex = -1;
    this.iframe.src = 'about:blank';
    const backButton = this.toolbar.querySelector('.browser-nav-button');
    const forwardButton = this.toolbar.querySelectorAll('.browser-nav-button')[1];
    if (backButton) {
      (backButton as HTMLButtonElement).disabled = true;
    }
    if (forwardButton) {
      (forwardButton as HTMLButtonElement).disabled = true;
    }
  }
}

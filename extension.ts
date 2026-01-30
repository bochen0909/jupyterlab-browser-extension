/**
 * Browser Extension for JupyterLab
 *
 * This is the main extension entry point that registers the browser component
 * with JupyterLab.
 */

import { BrowserPanel } from './src/browser-panel';
import { ILayoutRestorer, JupyterLab } from '@jupyterlab/application';
import { ICommandPalette, JupyterLabPlugin } from '@jupyterlab/apputils';
import { BrowserWidget } from './src/browser-widget';
import { TabManager } from './src/tab-manager';

export
/**
 * Browser extension
 */
const plugin: JupyterLabPlugin<void> = {
  id: 'jupyterlab-browser-extension:plugin',
  autoStart: true,
  requires: [ILayoutRestorer, ICommandPalette],
  activate: async (
    app: JupyterLab,
    restorer: ILayoutRestorer,
    palette: ICommandPalette
  ) => {
    console.log('JupyterLab Browser extension is activated!');

    // Create tab manager and initialize
    const tabManager = new TabManager();
    tabManager.initialize();

    // Create browser panel
    const browserPanel = new BrowserPanel();
    browserPanel.initializeBrowser();

    // Add browser widget to main area
    app.shell.add(browserPanel, 'main', { rank: 100 });

    // Register browser commands
    const category = 'Browser';
    palette.addItem({ command: 'browser:navigate', category });

    // Save the state of the browser widget
    if (restorer) {
      await restorer.add(browserPanel, 'jupyterlab-browser-extension:main');
    }

    // Provide a way to open the browser from the command palette
    const openBrowser = () => {
      if (app.shell.find(browserPanel.id)) {
        app.shell.activateWidget(browserPanel.id);
      } else {
        app.shell.add(browserPanel, 'main', { rank: 100 });
      }
    };

    return {
      tabManager,
      browserPanel
    };
  }
};

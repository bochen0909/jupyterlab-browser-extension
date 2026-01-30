import {
  JupyterLab,
  ILayoutRestorer,
  JupyterLabPlugin
} from '@jupyterlab/apputils';

import {
  BrowserPanel
} from './browser-panel';
import { IDocumentManager } from '@jupyterlab/docmanager';
import { INotebookModel } from '@jupyterlab/notebook';

/**
 * The browser widget extension.
 */
const plugin: JupyterLabPlugin<void> = {
  id: 'jupyterlab-browser-extension:plugin',
  autoStart: true,
  requires: [IDocumentManager],
  activate: (app: JupyterLab, docManager: IDocumentManager) => {
    console.log('JupyterLab browser extension is activated!');

    // Create a new panel
    const panel = new BrowserPanel();

    // Add the panel to the main area
    app.shell.add(panel, 'main', {
      rank: 1000
    });

    // Handle window resizing
    app.restored.then(() => {
      panel.update();
    });

    // Expose the panel for external access
    (window as any).jupyterlabBrowserPanel = panel;

    // Set up keyboard shortcuts
    app.commands.addCommand('browser:new-tab', {
      label: 'New Browser Tab',
      execute: () => {
        const activeTab = panel.tabManager.getActiveTab();
        if (activeTab) {
          panel.tabManager.createTab(activeTab.url);
          panel._renderTabs();
        } else {
          panel.tabManager.createTab();
          panel._renderTabs();
        }
      }
    });

    app.commands.addCommand('browser:close-tab', {
      label: 'Close Browser Tab',
      execute: () => {
        const activeTab = panel.tabManager.getActiveTab();
        if (activeTab) {
          panel.tabManager.closeTab(activeTab.id);
          panel._renderTabs();
        }
      }
    });

    app.commands.addCommand('browser:reload', {
      label: 'Reload Page',
      execute: () => {
        const activeTab = panel.tabManager.getActiveTab();
        if (activeTab) {
          activeTab.content.refresh();
        }
      }
    });

    // Add keyboard shortcuts
    app.commands.addKeyBinding({
      command: 'browser:new-tab',
      keys: ['Accel T'],
      selector: '.jp-Notebook'
    });

    app.commands.addKeyBinding({
      command: 'browser:close-tab',
      keys: ['Accel W'],
      selector: '.jp-Notebook'
    });

    app.commands.addKeyBinding({
      command: 'browser:reload',
      keys: ['Accel R'],
      selector: '.jp-Notebook'
    });

    console.log('Keyboard shortcuts registered');
  }
};

export default plugin;
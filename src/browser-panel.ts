import { Widget, BoxLayout, BoxPanel } from "@lumino/widgets";
import { BrowserWidget } from "./browser-widget";
import { TabManager, BrowserTab } from "./tab-manager";

/**
 * BrowserPanel - Panel containing the browser widget
 *
 * This provides the container for the browser within JupyterLab's interface.
 */
export class BrowserPanel extends BoxPanel {
  public tabManager: TabManager;

  constructor() {
    super();
    this.addClass("jupyter-browser-panel");
    this.direction = "top-to-bottom";
    this.tabManager = new TabManager();
    this.tabManager.initialize();
    this._initializeTabUI();
  }

  public createNewTab(url: string = ""): void {
    this.tabManager.createTab(url);
    this._renderTabs();
  }

  public closeActiveTab(): void {
    const activeTab = this.tabManager.getActiveTab();
    if (activeTab) {
      this.tabManager.closeTab(activeTab.id);
      if (this.widgets && this.widgets.length > 1) {
        const contentArea = this.widgets[1] as BoxPanel;
        if (contentArea) {
          contentArea.addWidget(activeTab.content);
          this._renderTabs();
        }
      }
    }
  }

  public getCurrentTab(): BrowserTab | null {
    return this.tabManager.getActiveTab();
  }

  private _initializeTabUI(): void {
    // Create tab manager widget
    const tabManagerWidget = new Widget();
    tabManagerWidget.addClass("browser-tab-manager");

    const tabContainer = document.createElement("div");
    tabContainer.className = "tab-container";

    // Add close button
    const closeButton = document.createElement("button");
    closeButton.className = "tab-close-all";
    closeButton.textContent = "×";
    closeButton.type = "button";
    closeButton.title = "Close All Tabs";
    closeButton.addEventListener("click", () =>
      this.tabManager.getAllTabs().forEach((tab) => {
        this.tabManager.closeTab(tab.id);
      })
    );
    tabContainer.appendChild(closeButton);

    // Add new tab button
    const newTabButton = document.createElement("button");
    newTabButton.className = "tab-new-button";
    newTabButton.textContent = "+ New Tab";
    newTabButton.type = "button";
    newTabButton.title = "Create New Tab";
    newTabButton.addEventListener("click", () => {
      this.tabManager.createTab();
      this._renderTabs();
    });
    tabContainer.appendChild(newTabButton);

    tabManagerWidget.node.appendChild(tabContainer);
    this.addWidget(tabManagerWidget);

    // Create main content area with iframe
    const contentArea = new BoxPanel();
    contentArea.addClass("browser-content-area");
    contentArea.direction = "top-to-bottom";

    const activeTab = this.tabManager.getActiveTab();
    if (activeTab) {
      const browserWidget = activeTab.content;
      contentArea.addWidget(browserWidget);
    }

    this.addWidget(contentArea);
  }

  private _renderTabs(): void {
    const tabContainer = this.node.querySelector(".tab-container") as HTMLElement;
    if (!tabContainer) return;

    // Clear existing tabs
    const existingTabs = tabContainer.querySelectorAll(".tab-item");
    existingTabs.forEach((tab) => tab.remove());

    // Add all tabs to UI
    const tabs = this.tabManager.getAllTabs();
    tabs.forEach((tab) => {
      const tabElement = document.createElement("div");
      tabElement.className = `tab-item ${tab.active ? "active" : ""}`;
      tabElement.dataset.tabId = tab.id;

      const tabTitle = document.createElement("span");
      tabTitle.className = "tab-title";
      tabTitle.textContent = tab.title;
      tabElement.appendChild(tabTitle);

      const tabClose = document.createElement("button");
      tabClose.className = "tab-close";
      tabClose.textContent = "×";
      tabClose.type = "button";
      tabClose.title = "Close Tab";
      tabClose.addEventListener("click", (event) => {
        event.stopPropagation();
        this.tabManager.closeTab(tab.id);
      });
      tabElement.appendChild(tabClose);

      tabElement.addEventListener("click", () => {
        this.tabManager.setActiveTab(tab.id);
      });

      tabContainer.insertBefore(tabElement, tabContainer.children[2]);
    });
  }
}

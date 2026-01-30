import { Widget } from "@lumino/widgets";
import { URLBar } from "./url-bar";
import { BrowserWidget } from "./browser-widget";

// Fix BrowserWidget compatibility with Widget
Object.setPrototypeOf(BrowserWidget.prototype, Widget.prototype);

/**
 * Tab interface for managing browser sessions
 */
export interface BrowserTab {
  id: string;
  title: string;
  url: string;
  content: BrowserWidget;
  urlBar: URLBar;
  active: boolean;
}

/**
 * TabManager - Manages multiple browser sessions
 *
 * Handles tab creation, switching, and closing with proper state management.
 */
export class TabManager {
  private tabs: Map<string, BrowserTab> = new Map();
  private activeTabId: string | null = null;
  private readonly STORAGE_KEY = "jupyter-browser-tabs";
  private readonly STORAGE_VERSION_KEY = "jupyter-browser-version";

  /**
   * Create a new tab
   * @param url Initial URL to load
   * @returns The created tab
   */
  createTab(url: string = ""): BrowserTab {
    const tabId = this.generateTabId();
    const title = this.generateTabTitle(tabId);

    const urlBar = new URLBar();
    const content = new BrowserWidget();

    const tab: BrowserTab = {
      id: tabId,
      title,
      url,
      content,
      urlBar,
      active: false,
    };

    this.tabs.set(tabId, tab);
    this.setActiveTab(tabId);

    if (url) {
      tab.content.loadUrl(url);
    }

    this.saveTabs();
    return tab;
  }

  /**
   * Get the currently active tab
   * @returns Active tab or null if no tabs exist
   */
  getActiveTab(): BrowserTab | null {
    if (!this.activeTabId) {
      return null;
    }
    return this.tabs.get(this.activeTabId) || null;
  }

  /**
   * Switch to a specific tab
   * @param tabId The ID of the tab to activate
   */
  setActiveTab(tabId: string): void {
    const tab = this.tabs.get(tabId);
    if (tab) {
      // Set all tabs to inactive first
      this.tabs.forEach((t) => {
        t.active = false;
      });

      this.activeTabId = tabId;
      tab.active = true;
      this.saveTabs();

      // Update UI for all tabs
      this.tabs.forEach((t) => {
        if (t.id === tabId) {
          t.content.addClass("active");
          t.content.removeClass("inactive");
        } else {
          t.content.removeClass("active");
          t.content.addClass("inactive");
        }
      });
    }
  }

  /**
   * Close a tab
   * @param tabId The ID of the tab to close
   */
  closeTab(tabId: string): void {
    const tab = this.tabs.get(tabId);
    if (tab) {
      this.tabs.delete(tabId);
      this.removeTabFromStorage(tabId);

      if (this.activeTabId === tabId) {
        this.activeTabId = null;

        // Switch to another tab if available
        const remainingTabs = Array.from(this.tabs.values());
        if (remainingTabs.length > 0) {
          this.setActiveTab(remainingTabs[0].id);
        }
      }

      this.saveTabs();
    }
  }

  /**
   * Get all tabs
   * @returns Array of all tabs
   */
  getAllTabs(): BrowserTab[] {
    return Array.from(this.tabs.values());
  }

  /**
   * Check if there are any tabs
   * @returns True if tabs exist
   */
  hasTabs(): boolean {
    return this.tabs.size > 0;
  }

  /**
   * Initialize tabs with stored data or create default tab
   */
  initialize(): void {
    if (!this.loadTabs()) {
      // No stored data, create default tab
      this.createTab();
    }
  }

  /**
   * Save tabs to localStorage for persistence
   */
  saveTabs(): void {
    try {
      const tabsData = Array.from(this.tabs.values()).map((tab) => ({
        id: tab.id,
        title: tab.title,
        url: tab.url,
        active: tab.active,
      }));
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(tabsData));
      localStorage.setItem(this.STORAGE_VERSION_KEY, "1");
    } catch (error) {
      console.error("Failed to save tabs:", error);
    }
  }

  /**
   * Load tabs from localStorage
   */
  loadTabs(): boolean {
    try {
      const version = localStorage.getItem(this.STORAGE_VERSION_KEY);
      if (version !== "1") {
        return false;
      }

      const tabsData = localStorage.getItem(this.STORAGE_KEY);
      if (!tabsData) {
        return false;
      }

      const parsedTabs = JSON.parse(tabsData);

      // Clear existing tabs
      this.tabs.clear();

      // Recreate tabs from stored data
      parsedTabs.forEach((tabData: any) => {
        const urlBar = new URLBar();
        const content = new BrowserWidget();

        const tab: BrowserTab = {
          id: tabData.id,
          title: tabData.title,
          url: tabData.url,
          content,
          urlBar,
          active: tabData.active,
        };

        this.tabs.set(tab.id, tab);
        if (tabData.active) {
          this.activeTabId = tab.id;
          tab.active = true;
        } else {
          tab.active = false;
        }

        // Load URL if exists
        if (tab.url) {
          content.loadUrl(tab.url);
        }
      });

      return true;
    } catch (error) {
      console.error("Failed to load tabs:", error);
      return false;
    }
  }

  /**
   * Clear all tab data from localStorage
   */
  clearStoredTabs(): void {
    try {
      localStorage.removeItem(this.STORAGE_KEY);
      localStorage.removeItem(this.STORAGE_VERSION_KEY);
    } catch (error) {
      console.error("Failed to clear stored tabs:", error);
    }
  }

  /**
   * Remove tab from storage
   */
  removeTabFromStorage(tabId: string): void {
    try {
      const tabsData = Array.from(this.tabs.values())
        .filter((tab) => tab.id !== tabId)
        .map((tab) => ({
          id: tab.id,
          title: tab.title,
          url: tab.url,
          active: tab.active,
        }));
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(tabsData));
    } catch (error) {
      console.error("Failed to update storage:", error);
    }
  }

  private generateTabId(): string {
    return `tab-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  private generateTabTitle(tabId: string): string {
    return `Tab ${tabId.split("-")[1] || "0"}`;
  }
}

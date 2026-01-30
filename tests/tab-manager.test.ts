/**
 * Tests for Tab Manager
 */
import { TabManager } from "../src/tab-manager";
import { BrowserWidget } from "../src/browser-widget";
import { URLBar } from "../src/url-bar";

describe("TabManager", () => {
  let tabManager: TabManager;

  beforeEach(() => {
    tabManager = new TabManager();
  });

  afterEach(() => {
    tabManager.clearStoredTabs();
    jest.useRealTimers();
  });

  describe("constructor", () => {
    it("should create a valid TabManager", () => {
      expect(tabManager).toBeDefined();
    });

    it("should initialize with default tab", () => {
      tabManager.initialize();
      expect(tabManager.hasTabs()).toBe(true);
    });
  });

  describe("createTab", () => {
    it("should create a new tab with default URL", () => {
      const tab = tabManager.createTab();
      expect(tab).toBeDefined();
      expect(tab.id).toBeDefined();
      expect(tab.active).toBe(true);
      expect(tabManager.hasTabs()).toBe(true);
    });

    it("should create a new tab with specific URL", () => {
      const tab = tabManager.createTab("https://example.com");
      expect(tab).toBeDefined();
      expect(tab.url).toBe("https://example.com");
    });

    it("should create unique tab IDs", () => {
      const tab1 = tabManager.createTab();
      const tab2 = tabManager.createTab();
      expect(tab1.id).not.toBe(tab2.id);
    });

    it("should load URL in content widget", async () => {
      const mockUrl = "https://test.com";
      const tab = tabManager.createTab(mockUrl);
      // Don't await - just verify the URL is set
      tab.content.loadUrl(mockUrl);
      expect(tab.content.getCurrentURL()).toContain(mockUrl);
    });
  });

  describe("getActiveTab", () => {
    it("should return the active tab", () => {
      tabManager.initialize();
      const tab = tabManager.getActiveTab();
      expect(tab).toBeDefined();
      expect(tab!.active).toBe(true);
    });

    it("should return null when no tabs exist", () => {
      tabManager.getAllTabs().forEach((tab) => tabManager.closeTab(tab.id));
      expect(tabManager.hasTabs()).toBe(false);
      const tab = tabManager.getActiveTab();
      expect(tab).toBeNull();
    });
  });

  describe("setActiveTab", () => {
    it("should switch to specified tab", () => {
      const tab1 = tabManager.createTab("https://example.com");
      const tab2 = tabManager.createTab("https://test.com");

      tabManager.setActiveTab(tab2.id);

      const activeTab = tabManager.getActiveTab();
      expect(activeTab!.id).toBe(tab2.id);
      expect(tab2.active).toBe(true);
      expect(tab1.active).toBe(false);
    });

    it("should handle non-existent tab ID", () => {
      const mockTabId = "non-existent-id";
      expect(() => tabManager.setActiveTab(mockTabId)).not.toThrow();
    });
  });

  describe("closeTab", () => {
    it("should close the specified tab", () => {
      const tab1 = tabManager.createTab();
      const tab2 = tabManager.createTab();
      tabManager.closeTab(tab1.id);
      expect(tabManager.hasTabs()).toBe(true);
      expect(tabManager.getAllTabs().length).toBe(1);
    });

    it("should switch to another tab when closing active tab", () => {
      const tab1 = tabManager.createTab();
      const tab2 = tabManager.createTab();
      tabManager.setActiveTab(tab2.id);
      tabManager.closeTab(tab1.id);

      const activeTab = tabManager.getActiveTab();
      expect(activeTab!.id).toBe(tab2.id);
    });

    it("should remove tab from storage", () => {
      const tab = tabManager.createTab();
      tabManager.closeTab(tab.id);
      tabManager.saveTabs();
      expect(localStorage.getItem(tab.id)).toBeNull();
    });
  });

  describe("getAllTabs", () => {
    it("should return all tabs", () => {
      tabManager.createTab();
      tabManager.createTab();
      const tabs = tabManager.getAllTabs();
      expect(tabs.length).toBe(2);
    });
  });

  describe("hasTabs", () => {
    it("should return true when tabs exist", () => {
      tabManager.createTab();
      expect(tabManager.hasTabs()).toBe(true);
    });

    it("should return false when no tabs exist", () => {
      tabManager.getAllTabs().forEach((tab) => tabManager.closeTab(tab.id));
      expect(tabManager.hasTabs()).toBe(false);
    });
  });

  describe("loadTabs", () => {
    it("should restore tabs from localStorage", () => {
      const tab1 = tabManager.createTab("https://example.com");
      const tab2 = tabManager.createTab("https://test.com");

      const newTabManager = new TabManager();
      newTabManager.loadTabs();
      const tabs = newTabManager.getAllTabs();

      expect(tabs.length).toBe(2);
      expect(tabs[0].url).toBe("https://example.com");
      expect(tabs[1].url).toBe("https://test.com");
    });

    it("should restore active tab", () => {
      const tab = tabManager.createTab();
      tabManager.setActiveTab(tab.id);

      const newTabManager = new TabManager();
      newTabManager.loadTabs();
      const activeTab = newTabManager.getActiveTab();
      expect(activeTab!.id).toBe(tab.id);
    });
  });

  describe("saveTabs", () => {
    it("should save tabs to localStorage", () => {
      const tab = tabManager.createTab();
      tabManager.saveTabs();

      const savedData = localStorage.getItem("jupyter-browser-tabs");
      expect(savedData).toBeDefined();
      const parsedData = JSON.parse(savedData!);
      expect(parsedData).toHaveLength(1);
      expect(parsedData[0].id).toBe(tab.id);
    });
  });

  describe("clearStoredTabs", () => {
    it("should remove all tab data from localStorage", () => {
      tabManager.createTab();
      tabManager.clearStoredTabs();

      expect(localStorage.getItem("jupyter-browser-tabs")).toBeNull();
      expect(localStorage.getItem("jupyter-browser-version")).toBeNull();
    });
  });

  describe("initialize", () => {
    it("should load existing tabs if available", () => {
      const tab = tabManager.createTab();
      const newTabManager = new TabManager();
      newTabManager.initialize();

      expect(newTabManager.hasTabs()).toBe(true);
      expect(newTabManager.getActiveTab()!.id).toBe(tab.id);
    });

    it("should create default tab if no saved tabs exist", () => {
      localStorage.clear();
      const newTabManager = new TabManager();
      newTabManager.initialize();

      expect(newTabManager.hasTabs()).toBe(true);
    });
  });

  describe("tab lifecycle", () => {
    it("should properly manage tab lifecycle", () => {
      const tab1 = tabManager.createTab("https://example.com");
      const tab2 = tabManager.createTab("https://test.com");
      tabManager.setActiveTab(tab2.id);

      tabManager.closeTab(tab1.id);
      expect(tabManager.getAllTabs().length).toBe(1);
      expect(tabManager.getAllTabs()[0].id).toBe(tab2.id);

      tabManager.closeTab(tab2.id);
      expect(tabManager.hasTabs()).toBe(false);
    });
  });
});

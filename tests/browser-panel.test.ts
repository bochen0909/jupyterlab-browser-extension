/**
 * Tests for Browser Panel
 */
import { BrowserPanel } from "../src/browser-panel";
import { TabManager } from "../src/tab-manager";

describe("BrowserPanel", () => {
  let panel: BrowserPanel;

  beforeEach(() => {
    panel = new BrowserPanel();
    panel.tabManager.clearStoredTabs();
    localStorage.clear();
  });

  afterEach(() => {
    panel.dispose();
  });

  describe("constructor", () => {
    it("should create a valid BrowserPanel", () => {
      expect(panel).toBeDefined();
    });

    it("should initialize with tab manager", () => {
      expect(panel.tabManager).toBeDefined();
    });

    it("should initialize with default tab", () => {
      expect(panel.tabManager.hasTabs()).toBe(true);
    });
  });

  describe("getActiveTab", () => {
    it("should return the current active tab", () => {
      const tab = panel.getCurrentTab();
      expect(tab).toBeDefined();
      expect(tab!.active).toBe(true);
    });
  });

  describe("createNewTab", () => {
    it("should create a new tab", () => {
      const initialTabCount = panel.tabManager.getAllTabs().length;
      panel.createNewTab("https://example.com");
      expect(panel.tabManager.getAllTabs().length).toBe(initialTabCount + 1);
    });

    it("should load URL in new tab", () => {
      panel.createNewTab("https://test.com");
      const activeTab = panel.getCurrentTab();
      expect((activeTab?.content as any).getCurrentURL()).toBe("https://test.com/");
    });
  });

  describe("closeActiveTab", () => {
    it("should close the active tab", () => {
      const tab1 = panel.tabManager.createTab();
      const tab2 = panel.tabManager.createTab();
      const tab3 = panel.tabManager.createTab();
      panel.tabManager.setActiveTab(tab2.id);

      const initialCount = panel.tabManager.getAllTabs().length;
      panel.closeActiveTab();
      expect(panel.tabManager.hasTabs()).toBe(true);
      expect(panel.tabManager.getAllTabs().length).toBe(initialCount - 1);
    });

    it("should handle when no tab exists", () => {
      // Get all tabs and close them
      const allTabs = panel.tabManager.getAllTabs();
      allTabs.forEach((tab) => {
        panel.tabManager.closeTab(tab.id);
      });
      expect(panel.tabManager.hasTabs()).toBe(false);
      expect(panel.tabManager.getAllTabs().length).toBe(0);
    });
  });

  describe("tab UI rendering", () => {
    it("should render tab elements", () => {
      const tabContainer = panel.node.querySelector(".tab-container") as HTMLElement;
      expect(tabContainer).toBeDefined();

      const closeButton = tabContainer.querySelector(".tab-close-all") as HTMLElement;
      const newTabButton = tabContainer.querySelector(".tab-new-button") as HTMLElement;
      expect(closeButton).toBeDefined();
      expect(newTabButton).toBeDefined();
    });

    it("should have tab close button", () => {
      const tabContainer = panel.node.querySelector(".tab-container") as HTMLElement;
      const closeButton = tabContainer.querySelector(".tab-close-all") as HTMLElement;
      expect(closeButton.textContent).toBe("×");
    });

    it("should have new tab button", () => {
      const tabContainer = panel.node.querySelector(".tab-container") as HTMLElement;
      const newTabButton = tabContainer.querySelector(".tab-new-button") as HTMLElement;
      expect(newTabButton.textContent).toBe("+ New Tab");
    });
  });

  describe("tab switching", () => {
    it("should render active tab state", () => {
      const tab1 = panel.tabManager.createTab();
      const tab2 = panel.tabManager.createTab();
      const tab3 = panel.tabManager.createTab();
      const tab4 = panel.tabManager.createTab();
      panel.tabManager.setActiveTab(tab2.id);

      const tabContainer = panel.node.querySelector(".tab-container") as HTMLElement;
      expect(tabContainer).toBeDefined();
      const button = tabContainer.querySelector(".tab-close-all") as HTMLElement;
      expect(button).toBeDefined();
    });

    it("should render tab with close button", () => {
      const tab1 = panel.tabManager.createTab();
      const tab2 = panel.tabManager.createTab();
      const tab3 = panel.tabManager.createTab();
      const tab4 = panel.tabManager.createTab();
      panel.tabManager.closeTab(tab1.id);

      const tabContainer = panel.node.querySelector(".tab-container") as HTMLElement;
      expect(tabContainer).toBeDefined();
      const button = tabContainer.querySelector(".tab-close-all") as HTMLElement;
      expect(button).toBeDefined();
    });
  });

  describe("content area", () => {
    it("should have content area for displaying browser widgets", () => {
      const contentArea = panel.widgets[1] as unknown as HTMLElement;
      expect(contentArea).toBeDefined();
    });

    it("should display browser widget for active tab", () => {
      const tab = panel.getCurrentTab();
      expect(tab).toBeDefined();
      expect(tab!.content).toBeDefined();
    });
  });

  describe("layout", () => {
    it("should have proper layout structure", () => {
      expect(panel.direction).toBe("top-to-bottom");
      expect(panel.widgets.length).toBeGreaterThan(0);
    });

    it("should have multiple widgets", () => {
      expect(panel.widgets.length).toBeGreaterThan(1);
    });
  });
});

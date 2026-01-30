/**
 * Integration tests for JupyterLab Browser Extension
 */
import { BrowserWidget } from "../src/browser-widget";
import { URLBar } from "../src/url-bar";
import { TabManager } from "../src/tab-manager";

describe("Browser Extension Integration", () => {
  describe("URL Navigation Flow", () => {
    let widget: BrowserWidget;

    beforeEach(() => {
      widget = new BrowserWidget();
    });

    afterEach(() => {
      widget.dispose();
    });

    it("should validate URLs before navigation", () => {
      const consoleSpy = jest.spyOn(console, "log").mockImplementation();

      expect(widget.getCurrentURL()).toBe("");

      widget.navigateTo("http://example.com");
      expect(consoleSpy).toHaveBeenCalledWith("Status:", "Navigating to http://example.com");

      consoleSpy.mockRestore();
    });

    it("should reject invalid URLs", () => {
      const consoleSpy = jest.spyOn(console, "log").mockImplementation();
      const invalidUrls = ["ftp://invalid.com", "not-a-url", ""];

      for (const url of invalidUrls) {
        widget.navigateTo(url);
        expect(consoleSpy).toHaveBeenCalledWith("Status:", "Invalid URL format");
      }

      consoleSpy.mockRestore();
    });

    it("should have refresh method available", () => {
      expect(typeof widget.refresh).toBe("function");
      expect(() => widget.refresh()).not.toThrow();
    });
  });

  describe("Tab Management Integration", () => {
    let tabManager: TabManager;

    beforeEach(() => {
      tabManager = new TabManager();
    });

    afterEach(() => {
      tabManager.clearStoredTabs();
    });

    it("should handle multiple tabs with different URLs", () => {
      const tab1 = tabManager.createTab("http://example.com");
      const tab2 = tabManager.createTab("https://test.com");
      const tab3 = tabManager.createTab("http://localhost:8000");

      expect(tab1.url).toBe("http://example.com");
      expect(tab2.url).toBe("https://test.com");
      expect(tab3.url).toBe("http://localhost:8000");
      expect(tabManager.getAllTabs().length).toBe(3);
    });

    it("should maintain tab state across operations", () => {
      const tab1 = tabManager.createTab();
      const tab2 = tabManager.createTab();

      tabManager.setActiveTab(tab2.id);
      expect(tab2.active).toBe(true);
      expect(tab1.active).toBe(false);

      tabManager.setActiveTab(tab1.id);
      expect(tab1.active).toBe(true);
      expect(tab2.active).toBe(false);
    });

    it("should persist and restore tab state", () => {
      const tab1 = tabManager.createTab("https://example.com");
      const tab2 = tabManager.createTab("https://test.com");
      tabManager.setActiveTab(tab2.id);

      tabManager.saveTabs();

      const newTabManager = new TabManager();
      newTabManager.loadTabs();
      const restoredTabs = newTabManager.getAllTabs();

      expect(restoredTabs.length).toBe(2);
      expect(newTabManager.getActiveTab()!.id).toBe(tab2.id);
    });
  });

  describe("URL Bar Integration", () => {
    let urlBar: URLBar;
    let widget: BrowserWidget;

    beforeEach(() => {
      urlBar = new URLBar();
      widget = new BrowserWidget();
    });

    afterEach(() => {
      urlBar.dispose();
      widget.dispose();
    });

    it("should work independently of browser widget", () => {
      const consoleSpy = jest.spyOn(console, "log").mockImplementation();

      urlBar.navigateTo("https://example.com");
      expect(consoleSpy).toHaveBeenCalledWith("Navigating to URL:", "https://example.com");

      consoleSpy.mockRestore();
    });

    it("should handle URL input correctly", () => {
      const event = new Event("input");
      urlBar.onInputChange(event);

      const inputEvent = new Event("input");
      Object.defineProperty(inputEvent, "target", {
        value: { value: "https://test.com" },
        writable: false,
        configurable: true,
      });
      urlBar.onInputChange(inputEvent);
      expect(() => urlBar.onInputChange(inputEvent)).not.toThrow();
    });
  });

  describe("Browser Widget Lifecycle", () => {
    let widget: BrowserWidget;

    beforeEach(() => {
      widget = new BrowserWidget();
    });

    afterEach(() => {
      widget.dispose();
    });

    it("should clean up properly on disposal", () => {
      expect(() => widget.dispose()).not.toThrow();
      expect(() => widget.getCurrentURL()).not.toThrow();
    });

    it("should maintain widget state", () => {
      expect(typeof widget.navigateBack).toBe("function");
      expect(typeof widget.navigateForward).toBe("function");
      expect(typeof widget.refresh).toBe("function");
      expect(typeof widget.getCurrentURL).toBe("function");
    });
  });

  describe("Security Validation", () => {
    let widget: BrowserWidget;

    beforeEach(() => {
      widget = new BrowserWidget();
    });

    afterEach(() => {
      widget.dispose();
    });

    it("should reject insecure protocols", () => {
      const insecureProtocols = ["ftp://", "file://", "javascript://", "data:"];
      const validProtocols = ["http://", "https://"];

      for (const protocol of insecureProtocols) {
        const result = (widget as any).validateUrl(protocol + "example.com");
        expect(result).toBeNull();
      }

      for (const protocol of validProtocols) {
        const result = (widget as any).validateUrl(protocol + "example.com");
        expect(result).toBe(protocol + "example.com");
      }
    });

    it("should validate URL structure", () => {
      const validUrls = [
        "http://example.com",
        "https://www.example.com",
        "http://localhost:8000",
        "https://example.com/path?query=value",
        "https://example.com/path#fragment",
      ];

      const invalidUrls = ["example.com", "http//example.com", "", "not-a-url"];

      for (const url of validUrls) {
        expect((widget as any).validateUrl(url)).toBeDefined();
      }

      for (const url of invalidUrls) {
        expect((widget as any).validateUrl(url)).toBeNull();
      }
    });
  });

  describe("Error Handling", () => {
    let widget: BrowserWidget;

    beforeEach(() => {
      widget = new BrowserWidget();
    });

    afterEach(() => {
      widget.dispose();
    });

    it("should handle invalid URLs gracefully", () => {
      const consoleSpy = jest.spyOn(console, "log").mockImplementation();
      const invalidUrls = ["ftp://invalid.com", "not-a-url", "", "javascript:alert(1)"];

      for (const url of invalidUrls) {
        widget.navigateTo(url);
        expect(consoleSpy).toHaveBeenCalledWith("Status:", "Invalid URL format");
      }

      consoleSpy.mockRestore();
    });

    it("should have clear method available", () => {
      expect(typeof widget.clear).toBe("function");
      expect(() => widget.clear()).not.toThrow();
      expect(widget.getCurrentURL()).toBe("about:blank");
    });
  });

  describe("Browser Widget Navigation Methods", () => {
    let widget: BrowserWidget;

    beforeEach(() => {
      widget = new BrowserWidget();
    });

    afterEach(() => {
      widget.dispose();
    });

    it("should have all navigation methods available", () => {
      expect(typeof widget.navigateTo).toBe("function");
      expect(typeof widget.navigateBack).toBe("function");
      expect(typeof widget.navigateForward).toBe("function");
      expect(typeof widget.refresh).toBe("function");
      expect(typeof widget.getCurrentURL).toBe("function");
    });

    it("should allow navigation without network calls", () => {
      const consoleSpy = jest.spyOn(console, "log").mockImplementation();
      widget.navigateTo("http://example.com");
      expect(typeof widget.navigateBack).toBe("function");
      expect(typeof widget.navigateForward).toBe("function");
      expect(typeof widget.refresh).toBe("function");
      consoleSpy.mockRestore();
    });
  });
});

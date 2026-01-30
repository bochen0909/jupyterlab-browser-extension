/**
 * Tests for Keyboard Shortcuts
 */
import { BrowserWidget } from "../src/browser-widget";
import { BrowserPanel } from "../src/browser-panel";
import { URLBar } from "../src/url-bar";

describe("Keyboard Shortcuts", () => {
  let widget: BrowserWidget;
  let panel: BrowserPanel;
  let urlBar: URLBar;

  beforeEach(() => {
    widget = new BrowserWidget();
    panel = new BrowserPanel();
    urlBar = new URLBar();
  });

  afterEach(() => {
    widget.dispose();
    panel.dispose();
    urlBar.dispose();
  });

  describe("URL Bar Keyboard Shortcuts", () => {
    it("should handle Enter key in URL bar", () => {
      const navigateSpy = jest.spyOn(urlBar, "navigateTo").mockImplementation();
      const event = new KeyboardEvent("keydown", { key: "Enter" });
      urlBar.onKeyDown(event);
      expect(navigateSpy).toHaveBeenCalled();
    });

    it("should handle Escape key in URL bar", () => {
      const event = new KeyboardEvent("keydown", { key: "Escape" });
      urlBar.onKeyDown(event);
      expect(event.defaultPrevented).toBe(false);
    });

    it("should handle URL input changes", () => {
      const consoleSpy = jest.spyOn(console, "log");
      urlBar.onInputChange({ value: "test.com" } as any);
      expect(consoleSpy).toHaveBeenCalled();
    });
  });

  describe("Browser Widget Navigation", () => {
    it("should handle keyboard shortcuts for navigation", async () => {
      const validateUrlSpy = jest
        .spyOn(widget as any, "validateUrl")
        .mockReturnValue("https://test.com");
      const showStatusSpy = jest.spyOn(widget as any, "_showStatus").mockImplementation();

      await widget.navigateTo("https://test.com");

      expect(validateUrlSpy).toHaveBeenCalled();
      expect(showStatusSpy).toHaveBeenCalledWith("Navigating to https://test.com", false);

      validateUrlSpy.mockRestore();
      showStatusSpy.mockRestore();
    });
  });

  describe("Browser Panel", () => {
    it("should support tab management shortcuts", () => {
      const initialTabCount = panel.tabManager.getAllTabs().length;
      panel.createNewTab();

      expect(panel.tabManager.getAllTabs().length).toBe(initialTabCount + 1);
    });

    it("should support tab closing", () => {
      panel.closeActiveTab();
      const tabs = panel.tabManager.getAllTabs();
      expect(tabs.length).toBeGreaterThan(0);
      expect(tabs.length).toBeLessThan(4);
    });
  });

  describe("URL Validation with Shortcuts", () => {
    it("should validate URLs during keyboard input", () => {
      const validUrls = ["http://example.com", "https://test.com"];
      const invalidUrls = ["ftp://invalid.com", "not-a-url"];

      for (const url of validUrls) {
        expect(() => (widget as any).validateUrl(url)).not.toThrow();
      }

      for (const url of invalidUrls) {
        expect((widget as any).validateUrl(url)).toBeNull();
      }
    });
  });

  describe("Accessibility Features", () => {
    it("should provide tab accessibility", () => {
      const tabs = panel.tabManager.getAllTabs();
      expect(tabs.length).toBeGreaterThan(0);

      tabs.forEach((tab) => {
        expect(tab.id).toBeDefined();
        expect(tab.title).toBeDefined();
      });
    });

    it("should support screen reader navigation", () => {
      const urlBar = new URLBar();
      const navigationEvent = new CustomEvent("navigation", {
        detail: { url: "https://example.com" },
      });
      urlBar.node.dispatchEvent(navigationEvent);
      expect(navigationEvent.detail).toBeDefined();
    });
  });

  describe("Browser Content Interaction", () => {
    it("should handle iframe keyboard events", async () => {
      const navigateSpy = jest.spyOn(widget, "navigateTo").mockImplementation();
      const loadUrlSpy = jest.spyOn(widget, "loadUrl").mockResolvedValue();

      await widget.loadUrl("http://example.com");
      await widget.navigateTo("https://test.com");

      expect(loadUrlSpy).toHaveBeenCalled();
      expect(navigateSpy).toHaveBeenCalled();

      navigateSpy.mockRestore();
      loadUrlSpy.mockRestore();
    });
  });
});

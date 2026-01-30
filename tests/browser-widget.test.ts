/**
 * Tests for Browser Widget
 */
import { BrowserWidget } from "../src/browser-widget";

describe("BrowserWidget", () => {
  let widget: BrowserWidget;

  beforeEach(() => {
    widget = new BrowserWidget();
  });

  afterEach(() => {
    widget.dispose();
  });

  describe("constructor", () => {
    it("should create a valid widget", () => {
      expect(widget).toBeDefined();
    });

    it("should have the correct CSS class", () => {
      expect(widget.hasClass("jupyter-browser-widget")).toBe(true);
    });
  });

  describe("navigation methods", () => {
    it("should have navigation methods available", () => {
      expect(typeof widget.navigateTo).toBe("function");
      expect(typeof widget.navigateBack).toBe("function");
      expect(typeof widget.navigateForward).toBe("function");
      expect(typeof widget.refresh).toBe("function");
      expect(typeof widget.getCurrentURL).toBe("function");
      expect(typeof widget.clear).toBe("function");
    });
  });

  describe("URL handling", () => {
    it("should handle valid HTTP URLs in navigation", () => {
      const consoleSpy = jest.spyOn(console, "log").mockImplementation();
      widget.navigateTo("http://example.com");
      expect(consoleSpy).toHaveBeenCalled();
      consoleSpy.mockRestore();
    });

    it("should handle valid HTTPS URLs in navigation", () => {
      const consoleSpy = jest.spyOn(console, "log").mockImplementation();
      widget.navigateTo("https://example.com");
      expect(consoleSpy).toHaveBeenCalled();
      consoleSpy.mockRestore();
    });

    it("should validate and reject invalid URLs", () => {
      const consoleSpy = jest.spyOn(console, "log").mockImplementation();
      widget.navigateTo("not-a-valid-url");
      expect(consoleSpy).toHaveBeenCalledWith("Status:", "Invalid URL format");
      consoleSpy.mockRestore();
    });

    it("should have a getCurrentURL method", () => {
      const url = widget.getCurrentURL();
      expect(typeof url).toBe("string");
    });
  });

  describe("refresh functionality", () => {
    it("should have refresh method", () => {
      expect(typeof widget.refresh).toBe("function");
      expect(() => widget.refresh()).not.toThrow();
    });
  });

  describe("content handling", () => {
    it("should have iframe element", () => {
      expect((widget as any).iframe).toBeDefined();
    });

    it("should have toolbar element", () => {
      expect((widget as any).toolbar).toBeDefined();
    });

    it("should have loading indicator", () => {
      expect((widget as any).loadingIndicator).toBeDefined();
    });
  });

  describe("URL validation", () => {
    it("should reject invalid URL formats", () => {
      const invalidUrls = ["ftp://invalid.com", "not-a-url", ""];

      for (const url of invalidUrls) {
        const consoleSpy = jest.spyOn(console, "log").mockImplementation();
        widget.navigateTo(url);
        expect(consoleSpy).toHaveBeenCalledWith("Status:", "Invalid URL format");
        consoleSpy.mockRestore();
      }
    });
  });

  describe("clear functionality", () => {
    it("should clear browser content", () => {
      expect(() => widget.clear()).not.toThrow();
      expect(widget.getCurrentURL()).toBe("about:blank");
    });
  });
});

/**
 * Tests for URL Bar
 */
import { URLBar } from "../src/url-bar";

describe("URLBar", () => {
  let urlBar: URLBar;

  beforeEach(() => {
    urlBar = new URLBar();
  });

  afterEach(() => {
    urlBar.dispose();
  });

  describe("constructor", () => {
    it("should create a valid URLBar", () => {
      expect(urlBar).toBeDefined();
    });

    it("should have the correct CSS class", () => {
      expect(urlBar.hasClass("jupyter-url-bar")).toBe(true);
    });
  });

  describe("navigateTo", () => {
    it("should log navigation to valid URL", () => {
      const consoleSpy = jest.spyOn(console, "log").mockImplementation();
      urlBar.navigateTo("https://example.com");
      expect(consoleSpy).toHaveBeenCalledWith("Navigating to URL:", "https://example.com");
      consoleSpy.mockRestore();
    });

    it("should emit navigation event", () => {
      const eventListener = jest.fn();
      const eventType = "navigation";
      urlBar.node.addEventListener(eventType, eventListener as any);

      urlBar.navigateTo("https://test.com");

      expect(eventListener).toHaveBeenCalled();
      const event = eventListener.mock.calls[0][0];
      expect(event.detail).toEqual({ url: "https://test.com" });
    });
  });

  describe("getURL", () => {
    it("should return empty string when no URL set", () => {
      expect(urlBar.getURL()).toBe("");
    });

    it("should return current URL value", () => {
      urlBar.setURL("https://example.com");
      expect(urlBar.getURL()).toBe("https://example.com");
    });
  });

  describe("setURL", () => {
    it("should set URL value in input field", () => {
      urlBar.setURL("https://example.com");
      expect(urlBar.getURL()).toBe("https://example.com");
    });

    it("should handle empty URL", () => {
      urlBar.setURL("");
      expect(urlBar.getURL()).toBe("");
    });
  });

  describe("onKeyDown", () => {
    it("should trigger navigation on Enter key", () => {
      const navigateSpy = jest.spyOn(urlBar, "navigateTo").mockImplementation();
      urlBar.setURL("https://example.com");

      const event = new KeyboardEvent("keydown", { key: "Enter" });
      urlBar.onKeyDown(event);

      expect(navigateSpy).toHaveBeenCalledWith("https://example.com");
    });

    it("should not trigger navigation on non-Enter keys", () => {
      const navigateSpy = jest.spyOn(urlBar, "navigateTo").mockImplementation();
      urlBar.setURL("https://example.com");

      const event = new KeyboardEvent("keydown", { key: "Escape" });
      urlBar.onKeyDown(event);

      expect(navigateSpy).not.toHaveBeenCalled();
    });
  });

  describe("onInputChange", () => {
    it("should log input change", () => {
      const consoleSpy = jest.spyOn(console, "log").mockImplementation();
      const input = document.createElement("input");
      input.value = "";
      const event = new Event("input");
      Object.defineProperty(event, "target", {
        get: () => input,
        enumerable: true,
      });
      urlBar.onInputChange(event);
      expect(consoleSpy).toHaveBeenCalledWith("URL input changed:", "");
      consoleSpy.mockRestore();
    });
  });
});

import { Widget } from "@lumino/widgets";

/**
 * URLBar - URL input component for browser navigation
 *
 * Provides input field for entering URLs with autocomplete and navigation controls.
 */
export class URLBar extends Widget {
  constructor() {
    super();
    this.addClass("jupyter-url-bar");
    const input = document.createElement("input");
    input.type = "text";
    input.className = "url-input";
    this.node.appendChild(input);
  }

  /**
   * Navigate to the entered URL
   * @param url The URL to navigate to
   */
  navigateTo(url: string): void {
    console.log("Navigating to URL:", url);
    // Emit navigation event (would typically be connected to a parent widget)
    this.emitEvent("navigation", { url });
  }

  /**
   * Emit an event (helper method)
   * @param type Event type
   * @param detail Event detail
   */
  private emitEvent(type: string, detail: any): void {
    const event = new CustomEvent(type, { detail });
    this.node.dispatchEvent(event);
  }

  /**
   * Get the current URL value
   * @returns Current URL string
   */
  getURL(): string {
    const input = this.node.querySelector("input") as HTMLInputElement;
    return input ? input.value : "";
  }

  setURL(url: string): void {
    const input = this.node.querySelector("input") as HTMLInputElement;
    if (input) {
      input.value = url;
    }
  }

  /**
   * Handle keyboard input
   * @param event Keyboard event
   */
  onKeyDown(event: KeyboardEvent): void {
    if (event.key === "Enter") {
      this.navigateTo(this.getURL());
    }
  }

  /**
   * Handle URL input change
   * @param event Input event
   */
  onInputChange(event: Event): void {
    const input = (event as any).target as HTMLInputElement;
    console.log("URL input changed:", input?.value || "");
  }
}

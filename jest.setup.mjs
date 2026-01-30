// Polyfill for DragEvent which is needed for jsdom
const EventEmitter = require("events").EventEmitter;

class DragEvent extends EventEmitter {
  constructor(type, initDict) {
    super(type);
    this.dataTransfer = null;
  }
}

class DataTransfer {
  constructor() {
    this.effectAllowed = "";
    this.dropEffect = "";
    this.files = [];
    this.types = [];
  }
  setData(format, data) {
    this.types.push(format);
    this[format] = data;
  }
  getData(format) {
    return this[format] || "";
  }
  clearData(format) {
    delete this[format];
  }
  setDragImage(image, x, y) {}
  addEventListener() {}
  removeEventListener() {}
  dispatchEvent() {}
}

global.DragEvent = DragEvent;
global.DataTransfer = DataTransfer;

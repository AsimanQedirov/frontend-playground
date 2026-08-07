const fileStream = require("fs");
const path = require("path");

class DBConfigManager {
  static #instance;

  constructor() {
    if (DBConfigManager.#instance) {
      return DBConfigManager.#instance;
    }
    DBConfigManager.#instance = this;
    this.config = {
      db: this.loadData(),
    }
  }

  loadData() {
    try {
     return fileStream.readFileSync(path.join(__dirname, "../db/data.json"), "utf-8");
    } catch (error) {
      console.error("Error reading data file:", error);
      return null;
    }
  }

  getConfig() {
    return this.config;
  }
}

module.exports = DBConfigManager;
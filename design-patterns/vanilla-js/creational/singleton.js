// Configuration for the Singleton pattern in vanilla JavaScript
// Log system for the Singleton pattern
// DB connection pool
// Cache management

class Logger {
  static #instance = null;
  #logs = [];
  constructor() {
    if (Logger.#instance) {
      return Logger.#instance;
    }
    Logger.#instance = this;
  }

  log(entry) {
    const entryLog = `[${new Date().toISOString()}], ${entry}`;
    this.#logs.push(entryLog);
  }

  getLogs() {
    return this.#logs;
  }
}

const log1 = new Logger();
log1.log([
  { id: 1, db: "PostgreSQL" },
  { id: 2, db: "NoSql" },
]);
const log2 = new Logger();

// Javascript Closure example

const ClosureLogger = (function () {
  let instance = null;

  function createInstance() {
    const logs = [];

    return {
      addLogs(message) {
        logs.push(`[${new Date().toISOString()}] , ${message}`);
      },
      getLogs() {
        return logs;
      },
    };
  }

  return {
    getInstance() {
      if (!instance) {
        instance = createInstance();
      }
      return instance;
    },
  };
})();

const closureInstance1 = ClosureLogger.getInstance();

closureInstance1.addLogs([
  { id: 1, db: "PostgreSQL" },
  { id: 2, db: "NoSql" },
]);

const closureInstance2 = ClosureLogger.getInstance();

// Task : 1

class ShoppingCartSingleton {
  static #instance = null;
  static #instanceCount = 0;
  #carts = [];

  constructor() {
    ShoppingCartSingleton.#instanceCount++;
    if (!ShoppingCartSingleton.#instance) {
      ShoppingCartSingleton.#instance = this;
    }

    return ShoppingCartSingleton.#instance;
  }

  addItem(item) {
    this.#carts.push(item);
  }

  removeItem(id) {
    this.#carts = this.#carts.filter((item) => item.id !== id);
  }

  getTotal() {
    return this.#carts;
  }
  getInstance() {
    return ShoppingCartSingleton.#instanceCount;
  }
}

const cart1 = new ShoppingCartSingleton();
cart1.addItem({ id: 1, name: "Apple", price: 1.5 });
cart1.addItem({ id: 2, name: "Banana", price: 0.5 });

const cart2 = new ShoppingCartSingleton();
cart2.addItem({ id: 3, name: "Orange", price: 0.8 });

console.log(cart1.getTotal()); // [{ id: 1, name: "Apple", price: 1.5 }, { id: 2, name: "Banana", price: 0.5 }, { id: 3, name: "Orange", price: 0.8 }]
console.log(cart2.getTotal()); // [{ id: 1, name: "Apple", price: 1.5 }, { id: 2, name: "Banana", price: 0.5 }, { id: 3, name: "Orange", price: 0

// TODO : before doing that learn observer pattern

class Subscriber {
  observers = [];

  subscribe(observer) {
    this.observers.push(observer);
  }
  unsubscribe(observer) {
    this.observers = this.observers.filter((o) => o !== observer);
  }
  emit(data) {
    this.observers.forEach(observer=>observer.update(data))
  }
}

class Displayer{
    constructor(name){
        this.name = name;
    }

    update(data){
        console.log(`${this.name} section is updated , data is : ${JSON.stringify(data)}`);
    }
}

class AppSettingsManager extends Subscriber {
  static #instance = null;
  #settings = {
    theme : "dark",
    lang : "az"
  }

  constructor() {
    super()
    if (!AppSettingsManager.#instance) {
      AppSettingsManager.#instance = this;
    }
    return AppSettingsManager.#instance;
  }

  setTheme(theme) {
    const acceptedThemes = ["dark", "light"];

    if (!acceptedThemes.includes(theme)) {
      throw new Error("This theme doesn't considered!");
    }
    this.#settings = {
      ...this.#settings,
      theme,
    };

    this.emit(this.#settings);
  }

  setLanguage(lang) {
    const acceptedLangs = ["az", "en", "ru"];

    if (typeof lang !== "string" || !acceptedLangs.includes(lang)) {
      throw new Error(
        `Application supported langs: ${acceptedLangs.concat(",")}`,
      );
    }
    this.#settings = {
      ...this.#settings,
      lang,
    };

    this.emit(this.#settings);
  }

  getSettings() {
    return this.#settings;
  }
}

const headerDisplayer = new Displayer("header");
const footerDisplayer = new Displayer("footer")

const header = new AppSettingsManager();
const footer = new AppSettingsManager();

const content = new AppSettingsManager();

footer.subscribe(footerDisplayer);
header.subscribe(headerDisplayer);



content.setTheme("light");







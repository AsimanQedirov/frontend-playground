// Logging Decorator example

class Logger {
  constructor() {
    this.items = [];
  }

  log(item) {
    console.log("Logging...");
    this.items.push(item);
  }
}

class AccountOperationsLogger {
  constructor(logger) {
    this.logger = logger;
  }
  log(item) {
    console.log("Account operation logging...");
    const accItem = {
      ...item,
      timestamp: new Date().toISOString(),
      type: "account-operation",
    };
    this.logger.log(accItem);
  }
}

class EncryptedLogger {
  constructor(logger) {
    this.logger = logger;
  }
  log(item) {
    console.log("Encrypting and logging...");
    const encryptedItem = {
      ...item,
      encrypted: true,
    };
    this.logger.log(encryptedItem);
  }
}

const accountLogger = new AccountOperationsLogger(new Logger());

// HOC example

class UserComponent {
    constructor(user) {
        this.user = user;
    }

    render() {
        console.log(`Rendering user: ${this.user.name}`);
    }
}

class withLogging {
    constructor(component) {
        this.component = component;
    }

    render() {
        console.log("Logging before rendering...");
        this.component.render();
        console.log("Logging after rendering...");
    }
}

const user = { name: "John Doe" };
const userComponent = new UserComponent(user);
const loggedUserComponent = new withLogging(userComponent);

loggedUserComponent.render();
// Task: Payment System

class CardPayment {
  process(amount) {
    // choose card payment option
    console.log(`${amount} purchased from your card!`);
  }
}
class CashPayment {
  process(amount) {
    // choose cash payment option
    console.log(`${amount} purchased from your cash!`);
  }
}
class Crypto {
  process(amount) {
    // choose crypto payment option
    console.log(`${amount} purchased from your crypto wallet!`);
  }
}
class PayPal {
  process(amount) {
    // choose paypal payment option
    console.log(`${amount} purchased from your paypal account!`);
  }
}

class PaymentFactory {
  create() {
    throw new Error("It didn't overrided");
  }
  doPayment(options) {
    console.log("Payment is checking...");
    const payment = this.create();
    payment.process(options.amount);
    console.log("Process saved to history");
  }
}

class CardFactory extends PaymentFactory {
  create() {
    return new CardPayment();
  }
}

class CashFactory extends PaymentFactory {
  create() {
    return new CashPayment();
  }
}

class CryptoFactory extends PaymentFactory {
  create() {
    return new Crypto();
  }
}

class PayPalFactory extends PaymentFactory {
  create() {
    return new PayPal();
  }
}

const cardFactory = new CardFactory();

// cardFactory.doPayment({amount : 42});

const cashFactory = new CashFactory();

// cashFactory.doPayment({amount : 32})

const cryptoFactory = new CryptoFactory();

// cryptoFactory.doPayment({amount : 98})

// ----- UI example -----

class LightButton {
  render() {
    return `<button class="btn-light" style="background:#fff; color:#000;">Click me</button>`;
  }
}

class DarkButton {
  render() {
    return `<button class="btn-dark" style="background:#222; color:#fff;">Click me</button>`;
  }
}

// 1ci növbədə belə edə bilərik

function trigger(theme) {
  if (theme === "light") {
    const lightButton = new LightButton();
    lightButton.render();
  } else {
    const darkButton = new DarkButton();
    darkButton.render();
  }
}

// belə etməkdənsə

class ThemeRender {
  create() {
    throw new Error("This method should override in subclasses!");
  }

  trigger() {
    const button = this.create();
    button.render();
  }
}

class LightButtonFactory extends ThemeRender {
  create() {
    return new LightButton();
  }
}

class DarkButtonFactory extends ThemeRender {
  create() {
    return new DarkButton();
  }
}

function getButtonFactory(theme) {
  if (theme === "light") return new LightButtonFactory();
  return new DarkButtonFactory();
}

// Form element example

class InputField {
  constructor(placeholder) {
    this.type = "text";
    this.placeholder = placeholder ?? "Enter";
  }
  createElement() {
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = this.placeholder;
    return input;
  }
  validate(value) {
    return value.length >= 2 ? null : "It should be at least 2 character";
  }
}
class EmailField {
  constructor(placeholder) {
    this.type = "email";
    this.placeholder = placeholder ?? "Enter email";
  }
  createElement() {
    const input = document.createElement("input");
    input.type = "email";
    input.placeholder = this.placeholder;
    return input;
  }
  validate(value) {
    return /\S+@\S+\.\S+/.test(value) ? null : "Enter correct format";
  }
}
class PasswordField {
  constructor(placeholder) {
    this.type = "email";
    this.placeholder = placeholder ?? "Enter password";
  }
  createElement() {
    const input = document.createElement("input");
    input.type = "password";
    input.placeholder = this.placeholder;
    return input;
  }
  validate(value) {
    return value.length >= 2 ? null : "It should be at least 8 symbol";
  }
}

class FormElementFactory {
  create() {
    throw new Error("It should override");
  }
  build() {
    const field = this.create();
    const element = field.createElement();

    element.classList.add("form-input");

    const errorEl = document.createElement("span");
    errorEl.className = "error-message";

    element.addEventListener("blur", () => {
      const error = inputObj.validate(el.value);
      errorEl.textContent = error || "";
      el.classList.toggle("invalid", !!error);
    });

    element.setAttribute("aria-label", inputObj.type);
    
    return element
  }
}

class InputFieldFactory extends FormElementFactory {
  create() {
    return new InputField();
  }
}

class EmailFieldFactory extends FormElementFactory {
  create() {
    return new EmailField();
  }
}

class PasswordFieldFactory extends FormElementFactory {
  create() {
    return new PasswordField();
  }
}

const inputFactory = new InputFieldFactory();
console.log(inputFactory.build());
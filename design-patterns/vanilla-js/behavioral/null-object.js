// Null Object Pattern Implementation
/**
 * The Null Object pattern provides a default object that implements a given interface
 * but does nothing. This eliminates the need for null checks and simplifies client code.
 */

class ConsoleLogger {
  log(message) {
    console.log(message);
  }
}

class NullLogger {
  log(message) {
    // Do nothing
  }
}

function processOrder(order, logger = new NullLogger()) {
  logger.log(`Processing order: ${JSON.stringify(order)}`);
}

// --------------------------------------

class Cart {
  constructor() {
    this.items = [];
  }
  addItem(item) {
    this.items.push(item);
  }

  getTotal() {
    return this.items.reduce((sum, item) => sum + item.price, 0);
  }

  getItemCount() {
    return this.items.length;
  }
}

class NullCart {

   addItem(){
    console.log('You should login');
   } 

  getTotal() {
    return 0;
  }

  getItemCount() {
    return 0;
  }
}

function getUserCart(user){
    return user.cart ?? new NullCart();
}

function checkout(cart = new NullCart()){
    return cart.getTotal()
}
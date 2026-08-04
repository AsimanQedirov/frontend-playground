function cardPayment(amount){
    console.log(`${amount} purchased from your card!`);
}

function paypalPayment(amount){
    console.log(`${amount} purchased from your paypal account!`);
}

function cryptoPayment(amount){
    console.log(`${amount} purchased from your crypto wallet!`);
}

function cashPayment(amount){
    console.log(`${amount} purchased from your cash!`);
}

class PaymentProcessor{
    constructor(strategy){
        this.strategy = strategy;
    }
    setStrategy(strategy){
        this.strategy = strategy;
    }
    pay(amount){
        this.strategy(amount);
    }
}

const processor = new PaymentProcessor(cardPayment);
processor.pay(100); // 100 purchased from your card!

processor.setStrategy(paypalPayment);
processor.pay(200); // 200 purchased from your paypal account!

processor.setStrategy(cryptoPayment);
processor.pay(300); // 300 purchased from your crypto wallet!

processor.setStrategy(cashPayment);
processor.pay(400); // 400 purchased from your cash!


// most common js usacase examples:


const sortStrategies = {
  byPrice: (a, b) => a.price - b.price,
  byName: (a, b) => a.name.localeCompare(b.name),
  byRating: (a, b) => b.rating - a.rating,
};


function sortProducts(products , strategy){
    return products.sort(strategy);
}

const valideWithEmail = email => /\S+@\S+\.\S+/.test(email);
const valideWithPhone = phone => /^\d{10}$/.test(phone);
const valideNotEmpty = value => value.trim() !== '';
const valideMinLength = min => (value) => value.length >= min


function valideInput(value , strategy){
    return strategy(value);
}

console.log(valideInput("john@example.com", valideWithEmail)); // true
console.log(valideInput("1234567890", valideWithPhone)); // true
console.log(valideInput("hello", valideNotEmpty)); // true
console.log(valideInput("hi", valideMinLength(3))); // false

// Task : TextFormatter

class TextFormatter{
    constructor(strategy){
        this.strategy = strategy;
    }

    setStrategy(strategy){
        this.strategy = strategy
    }
    format(text){
       return this.strategy(text);
    }
}

const upperCase = (text) => text.toUpperCase();
const lowerCase = (text) => text.toLowerCase();

const textFormatter = new TextFormatter(upperCase);
textFormatter.format("Hi everyone")

textFormatter.setStrategy(lowerCase);
textFormatter.format("Hi Everyone")


// Task: GoogleMaps navigation



console.log("Google Maps Navigation Example");

class CalculateMapTracking{
    constructor(strategy){
        this.strategy = strategy;
    }
    
    setStrategy(strategy){
        this.strategy = strategy;
    }

    calculateRoute(start, end){
        this.strategy(start, end);
    }
}

const withWalking = (start, end) => {
    console.log(`Calculating walking route from ${start} to ${end}`);
}

const withDriving = (start, end) => {
    console.log(`Calculating driving route from ${start} to ${end}`);
}

const withBicycling = (start, end) => {
    console.log(`Calculating bicycling route from ${start} to ${end}`);
}

const withTransit = (start, end) => {
    console.log(`Calculating transit route from ${start} to ${end}`);
}

const mapTracking = new CalculateMapTracking(withWalking);
mapTracking.calculateRoute("Point A", "Point B");

mapTracking.setStrategy(withDriving);
mapTracking.calculateRoute("Point A", "Point B");

mapTracking.setStrategy(withBicycling);
mapTracking.calculateRoute("Point A", "Point B");

mapTracking.setStrategy(withTransit);
mapTracking.calculateRoute("Point A", "Point B");


// Task: Online shopping cart checkout

const noDiscount = (total) => total;
const seasonalDiscount = (total) => total > 500 ? total * 0.9 : total; // 10% endirim
const loyaltyDiscount = (customerLevel) => (total) => customerLevel === "gold" ? total * 0.85 : customerLevel === "silver" ? total * 0.9 : total; // 15% endirim

class ShoppingCart {
  constructor(discountStrategy) {
    this.discountStrategy = discountStrategy;
    this.items = [];
  }
  
  addItem(price) {
    this.items.push(price);
  }
  
  getTotal() {
    const total = this.items.reduce((acc , cur) => acc+cur.price, 0);
    return this.discountStrategy(total);
  }
}

const discountStrategy = new ShoppingCart(noDiscount);

discountStrategy.addItem({price : 45 , name : "Book"});

discountStrategy.addItem({price : 100 , name : "Shoes"});

console.log(discountStrategy.getTotal()); // 145

// Form validation library

const rules = [
    { name: "email", validator: valideWithEmail },
    { name: "phone", validator: valideWithPhone },
    { name: "notEmpty", validator: valideNotEmpty },
    { name: "minLength", validator: valideMinLength(3) }
];

function validateField(value , rules){
    const errors = [];
    for(const rule of rules){
        if(!rule.validator(value)){
            errors.push(`${rule.name}`);
        }
    }
    return errors;
}
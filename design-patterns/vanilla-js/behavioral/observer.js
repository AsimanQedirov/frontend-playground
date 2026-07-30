class EventEmitter {
  listeners = {};

  on(event, callback) {
    if (!this.listeners[event]) this.listeners[event] = [];
    this.listeners[event].push(callback);
  }

  emit(event, params) {
    this.listeners[event]?.forEach((callback) => callback(params));
  }
}

class ShoppingCart extends EventEmitter {
  constructor() {
    super();
    this.items = [];
  }

  addItem(item) {
    this.items.push(item);
    this.emit("addItem", this.items);
  }
}
const shoppingCart1 = new ShoppingCart();

shoppingCart1.on("addItem", (items) => {
  console.log(items);
});

shoppingCart1.addItem({ id: 1 });


// OOP base Observer pattern implementation Subject/Observer
 
class Subject{
    constructor(){
        this.observers = [];
    }
    subscribe(observer){
        this.observers.push(observer);
    }
    unsubscribe(observer){
        this.observers = this.observers.filter((o) => o!== observer);
    }
    notify(data){
        this.observers.forEach(observer => observer.update(data));
    }
}

class WeatherStation extends Subject{
    temperature = 0;

    setTemperature(temp){
        this.temperature = temp;
        this.notify(temp);
    }
}

class Display {
    constructor(name){
        this.name = name;
    }
    update(temp){
        console.log(`${this.name} display: temperature is ${temp}`);
    }
}

const phoneDisplay = new Display("Phone");
const station = new WeatherStation();

station.subscribe(phoneDisplay);
// station.setTemperature(25);

// Task : 2 = DOM element




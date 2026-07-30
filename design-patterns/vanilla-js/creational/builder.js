// Builder pattern is a creational design pattern that allows you to create complex objects step by step. It separates the construction of an object from its representation, allowing the same construction process to create different representations. The Builder pattern is particularly useful when an object needs to be created with many optional parameters or when the construction process is complex.

// The Builder pattern typically involves the following components:

// 1. Builder: An interface that defines the methods for creating the parts of a complex object.
// 2. ConcreteBuilder: A class that implements the Builder interface and provides specific implementations for creating the parts of the complex object.
// 3. Director: A class that constructs an object using the Builder interface. It defines the order in which to call the building steps.
// 4. Product: The complex object that is being built.

// Advantages of the Builder pattern include:

// - It provides a clear separation between the construction and representation of an object.
// - It allows for more readable and maintainable code when creating complex objects.
// - It can be used to create different representations of an object using the same construction process.

// Disadvantages of the Builder pattern include:

// - It can introduce additional complexity to the codebase, especially if there are many different builders and products.
// - It may require more classes and interfaces, which can increase the overall size of the codebase.

// Example of the Builder pattern in JavaScript:

class NotificationBuilder {
  constructor(type) {
    this.type = type;
  }
  setMessage(message) {
    this.message = message;
    return this;
  }
  setTitle(title) {
    this.title = title;
    return this;
  }
  setChannel(channel) {
    this.channel = channel;
    return this;
  }
  setPriority(pr) {
    this.priority = pr;
    return this;
  }
  setActions(action) {
    this.action = action;
    return this;
  }
  build() {
    if (!this.title) {
      throw new Error("Title məcburidir");
    }
    if (!this.message) {
      throw new Error("Message məcburidir");
    }
    if (!this.channel) {
      throw new Error("Channel məcburidir");
    }
    if (this.priority < 1 || this.priority > 5) {
      throw new Error("Priority 1-5 aralığında olmalıdır");
    }

    return Object.freeze(this);
  }
}
const notification = new NotificationBuilder("info")
  .setTitle("Attention")
  .setMessage("Deleting this items will never back")
  .setActions("view")
  .setChannel("email")
  .build();

// HTTP Request Builder;
/*
    Plan:
    const request = new RequestBuilder()
    .setUrl("")
    .setMethod("")
    .addHeader("")
    .addHeader("")
    .setBody({...request body...})
    .setTimeout()
    .build
*/

class RequestBuilder {
  constructor() {
    this.method = "GET";
    this.headers = {};
    this.body = null;
    this.timeout = 3000;
  }
  setUrl(url) {
    this.url = url;
    return this;
  }
  setMethod(method) {
    if (
      method !== "POST" &&
      method !== "GET" &&
      method !== "PUT" &&
      method !== "DELETE"
    ) {
      throw new Error("You cannot define other method type!");
    }
    this.method = method;
    return this;
  }
  addHeader(type, value) {
    if (!this.headers) {
      this.headers = {};
    }
    this.headers = { ...this.headers, [type]: value };
    return this;
  }
  setBody(body) {
    this.body = { ...body };
    return this;
  }
  setTimeout(seconds) {
    if (seconds <= 0) {
      throw new Error("Seconds only can be greater than 0");
    }
    this.timeout = seconds;
    return this;
  }

  build() {
    if(!this.url){
        throw new Error("Url is required");
    }
    if(this.method === "GET" && Object.keys(this.body ?? {}).length > 0){
        throw new Error("GET method cannot have body");
    }
    return Object.freeze(this);
  }
}

try {
    new RequestBuilder().setUrl("https://api.test.com").setMethod("GET").build();
} catch (e) {
    console.log(e.message);
}
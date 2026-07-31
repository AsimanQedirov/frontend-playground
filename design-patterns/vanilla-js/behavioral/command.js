// Receiver
class Calculator {
  constructor(value) {
    this.value = value;
  }
  add(valueToAdd) {
    this.value += valueToAdd;
  }
  subtract(valueToSubtract) {
    this.value -= valueToSubtract;
  }
}
// Command

class AddCommand {
  constructor(command) {
    this.command = command;
  }
  execute(valueToAdd) {
    this.command.add(valueToAdd);
  }
}

// Invoker

class Button {
  constructor(command) {
    this.command = command;
  }
  click(valueToAdd) {
    this.command.execute(valueToAdd);
  }
}

// Receiver

class Lamp {
  turnOn() {
    console.log("💡 Lampa yandı");
  }
  turnOff() {
    console.log("💡 Lampa söndü");
  }
}
class Fan {
  turnOn() {
    console.log("🌀 Fan işə düşdü");
  }
  turnOff() {
    console.log("🌀 Fan dayandı");
  }
}

class LampOnCommand {
  constructor(device) {
    this.device = device;
  }
  execute() {
    this.device.turnOn();
  }
  undo() {
    this.device.turnOff();
  }
}
class LampOffdevice {
  constructor(device) {
    this.device = device;
  }
  execute() {
    this.device.turnOff();
  }
  undo() {
    this.device.turnOn();
  }
}
class FanOndevice {
  constructor(device) {
    this.device = device;
  }
  execute() {
    this.device.turnOn();
  }
  undo() {
    this.device.turnOff();
  }
}
class FanOffdevice {
  constructor(device) {
    this.device = device;
  }
  execute() {
    this.device.turnOff();
  }
  undo() {
    this.device.turnOn();
  }
}

class RemoteControl {
  constructor() {
    this.history = [];
    this.remote = {};
  }
  setCommand(slotNumber, command) {
    this.remote[slotNumber] = command;
  }
  pressButton(slotNumber) {
    this.history.push(slotNumber);
    this.remote[slotNumber].execute();
  }
  pressUndo() {
    const lastExecutedButton = this.history.pop();
    this.remote[lastExecutedButton].undo();
  }
}

// Editor

class Editor {
  constructor() {
    this.state = {
      text: "",
    };
  }
  addText(text) {
    this.state.text += text;
  }
  removeText(text) {
    this.state.text = this.state.text.replace(text, "");
  }
  getState() {
    return this.state.text;
  }
}

class TextCommand {
  constructor(editor) {
    this.history = [];
    this.editor = editor;
  }
  execute(text) {
    this.editor.addText(text);
    this.history.push(text);
  }
  undo() {
    const lastText = this.history.pop();
    this.editor.removeText(lastText);
  }
}

class TextButton {
  constructor(command) {
    this.command = command;
  }
  pressButton(text) {
    this.command.execute(text);
  }
  undoButton() {
    this.command.undo();
  }
}

const editor = new Editor();
const textCommand = new TextCommand(editor);
const textButton = new TextButton(textCommand);

textButton.pressButton("Hello, ");
textButton.pressButton("World!");
console.log(editor.getState()); // Output: Hello, World!

textButton.undoButton();
console.log(editor.getState()); // Output: Hello,

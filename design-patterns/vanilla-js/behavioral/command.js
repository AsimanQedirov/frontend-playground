// Receiver
class Calculator{
    constructor(value){
        this.value = value;
    }
    add(valueToAdd){
        this.value += valueToAdd;
    }
    subtract(valueToSubtract){
        this.value += valueToSubtract;
    }
}
// Command

class AddCommand{
    constructor(command){
        this.command = command;
    }
    execute(valueToAdd){
        this.command.add(valueToAdd);
    }
}

class Button{
    constructor(command){
        this.command = command;
    }
    click(valueToAdd){
        this.command.execute(valueToAdd);
    }
}

const CalculatorInstance = new Calculator(0);

const addCommand = new AddCommand(CalculatorInstance);
const addButton = new Button(addCommand);

console.log("Before add command : ", CalculatorInstance.value);

addButton.click(5);

console.log("After add command : ", CalculatorInstance.value);

// Invoker


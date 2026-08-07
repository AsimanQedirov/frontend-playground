const TaskCommand = require("./command");

class CreateTaskCommand extends TaskCommand {

    constructor(taskService){
        super();
        this.taskService = taskService; 
        this.previousState = null;
    }

    execute(taskData){
        this.previousState = taskData;
        return this.taskService.createTask(taskData);
    }
    undo(){
        console.log("Undoing CreateTaskCommand");
    }

}

module.exports = CreateTaskCommand;
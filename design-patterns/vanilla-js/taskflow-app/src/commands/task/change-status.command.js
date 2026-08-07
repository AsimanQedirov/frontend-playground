const TaskCommand = require("./command");

class ChangeStatusCommand extends TaskCommand {
  constructor(taskService,data) {
    super();
    this.taskService = taskService;
    this.previousState = null;
    this.data = data
  }
  execute() {
    const {id ,status} = this.data;
    console.log("this.taskService : " , this.taskService)
    return this.taskService.changeStatus(id, status);
  }
  undo() {}
}

module.exports = ChangeStatusCommand;

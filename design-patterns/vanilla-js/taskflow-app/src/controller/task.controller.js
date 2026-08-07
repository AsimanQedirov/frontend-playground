const DBConfigManager = require("../config/db.config");
const TaskBuilder = require("../models/task.model");
const db = new DBConfigManager().getConfig();

const TaskService = require("../services/task-service");
const CreateTaskCommand = require("../commands/task/create-task.command");
const CommandHistory = require("../commands/task/command-history");
const ChangeStatusCommand = require("../commands/task/change-status.command");
const TaskEventEmitter = require("../events/task.event-emitter");
// ------------------------------

class TaskController {
  static getAllTasks(req, res) {
    try {
      const tasks = JSON.parse(db.db);
      res.json(tasks);
    } catch (error) {
      console.error("Error parsing tasks:", error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  static createTask(req, res) {
    /**
     * Facade design pattern is used here to simplify the creation of a new task.
     * The TaskBuilder class provides a simple interface to set various properties of the task,
     *  while hiding the complexity of the underlying implementation.
     *  This allows for a more readable and maintainable codebase, as the details of how a task is constructed are encapsulated within the TaskBuilder class.
     */

    const { title, assignee, description, priority, dueDate, channels } =
      req.body || {};

    const task = new TaskBuilder(title, assignee)
      .setDescription(description)
      .setPriority(priority)
      .setDueDate(dueDate)
      .setChannels(channels)
      .build();

    try {
      /** define task priority and strategy for notification */
      const taskService = new TaskService();
      const createTaskCommand = new CreateTaskCommand(taskService);
      const commandHistory = new CommandHistory();
      commandHistory.execute(createTaskCommand.execute(task));
      taskService.notify();
      res.status(201).json({ message: "Task created successfully", task });
    } catch (error) {
      console.error("Error creating task:", error);
      res.status(400).json({ message: error.message });
    }
  }

  static changeStatus(req, res) {
    console.log(req.body);
    const { id } = req.params;
    const { status } = req.body;

    const taskService = new TaskService();
    const changeStatusCommand = new ChangeStatusCommand(taskService,{id,status});
    const commandHistory = new CommandHistory();
    const taskEventEmitter = new TaskEventEmitter();
    commandHistory.execute(changeStatusCommand);
    
    taskEventEmitter.emit("task-status-changed" , "created");
    res.status(201).json({ message: "Task status changed successfully" });
  }
}

module.exports = TaskController;

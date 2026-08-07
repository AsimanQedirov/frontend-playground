const fileStream = require("fs");
const path = require("path");
const DBConfigManager = require("../config/db.config");
const NotificationChannelFactory = require("../notifications/notification-channel.factory");
const {
  NotificationStrategy,
} = require("../notifications/strategies/notification.strategies");
const {
  selectStrategy,
} = require("../notifications/strategies/strategy-selector");
const RetryDecorator = require("../decorators/retry.decorator");
const LoggingDecorator = require("../decorators/logging.decorator");

class TaskService {
  constructor() {}

  createTask(task) {
    // Save the task to the database (in-memory for this example)
    const tasks = this.#loadTasks();
    tasks.push(task);
    this.#saveTasks(tasks);
  }

  changeStatus(taskId, status) {
    const tasks = this.#loadTasks();
    const updatedTasks = tasks.map((item) => {
      if (item.id === taskId) {
        item.status = status;
      }
      return item;
    });
    this.#saveTasks(updatedTasks);
  }

  #loadTasks() {
    const dbConfig = new DBConfigManager().getConfig();
    return JSON.parse(dbConfig.db);
  }

  #saveTasks(tasks) {
    fileStream.writeFileSync(
      path.join(__dirname, "../db/data.json"),
      JSON.stringify(tasks, null, 2),
    );
  }

  notify(task) {
    const { priority } = task;

    const strategy = new NotificationStrategy(selectStrategy(priority));
    const notifier = new LoggingDecorator(new RetryDecorator(strategy));

    notifier.execute(task, new NotificationChannelFactory());
  }
}

module.exports = TaskService;

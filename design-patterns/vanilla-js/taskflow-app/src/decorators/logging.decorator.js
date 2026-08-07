class LoggingDecorator{
    constructor(notifier){
        this.notifier = notifier;
    }

    execute(task, factory){
        console.log(`Sending notification for task "${task.title}"...`);
        const result = this.notifier.execute(task, factory);
        console.log('Notification sent.');
        return result;
    }
}

module.exports = LoggingDecorator;
class NotificationStrategy {
    constructor(strategy){
        this.strategy = strategy;
    }
    setStrategy(strategy){
        this.strategy = strategy;
    }

    execute(task, factory){
        this.strategy(task, factory);
    }
}

function urgentNotificationStrategy(task , factory){
    const channels = task.channels;
    if(channels && channels.length > 0){
        channels.forEach(channelType => {
            try {
                factory.createChannel(channelType).notify({ recipient: task.assignee, message: `Urgent task created: ${task.title}` });
            } catch (error) {
                console.error(`Error sending notification via ${channelType}:`, error);
            }
        });
    }
}

function mediumNotificationStrategy(task , factory){
    factory.createChannel('email').notify({ recipient: task.assignee, message: `Medium priority task created: ${task.title}` });
}

function lowNotificationStrategy(task , factory){
    console.log(`Low priority task created: ${task.title}. No notifications sent. Also the task added to batch processing queue for later notifications.`);
}

module.exports = {
    NotificationStrategy,
    urgentNotificationStrategy,
    mediumNotificationStrategy,
    lowNotificationStrategy
}
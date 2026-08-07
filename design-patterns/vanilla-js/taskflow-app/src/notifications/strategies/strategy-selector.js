const { urgentNotificationStrategy , mediumNotificationStrategy , lowNotificationStrategy} = require('./notification.strategies');

const stratefyMap = {
    'urgent': urgentNotificationStrategy,
    'high': urgentNotificationStrategy,
    'medium': mediumNotificationStrategy,
    'low': lowNotificationStrategy
}

function selectStrategy(priority) {
    return stratefyMap[priority] || lowNotificationStrategy;
}

module.exports = {
    selectStrategy
}
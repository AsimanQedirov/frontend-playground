const { smsProviderAdapter , emailProviderAdapter , slackProviderAdapter } = require('./adapters/notification.adapter')


class NotificationChannelFactory {

    static #registry = {
        'slack': slackProviderAdapter,
        'sms': smsProviderAdapter,
        'email': emailProviderAdapter
    }

     createChannel(type){
        const channel = NotificationChannelFactory.#registry[type];
        if (!channel) {
            throw new Error(`Channel not found for type: ${type}`);
        }
        return channel;
    }
}

module.exports = NotificationChannelFactory;
const EmailProvider = require('../channels/email.provider');
const SlackProvider = require('../channels/slack.provider');
const SMSProvider = require('../channels/sms.provider');

class EmailProviderAdapter {
    constructor(emailProvider){
        this.emailProvider = emailProvider;
    }
    notify(options){
        const { recipient, message } = options;
        this.emailProvider.dispatch({ recipient, message });
    }
}

class SlackProviderAdapter{
    constructor(slackProvider){
        this.slackProvider = slackProvider;
    }

    notify(options){
        const { message } = options;
        this.slackProvider.sendSlackNotification(message);
    }
}

class SMSProviderAdapter{
    constructor(smsProvider){
        this.smsProvider = smsProvider;
    }

    notify(options){
        const { to, message } = options;
        this.smsProvider.sendSMS({ to, message });
    }
}

module.exports = {
    emailProviderAdapter: new EmailProviderAdapter(new EmailProvider()),
    slackProviderAdapter: new SlackProviderAdapter(new SlackProvider()),
    smsProviderAdapter: new SMSProviderAdapter(new SMSProvider())
};
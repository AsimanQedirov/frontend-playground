class SlackProvider {
  sendSlackNotification(message) { // Legacy method for backward compatibility
    console.log(`Sending Slack notification: ${message}`);
  }
}

module.exports = SlackProvider;
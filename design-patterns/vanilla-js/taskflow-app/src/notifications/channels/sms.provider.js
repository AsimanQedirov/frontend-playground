class SMSProvider {
  sendMessage(to, message) {
    console.log(`Sending SMS notification to ${to}: ${message}`);
  }
}

module.exports = SMSProvider;
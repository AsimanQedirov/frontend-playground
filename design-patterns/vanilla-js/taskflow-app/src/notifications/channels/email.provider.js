class EmailProvider {
  dispatch({recipient, message}) {
    console.log(`Sending email notification to ${recipient}: ${message}`);
  }
}

module.exports = EmailProvider;
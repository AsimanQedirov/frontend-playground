class RetryDecorator{
    constructor(notifier, attempts){
        this.notifier = notifier;
        this.attempts = attempts || 3;
    }
    execute(task, factory){
        let lastError;
        for (let attempt = 1; attempt <= this.attempts; attempt++) {
            try {
                return this.notifier.execute(task, factory);
            } catch (error) {
                lastError = error;
                console.warn(`Notification attempt ${attempt} failed: ${error.message}`);
            }
        }
        throw lastError;
    }
}
module.exports = RetryDecorator;
class TaskEventEmitter{
    static #instance = null;
    constructor(){
        if(TaskEventEmitter.#instance){
            return TaskEventEmitter.#instance;
        }
        TaskEventEmitter.#instance = this;
        this.listeners = {}
    }
    
    on(event,callback){
        if(!this.listeners[event]){
            this.listeners[event] = []
        }
        this.listeners[event].push(callback);
    }

    emit(event , data){
        this.listeners[event]?.forEach(callback => callback(data));
    }

    off(event, callback){
        if(!this.listeners[event]) return;
        this.listeners[event] = this.listeners[event].filter(cb => cb !== callback);
    }

}

module.exports = TaskEventEmitter
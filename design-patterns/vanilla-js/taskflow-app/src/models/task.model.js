class TaskBuilder {
    constructor(title,assignee){
        this.title = title;
        this.assignee = assignee;
        this.status = "pending";
    }
    setDescription(description){
        this.description = description;
        return this;
    }
    setPriority(priority){
        this.priority = priority;
        return this;
    }
    setDueDate(dueDate){
        this.dueDate = dueDate;
        return this;
    }
    setChannels(channels){
        this.channels = channels;
        return this;
    }
    setStatus(status){
        this.status = status;
        return this;
    }
    build(){
        if(!this.title || !this.assignee){
            throw new Error("Title and Assignee are required");
        }
        return this
    }

}

module.exports = TaskBuilder;
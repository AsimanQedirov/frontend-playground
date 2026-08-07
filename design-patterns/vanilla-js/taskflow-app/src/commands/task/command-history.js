class CommandHistory{

    #history = [];

    execute(command){
        this.#history.push(command);
        command.execute();
    }

    undoLast(){
        const lastCommand = this.#history.pop();
        if(lastCommand){
            lastCommand.undo();
        }
    }

}

module.exports = CommandHistory;
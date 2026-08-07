const express = require('express');
const router = express.Router();

const taskController = require('../controller/task.controller');

router.get('/tasks', taskController.getAllTasks);
router.post('/task/create', taskController.createTask);
router.put('/task/change-status/:id' , taskController.changeStatus)

module.exports = router;

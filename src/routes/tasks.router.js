const express = require('express');
const router = express.Router();
const taskService = require('../services/task.service');
const insightService = require('../services/insight.service');


// POST /tasks
router.post('/', (req, res) => {
const { title, description, priority, due_date, status } = req.body;
if (!title || !due_date || !priority) return res.status(400).json({ error: 'title, due_date and priority are required' });
try {
const created = taskService.createTask({ title, description, priority, due_date, status });
res.status(201).json(created);
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Failed to create task' });
}
});


// GET /tasks
router.get('/', (req, res) => {
const { status, priority, sortByDue } = req.query;
try {
const tasks = taskService.listTasks({ status, priority, sortByDue });
res.json(tasks);
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Failed to list tasks' });
}
});


// PATCH /tasks/:id
router.patch('/:id', (req, res) => {
const { id } = req.params;
const { status, priority } = req.body;
try {
const updated = taskService.updateTask(id, { status, priority });
if (!updated) return res.status(404).json({ error: 'Task not found' });
res.json(updated);
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Failed to update task' });
}
});


// GET /insights
router.get('/../insights', (req, res) => {
// this route is not used; insights handled on /insights in server.js
res.status(404).end();
});


module.exports = router;
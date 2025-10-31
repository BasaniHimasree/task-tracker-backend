const db = require('../../db');


function createTask({ title, description, priority, due_date, status }) {
const stmt = db.prepare(`INSERT INTO tasks (title, description, priority, due_date, status) VALUES (?, ?, ?, ?, ?)`);
const info = stmt.run(title, description || '', priority || 'Medium', due_date, status || 'Open');
return getTaskById(info.lastInsertRowid);
}


function getTaskById(id) {
return db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
}


function buildFilterQuery({ status, priority, sortByDue }) {
const conditions = [];
const params = [];
if (status) {
conditions.push('status = ?');
params.push(status);
}
if (priority) {
conditions.push('priority = ?');
params.push(priority);
}
let sql = 'SELECT * FROM tasks';
if (conditions.length) sql += ' WHERE ' + conditions.join(' AND ');
if (sortByDue === 'asc') sql += ' ORDER BY due_date ASC';
else if (sortByDue === 'desc') sql += ' ORDER BY due_date DESC';
else sql += ' ORDER BY created_at DESC';
return { sql, params };
}


function listTasks(query) {
const { sql, params } = buildFilterQuery(query);
return db.prepare(sql).all(...params);
}


function updateTask(id, { status, priority }) {
const updates = [];
const params = [];
if (status) {
updates.push('status = ?');
params.push(status);
}
if (priority) {
updates.push('priority = ?');
params.push(priority);
}
if (!updates.length) return getTaskById(id);
params.push(id);
const sql = `UPDATE tasks SET ${updates.join(', ')} WHERE id = ?`;
db.prepare(sql).run(...params);
return getTaskById(id);
}


module.exports = { createTask, listTasks, updateTask, getTaskById };
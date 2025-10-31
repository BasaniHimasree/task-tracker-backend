const Database = require('better-sqlite3');
const db = new Database('database.sqlite');

// Ensure the tasks table exists
db.prepare(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    description TEXT,
    status TEXT
  )
`).run();

// ✅ Check if "priority" column exists; if not, add it
const columns = db.prepare(`PRAGMA table_info(tasks);`).all();
const hasPriority = columns.some(col => col.name === 'priority');

if (!hasPriority) {
  console.log('Adding missing "priority" column to tasks table...');
  db.prepare(`ALTER TABLE tasks ADD COLUMN priority TEXT;`).run();
}

console.log('Connected to SQLite database and ensured tasks table exists.');

module.exports = db;

const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./passwords.db", (err) => {

    if (err) {
        console.error(err.message);
    } else {
        console.log("✅ SQLite Database Connected");
    }
});

db.run(`
CREATE TABLE IF NOT EXISTS password_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    password_hash TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
`);

module.exports = db;
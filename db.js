const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.db');

//Crear una tabla "Si es que no existe"
db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS tareas(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            texto TEXT NOT NULL,
            fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `);
});

module.exports = db;
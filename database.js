const sqlite3 = require('sqlite3').verbose();
const path = require('path');
// Crear o conectar a la base de datos
const dbPath = path.join(__dirname, 'tasks.db');
const db = new sqlite3.Database(dbPath);
// Función para inicializar la base de datos
function initializeDatabase() {
return new Promise((resolve, reject) => {
// Crear tabla de usuarios
db.run(`
CREATE TABLE IF NOT EXISTS users (
id INTEGER PRIMARY KEY AUTOINCREMENT,
username TEXT UNIQUE NOT NULL,
password TEXT NOT NULL,
created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
`, (err) => {
        if (err) {
            console.error('Error creando tabla users:', err);
            reject(err);
        return;
        }

        // Crear tabla de tareas

        db.run(`
            CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            title TEXT NOT NULL,
            description TEXT,
            completed BOOLEAN DEFAULT FALSE,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users (id)
            )
`, (err) => {
        if (err) {
            console.error('Error creando tabla tasks:', err);
            reject(err);
        return;
        }
            console.log('Base de datos inicializada correctamente');
            resolve();
            });
        });
    });
}

// Exportar la base de datos y la función de inicialización
module.exports = {
    db,
    initializeDatabase
    };


//¿Qué hace este código?

//  1. Importaciones:
//• require(): Importa módulos (librerías) de Node.js
//• sqlite3: La librería para manejar bases de datos SQLite
//• path: Utilidades para manejar rutas de archivos

//  2. Creación de la base de datos:
//• new sqlite3.Database(): Crea o conecta a una base de datos
//• Si el archivo no existe, lo crea automáticamente

//  3. Tablas:
//• users: Guarda información de usuarios (id, username, password)
//• tasks: Guarda las tareas (id, user_id, title, description, completed)
//• FOREIGN KEY: Conecta las tareas con sus usuarios

//  4. Promesas:
//• Promise: Maneja operaciones que toman tiempo (como crear tablas)
//• resolve/reject: Indica si la operación fue exitosa o falló
const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

// Chemin configurable (utile plus tard avec Docker)
const dbPath = process.env.DB_PATH || path.join(__dirname, '..', 'data', 'creaty.db');
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

const db = new Database(dbPath);
db.pragma('foreign_keys = ON'); // active la relation produit -> artisan

db.exec(`
  CREATE TABLE IF NOT EXISTS artisans (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    city TEXT NOT NULL,
    bio TEXT
  );
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    price REAL NOT NULL,
    artisanId INTEGER,
    imageURL TEXT,
    FOREIGN KEY (artisanId) REFERENCES artisans(id) ON DELETE CASCADE
  );
`);

const productColumns = db.prepare('PRAGMA table_info(products)').all();
if (!productColumns.some(column => column.name === 'imageURL')) {
  db.exec('ALTER TABLE products ADD COLUMN imageURL TEXT');
}

// Données de départ (seulement si la base est vide)
if (db.prepare('SELECT COUNT(*) AS n FROM artisans').get().n === 0) {
  db.prepare('INSERT INTO artisans (name, city, bio) VALUES (?, ?, ?)')
    .run('Atelier Nabeul', 'Nabeul', 'Poterie traditionnelle');
  db.prepare('INSERT INTO products (title, price, artisanId) VALUES (?, ?, ?)')
    .run('Vase en poterie de Nabeul', 45, 1);
}

module.exports = db;
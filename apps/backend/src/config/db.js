const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

const dbPath = process.env.DB_PATH || path.join(__dirname, '../database.sqlite');

async function initializeDb() {
  const db = await open({
    filename: dbPath,
    driver: sqlite3.Database
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS remedies_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER,
      patientName TEXT,
      age INTEGER,
      gender TEXT,
      illness TEXT,
      symptoms TEXT,
      duration INTEGER,
      severity TEXT,
      allergies TEXT,
      notes TEXT,
      remedies JSON,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (userId) REFERENCES users(id)
    );
  `);

  console.log('Database initialized and tables created');
  return db;
}

let dbInstance = null;

async function getDb() {
  if (!dbInstance) {
    dbInstance = await initializeDb();
  }
  return dbInstance;
}

module.exports = { getDb };

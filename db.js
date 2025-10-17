// db.js
const mysql = require('mysql2/promise');

const DB_NAME = 'userdb';

async function initDatabase() {
  try {
    //  Connect to MySQL (no DB selected)
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: 'root', 
      multipleStatements: true
    });

    //  Create database + table if missing
    await connection.query(`
      CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\`;
      USE \`${DB_NAME}\`;
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        age INT NOT NULL,
        gender VARCHAR(10) NOT NULL
      );
    `);

    console.log(` Database "${DB_NAME}" and table "users" are ready`);

    //  Return a new connection bound to that database
    const db = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: 'root',
      database: DB_NAME
    });

    return db;
  } catch (err) {
    console.error(' Error initializing database:', err);
    throw err;
  }
}

module.exports = initDatabase;

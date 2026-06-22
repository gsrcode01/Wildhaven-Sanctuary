const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

const useMysql = process.env.USE_MYSQL === 'true';

let mysqlPool = null;
let sqliteDb = null;

if (useMysql) {
  const mysql = require('mysql2/promise');
  const dbName = process.env.DB_NAME || 'wildlife_sanctuary';
  const dbUser = process.env.DB_USER || 'root';
  const dbPassword = process.env.DB_PASSWORD || '';
  const dbHost = process.env.DB_HOST || '127.0.0.1';
  const dbPort = process.env.DB_PORT || '3306';

  console.log(`Connecting to MySQL Database: ${dbName} at ${dbHost}:${dbPort}`);
  mysqlPool = mysql.createPool({
    host: dbHost,
    port: dbPort,
    user: dbUser,
    password: dbPassword,
    database: dbName,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });
} else {
  // Connect to sqlite database
  const { DatabaseSync } = require('node:sqlite');
  const sqlitePath = process.env.SQLITE_PATH || path.join(__dirname, 'db.sqlite3');
  console.log(`Connecting to SQLite Database at: ${sqlitePath}`);
  sqliteDb = new DatabaseSync(sqlitePath);
}

// Execute a SQL query that retrieves rows (e.g. SELECT)
async function query(sql, params = []) {
  if (useMysql) {
    const [rows] = await mysqlPool.execute(sql, params);
    return rows;
  } else {
    const stmt = sqliteDb.prepare(sql);
    return stmt.all(...params);
  }
}

// Execute a SQL query that modifies database state (e.g. INSERT, UPDATE, DELETE)
async function execute(sql, params = []) {
  if (useMysql) {
    const [result] = await mysqlPool.execute(sql, params);
    return {
      insertId: result.insertId,
      affectedRows: result.affectedRows
    };
  } else {
    const stmt = sqliteDb.prepare(sql);
    const info = stmt.run(...params);
    return {
      insertId: Number(info.lastInsertRowid),
      affectedRows: info.changes
    };
  }
}

// Verify that the required database tables exist or create them if missing
async function sync() {
  const isMysql = useMysql;
  
  const speciesTable = `
    CREATE TABLE IF NOT EXISTS species (
      Species_ID INTEGER PRIMARY KEY ${isMysql ? 'AUTO_INCREMENT' : 'AUTOINCREMENT'},
      Species_Name VARCHAR(200) UNIQUE NOT NULL,
      Category VARCHAR(50) NOT NULL,
      Endangered_Level VARCHAR(50) NOT NULL DEFAULT 'Least Concern'
    );
  `;

  const habitatsTable = `
    CREATE TABLE IF NOT EXISTS habitats (
      Habitat_ID INTEGER PRIMARY KEY ${isMysql ? 'AUTO_INCREMENT' : 'AUTOINCREMENT'},
      Habitat_Type VARCHAR(50) NOT NULL,
      Location VARCHAR(300) NOT NULL,
      Area_Size DECIMAL(10, 2) NOT NULL
    );
  `;

  const animalsTable = `
    CREATE TABLE IF NOT EXISTS animals (
      Animal_ID INTEGER PRIMARY KEY ${isMysql ? 'AUTO_INCREMENT' : 'AUTOINCREMENT'},
      Animal_Name VARCHAR(200) NOT NULL,
      Gender VARCHAR(10) NOT NULL DEFAULT 'Unknown',
      Age INTEGER NOT NULL,
      Health_Status VARCHAR(50) NOT NULL DEFAULT 'Healthy',
      Conservation_Status VARCHAR(50) NOT NULL DEFAULT 'Stable',
      Date_Added DATE NOT NULL,
      Habitat_ID INTEGER NOT NULL,
      Species_ID INTEGER NOT NULL,
      FOREIGN KEY (Habitat_ID) REFERENCES habitats (Habitat_ID),
      FOREIGN KEY (Species_ID) REFERENCES species (Species_ID)
    );
  `;

  const staffTable = `
    CREATE TABLE IF NOT EXISTS staff (
      Staff_ID INTEGER PRIMARY KEY ${isMysql ? 'AUTO_INCREMENT' : 'AUTOINCREMENT'},
      Staff_Name VARCHAR(200) NOT NULL,
      Role VARCHAR(50) NOT NULL,
      Contact_Number VARCHAR(20) NOT NULL,
      Shift_Timing VARCHAR(50) NOT NULL
    );
  `;

  const visitorsTable = `
    CREATE TABLE IF NOT EXISTS visitors (
      Visitor_ID INTEGER PRIMARY KEY ${isMysql ? 'AUTO_INCREMENT' : 'AUTOINCREMENT'},
      Visitor_Name VARCHAR(200) NOT NULL,
      Entry_Date DATE NOT NULL,
      Contact_Number VARCHAR(20) NOT NULL,
      Permit_Number VARCHAR(100) UNIQUE NOT NULL
    );
  `;

  const medicalRecordsTable = `
    CREATE TABLE IF NOT EXISTS medical_records (
      Record_ID INTEGER PRIMARY KEY ${isMysql ? 'AUTO_INCREMENT' : 'AUTOINCREMENT'},
      Disease VARCHAR(300) NOT NULL,
      Treatment TEXT NOT NULL,
      Treatment_Date DATE NOT NULL,
      Veterinarian_Name VARCHAR(200) NOT NULL,
      Animal_ID INTEGER NOT NULL,
      FOREIGN KEY (Animal_ID) REFERENCES animals (Animal_ID)
    );
  `;

  await execute(speciesTable);
  await execute(habitatsTable);
  await execute(animalsTable);
  await execute(staffTable);
  await execute(visitorsTable);
  await execute(medicalRecordsTable);
  
  console.log('Database tables verified and synchronized successfully.');
}

module.exports = {
  query,
  execute,
  sync,
  useMysql
};

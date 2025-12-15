import SQLite from 'react-native-sqlite-storage';

SQLite.enablePromise(true);

const database_name = 'arithmo.db';

export async function getDB() {
  return SQLite.openDatabase({
    name: database_name,
    location: 'default',
  });
}

export async function initDB() {
  const db = await getDB();
  await db.executeSql(
    `CREATE TABLE IF NOT EXISTS history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      expression TEXT,
      result TEXT,
      created_at TEXT
    );`
  );
  return db;
}

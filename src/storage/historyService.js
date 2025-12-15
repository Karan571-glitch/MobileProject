import { initDB } from './historyDB';

export async function saveHistory(expression, result) {
  const db = await initDB();
  await db.executeSql(
    'INSERT INTO history (expression, result, created_at) VALUES (?, ?, datetime("now"))',
    [expression, result]
  );
}

export async function getHistory(limit = 10) {
  const db = await initDB();
  const results = await db.executeSql(
    'SELECT * FROM history ORDER BY id DESC LIMIT ?',
    [limit]
  );

  const rows = results[0].rows;
  const data = [];
  for (let i = 0; i < rows.length; i++) {
    data.push(rows.item(i));
  }
  return data;
}

export async function clearHistory() {
  const db = await initDB();
  await db.executeSql('DELETE FROM history');
}

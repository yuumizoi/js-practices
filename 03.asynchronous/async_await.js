import sqlite3 from "sqlite3";

const db = new sqlite3.Database(":memory:");

const dbRun = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve(this);
    });
  });
};

const dbGet = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

const main = async () => {
  console.log("--- async / await 成功パターン ---");

  await dbRun(
    "CREATE TABLE books (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL UNIQUE)",
  );
  console.log("テーブルを作成しました。");

  const result = await dbRun("INSERT INTO books (title) VALUES (?)", [
    "プロを目指す人のためのRuby入門",
  ]);
  console.log(`レコードを追加しました。ID: ${result.lastID}`);

  const row = await dbGet("SELECT id, title FROM books WHERE id = ?", [
    result.lastID,
  ]);
  console.log(`レコードを取得しました。ID: ${row.id}, タイトル: ${row.title}`);

  await dbRun("DROP TABLE books");
  console.log("テーブルを削除しました。");

  db.close();
};

main();

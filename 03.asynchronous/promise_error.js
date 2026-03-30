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

dbRun(
  "CREATE TABLE books (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL UNIQUE)",
)
  .then(() => {
    return dbRun("INSERT INTO books (title) VALUES (?)", [
      "プロを目指す人のためのRuby入門",
    ]);
  })
  .then(() => {
    return dbRun("INSERT INTO books (title) VALUES (?)", [
      "プロを目指す人のためのRuby入門",
    ]);
  })
  .catch((err) => {
    console.error(`エラーが発生しました（追加）: ${err.message}`);
    return dbGet("SELECT unknown_column FROM books");
  })
  .catch((err) => {
    console.error(`エラーが発生しました（取得）: ${err.message}`);
    return dbRun("DROP TABLE books");
  })
  .then(() => {
    db.close();
  });

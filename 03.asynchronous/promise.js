import sqlite3 from "sqlite3";

const db = new sqlite3.Database(":memory:");

const dbRun = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) {
        reject(err);
      } else {
        resolve(this);
      }
    });
  });
};

const dbGet = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) {
        reject(err);
      } else {
        resolve(row);
      }
    });
  });
};

console.log("--- エラーなしのパターン ---");

dbRun(
  "CREATE TABLE books (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL UNIQUE)",
)
  .then(() => {
    console.log("テーブルを作成しました。");
    return dbRun("INSERT INTO books (title) VALUES (?)", [
      "プロを目指す人のためのRuby入門",
    ]);
  })
  .then((result) => {
    console.log(`レコードを追加しました。ID: ${result.lastID}`);
    return dbGet("SELECT id, title FROM books WHERE id = ?", [result.lastID]);
  })
  .then((row) => {
    console.log(
      `レコードを取得しました。ID: ${row.id}, タイトル: ${row.title}`,
    );
    return dbRun("DROP TABLE books");
  })
  .then(() => {
    console.log("テーブルを削除しました。");
  })
  .catch((err) => {
    console.error(`予期せぬエラー: ${err.message}`);
  })
  .finally(() => {
    db.close();
  });

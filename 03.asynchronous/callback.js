import sqlite3 from "sqlite3";

const db = new sqlite3.Database(":memory:");

db.run(
  "CREATE TABLE books (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL UNIQUE)",
  (err) => {
    if (err) return console.error(err.message);
    console.log("テーブルを作成しました。");

    db.run(
      "INSERT INTO books (title) VALUES (?)",
      ["プロを目指す人のためのRuby入門"],
      function (err) {
        if (err) return console.error(err.message);
        console.log(`レコードを追加しました。ID: ${this.lastID}`);

        db.get(
          "SELECT id, title FROM books WHERE id = ?",
          [this.lastID],
          (err, row) => {
            if (err) return console.error(err.message);
            console.log(
              `レコードを取得しました。ID: ${row.id}, タイトル: ${row.title}`,
            );

            db.run("DROP TABLE books", (err) => {
              if (err) return console.error(err.message);
              console.log("テーブルを削除しました。");

              db.close();
            });
          },
        );
      },
    );
  },
);

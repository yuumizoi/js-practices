import sqlite3 from "sqlite3";

const db = new sqlite3.Database(":memory:");

db.run(
  "CREATE TABLE books (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL UNIQUE)",
  (err) => {
    if (err) return console.error(err.message);

    db.run(
      "INSERT INTO books (title) VALUES (?)",
      ["プロを目指す人のためのRuby入門"],
      () => {
        // 2回目：わざとエラーを発生させる
        db.run(
          "INSERT INTO books (title) VALUES (?)",
          ["プロを目指す人のためのRuby入門"],
          (err) => {
            if (err) {
              console.error(`エラーが発生しました（追加）: ${err.message}`);
            }

            db.get("SELECT unknown_column FROM books", (err) => {
              if (err) {
                console.error(`エラーが発生しました（取得）: ${err.message}`);
              }

              db.run("DROP TABLE books", () => {
                db.close();
              });
            });
          },
        );
      },
    );
  },
);

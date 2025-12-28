const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// 数据库文件路径
const dbPath = path.resolve(process.env.RENDER_DATA_DIR || __dirname, 'game.db');

// 连接数据库
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('数据库连接失败：', err.message);
    } else {
        console.log('数据库连接成功！');
        // 创建成绩表（若不存在）
        createScoreTable();
    }
});

// 创建成绩表
function createScoreTable() {
    const sql = `
        CREATE TABLE IF NOT EXISTS scores (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL,
            score INTEGER NOT NULL,
            create_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `;
    db.run(sql, (err) => {
        if (err) console.error('创建表失败：', err.message);
    });
}

// 数据库操作封装
module.exports = {
    // 新增成绩
    addScore: (username, score, callback) => {
        const sql = 'INSERT INTO scores (username, score) VALUES (?, ?)';
        db.run(sql, [username, score], function(err) {
            callback(err, this.lastID);
        });
    },
    // 查询排行榜（按分数降序，取前20名）
    getRank: (callback) => {
        const sql = 'SELECT username, score FROM scores ORDER BY score DESC LIMIT 20';
        db.all(sql, callback);
    }
};
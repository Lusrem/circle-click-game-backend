const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const port = process.env.PORT || 3000; // 优先用Render分配的端口，本地仍用3000

// 中间件
app.use(cors()); // 解决跨域
app.use(express.json()); // 解析JSON请求

// 接口1：上传成绩
app.post('/api/score', (req, res) => {
    const { username, score } = req.body;
    // 验证参数
    if (!username || score === undefined || score < 0) {
        return res.json({
            success: false,
            message: '参数错误'
        });
    }
    // 存入数据库
    db.addScore(username, score, (err) => {
        if (err) {
            res.json({
                success: false,
                message: '存储失败'
            });
        } else {
            res.json({
                success: true,
                message: '上传成功'
            });
        }
    });
});

// 接口2：获取排行榜
app.get('/api/rank', (req, res) => {
    db.getRank((err, ranks) => {
        if (err) {
            res.json({
                success: false,
                message: '查询失败'
            });
        } else {
            res.json({
                success: true,
                ranks: ranks
            });
        }
    });
});

// 启动服务器
app.listen(port, () => {
    console.log(`后端服务器启动成功！地址：http://localhost:${port}`);
});
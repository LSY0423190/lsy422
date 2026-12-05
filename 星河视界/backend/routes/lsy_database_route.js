// 姓名：刘思媛 | 学号：24002120422 |
// 时间：2026-11-20 | 大模型：DeepSeek-V4.1-Flash
// 说明：数据库相关路由

const express = require('express');
const lsyDatabaseController = require('../controllers/lsy_database_controller');

const lsyRouter = express.Router();

// 获取默认用户名、密码（来源 backend/.env）
lsyRouter.get('/lsy/database/config', lsyDatabaseController.getDefaultConfig);

// 测试数据库连接
lsyRouter.post('/lsy/database/connect', lsyDatabaseController.connectDatabase);

module.exports = lsyRouter;

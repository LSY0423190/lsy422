// 姓名：刘思媛 | 学号：24002120422 |
// 时间：2026-11-20 | 大模型：DeepSeek-V4.1-Flash
// 说明：新闻相关路由

const express = require('express');
const lsyNewsController = require('../controllers/lsy_news_controller');

const lsyRouter = express.Router();

// 获取全部新闻，按发布时间倒序
lsyRouter.get('/news', lsyNewsController.getNewsList);

module.exports = lsyRouter;

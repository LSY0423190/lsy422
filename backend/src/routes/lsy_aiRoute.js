/*
 * 姓名：【刘思媛】 | 学号：【24002120422】 | 时间：2026-12-09 | 大模型：Claude
 * 作用：AI 客服路由
 */
const express = require('express');
const lsy_router = express.Router();
const lsy_aiController = require('../controllers/lsy_aiController');

lsy_router.post('/ai/chat', lsy_aiController.lsy_chat);

module.exports = lsy_router;

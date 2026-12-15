/*
 * 姓名：【刘思媛】 | 学号：【24002120422】 | 时间：2026-12-09 | 大模型：Claude
 * 作用：健康检查路由
 */
const express = require('express');
const lsy_router = express.Router();
const lsy_healthController = require('../controllers/lsy_healthController');

lsy_router.get('/health', lsy_healthController.lsy_getHealth);

module.exports = lsy_router;

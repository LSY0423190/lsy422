/*
 * 姓名：【刘思媛】 | 学号：【24002120422】 | 时间：2026-12-09 | 大模型：Claude
 * 作用：用户注册/登录路由
 */
const express = require('express');
const lsy_router = express.Router();
const lsy_userController = require('../controllers/lsy_userController');

lsy_router.post('/user/register', lsy_userController.lsy_register);
lsy_router.post('/user/login', lsy_userController.lsy_login);
lsy_router.post('/user/wechatLogin', lsy_userController.lsy_wechatLogin);

module.exports = lsy_router;

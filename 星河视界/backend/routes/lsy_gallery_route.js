// 姓名：刘思媛 | 学号：24002120422 |
// 时间：2026-11-20 | 大模型：DeepSeek-V4.1-Flash
// 说明：图文相关路由

const express = require('express');
const lsyGalleryController = require('../controllers/lsy_gallery_controller');

const lsyRouter = express.Router();

// 获取全部图文数据
lsyRouter.get('/gallery', lsyGalleryController.getGalleryList);

module.exports = lsyRouter;

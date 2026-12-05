// 姓名：刘思媛 | 学号：24002120422 |
// 时间：2026-11-20 | 大模型：DeepSeek-V4.1-Flash
// 说明：路由层，统一以 /api 为前缀注册接口

const express = require('express');
const lsyProjectController = require('../controllers/lsy_project_controller');

const lsyRouter = express.Router();

// 健康检查
lsyRouter.get('/lsy/health', lsyProjectController.getHealth);

// 项目基本信息
lsyRouter.get('/lsy/project/info', lsyProjectController.getProjectInfo);

module.exports = lsyRouter;

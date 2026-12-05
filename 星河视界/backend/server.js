// 姓名：刘思媛 | 学号：24002120422 |
// 时间：2026-11-20 | 大模型：DeepSeek-V4.1-Flash
// 说明：项目入口文件，负责装配 Express 应用、静态托管与路由

require('dotenv').config();

const path = require('path');
const express = require('express');
const cors = require('cors');

const lsyProjectRouter = require('./routes/lsy_project_route');
const lsyDatabaseRouter = require('./routes/lsy_database_route');
const lsyNewsRouter = require('./routes/lsy_news_route');
const lsyGalleryRouter = require('./routes/lsy_gallery_route');

const lsyApp = express();
const lsyPort = 8422;

// 课程作业：开放全部跨域访问
lsyApp.use(cors());

// 解析请求体
lsyApp.use(express.json());
lsyApp.use(express.urlencoded({ extended: true }));

// 托管 frontend 静态资源目录
lsyApp.use(express.static(path.join(__dirname, '..', 'frontend')));

// 所有业务接口统一挂在 /api 前缀下
lsyApp.use('/api', lsyProjectRouter);
lsyApp.use('/api', lsyDatabaseRouter);
lsyApp.use('/api', lsyNewsRouter);
lsyApp.use('/api', lsyGalleryRouter);

// 404 处理
lsyApp.use((lsyReq, lsyRes) => {
  lsyRes.status(404).json({ code: 404, msg: '接口不存在', data: null });
});

// 统一错误处理
lsyApp.use((lsyErr, lsyReq, lsyRes, lsyNext) => {
  console.error('[lsy] 服务器异常：', lsyErr);
  lsyRes.status(500).json({ code: 500, msg: '服务器内部错误', data: null });
});

lsyApp.listen(lsyPort, () => {
  console.log(`[lsy] 服务已启动：http://localhost:${lsyPort}`);
  console.log(`[lsy] 前端首页：http://localhost:${lsyPort}/index.html`);
});

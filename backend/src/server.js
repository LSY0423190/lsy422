/*
 * 姓名：【刘思媛】 | 学号：【24002120422】 | 时间：2026-12-09 | 大模型：Claude
 * 作用：Express 服务入口，加载环境变量、cors、静态资源与 /api 路由
 */
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const lsy_app = express();
const lsy_port = process.env.PORT || 8422;

// 解析 JSON 请求体
lsy_app.use(express.json());

// 课程作业专用：开放全部跨域访问
lsy_app.use(cors());

// 托管前端静态资源目录
lsy_app.use(express.static(path.join(__dirname, '../../frontend')));

// 统一挂载 /api 前缀的业务路由
lsy_app.use('/api', require('./routes/lsy_healthRoute'));
lsy_app.use('/api', require('./routes/lsy_userRoute'));
lsy_app.use('/api', require('./routes/lsy_aiRoute'));
lsy_app.use('/api', require('./routes/lsy_contentRoute'));

lsy_app.listen(lsy_port, () => {
  console.log(`[lsy] 后端服务已启动：http://127.0.0.1:${lsy_port}`);
});

// ============================================================
// server.js：Express 中间层入口（端口 8325，学号后三位）
// 姓名：刘思媛 | 学号：24002120422 | 2026-12-08 | Kimi-K3
// 职责：.env 配置加载 / 跨域 / 静态托管前端 / /api 路由挂载 / 请求日志
// ============================================================
require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8325;

app.use(cors()); // 允许所有来源（实验环境要求）
app.use(express.json({ limit: '100kb' }));

// 请求日志：打印每个 /api 请求体，便于取证与调试
app.use('/api', (req, res, next) => {
  console.log(`[${new Date().toLocaleString()}] ${req.method} ${req.url}`);
  next();
});

// 挂载 AI 路由
app.use('/api/ai', require('./ai'));

// 静态托管前端页面（frontend 目录）
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// 兜底统一 404（仅对 /api）
app.use('/api', (req, res) => {
  res.json({ code: 4040, msg: '接口不存在：' + req.method + ' ' + req.path, data: null });
});

app.listen(PORT, () => {
  console.log('========================================');
  console.log(' 豆瓣书影音 AI 客服服务已启动');
  console.log(' 本地访问： http://localhost:' + PORT + '/');
  console.log(' 健康检查： http://localhost:' + PORT + '/api/ai/health');
  console.log(' 模型： ' + (process.env.LLM_MODEL || '未配置'));
  console.log(' Key： ' + (process.env.LLM_API_KEY ? '已配置' : '未配置（将使用本地兜底回复）'));
  console.log('========================================');
});

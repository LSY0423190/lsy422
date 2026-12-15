/*
 * 姓名：【刘思媛】 | 学号：【24002120422】 | 时间：2026-12-09 | 大模型：Claude
 * 作用：健康检查控制器，用于验证后端服务与数据库连通性
 */
const lsy_pool = require('../config/lsy_db');

/**
 * GET /api/health
 * 返回后端服务状态与数据库连通性
 */
exports.lsy_getHealth = async (req, res) => {
  try {
    const [lsy_rows] = await lsy_pool.query('SELECT 1 AS lsy_ok');
    res.json({
      code: 0,
      msg: '服务正常',
      data: {
        service: 'lsy-sanji-backend',
        port: process.env.PORT,
        dbConnected: lsy_rows[0].lsy_ok === 1
      }
    });
  } catch (lsy_err) {
    res.json({
      code: 1001,
      msg: '数据库连接失败：' + lsy_err.message,
      data: null
    });
  }
};

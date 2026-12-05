// 姓名：刘思媛 | 学号：24002120422 |
// 时间：2026-11-20 | 大模型：DeepSeek-V4.1-Flash
// 说明：MySQL 连接池配置，凭据全部来源于 backend/.env

const lsyMysql = require('mysql2/promise');

const lsyPool = lsyMysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  charset: 'utf8mb4'
});

// 供启动自检或调试使用：测试数据库是否连通
async function lsyTestConnection() {
  const lsyConn = await lsyPool.getConnection();
  try {
    await lsyConn.query('SELECT 1');
    return true;
  } finally {
    lsyConn.release();
  }
}

module.exports = { lsyPool, lsyTestConnection };

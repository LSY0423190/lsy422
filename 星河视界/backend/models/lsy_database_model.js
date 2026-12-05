// 姓名：刘思媛 | 学号：24002120422 |
// 时间：2026-11-20 | 大模型：DeepSeek-V4.1-Flash
// 说明：模型层，封装 MySQL 连接测试与默认连接参数

const lsyMysql = require('mysql2/promise');

// 读取 .env 中的默认连接参数（凭据不写死在代码与页面中）
function lsyGetDefaultConfig() {
  return {
    lsyDbUser: process.env.DB_USER || '',
    lsyDbPassword: process.env.DB_PASSWORD || '',
    lsyDbHost: process.env.DB_HOST || 'localhost',
    lsyDbPort: Number(process.env.DB_PORT) || 3306
  };
}

// 使用传入的用户名、密码测试数据库连接，返回连接信息
async function lsyConnectDatabase(lsyDbUser, lsyDbPassword) {
  const lsyStartTime = Date.now();

  const lsyConnection = await lsyMysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    user: lsyDbUser,
    password: lsyDbPassword,
    connectTimeout: 5000
  });

  try {
    const [lsyRows] = await lsyConnection.query('SELECT VERSION() AS lsyVersion');

    return {
      lsyHost: process.env.DB_HOST,
      lsyPort: Number(process.env.DB_PORT) || 3306,
      lsyUser: lsyDbUser,
      lsyVersion: lsyRows[0].lsyVersion,
      lsyCost: Date.now() - lsyStartTime
    };
  } finally {
    await lsyConnection.end();
  }
}

module.exports = {
  getDefaultConfig: lsyGetDefaultConfig,
  connectDatabase: lsyConnectDatabase
};

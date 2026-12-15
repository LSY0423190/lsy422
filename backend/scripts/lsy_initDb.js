/*
 * 姓名：【刘思媛】 | 学号：【24002120422】 | 时间：2026-12-09 | 大模型：Claude
 * 作用：一次性初始化数据库 + 用户表 + 测试数据（仅执行一次）
 */
require('dotenv').config();
const mysql = require('mysql2/promise');

(async () => {
  const lsy_conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
  });

  // 1) 建库
  await lsy_conn.query(
    'CREATE DATABASE IF NOT EXISTS lsy_sanji_project DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci'
  );
  await lsy_conn.query('USE lsy_sanji_project');

  // 2) 建用户表
  await lsy_conn.query(`
    CREATE TABLE IF NOT EXISTS lsy_user (
      lsy_id INT AUTO_INCREMENT PRIMARY KEY,
      lsy_username VARCHAR(50) NOT NULL UNIQUE,
      lsy_password VARCHAR(100) NOT NULL,
      lsy_phone VARCHAR(20) DEFAULT NULL,
      lsy_nickname VARCHAR(50) DEFAULT NULL,
      lsy_wechat_openid VARCHAR(64) DEFAULT NULL,
      lsy_role VARCHAR(20) DEFAULT 'user',
      lsy_create_time DATETIME DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  `);

  // 3) 清空旧测试数据后插入 8 条
  await lsy_conn.query('DELETE FROM lsy_user');
  const lsy_seed = [
    ['lsy_admin',   'e10adc3949ba59abbe56e057f20f883e', '13800000001', '管理员小豆',  null,                  'admin'],
    ['lsy_zhangwei','e10adc3949ba59abbe56e057f20f883e', '13800000002', '张伟',        null,                  'user'],
    ['lsy_lina',    'e10adc3949ba59abbe56e057f20f883e', '13800000003', '李娜',        'wx_openid_003',       'user'],
    ['lsy_wangfang','e10adc3949ba59abbe56e057f20f883e', '13800000004', '王芳',        null,                  'user'],
    ['lsy_liuyang', 'e10adc3949ba59abbe56e057f20f883e', '13800000005', '刘洋',        'wx_openid_005',       'user'],
    ['lsy_chenjing','e10adc3949ba59abbe56e057f20f883e', '13800000006', '陈静',        null,                  'user'],
    ['lsy_zhaolei', 'e10adc3949ba59abbe56e057f20f883e', '13800000007', '赵磊',        null,                  'user'],
    ['lsy_sunmeng', 'e10adc3949ba59abbe56e057f20f883e', '13800000008', '孙萌',        'wx_openid_008',       'user']
  ];
  await lsy_conn.query(
    'INSERT INTO lsy_user (lsy_username, lsy_password, lsy_phone, lsy_nickname, lsy_wechat_openid, lsy_role) VALUES ?',
    [lsy_seed]
  );

  console.log('[lsy] 数据库与 lsy_user 表初始化完成，已插入 8 条测试数据');
  await lsy_conn.end();
})().catch((e) => {
  console.error('[lsy] 初始化失败：', e.message);
  process.exit(1);
});

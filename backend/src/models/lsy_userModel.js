/*
 * 姓名：【刘思媛】 | 学号：【24002120422】 | 时间：2026-12-09 | 大模型：Claude
 * 作用：用户数据访问层
 */
const lsy_pool = require('../config/lsy_db');

// 按用户名查询
exports.lsy_findByUsername = async (lsy_username) => {
  const [lsy_rows] = await lsy_pool.query('SELECT * FROM lsy_user WHERE lsy_username = ?', [lsy_username]);
  return lsy_rows[0] || null;
};

// 按微信 openid 查询
exports.lsy_findByOpenid = async (lsy_openid) => {
  const [lsy_rows] = await lsy_pool.query('SELECT * FROM lsy_user WHERE lsy_wechat_openid = ?', [lsy_openid]);
  return lsy_rows[0] || null;
};

// 按手机号查询
exports.lsy_findByPhone = async (lsy_phone) => {
  const [lsy_rows] = await lsy_pool.query('SELECT * FROM lsy_user WHERE lsy_phone = ?', [lsy_phone]);
  return lsy_rows[0] || null;
};

// 新增用户（注册）
exports.lsy_createUser = async (lsy_user) => {
  const [lsy_result] = await lsy_pool.query(
    'INSERT INTO lsy_user (lsy_username, lsy_password, lsy_phone, lsy_nickname, lsy_wechat_openid) VALUES (?, ?, ?, ?, ?)',
    [lsy_user.username, lsy_user.password, lsy_user.phone || null, lsy_user.nickname || null, lsy_user.openid || null]
  );
  return lsy_result.insertId;
};

// 为已有微信用户绑定手机号（新手机号自动注册场景）
exports.lsy_bindPhone = async (lsy_id, lsy_phone) => {
  await lsy_pool.query('UPDATE lsy_user SET lsy_phone = ? WHERE lsy_id = ?', [lsy_phone, lsy_id]);
};

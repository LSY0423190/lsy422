/*
 * 姓名：【刘思媛】 | 学号：【24002120422】 | 时间：2026-12-09 | 大模型：Claude
 * 作用：用户注册 / 登录控制器
 */
const crypto = require('crypto');
const lsy_userModel = require('../models/lsy_userModel');

// 简易 token 生成（课程作业，非生产级）
function lsy_makeToken(lsy_userId) {
  return crypto.createHash('md5').update(lsy_userId + '_' + Date.now()).digest('hex');
}

// 密码 md5 加密存储
function lsy_hashPwd(lsy_pwd) {
  return crypto.createHash('md5').update(lsy_pwd).digest('hex');
}

/**
 * POST /api/user/register
 * 账号密码注册（含手机号自动注册场景）
 * body: { username, password, phone?, nickname? }
 */
exports.lsy_register = async (req, res) => {
  const { username, password, phone, nickname } = req.body || {};

  if (!username || !password) {
    return res.json({ code: 1001, msg: '用户名和密码不能为空', data: null });
  }
  if (password.length < 6) {
    return res.json({ code: 1002, msg: '密码长度至少 6 位', data: null });
  }
  if (phone && !/^1\d{10}$/.test(phone)) {
    return res.json({ code: 1003, msg: '手机号格式不正确', data: null });
  }

  const lsy_exist = await lsy_userModel.lsy_findByUsername(username);
  if (lsy_exist) {
    return res.json({ code: 1004, msg: '用户名已被注册', data: null });
  }

  const lsy_newId = await lsy_userModel.lsy_createUser({
    username,
    password: lsy_hashPwd(password),
    phone: phone || null,
    nickname: nickname || username
  });

  res.json({
    code: 0,
    msg: '注册成功',
    data: { id: lsy_newId, username, nickname: nickname || username, token: lsy_makeToken(lsy_newId) }
  });
};

/**
 * POST /api/user/login
 * 账号密码登录
 * body: { username, password }
 */
exports.lsy_login = async (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.json({ code: 1001, msg: '用户名和密码不能为空', data: null });
  }

  const lsy_user = await lsy_userModel.lsy_findByUsername(username);
  if (!lsy_user || lsy_user.lsy_password !== lsy_hashPwd(password)) {
    return res.json({ code: 1005, msg: '用户名或密码错误', data: null });
  }

  res.json({
    code: 0,
    msg: '登录成功',
    data: {
      id: lsy_user.lsy_id,
      username: lsy_user.lsy_username,
      nickname: lsy_user.lsy_nickname,
      phone: lsy_user.lsy_phone,
      token: lsy_makeToken(lsy_user.lsy_id)
    }
  });
};

/**
 * POST /api/user/wechatLogin
 * 微信登录：openid 已存在则直接登录；不存在则按"新手机号自动注册"流程，
 * 若同时带 phone 参数则绑定手机号并自动注册新账号
 * body: { openid, phone? }
 */
exports.lsy_wechatLogin = async (req, res) => {
  const { openid, phone } = req.body || {};
  if (!openid) {
    return res.json({ code: 1001, msg: '缺少微信 openid', data: null });
  }

  let lsy_user = await lsy_userModel.lsy_findByOpenid(openid);

  if (!lsy_user) {
    // 新手机号自动注册
    if (phone && /^1\d{10}$/.test(phone)) {
      const lsy_autoName = 'wx_' + phone;
      const lsy_newId = await lsy_userModel.lsy_createUser({
        username: lsy_autoName,
        password: lsy_hashPwd('wx' + phone),
        phone,
        nickname: '豆瓣用户' + phone.slice(-4),
        openid
      });
      lsy_user = { lsy_id: lsy_newId, lsy_username: lsy_autoName, lsy_nickname: '豆瓣用户' + phone.slice(-4), lsy_phone: phone };
      return res.json({
        code: 0,
        msg: '新手机号自动注册成功',
        data: { id: lsy_newId, username: lsy_autoName, nickname: lsy_user.lsy_nickname, phone, token: lsy_makeToken(lsy_newId), autoRegistered: true }
      });
    }
    return res.json({ code: 1006, msg: '未授权手机号，无法自动注册', data: null });
  }

  res.json({
    code: 0,
    msg: '微信登录成功',
    data: { id: lsy_user.lsy_id, username: lsy_user.lsy_username, nickname: lsy_user.lsy_nickname, phone: lsy_user.lsy_phone, token: lsy_makeToken(lsy_user.lsy_id) }
  });
};

// 姓名：刘思媛 | 学号：24002120422 |
// 时间：2026-11-20 | 大模型：DeepSeek-V4.1-Flash
// 说明：控制器层，提供默认连接参数与数据库连接测试

const lsyDatabaseModel = require('../models/lsy_database_model');

// 常见的 MySQL 连接错误转成中文提示
function lsyParseError(lsyErr) {
  const lsyCode = lsyErr.code || '';

  if (lsyCode === 'ER_ACCESS_DENIED_ERROR') {
    return '连接失败：用户名或密码错误';
  }
  if (lsyCode === 'ECONNREFUSED') {
    return '连接失败：MySQL 服务未启动或端口不可达';
  }
  if (lsyCode === 'ETIMEDOUT' || lsyCode === 'PROTOCOL_CONNECTION_LOST') {
    return '连接失败：连接超时，请检查 MySQL 服务状态';
  }
  if (lsyCode === 'ENOTFOUND') {
    return '连接失败：数据库主机地址无法解析';
  }
  return '连接失败：' + (lsyErr.code ? lsyErr.code + ' ' : '') + (lsyErr.message || '未知错误');
}

// 获取 .env 中的默认用户名，供页面预填（密码不下发浏览器）
exports.getDefaultConfig = (lsyReq, lsyRes) => {
  const lsyConfig = lsyDatabaseModel.getDefaultConfig();

  lsyRes.json({
    code: 0,
    msg: '获取默认连接参数成功',
    data: {
      lsyDbUser: lsyConfig.lsyDbUser,
      lsyDbHost: lsyConfig.lsyDbHost,
      lsyDbPort: lsyConfig.lsyDbPort,
      lsyHasDefaultPassword: Boolean(lsyConfig.lsyDbPassword)
    }
  });
};

// 测试数据库连接：支持手动输入账号，或直接使用 .env 中的默认凭据
exports.connectDatabase = async (lsyReq, lsyRes) => {
  const lsyBody = lsyReq.body || {};
  const lsyUseDefault = lsyBody.lsyUseDefault === true || lsyBody.lsyUseDefault === 'true';

  let lsyDbUser = String(lsyBody.lsyDbUser || '').trim();
  let lsyDbPassword = String(lsyBody.lsyDbPassword || '');

  if (lsyUseDefault) {
    const lsyConfig = lsyDatabaseModel.getDefaultConfig();

    lsyDbUser = lsyConfig.lsyDbUser;
    lsyDbPassword = lsyConfig.lsyDbPassword;

    if (!lsyDbUser || !lsyDbPassword) {
      return lsyRes.json({
        code: 1,
        msg: '服务端未配置默认数据库账号，请取消勾选后手动输入',
        data: null
      });
    }
  } else {
    if (!lsyDbUser) {
      return lsyRes.json({ code: 1, msg: '请输入数据库用户名', data: null });
    }
    if (!lsyDbPassword) {
      return lsyRes.json({ code: 1, msg: '请输入数据库密码', data: null });
    }
  }

  try {
    const lsyData = await lsyDatabaseModel.connectDatabase(lsyDbUser, lsyDbPassword);

    lsyRes.json({
      code: 0,
      msg: '数据库连接成功',
      data: lsyData
    });
  } catch (lsyErr) {
    console.error('[lsy] 数据库连接失败：', lsyErr.code, lsyErr.message);

    lsyRes.json({
      code: 1,
      msg: lsyParseError(lsyErr),
      data: {
        lsyErrorCode: lsyErr.code || '',
        lsyErrorDetail: lsyErr.message || ''
      }
    });
  }
};

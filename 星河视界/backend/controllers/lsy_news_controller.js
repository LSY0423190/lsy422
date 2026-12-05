// 姓名：刘思媛 | 学号：24002120422 |
// 时间：2026-11-20 | 大模型：DeepSeek-V4.1-Flash
// 说明：新闻控制器层，返回统一 JSON 结构

const lsyNewsModel = require('../models/lsy_news_model');

// 获取全部新闻（按发布时间倒序）
exports.getNewsList = async (lsyReq, lsyRes) => {
  try {
    const lsyList = await lsyNewsModel.getAllNews();

    lsyRes.json({
      code: 0,
      msg: '获取新闻列表成功',
      data: {
        lsyTotal: lsyList.length,
        lsyList: lsyList
      }
    });
  } catch (lsyErr) {
    console.error('[lsy] 获取新闻列表失败：', lsyErr.code, lsyErr.message);

    lsyRes.json({
      code: 1,
      msg: '获取新闻列表失败，请检查数据库连接',
      data: {
        lsyErrorCode: lsyErr.code || '',
        lsyErrorDetail: lsyErr.message || ''
      }
    });
  }
};

// 姓名：刘思媛 | 学号：24002120422 |
// 时间：2026-11-20 | 大模型：DeepSeek-V4.1-Flash
// 说明：图文的控制器层，返回统一 JSON 结构

const lsyGalleryModel = require('../models/lsy_gallery_model');

// 获取全部图文数据
exports.getGalleryList = async (lsyReq, lsyRes) => {
  try {
    const lsyList = await lsyGalleryModel.getAllGallery();

    lsyRes.json({
      code: 0,
      msg: '获取图文列表成功',
      data: {
        lsyTotal: lsyList.length,
        lsyList: lsyList
      }
    });
  } catch (lsyErr) {
    console.error('[lsy] 获取图文列表失败：', lsyErr.code, lsyErr.message);

    lsyRes.json({
      code: 1,
      msg: '获取图文列表失败，请检查数据库连接',
      data: {
        lsyErrorCode: lsyErr.code || '',
        lsyErrorDetail: lsyErr.message || ''
      }
    });
  }
};

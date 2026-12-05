// 姓名：刘思媛 | 学号：24002120422 |
// 时间：2026-11-20 | 大模型：DeepSeek-V4.1-Flash
// 说明：控制器层，负责接收请求、调用模型层并返回统一 JSON 结构

const lsyProjectModel = require('../models/lsy_project_model');

// 健康检查
exports.getHealth = (lsyReq, lsyRes) => {
  lsyRes.json({
    code: 0,
    msg: '服务运行正常',
    data: lsyProjectModel.getHealthInfo()
  });
};

// 项目基本信息
exports.getProjectInfo = (lsyReq, lsyRes) => {
  lsyRes.json({
    code: 0,
    msg: '获取项目信息成功',
    data: lsyProjectModel.getProjectInfo()
  });
};

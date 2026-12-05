// 姓名：刘思媛 | 学号：24002120422 |
// 时间：2026-11-20 | 大模型：DeepSeek-V4.1-Flash
// 说明：模型层，封装项目基础数据；数据库连接池见 config/lsy_db.js

function lsyGetProjectInfo() {
  return {
    lsyProjectName: '星河视界 · 个人网页作品站',
    lsyProjectCategory: ['自选', '模仿'],
    lsyAuthor: '刘思媛',
    lsyStudentId: '24002120422',
    lsyTechStack: {
      lsyFrontend: '原生 HTML / CSS / JavaScript',
      lsyBackend: 'Node.js + Express',
      lsyDatabase: 'MySQL'
    },
    lsyServerPort: 8422
  };
}

function lsyGetHealthInfo() {
  return {
    lsyStatus: 'ok',
    lsyServerTime: new Date().toISOString()
  };
}

module.exports = {
  getProjectInfo: lsyGetProjectInfo,
  getHealthInfo: lsyGetHealthInfo
};

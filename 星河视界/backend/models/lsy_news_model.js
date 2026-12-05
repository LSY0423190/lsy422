// 姓名：刘思媛 | 学号：24002120422 |
// 时间：2026-11-20 | 大模型：DeepSeek-V4.1-Flash
// 说明：新闻模型层，从 lsy_news 表读取新闻列表

const { lsyPool } = require('../config/lsy_db');

// 查询全部新闻，按发布时间倒序
async function lsyGetAllNews() {
  const lsySql = `
    SELECT
      id,
      title,
      summary,
      content,
      source,
      DATE_FORMAT(publish_time, '%Y-%m-%d %H:%i') AS publish_time,
      cover_img
    FROM lsy_news
    ORDER BY publish_time DESC
  `;

  const [lsyRows] = await lsyPool.query(lsySql);
  return lsyRows;
}

module.exports = { getAllNews: lsyGetAllNews };

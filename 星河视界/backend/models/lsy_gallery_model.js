// 姓名：刘思媛 | 学号：24002120422 |
// 时间：2026-11-20 | 大模型：DeepSeek-V4.1-Flash
// 说明：图文的模型层，从 lsy_gallery 表读取图文数据

const { lsyPool } = require('../config/lsy_db');

// 查询全部图文，按创建时间倒序
async function lsyGetAllGallery() {
  const lsySql = `
    SELECT
      id,
      title,
      description,
      img_url,
      category,
      DATE_FORMAT(create_time, '%Y-%m-%d %H:%i') AS create_time
    FROM lsy_gallery
    ORDER BY create_time DESC
  `;

  const [lsyRows] = await lsyPool.query(lsySql);
  return lsyRows;
}

module.exports = { getAllGallery: lsyGetAllGallery };

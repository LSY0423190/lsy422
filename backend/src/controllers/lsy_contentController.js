/*
 * 姓名：【刘思媛】 | 学号：【24002120422】 | 时间：2026-12-16 | 大模型：Claude
 * 作用：书/影/音内容控制器
 */
const lsy_pool = require('../config/lsy_db');

/**
 * GET /api/movies
 * 返回电影列表（按评分降序）
 */
exports.lsy_getMovies = async (req, res) => {
  try {
    const [rows] = await lsy_pool.query(
      'SELECT * FROM lsy_movies ORDER BY lsy_rating DESC LIMIT 20'
    );
    res.json({ code: 0, msg: '成功', data: rows });
  } catch (err) {
    res.json({ code: 500, msg: '查询电影失败: ' + err.message, data: null });
  }
};

/**
 * GET /api/books
 * 返回书籍列表（按评分降序）
 */
exports.lsy_getBooks = async (req, res) => {
  try {
    const [rows] = await lsy_pool.query(
      'SELECT * FROM lsy_books ORDER BY lsy_rating DESC LIMIT 20'
    );
    res.json({ code: 0, msg: '成功', data: rows });
  } catch (err) {
    res.json({ code: 500, msg: '查询书籍失败: ' + err.message, data: null });
  }
};

/**
 * GET /api/musics
 * 返回音乐列表（按评分降序）
 */
exports.lsy_getMusics = async (req, res) => {
  try {
    const [rows] = await lsy_pool.query(
      'SELECT * FROM lsy_musics ORDER BY lsy_rating DESC LIMIT 20'
    );
    res.json({ code: 0, msg: '成功', data: rows });
  } catch (err) {
    res.json({ code: 500, msg: '查询音乐失败: ' + err.message, data: null });
  }
};

/**
 * GET /api/tv
 * 返回电视剧列表（按评分降序）
 */
exports.lsy_getTv = async (req, res) => {
  try {
    const [rows] = await lsy_pool.query(
      'SELECT * FROM lsy_tv ORDER BY lsy_rating DESC LIMIT 20'
    );
    res.json({ code: 0, msg: '成功', data: rows });
  } catch (err) {
    res.json({ code: 500, msg: '查询电视剧失败: ' + err.message, data: null });
  }
};

/**
 * GET /api/search?keyword=xxx
 * 同时搜索电影/书籍/音乐/电视剧四张表
 */
exports.lsy_search = async (req, res) => {
  const lsy_kw = (req.query.keyword || '').trim();
  if (!lsy_kw) {
    return res.json({ code: 0, msg: '成功', data: { movies: [], books: [], musics: [], tvs: [] } });
  }
  try {
    const lsy_like = '%' + lsy_kw + '%';
    const [movies] = await lsy_pool.query(
      'SELECT * FROM lsy_movies WHERE lsy_title LIKE ? OR lsy_director LIKE ? OR lsy_summary LIKE ? LIMIT 10',
      [lsy_like, lsy_like, lsy_like]
    );
    const [books] = await lsy_pool.query(
      'SELECT * FROM lsy_books WHERE lsy_title LIKE ? OR lsy_author LIKE ? OR lsy_summary LIKE ? LIMIT 10',
      [lsy_like, lsy_like, lsy_like]
    );
    const [musics] = await lsy_pool.query(
      'SELECT * FROM lsy_musics WHERE lsy_album LIKE ? OR lsy_artist LIKE ? OR lsy_summary LIKE ? LIMIT 10',
      [lsy_like, lsy_like, lsy_like]
    );
    const [tvs] = await lsy_pool.query(
      'SELECT * FROM lsy_tv WHERE lsy_title LIKE ? OR lsy_director LIKE ? OR lsy_summary LIKE ? LIMIT 10',
      [lsy_like, lsy_like, lsy_like]
    );
    res.json({ code: 0, msg: '成功', data: { movies, books, musics, tvs } });
  } catch (err) {
    res.json({ code: 500, msg: '搜索失败: ' + err.message, data: null });
  }
};

/*
 * 姓名：【刘思媛】 | 学号：【24002120422】 | 时间：2026-12-16 | 大模型：Claude
 * 作用：书/影/音内容路由
 */
const express = require('express');
const lsy_router = express.Router();
const lsy_contentController = require('../controllers/lsy_contentController');

lsy_router.get('/movies', lsy_contentController.lsy_getMovies);
lsy_router.get('/books', lsy_contentController.lsy_getBooks);
lsy_router.get('/musics', lsy_contentController.lsy_getMusics);
lsy_router.get('/tv', lsy_contentController.lsy_getTv);
lsy_router.get('/search', lsy_contentController.lsy_search);

module.exports = lsy_router;

// 古诗数据本地服务器：读取 db.json 并通过 /api/poems 接口发出
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const lsy_port = 3004;

// ⑥ 静态托管 img 目录：让页面能直接访问本地 SVG 意境图
app.use('/img', express.static(path.join(__dirname, 'img')));

// ① 定义 GET 接口：/api/poems
app.get('/api/poems', (req, res) => {
  // ② 读 db.json（字符串）→ JSON.parse 转对象
  const lsy_data = JSON.parse(
    fs.readFileSync(path.join(__dirname, 'db.json'), 'utf-8')
  );
  // ③ 允许跨域：页面用 file:// 或其他端口打开也能请求本接口
  res.set('Access-Control-Allow-Origin', '*');
  // ④ res.json() 自动 JSON.stringify + 设置 Content-Type
  res.json(lsy_data.poems);
});

// ⑤ 启动监听
app.listen(lsy_port, () => {
  console.log(`古诗数据服务器已启动：http://localhost:${lsy_port}/api/poems`);
});

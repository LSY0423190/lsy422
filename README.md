# 豆瓣书影音（移动端课程三级项目）

仿豆瓣 App 的移动端书影音社区项目，包含首页推荐流、书影音、小组、市集、个人中心等核心页面，
并配有内容管理后台。前端页面按豆瓣 App 截图 1:1 还原，纯原生实现，无任何第三方前端框架。

> 姓名：刘思媛 | 学号：24002120422
> 大连东软信息学院 · 三级项目

## 技术栈

- **前端**：原生 HTML / CSS / JavaScript（无框架、无 CDN 依赖）
- **后端**：Node.js + Express（RESTful + MVC 风格，端口 8422）
- **数据库**：MySQL（连接凭据存放于 `backend/.env`，不入库不入代码）
- **其他**：cors 跨域中间件、dotenv 环境变量

## 功能页面

| 页面 | 文件 | 说明 |
|---|---|---|
| 首页推荐流 | `frontend/index.html` | 动态帖子流、侧边栏抽屉 |
| 书影音 | `frontend/douban.html` | 电影/电视/读书/音乐等六频道 |
| 小组 | `frontend/groups.html` | 小组广场 + 我加入的小组 |
| 市集 | `frontend/market.html` | 豆品入口、轮播 Banner、商品卡 |
| 我的 | `frontend/mine.html` | 个人中心（双击顶部汉堡可进后台） |
| 榜单 | `frontend/ranking.html` | 年度榜单、影视片单 |
| 搜索 | `frontend/search.html` | 搜索页 |
| AI 客服 | `frontend/ai_chat.html` | AI 对话页 |
| 登录/注册 | `frontend/register.html` | 登录页 |
| 后台管理 | `frontend/admin.html` | 内容/评论/用户/统计管理（手机端布局） |

> 所有页面均通过底部 TabBar 互相跳转；页面在 `file://` 协议下打开会自动跳转到服务器地址。

## 如何运行

### 1. 环境要求

- Node.js（建议 18+）
- MySQL 8.x

### 2. 配置数据库

在 `backend/` 目录创建 `.env` 文件（参考变量名，密码请自行填写）：

```env
DB_USER=root
DB_PASSWORD=你的密码
DB_HOST=127.0.0.1
DB_NAME=你的数据库名
```

建表与测试数据的完整 SQL 见 `backend/lsy_database.md`，仅凭该文件即可在新机器上重建数据库。

### 3. 安装依赖并启动

```bash
# 建议先切换国内镜像
npm config set registry https://registry.npmmirror.com

cd backend
npm i
npm start
```

看到 `后端服务已启动：http://127.0.0.1:8422` 即启动成功。

### 4. 访问项目

浏览器打开：<http://localhost:8422/index.html>

> 注意：请通过服务器地址访问，不要双击 HTML 文件直接打开（`file://` 协议会被浏览器 CORS 拦截）。
> 手机同局域网访问：<http://192.168.x.x:8422/index.html>（替换为你本机的局域网 IP）。

## 目录结构

```text
三级项目/
├── AGENTS.md                  # 项目开发规范（命名、接口、记录文件约定）
├── liusiyuan_prompt.md        # AI 提示词使用记录
├── README.md                  # 本文件
├── frontend/                  # 前端（express.static 托管目录）
│   ├── index.html / douban.html / groups.html / market.html / mine.html ...
│   ├── css/                   # 页面样式（lsy_ 前缀命名）
│   ├── js/                    # 页面脚本（lsy_drawer.js 抽屉、admin.js 后台等）
│   ├── img/                   # 本地图片资源
│   └── data/                  # 后台管理用 JSON 数据
└── backend/                   # 后端（Express，端口 8422）
    ├── src/
    │   ├── server.js          # 服务入口
    │   ├── config/            # 数据库连接配置
    │   ├── routes/            # 路由（/api/ 前缀）
    │   ├── controllers/       # 控制器
    │   └── models/            # 数据模型
    ├── lsy_interface.md       # 接口文档（每次接口变更后追加）
    ├── lsy_database.md        # 数据库 SQL 全量记录
    └── .env                   # 数据库凭据（不提交到仓库）
```

## 接口说明

所有接口以 `/api/` 为前缀，统一返回格式：

```json
{ "code": 0, "msg": "提示信息", "data": {} }
```

`code=0` 表示成功，非 0 表示失败。接口清单、参数与响应示例详见 `backend/lsy_interface.md`。

## 约定说明

- CSS 类名、JS 变量/函数名、数据库表与字段名均以 `lsy_` 为前缀
- 服务器返回的数据与错误信息均输出到浏览器控制台（`console.log` / `console.error`）
- 后端开放全部跨域（cors），仅用于课程作业环境，实际部署时请关闭或限制跨域范围
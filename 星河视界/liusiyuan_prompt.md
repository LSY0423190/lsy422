<!-- 姓名：刘思媛 | 学号：24002120422 | 时间：2026-11-20 | 大模型：DeepSeek-V4.1-Flash -->

# 开发指令记录

> 追加写入规则：时间 | 提示词全文 | 大模型名称

---

## 2026-11-20 | DeepSeek-V4.1-Flash

**提示词全文：**

> 在当前项目根目录创建 AGENTS.md，写入以下规则。
>
> ## 项目结构与技术栈
> - 前端：frontend/ 目录
>   - 原生 HTML、CSS、JavaScript，禁止使用任何第三方库、框架、CDN 链接
>   - 目录结构：frontend/ 下建 css/、js/、fonts/、images/ 子目录；fonts/ 存放 iconfont 图标文件（如果有）
> - 后端：backend/ 目录，Node.js + Express，RESTful+MVC 风格，所有接口以 /api/ 为前缀，端口固定为 8422）。
> - 使用 express.static 托管 frontend/ 静态资源目录。
> - 后端通过 cors 中间件开放全部跨域访问，本配置仅用于课程作业。
> - 后端依赖安装：预先将 npm 源切换为国内镜像：npm config set registry https://registry.npmmirror.com
> - 后端依赖安装： npm i 包名
> - 数据库：MySQL（用户名 root、密码：442579Aa）
> - 数据库凭据写入 backend/.env（变量名：DB_USER、DB_PASSWORD、DB_HOST、DB_NAME），不得出现在代码或 AGENTS.md 中；.env 同时加入 .gitignore
> - 根据后端的要求自行建立和修改数据库表，每张表建立后，插入至少 8 条有真实业务意义的测试数据
>
> ## 命名与注释
> - CSS 类名、JS 变量名、JS 函数名、数据库表名（及字段相关命名）一律以 lsy_ 开头
> - 每个文件头部包含注释块：姓名：刘思媛 | 学号：24002120422 | 时间：yyyy-mm-dd | 大模型：{本次使用的大模型名称}
>
> ## 记录文件（一律追加写入，禁止覆盖已有内容）
> - liusiyuan_prompt.md（项目根目录）：每次向 AI 发出开发指令后，追加记录：时间 | 提示词全文 | 大模型名称
> - backend/lsy_interface.md：每次创建或修改接口后，追加：接口路径 | HTTP 方法 | 请求参数（含示例）| 响应格式（含 JSON 示例）| 修改时间
> - backend/lsy_database.md：每次建表、改表或插入数据后，按执行顺序追加对应 SQL 语句（含测试数据的 INSERT），要求仅凭此文件即可在新机器上完整重建数据库
> - 统一 JSON 响应格式：{ "code": 0, "msg": "提示信息", "data": {...} }，code=0 表示成功，非 0 表示失败
>
> ## 前端约定
> - 服务器返回的数据和错误信息输出到浏览器控制台（console.log / console.error）；
> - 新建 HTML 页面后，在 frontend/index.html 中追加超链接入口；文件名包含 detail 的页面除外

---

## 2026-11-20 | DeepSeek-V4.1-Flash

**提示词全文：**

> 请初始化本项目：
> 1、git init + .gitignore（排除 node_modules、.env）+ 首次提交
> 2、按 AGENTS.md 规则创建前后端目录骨架、安装依赖、
> 3、创建前端首页 index.html，包括姓名**、学号**、项目名称、项目类别（自选、模仿），所有完成的 html 页面的超链接。有 canvas 背景动画。主体是页面链接导航。页面美观。
> 4、创建 readme.md，在根目录下，包括学号：24002120422、姓名：刘思媛。

**执行摘要：**

- 初始化 git 仓库，新增 `.gitignore`（排除 node_modules、.env）并完成首次提交
- 创建 `frontend/`、`backend/` 目录骨架；后端采用 Router → Controller → Model 分层
- 后端入口 `server.js` 监听 8422，`cors` 全开放，`express.static` 托管 `frontend/`
- 数据库凭据写入 `backend/.env`（不入库）；依赖 express、cors、dotenv、mysql2
- 新增接口：`GET /api/lsy/health`、`GET /api/lsy/project/info`
- 首页 `index.html`：姓名、学号、项目名称、项目类别、页面导航、Canvas 粒子星网背景动画
- 新增 `readme.md`，记录学号与姓名

---

## 2026-11-20 | DeepSeek-V4.1-Flash

**提示词全文：**

> 创建运行后台的 bat 文件，在根目录下。创建运行后台的 bat 文件，放在项目根目录：
> 1、自动切换到 backend 目录再启动（用 %~dp0，双击时不受当前路径影响）；
> 2、使用 chcp 65001 避免中文日志乱码；
> 3、启动命令与 package.json 中的脚本保持一致；
> 4、结尾加 pause，出错时窗口不关闭。

**执行摘要：**

- 新增根目录 `start-backend.bat`：`chcp 65001` 解决中文乱码，`cd /d "%~dp0backend"` 定位目录，执行 `npm start`（与 package.json 的 start 脚本一致），结尾 `pause` 保持窗口

---

## 2026-11-20 | DeepSeek-V4.1-Flash

**提示词全文：**

> 创建 database.html 页面，输入用户名，密码，链接数据库，数据库使用 mysql，成功和错误都有提示，默认用户名 root，密码 442579Aa。

**执行摘要：**

- 新增前端 `database.html`、`css/lsy_database.css`、`js/lsy_database.js`：用户名/密码表单、连接按钮、状态提示（idle/loading/success/error）、连接结果详情
- 默认账号通过 `GET /api/lsy/database/config` 从 `backend/.env` 读取并预填，未把凭据硬编码进页面源码
- 新增后端接口 `GET /api/lsy/database/config`、`POST /api/lsy/database/connect` 与 model/controller/route 文件
- `index.html` 导航追加 database.html 入口，页面计数更新为 2

---

## 2026-11-20 | DeepSeek-V4.1-Flash

**提示词全文：**

> 好的，按这个方案修改数据库连接逻辑

**执行摘要：**

- 数据库连接改为“默认使用服务端凭据”：页面新增“使用服务端默认账号连接”开关，勾选后只提交 `lsyUseDefault: true`，由后端读取 `backend/.env` 连接，密码不再下发浏览器
- `GET /api/lsy/database/config` 不再返回密码，改为返回用户名、主机、端口与 `lsyHasDefaultPassword`
- `POST /api/lsy/database/connect` 支持 `lsyUseDefault` 参数，取消勾选时才校验并提交手动输入的用户名密码

---

## 2026-11-20 | DeepSeek-V4.1-Flash

**提示词全文：**

> 完成科技新闻列表页面，新闻的数据存在数据库表里。网页显示后端接口链接和数据内容。完成科技新闻列表页面：
> 1、在 MySQL 中建表 lsy_news，字段包含：id、title、summary、content、source、publish_time、cover_img；
> 2、插入至少 8 条真实的科技新闻测试数据；
> 3、后端提供 GET /api/news 接口，返回全部新闻（按发布时间倒序），统一 JSON 格式 { code, msg, data }；
> 4、新建 frontend/news.html，页面顶部显示当前调用的接口地址，下方以列表展示新闻标题、摘要、来源、时间；
> 5、数据用 fetch 获取，控制台输出返回数据；
> 6、把建表与插入数据的 SQL 追加写入 backend/lsy_database.md，接口信息追加写入 backend/lsy_interface.md，本次提示词追加写入 wangyao_prompt.md；
> 7、在 frontend/index.html 增加入口链接。

**执行摘要：**

- 新建表 `lsy_news`（id、title、summary、content、source、publish_time、cover_img），插入 10 条真实科技新闻测试数据
- 新增后端 `GET /api/news`：model 查询 + controller 统一返回 `{ code, msg, data }`，按 `publish_time` 倒序
- 新建 `frontend/news.html`，顶部展示接口地址 `GET http://localhost:8422/api/news`，下方列表展示标题、摘要、来源、时间
- 前端使用 `fetch` 获取数据并 `console.log` 输出返回内容，含加载中 / 空数据 / 请求失败三种状态
- 建表与插入 SQL 已追加至 `backend/lsy_database.md`，接口信息已追加至 `backend/lsy_interface.md`
- `frontend/index.html` 新增“科技新闻”入口卡片

---

## 2026-11-20 | DeepSeek-V4.1-Flash

**提示词全文：**

> 完成图文列表，图片可以使用网络图片或创建图片，创建一个新的表，网页显示后端接口链接和数据内容。完成图文列表页面：
> 1、在 MySQL 中新建表 lsy_gallery，字段：id、title、description、img_url、category、create_time，插入至少 8 条测试数据；
> 2、后端提供 GET /api/gallery 接口，返回全部图文数据；
> 3、新建 frontend/gallery.html，页面顶部显示接口地址，下方用网格布局展示"上图下文"卡片：图片、标题、描述；
> 4、图片加载失败时显示占位色块，不要出现破图图标；
> 5、页面适配手机宽度；
> 6、记录写入 backend/lsy_database.md、backend/lsy_interface.md 和 liusiyuan_prompt.md，并在首页加入口。
>
> （追加指令：记录文件统一使用 lsy 命名）

**执行摘要：**

- 新建表 `lsy_gallery`（id、title、description、img_url、category、create_time），插入 10 条图文测试数据，SQL 追加至 `backend/lsy_database.md`
- 新增后端 `GET /api/gallery`，按 `create_time` 倒序返回全部图文
- 新建 `frontend/gallery.html`：顶部展示接口地址，下方网格展示上图下文卡片，图片加载失败时移除图片、显示渐变占位色块
- 响应式：≤560px 自动切换单列布局
- 首页 `index.html` 新增“图文列表”入口；接口记录写入 `backend/lsy_interface.md`
- 记录文件统一为 lsy 命名：建表 SQL 写入 `backend/lsy_database.md`，接口写入 `backend/lsy_interface.md`，提示词写入 `liusiyuan_prompt.md`

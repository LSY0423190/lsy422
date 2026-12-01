# AGENTS.md — 高级网页设计（d:\联想\高级网页设计）

纯静态 HTML/CSS/JS 课程项目（作者：刘思媛）。无构建系统、无 package.json、无测试框架——验证方式就是用浏览器打开页面，或 `python -m http.server 8899` 起本地服务后访问。

## 目录结构

- 根目录：`index.html` 是课堂实践枢纽页（标题「高级网页设计 · 刘思媛的课堂实践」），`1.html` 为空白占位页，`tab.html` 是新闻 Tab 选项卡练习页（脚本在同级 `js/tab.js`）。
- `font/`：iconfont 图标库资源与图标演示页。
- `平时/`：按日期命名的课堂练习（如 `10.9.html`、`10.14.html`）及其 CSS。
- `四级项目1/`、`四级项目2/`：四级项目页面及图片素材。
- `课堂测试8/`：音乐手机选项卡还原页，`img/` 内为 bg20/bg21/bg22/dot.gif 素材。
- `课堂测试9/`：Swiper 轮播项目（大国重器光影展），`lib/` 为本地化的 swiper-bundle 资源，页面通过相对路径引用，不要改成外网 CDN；`任务提示词.md` 为课堂任务要求整理。
- `移动端事件/`：移动端事件练习页（`index.html` 与 `lsy422-mobile-*.html`）。
- `.trae/skills/push-to-github/`：提交并推送到 GitHub 的技能说明。
- `.trae/`、`.screenshots/`、`.trae-html-share-packages/` 是编辑器产物，后两者已在 `.gitignore` 中忽略。

## 硬规则

1. **lsy_ 前缀**：所有新增 CSS 类名、id、JS 变量/函数必须以 `lsy_` 开头（如 `lsy_box`、`lsy_panel1`、`lsy_initTab`）。旧代码不改造，只约束新写的代码。
2. **HTML 头部注释**：新建 HTML 文件时，在文件开头（`<!DOCTYPE html>` 之前）插入四行注释，四项缺一不可：

   ```html
   <!--
     作者：刘思媛
     建立时间：YYYY-MM-DD
     使用大模型：Kimi-K3
     功能名称：<该页面的功能名称>
   -->
   ```

3. **JS 函数注释**：`<script>` 内及独立 `.js` 文件中的每个函数，在定义正上方加一行 `//` 注释概括其主要功能；逻辑较复杂的事件监听回调也要加。修改旧代码时若函数缺注释应一并补上。
4. **提示词留痕**：所有提示词都在执行之前写入根目录 `liusiyuan_prompt.md`，以追加方式写入、不覆盖之前的内容，每条记录包含时间、使用的模型、提示词原文（详见「记录文件」）。
5. **首页入口**：所有新建的 HTML 文件都要在首页 `index.html` 加入超链接入口，超链接的文本为文件名，`href` 为文件路径（相对路径）。

## 命名与注释

- CSS 类名、JS 变量名、JS 函数名、数据库表名（及字段相关命名）
  一律以 `lsy_` 开头
- 每个文件头部包含注释块：
  ```
  姓名：刘思媛 | 学号：24002120422 |
  时间：yyyy-mm-dd | 大模型：{本次使用的大模型名称}
  ```
- 以上两条规则除了在代码里遵守，**界面也要有所显示**：首页 `index.html` 中要以可见区块（如「命名与注释规范」卡片）把这两条规则本身展示给访问者，不能只藏在文档里。

## 记录文件（一律追加写入，禁止覆盖已有内容）

- `liusiyuan_prompt.md`（项目根目录）：每次向 AI 发出开发指令后，追加记录：时间 | 提示词全文 | 大模型名称。
- `backend/lsy_interface.md`：每次创建或修改接口后，追加：接口路径 | HTTP 方法 | 请求参数（含示例） | 响应格式（含 JSON 示例） | 修改时间。当前项目为纯静态页面、暂无后端，新增接口时启用。
- `backend/lsy_database.md`：每次建表、改表或插入数据后，按执行顺序追加对应 SQL 语句（含测试数据的 INSERT），要求仅凭此文件即可在新机器上完整重建数据库。当前项目暂无数据库，新增时启用。
- 统一 JSON 响应格式：`{ "code": 0, "msg": "提示信息", "data": {...} }`，`code=0` 表示成功，非 0 表示失败。

## Git 工作流

- 唯一 git 仓库就是项目根目录，remote `origin` = `git@github.com:LSY0423190/lsy422.git`，分支 `main`。
- 提交并推送流程见 `.trae/skills/push-to-github/SKILL.md`：先 `git status` 确认改动，按文件名暂存具体文件（不要 `git add -A`），提交后 `git push`。
- 推送后 GitHub Pages 会自动部署：站点 https://lsy0423190.github.io/lsy422/ ，课堂测试9 为 `/lsy422/%E8%AF%BE%E5%A0%82%E6%B5%8B%E8%AF%959/`。
- 所有 git 命令显式带 `-C "d:\联想\高级网页设计"`，避免在错误目录执行。

## Windows/编码坑

- 环境为 PowerShell 5，中文路径/文件名在默认代码页下可能乱码；带中文路径的命令优先用 `-LiteralPath`。
- git 对中文文件名默认显示为转义字节（如 `\346\226...`），属正常现象，可用 `git -c core.quotepath=false status` 查看。
- 本机到 `github.com:22` 连不通，已在 `C:\Users\hp\.ssh\config` 配置走 `ssh.github.com:443`（SSH over HTTPS），推送时无需再改。

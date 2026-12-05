<!-- 姓名：刘思媛 | 学号：24002120422 | 时间：2026-11-20 | 大模型：DeepSeek-V4.1-Flash -->

# 接口记录

> 追加写入规则：接口路径 | HTTP 方法 | 请求参数（含示例）| 响应格式（含 JSON 示例）| 修改时间
> 统一响应格式：`{ "code": 0, "msg": "提示信息", "data": {...} }`，`code=0` 表示成功。

---

## GET /api/lsy/health

- **接口路径**：`/api/lsy/health`
- **HTTP 方法**：GET
- **请求参数**：无

  示例：

  ```
  GET http://localhost:8422/api/lsy/health
  ```

- **响应格式**：

  ```json
  {
    "code": 0,
    "msg": "服务运行正常",
    "data": {
      "lsyStatus": "ok",
      "lsyServerTime": "2026-11-20T02:15:30.000Z"
    }
  }
  ```

- **修改时间**：2026-11-20

---

## GET /api/lsy/project/info

- **接口路径**：`/api/lsy/project/info`
- **HTTP 方法**：GET
- **请求参数**：无

  示例：

  ```
  GET http://localhost:8422/api/lsy/project/info
  ```

- **响应格式**：

  ```json
  {
    "code": 0,
    "msg": "获取项目信息成功",
    "data": {
      "lsyProjectName": "星河视界 · 个人网页作品站",
      "lsyProjectCategory": ["自选", "模仿"],
      "lsyAuthor": "刘思媛",
      "lsyStudentId": "24002120422",
      "lsyTechStack": {
        "lsyFrontend": "原生 HTML / CSS / JavaScript",
        "lsyBackend": "Node.js + Express",
        "lsyDatabase": "MySQL"
      },
      "lsyServerPort": 8422
    }
  }
  ```

- **修改时间**：2026-11-20

---

## GET /api/lsy/database/config

- **接口路径**：`/api/lsy/database/config`
- **HTTP 方法**：GET
- **请求参数**：无

  示例：

  ```
  GET http://localhost:8422/api/lsy/database/config
  ```

- **响应格式**：

  ```json
  {
    "code": 0,
    "msg": "获取默认连接参数成功",
    "data": {
      "lsyDbUser": "root",
      "lsyDbPassword": "******",
      "lsyDbHost": "localhost",
      "lsyDbPort": 3306
    }
  }
  ```

- **说明**：返回 `backend/.env` 中配置的默认账号密码，供 database.html 预填；实际返回值以 .env 为准
- **修改时间**：2026-11-20

---

## POST /api/lsy/database/connect

- **接口路径**：`/api/lsy/database/connect`
- **HTTP 方法**：POST
- **请求参数**（JSON Body）：

  ```json
  {
    "lsyDbUser": "root",
    "lsyDbPassword": "123456"
  }
  ```

- **响应格式（连接成功）**：

  ```json
  {
    "code": 0,
    "msg": "数据库连接成功",
    "data": {
      "lsyHost": "localhost",
      "lsyPort": 3306,
      "lsyUser": "root",
      "lsyVersion": "8.0.40",
      "lsyCost": 32
    }
  }
  ```

- **响应格式（连接失败）**：

  ```json
  {
    "code": 1,
    "msg": "连接失败：用户名或密码错误",
    "data": {
      "lsyErrorCode": "ER_ACCESS_DENIED_ERROR",
      "lsyErrorDetail": "Access denied for user 'root'@'localhost' (using password: YES)"
    }
  }
  ```

- **错误提示对照**：`ER_ACCESS_DENIED_ERROR` → 用户名或密码错误；`ECONNREFUSED` → MySQL 服务未启动或端口不可达；`ETIMEDOUT` / `PROTOCOL_CONNECTION_LOST` → 连接超时
- **修改时间**：2026-11-20

---

## GET /api/lsy/database/config（变更）

- **接口路径**：`/api/lsy/database/config`
- **HTTP 方法**：GET
- **请求参数**：无
- **变更说明**：不再返回数据库密码，只返回默认用户名、主机、端口及是否已配置默认密码

  ```json
  {
    "code": 0,
    "msg": "获取默认连接参数成功",
    "data": {
      "lsyDbUser": "root",
      "lsyDbHost": "localhost",
      "lsyDbPort": 3306,
      "lsyHasDefaultPassword": true
    }
  }
  ```

- **修改时间**：2026-11-20

---

## POST /api/lsy/database/connect（变更）

- **接口路径**：`/api/lsy/database/connect`
- **HTTP 方法**：POST
- **请求参数**（JSON Body，新增 `lsyUseDefault`）：

  使用服务端默认凭据（密码不经过浏览器）：

  ```json
  {
    "lsyUseDefault": true
  }
  ```

  手动输入账号：

  ```json
  {
    "lsyUseDefault": false,
    "lsyDbUser": "root",
    "lsyDbPassword": "123456"
  }
  ```

- **响应格式**：与上一版本一致；`lsyUseDefault=true` 时由服务端读取 `backend/.env` 连接，未配置默认密码则返回：

  ```json
  {
    "code": 1,
    "msg": "服务端未配置默认数据库账号，请取消勾选后手动输入",
    "data": null
  }
  ```

- **修改时间**：2026-11-20

---

## GET /api/news

- **接口路径**：`/api/news`
- **HTTP 方法**：GET
- **请求参数**：无

  示例：

  ```
  GET http://localhost:8422/api/news
  ```

- **响应格式**：返回 `lsy_news` 表全部数据，按 `publish_time` 倒序

  ```json
  {
    "code": 0,
    "msg": "获取新闻列表成功",
    "data": {
      "lsyTotal": 10,
      "lsyList": [
        {
          "id": 5,
          "title": "深度求索开源 DeepSeek-R1 推理模型",
          "summary": "国产大模型公司深度求索发布并开源 DeepSeek-R1……",
          "content": "DeepSeek-R1 采用大规模强化学习训练……",
          "source": "量子位",
          "publish_time": "2025-01-21 09:00",
          "cover_img": "https://trae-api-cn.mchost.guru/api/ide/v1/tool_text_to_image?prompt=...&image_size=landscape_16_9"
        }
      ]
    }
  }
  ```

- **响应格式（失败）**：

  ```json
  {
    "code": 1,
    "msg": "获取新闻列表失败，请检查数据库连接",
    "data": {
      "lsyErrorCode": "ECONNREFUSED",
      "lsyErrorDetail": "connect ECONNREFUSED 127.0.0.1:3306"
    }
  }
  ```

- **修改时间**：2026-11-20

---

## GET /api/gallery

- **接口路径**：`/api/gallery`
- **HTTP 方法**：GET
- **请求参数**：无

  示例：

  ```
  GET http://localhost:8422/api/gallery
  ```

- **响应格式**：返回 `lsy_gallery` 表全部数据，按 `create_time` 倒序

  ```json
  {
    "code": 0,
    "msg": "获取图文列表成功",
    "data": {
      "lsyTotal": 10,
      "lsyList": [
        {
          "id": 10,
          "title": "航拍山峦",
          "description": "无人机视角下的层叠山峦与云海，壮阔而宁静。",
          "img_url": "https://trae-api-cn.mchost.guru/api/ide/v1/tool_text_to_image?prompt=...&image_size=landscape_4_3",
          "category": "航拍",
          "create_time": "2026-11-10 07:30"
        }
      ]
    }
  }
  ```

- **响应格式（失败）**：

  ```json
  {
    "code": 1,
    "msg": "获取图文列表失败，请检查数据库连接",
    "data": {
      "lsyErrorCode": "ECONNREFUSED",
      "lsyErrorDetail": "connect ECONNREFUSED 127.0.0.1:3306"
    }
  }
  ```

- **修改时间**：2026-11-20

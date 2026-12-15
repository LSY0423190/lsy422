# 数据库建表 / 变更记录（追加写入，禁止覆盖）

> 每次建表、改表或插入数据后，按执行顺序追加对应 SQL（含 INSERT 测试数据）。
> 仅凭此文件即可在新机器上完整重建数据库。

---

## 2026-12-09  创建数据库

```sql
CREATE DATABASE IF NOT EXISTS lsy_sanji_project
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_general_ci;

USE lsy_sanji_project;
```

## 2026-12-09  创建 lsy_user 用户表并插入测试数据

```sql
USE lsy_sanji_project;

CREATE TABLE IF NOT EXISTS lsy_user (
  lsy_id INT AUTO_INCREMENT PRIMARY KEY,
  lsy_username VARCHAR(50) NOT NULL UNIQUE,
  lsy_password VARCHAR(100) NOT NULL,          -- md5 加密存储
  lsy_phone VARCHAR(20) DEFAULT NULL,
  lsy_nickname VARCHAR(50) DEFAULT NULL,
  lsy_wechat_openid VARCHAR(64) DEFAULT NULL,
  lsy_role VARCHAR(20) DEFAULT 'user',
  lsy_create_time DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 8 条测试数据（密码统一为 123456 的 md5：e10adc3949ba59abbe56e057f20f883e）
INSERT INTO lsy_user (lsy_username, lsy_password, lsy_phone, lsy_nickname, lsy_wechat_openid, lsy_role) VALUES
('lsy_admin',    'e10adc3949ba59abbe56e057f20f883e', '13800000001', '管理员小豆', NULL,           'admin'),
('lsy_zhangwei', 'e10adc3949ba59abbe56e057f20f883e', '13800000002', '张伟',       NULL,           'user'),
('lsy_lina',     'e10adc3949ba59abbe56e057f20f883e', '13800000003', '李娜',       'wx_openid_003', 'user'),
('lsy_wangfang', 'e10adc3949ba59abbe56e057f20f883e', '13800000004', '王芳',       NULL,           'user'),
('lsy_liuyang',  'e10adc3949ba59abbe56e057f20f883e', '13800000005', '刘洋',       'wx_openid_005', 'user'),
('lsy_chenjing','e10adc3949ba59abbe56e057f20f883e', '13800000006', '陈静',       NULL,           'user'),
('lsy_zhaolei',  'e10adc3949ba59abbe56e057f20f883e', '13800000007', '赵磊',       NULL,           'user'),
('lsy_sunmeng',  'e10adc3949ba59abbe56e057f20f883e', '13800000008', '孙萌',       'wx_openid_008', 'user');
```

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

---

## 2026-12-16 新增三张核心内容表

### 1. lsy_movies 电影表
```sql
CREATE TABLE IF NOT EXISTS lsy_movies (
  lsy_id INT PRIMARY KEY AUTO_INCREMENT,
  lsy_title VARCHAR(100) NOT NULL,
  lsy_director VARCHAR(100),
  lsy_year INT,
  lsy_rating DECIMAL(2,1),
  lsy_genre VARCHAR(50),
  lsy_summary VARCHAR(500)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO lsy_movies (lsy_title, lsy_director, lsy_year, lsy_rating, lsy_genre, lsy_summary) VALUES
('霸王别姬', '陈凯歌', 1993, 9.6, '剧情/爱情', '段小楼与程蝶衣的半生恩怨，京剧舞台上的爱恨纠葛。'),
('肖申克的救赎', '弗兰克·德拉邦特', 1994, 9.7, '剧情/犯罪', '银行家蒙冤入狱，用一把小锤子凿出自由之路。'),
('泰坦尼克号', '詹姆斯·卡梅隆', 1997, 9.5, '爱情/灾难', '杰克与露丝在沉船上的绝美爱情故事。'),
('千与千寻', '宫崎骏', 2001, 9.4, '动画/奇幻', '千寻在神灵世界中寻找失去的名字与父母。'),
('盗梦空间', '克里斯托弗·诺兰', 2010, 9.3, '科幻/悬疑', '闯入梦境盗取秘密的造梦师任务。'),
('流浪地球2', '郭帆', 2023, 8.3, '科幻/灾难', '太阳即将毁灭，人类启动流浪地球计划。'),
('满江红', '张艺谋', 2023, 7.1, '悬疑/古装', '南宋小兵张大在宰相府内的悬疑迷局。'),
('孤注一掷', '申奥', 2023, 7.0, '犯罪/剧情', '揭秘境外网络诈骗产业链的残酷真相。');
```

### 2. lsy_books 书籍表
```sql
CREATE TABLE IF NOT EXISTS lsy_books (
  lsy_id INT PRIMARY KEY AUTO_INCREMENT,
  lsy_title VARCHAR(100) NOT NULL,
  lsy_author VARCHAR(100),
  lsy_year INT,
  lsy_rating DECIMAL(2,1),
  lsy_publisher VARCHAR(100),
  lsy_summary VARCHAR(500)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO lsy_books (lsy_title, lsy_author, lsy_year, lsy_rating, lsy_publisher, lsy_summary) VALUES
('活着', '余华', 1993, 9.4, '作家出版社', '福贵的一生历经磨难，却依然坚韧地活着。'),
('三体', '刘慈欣', 2008, 9.5, '重庆出版社', '地球文明与三体文明的第一次接触与宇宙博弈。'),
('百年孤独', '加西亚·马尔克斯', 1967, 9.3, '南海出版公司', '布恩迪亚家族七代人的魔幻史诗。'),
('红楼梦', '曹雪芹', 1791, 9.6, '人民文学出版社', '贾府兴衰与宝黛爱情的古典文学巅峰。'),
('平凡的世界', '路遥', 1986, 9.0, '北京十月文艺出版社', '孙少安孙少平兄弟在时代变迁中的奋斗。'),
('解忧杂货店', '东野圭吾', 2012, 8.5, '南海出版公司', '一间能回答烦恼的杂货店连接过去与现在。'),
('白夜行', '东野圭吾', 1999, 9.1, '南海出版公司', '跨越十九年的悬疑与凄美爱情。'),
('人类简史', '尤瓦尔·赫拉利', 2014, 9.1, '中信出版社', '从动物到上帝，智人如何征服世界。');
```

### 3. lsy_musics 音乐表
```sql
CREATE TABLE IF NOT EXISTS lsy_musics (
  lsy_id INT PRIMARY KEY AUTO_INCREMENT,
  lsy_album VARCHAR(100) NOT NULL,
  lsy_artist VARCHAR(100),
  lsy_year INT,
  lsy_rating DECIMAL(2,1),
  lsy_genre VARCHAR(50),
  lsy_summary VARCHAR(500)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO lsy_musics (lsy_album, lsy_artist, lsy_year, lsy_rating, lsy_genre, lsy_summary) VALUES
('叶惠美', '周杰伦', 2003, 9.3, '流行/R&B', '以母名命名的专辑，收录《晴天》《东风破》等经典。'),
('范特西', '周杰伦', 2001, 9.1, '流行', '奠定周氏风格的神专，《双截棍》风靡亚洲。'),
('魔岩三杰', '窦唯/张楚/何勇', 1994, 9.2, '摇滚', '中国摇滚黄金年代的巅峰合辑。'),
('同名专辑', '陈奕迅', 1996, 8.8, '流行', '陈奕迅出道作，唱功初显。'),
('盖亚', '林忆莲', 2012, 9.0, '流行/电子', '探索音乐边界的概念专辑。'),
('瓦妮莎的微笑', '理查德·克莱德曼', 1979, 8.5, '古典/钢琴', '经典钢琴曲，温柔浪漫。'),
('德彪西：月光', '克劳德·德彪西', 1905, 9.4, '古典', '印象派钢琴代表作。'),
('Rolling in the Deep', 'Adele', 2011, 9.2, '灵魂乐', 'Adele 横扫格莱美的全球热单。');
```

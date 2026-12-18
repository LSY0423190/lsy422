# 数据库设计（lsy_database.md）
# 姓名：刘思媛 | 学号：24002120422 | 2026-12-08 | Kimi-K3
# 说明：当前版本会话历史保存在后端内存（Node Map），重启即清空，便于课堂演示。
#      以下为 MySQL 8.0 持久化建表脚本（实验指导书要求），凭此文件可在新机器完整重建。

-- ============================================================
-- 库
-- ============================================================
CREATE DATABASE IF NOT EXISTS lsy_douban_ai_cs DEFAULT CHARSET utf8mb4;
USE lsy_douban_ai_cs;

-- ============================================================
-- 表 1：会话表
-- ============================================================
CREATE TABLE IF NOT EXISTS lsy_session (
  id          VARCHAR(64)  PRIMARY KEY COMMENT '会话ID，如 lsy_1733670000000',
  user_id     VARCHAR(64)  DEFAULT NULL COMMENT '匿名用户标识（本项目可为空）',
  summary     VARCHAR(500) DEFAULT '' COMMENT '早期对话压缩摘要（Token 预算控制用）',
  created_at  DATETIME     DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) COMMENT='客服会话表';

-- ============================================================
-- 表 2：消息表
-- ============================================================
CREATE TABLE IF NOT EXISTS lsy_message (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  session_id  VARCHAR(64)  NOT NULL COMMENT '所属会话',
  role        VARCHAR(16)  NOT NULL COMMENT 'system / user / assistant',
  content     TEXT         NOT NULL COMMENT '消息内容',
  sources     VARCHAR(255) DEFAULT '' COMMENT 'RAG 命中的知识库分类，逗号分隔',
  tokens      INT          DEFAULT 0 COMMENT '估算 Token 数',
  created_at  DATETIME     DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_session (session_id)
) COMMENT='会话消息表';

-- ============================================================
-- 表 3：知识库文档表（RAG 语料）
-- ============================================================
CREATE TABLE IF NOT EXISTS lsy_kb_doc (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  category    VARCHAR(32)  NOT NULL COMMENT '知识分类：账号/评分/榜单/同城/会员/版权',
  keywords    VARCHAR(255) NOT NULL COMMENT '检索关键词，逗号分隔',
  content     TEXT         NOT NULL COMMENT '知识片段正文',
  created_at  DATETIME     DEFAULT CURRENT_TIMESTAMP
) COMMENT='客服知识库片段表';

-- ============================================================
-- 测试数据（≥8 条知识库片段，与 backend/knowledge.js 一致）
-- ============================================================
INSERT INTO lsy_kb_doc (category, keywords, content) VALUES
('账号', '注册,登录,手机号,密码', '豆瓣书影音账号注册：使用手机号接收验证码即可完成注册，一个手机号只能绑定一个账号。登录方式有两种：手机号+验证码，或手机号+密码。忘记密码时可在登录页点击「忘记密码」通过短信验证码重置。'),
('账号', '注销,封号,封禁,解封,违规', '账号注销与封禁规则：在「我的-设置-账号与安全」中可申请注销账号，注销后书影音档案将被永久清除且不可恢复。发布诈骗引流、色情、攻击他人等违规内容会导致账号被封禁，对处罚有异议可通过客服申诉。'),
('书影音档案', '看过,读过,听过,想看,在看,记录,档案', '书影音档案分为「想读/想看/想听、在读/在看/在听、读过/看过/听过」三个状态。在任意条目页点击相应状态按钮即可记录，记录时可同步打分（1-5星）、写短评、加入收藏。'),
('评分评论', '评分,打分,星级,评论,短评,长评', '评分规则：全站采用 1-5 星十分制。条目页点星即时生效，评分后 7 天内可修改一次。写短评 350 字以内，长评不少于 400 字。发布的评论可在「我的-动态」中删除。'),
('榜单', '榜单,排行,热门,排名,Top', '榜单规则：豆瓣榜单由全站用户评分与收藏行为实时计算生成，每日凌晨更新。「实时热门电影/剧集榜」反映最近 7 天关注度；「每月热门图书榜」每月 1 日更新 Top10。榜单不接受人工刷票。'),
('同城活动', '同城,活动,演出,展览,报名,购票,门票', '同城活动规则：当前城市默认按定位显示。免费活动在详情页点「参加」即可；售票活动跳转猫眼完成购买，退票以猫眼规则为准。平台展示活动信息不收取任何手续费。'),
('版权投诉', '版权,侵权,投诉,盗版,下架', '版权投诉：如发现页面存在侵权内容，可在条目页底部「举报」入口提交版权投诉，需上传权利证明材料，处理时效为 3-5 个工作日。受理结果将通过站内信通知。'),
('会员', '会员,VIP,付费,订阅,开通,扣费', '会员服务说明：书影音基础功能（记录、评分、评论、榜单）全部免费。会员专属权益包括无广告浏览、年度报告高级版与专属徽章。连续包月随时可在「我的-设置-会员中心」取消。');

INSERT INTO lsy_session (id, summary) VALUES ('lsy_demo_001', '演示会话：用户咨询注册与评分规则');
INSERT INTO lsy_message (session_id, role, content, sources) VALUES
('lsy_demo_001', 'user', '怎么注册账号？', ''),
('lsy_demo_001', 'assistant', '用手机号接收验证码即可完成注册…', '账号');

-- ============================================================
-- 重建验证：mysql -u root -p < 本文件 即可完成建库建表与测试数据导入
-- ============================================================

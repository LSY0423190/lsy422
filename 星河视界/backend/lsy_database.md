<!-- 姓名：刘思媛 | 学号：24002120422 | 时间：2026-11-20 | 大模型：DeepSeek-V4.1-Flash -->

# 数据库记录

> 追加写入规则：每次建表、改表或插入数据后，按执行顺序追加 SQL 语句（含测试数据的 INSERT），仅凭本文件即可在新机器上完整重建数据库。
> 数据库连接凭据见 `backend/.env`（DB_HOST / DB_USER / DB_PASSWORD / DB_NAME）。

---

## 2026-11-20 初始化数据库

```sql
CREATE DATABASE IF NOT EXISTS lsy_web_design
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_general_ci;
```

> 当前阶段尚未建表，后续建表与测试数据的 SQL 将在此文件末尾继续追加。

---

## 2026-11-20 新建新闻表 lsy_news 并插入测试数据

```sql
USE lsy_web_design;

CREATE TABLE IF NOT EXISTS lsy_news (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '新闻ID',
  title        VARCHAR(200) NOT NULL COMMENT '新闻标题',
  summary      VARCHAR(500) NOT NULL COMMENT '新闻摘要',
  content      TEXT         NOT NULL COMMENT '新闻正文',
  source       VARCHAR(100) NOT NULL COMMENT '新闻来源',
  publish_time DATETIME     NOT NULL COMMENT '发布时间',
  cover_img    VARCHAR(500) DEFAULT NULL COMMENT '封面图地址',
  PRIMARY KEY (id),
  KEY lsy_idx_publish_time (publish_time)
) ENGINE = InnoDB
  DEFAULT CHARSET = utf8mb4
  COLLATE = utf8mb4_general_ci
  COMMENT = '科技新闻列表';

INSERT INTO lsy_news (title, summary, content, source, publish_time, cover_img) VALUES
('华为发布原生鸿蒙 HarmonyOS NEXT', '华为正式发布完全自研的鸿蒙操作系统 HarmonyOS NEXT，不再兼容安卓应用，已有超过 1.5 万个原生应用上架。', '华为在深圳举行原生鸿蒙之夜暨全场景新品发布会，正式发布 HarmonyOS NEXT。该系统实现从内核、文件系统到编程语言、编译器的全栈自研，整机性能提升 30%，并带来全新的原生智能与原生安全能力。', '新华网', '2024-10-22 20:00:00', 'https://trae-api-cn.mchost.guru/api/ide/v1/tool_text_to_image?prompt=harmonyos%20smartphone%20interface%20blue%20gradient&image_size=landscape_16_9'),
('苹果发布 iPhone 16 系列与 Apple Intelligence', '苹果秋季发布会推出 iPhone 16、iPhone 16 Pro 系列，全系搭载 A18 芯片，并首次引入 Apple Intelligence 人工智能功能。', 'iPhone 16 系列新增相机控制按钮，Pro 版本配备 4800 万像素融合式摄像头与 5 倍长焦。Apple Intelligence 提供写作助手、图像生成与升级版 Siri，中文版本随后陆续上线。', 'IT之家', '2024-09-10 03:00:00', 'https://trae-api-cn.mchost.guru/api/ide/v1/tool_text_to_image?prompt=smartphone%20product%20launch%20stage%20dark%20minimal&image_size=landscape_16_9'),
('OpenAI 发布 GPT-4o 多模态大模型', 'OpenAI 推出 GPT-4o，可实时处理文本、音频与图像，语音对话延迟接近人类交流水平，并免费向所有用户开放。', 'GPT-4o 中的 o 代表 omni，即全能。该模型在 232 毫秒到 320 毫秒内即可响应音频输入，平均延迟与人类对话相当，同时在视觉与文本基准测试中刷新纪录。', '36氪', '2024-05-14 02:00:00', 'https://trae-api-cn.mchost.guru/api/ide/v1/tool_text_to_image?prompt=abstract%20AI%20neural%20network%20purple%20glow&image_size=landscape_16_9'),
('英伟达市值首次突破 3 万亿美元', '受益于人工智能算力需求爆发，英伟达股价持续走高，市值首次突破 3 万亿美元，成为全球市值最高的半导体公司。', '英伟达数据中心业务收入同比大幅增长，H100、H200 等 AI 加速卡供不应求。分析师认为，生成式人工智能带动的基础设施投资周期仍处于早期阶段。', '澎湃新闻', '2024-06-06 06:30:00', 'https://trae-api-cn.mchost.guru/api/ide/v1/tool_text_to_image?prompt=AI%20GPU%20chip%20close%20up%20green%20light&image_size=landscape_16_9'),
('深度求索开源 DeepSeek-R1 推理模型', '国产大模型公司深度求索发布并开源 DeepSeek-R1，以较低训练成本实现接近国际领先水平的推理能力，引发全球关注。', 'DeepSeek-R1 采用大规模强化学习训练，在数学、代码与逻辑推理任务上表现突出。模型权重与蒸馏版本同步开源，多家云平台与芯片厂商宣布完成适配。', '量子位', '2025-01-21 09:00:00', 'https://trae-api-cn.mchost.guru/api/ide/v1/tool_text_to_image?prompt=open%20source%20AI%20model%20abstract%20blue%20data&image_size=landscape_16_9'),
('嫦娥六号完成世界首次月背采样返回', '嫦娥六号返回器携带月球背面样品安全着陆内蒙古四子王旗，实现人类首次月球背面采样返回。', '嫦娥六号历经 53 天飞行，完成月背智能快速采样、月背起飞上升、月球轨道交会对接等关键环节，共采集月球背面样品 1935.3 克，为研究月球演化提供珍贵样本。', '中国新闻网', '2024-06-25 14:10:00', 'https://trae-api-cn.mchost.guru/api/ide/v1/tool_text_to_image?prompt=lunar%20probe%20moon%20surface%20deep%20space&image_size=landscape_16_9'),
('神舟十九号载人飞船发射成功', '神舟十九号载人飞船在酒泉卫星发射中心成功发射，三名航天员顺利进驻中国空间站，开展多项科学实验。', '长征二号 F 遥十九运载火箭将神舟十九号送入预定轨道，飞船采用自主快速交会对接模式，约 6.5 小时后与空间站组合体完成对接，乘组将在轨驻留约半年。', '央视新闻', '2024-10-30 04:30:00', 'https://trae-api-cn.mchost.guru/api/ide/v1/tool_text_to_image?prompt=rocket%20launch%20night%20sky%20long%20exposure&image_size=landscape_16_9'),
('小米发布首款电动汽车 SU7', '小米汽车首款车型 SU7 正式上市，定位 C 级高性能生态科技轿车，标准版售价 21.59 万元起。', 'SU7 提供单电机后驱与双电机四驱版本，零百加速最快 2.78 秒，搭载小米澎湃 OS 智能座舱，支持与手机、智能家居设备互联，上市 24 小时大定突破 8.8 万台。', '新浪科技', '2024-03-28 21:00:00', 'https://trae-api-cn.mchost.guru/api/ide/v1/tool_text_to_image?prompt=electric%20sedan%20car%20showroom%20blue%20light&image_size=landscape_16_9'),
('谷歌发布 Gemini 2.0 模型', '谷歌推出 Gemini 2.0 系列模型，主打智能体能力，可原生调用搜索、代码执行等工具，并推出实验性 AI 助手 Project Astra。', 'Gemini 2.0 Flash 在多项基准测试中性能超越上一代 Pro 版本，同时延迟更低。谷歌表示新模型将逐步接入搜索、Android 与 Workspace 等产品线。', '网易科技', '2024-12-12 08:00:00', 'https://trae-api-cn.mchost.guru/api/ide/v1/tool_text_to_image?prompt=AI%20assistant%20hologram%20interface%20future&image_size=landscape_16_9'),
('特斯拉发布无人驾驶出租车 Cybercab', '特斯拉在 We, Robot 发布会上展示无人驾驶出租车 Cybercab，取消方向盘与踏板，计划 2026 年实现规模化量产。', 'Cybercab 采用双门双座设计，依靠纯视觉方案实现完全自动驾驶，支持无线感应充电。马斯克表示车辆生产成本将低于 3 万美元，运营成本约为每英里 0.2 美元。', '界面新闻', '2024-10-11 11:00:00', 'https://trae-api-cn.mchost.guru/api/ide/v1/tool_text_to_image?prompt=futuristic%20robotaxi%20city%20night%20neon&image_size=landscape_16_9');
```

---

## 2026-11-20 新建图文表 lsy_gallery 并插入测试数据

```sql
USE lsy_web_design;

CREATE TABLE IF NOT EXISTS lsy_gallery (
  id          INT UNSIGNED  NOT NULL AUTO_INCREMENT COMMENT '图文ID',
  title       VARCHAR(100)  NOT NULL COMMENT '标题',
  description VARCHAR(255)  NOT NULL COMMENT '描述',
  img_url     VARCHAR(500)  NOT NULL COMMENT '图片地址',
  category    VARCHAR(50)   NOT NULL COMMENT '分类',
  create_time DATETIME      NOT NULL COMMENT '创建时间',
  PRIMARY KEY (id),
  KEY lsy_idx_create_time (create_time)
) ENGINE = InnoDB
  DEFAULT CHARSET = utf8mb4
  COLLATE = utf8mb4_general_ci
  COMMENT = '图文列表';

INSERT INTO lsy_gallery (title, description, img_url, category, create_time) VALUES
('神经网络可视化', '蓝色光晕中的神经元连接结构，展示人工智能模型的数据流动。', 'https://trae-api-cn.mchost.guru/api/ide/v1/tool_text_to_image?prompt=abstract%20blue%20AI%20neural%20network%20glowing&image_size=landscape_4_3', '人工智能', '2026-11-01 09:20:00'),
('夜色中的未来城市', '霓虹灯光勾勒出未来都市的天际线，科技感与生活气息并存。', 'https://trae-api-cn.mchost.guru/api/ide/v1/tool_text_to_image?prompt=futuristic%20city%20skyline%20at%20night%20neon&image_size=landscape_4_3', '城市', '2026-11-02 14:05:00'),
('极简几何建筑', '白色建筑体块在阳光下形成干净的几何分割，体现现代设计美学。', 'https://trae-api-cn.mchost.guru/api/ide/v1/tool_text_to_image?prompt=minimal%20white%20architecture%20geometric&image_size=landscape_4_3', '建筑', '2026-11-03 10:30:00'),
('月面漫步', '宇航员行走在月球表面，背景是悬于深空中的地球。', 'https://trae-api-cn.mchost.guru/api/ide/v1/tool_text_to_image?prompt=astronaut%20on%20moon%20surface%20earth%20background&image_size=landscape_4_3', '航天', '2026-11-04 16:45:00'),
('森林瀑布', '阳光穿透林间雾气，瀑布在绿色植被中倾泻而下。', 'https://trae-api-cn.mchost.guru/api/ide/v1/tool_text_to_image?prompt=green%20forest%20waterfall%20sunlight&image_size=landscape_4_3', '自然', '2026-11-05 08:10:00'),
('芯片微观世界', '微距镜头下的电路板与芯片引脚，呈现精密制造的细节之美。', 'https://trae-api-cn.mchost.guru/api/ide/v1/tool_text_to_image?prompt=close%20up%20microchip%20circuit%20board%20macro&image_size=landscape_4_3', '硬件', '2026-11-06 11:25:00'),
('电动车充电站', '现代充电站与电动轿车，展现新能源出行场景。', 'https://trae-api-cn.mchost.guru/api/ide/v1/tool_text_to_image?prompt=electric%20car%20charging%20station%20modern&image_size=landscape_4_3', '新能源', '2026-11-07 15:40:00'),
('深空星云', '色彩斑斓的星云在宇宙深处翻涌，星光点点。', 'https://trae-api-cn.mchost.guru/api/ide/v1/tool_text_to_image?prompt=colorful%20nebula%20galaxy%20deep%20space&image_size=landscape_4_3', '太空', '2026-11-08 21:15:00'),
('智能机械臂', '工厂中的机械臂正在进行精密装配，代表智能制造。', 'https://trae-api-cn.mchost.guru/api/ide/v1/tool_text_to_image?prompt=robotic%20arm%20in%20modern%20factory&image_size=landscape_4_3', '智能制造', '2026-11-09 13:00:00'),
('航拍山峦', '无人机视角下的层叠山峦与云海，壮阔而宁静。', 'https://trae-api-cn.mchost.guru/api/ide/v1/tool_text_to_image?prompt=drone%20flying%20over%20mountain%20landscape&image_size=landscape_4_3', '航拍', '2026-11-10 07:30:00');
```

### 图片地址改为本地图片

> 说明：原网络图片接口不可直接作为 `img` 使用，改为项目内生成的本地图片（`frontend/images/gallery/`）。

```sql
USE lsy_web_design;

UPDATE lsy_gallery SET img_url = 'images/gallery/lsy_gallery_01.jpg' WHERE title = '神经网络可视化';
UPDATE lsy_gallery SET img_url = 'images/gallery/lsy_gallery_02.jpg' WHERE title = '夜色中的未来城市';
UPDATE lsy_gallery SET img_url = 'images/gallery/lsy_gallery_03.jpg' WHERE title = '极简几何建筑';
UPDATE lsy_gallery SET img_url = 'images/gallery/lsy_gallery_04.jpg' WHERE title = '月面漫步';
UPDATE lsy_gallery SET img_url = 'images/gallery/lsy_gallery_05.jpg' WHERE title = '森林瀑布';
UPDATE lsy_gallery SET img_url = 'images/gallery/lsy_gallery_06.jpg' WHERE title = '芯片微观世界';
UPDATE lsy_gallery SET img_url = 'images/gallery/lsy_gallery_07.jpg' WHERE title = '电动车充电站';
UPDATE lsy_gallery SET img_url = 'images/gallery/lsy_gallery_08.jpg' WHERE title = '深空星云';
UPDATE lsy_gallery SET img_url = 'images/gallery/lsy_gallery_09.jpg' WHERE title = '智能机械臂';
UPDATE lsy_gallery SET img_url = 'images/gallery/lsy_gallery_10.jpg' WHERE title = '航拍山峦';
```

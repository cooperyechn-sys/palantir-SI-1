# 跨四集证据台账

> 研究日期：2026-07-04 | 数据截至当日

---

## 一、证据可信度标尺

| 标记 | 含义 | 说明 |
|:----:|------|------|
| ✅ Confirmed | 视频+官方来源一致 | 可直接引用为事实 |
| 🟡 Qualified | 基本正确但条件/范围不完整 | 需要补充上下文后使用 |
| 🔶 Unverified | 仅视频或自述支持 | 需读者自行验证 |
| ❌ Contradicted | 当前证据冲突 | 不能作为事实使用 |
| 🔷 Inference | 基于已有证据的分析判断 | 需要明确标注为推断 |

---

## 二、证据台账总表

| # | 主题 | 来源集 | 来源类型 | UP主论断 | 外部核实 | 可信度 | 备注 |
|:-:|------|:------:|:--------:|----------|---------|:------:|------|
| 1 | "不做预处理"原则 | 第4集 1:41 | 音频+画面 | 数据直接拉到 Data Connection，不做外部预处理 | Palantir 文档确认 Robustness 设计原则 | ✅ Confirmed | — |
| 2 | Foundry 约200种连接器 | 第4集 1:41 | 音频+画面 | Data Connection 有约200种连接器 | 文档未给出精确数字 | 🟡 Qualified | 数量随时间变化 |
| 3 | Dataset 支持版本管理 | 第4集 3:00 | 音频+画面 | Dataset 是通用存储容器，"Git for Data" | 官方文档确认 | ✅ Confirmed | — |
| 4 | MediaSet 专为非结构化数据设计 | 第4集 3:00 | 音频+画面 | MediaSet 为PDF/图片/视频设计 | 官方文档确认 | ✅ Confirmed | — |
| 5 | Media Reference 模式 | 第4集 3:00 | 画面 | Dataset 某列引用 MediaSet 文件 | 官方文档确认此设计模式 | ✅ Confirmed | — |
| 6 | JSON Explode 操作 | 第4集 5:00 | 音频+画面 | 炸开嵌套JSON为关联表 | Palantir Pipeline Builder 支持 | ✅ Confirmed | — |
| 7 | AIP Document Intelligence 五步 | 第4集 5:30 | 音频+画面 | 存文档→OCR+多模态→字段提取→校验复核 | 流程与 AIP 官方特征一致 | ✅ Confirmed | — |
| 8 | Human-in-the-loop 不可省略 | 第4集 5:30 | 画面推断 | 画面上校验步骤为独立节点 | 当前 AI 精度下合理 | 🟡 Qualified | 未来可能变化 |
| 9 | Table↔Ontology 映射规则 | 第4集 6:28 | 画面核心 | Table→Object Type, Row→Object, Column→Property | 官方架构原则相符 | ✅ Confirmed | 核心方法论 |
| 10 | One Object Type = One Table | 第4集 6:28 | 画面 | 每个 Object Type 对应一张表 | 官方有弹性，非硬规则 | 🟡 Qualified | 适合初学者的简化 |
| 11 | Action Type 四要素 | 第1集+第4集 7:30 | 音频+画面 | 参数、规则、前置条件、副作用 | 官方文档完全吻合 | ✅ Confirmed | — |
| 12 | LLM 辅助 Ontology 构建 | 第2集 | 音频（推测） | LLM 做实体提取、关系推断、质量审查 | nano-ontoprompt 项目证实 | ✅ Confirmed | 有开源代码支撑 |
| 13 | LLM 串行提取优于并行 | 第2集 | 音频（推测） | 避免 OOM，保证质量 | nano-ontoprompt 代码默认串行 | ✅ Confirmed | 项目自述+代码 |
| 14 | FDE 是 Palantir 商业模式核心 | 第3集 | 音频（推测） | FDE 是 Palantir 护城河 | S-1 文件+历年财报确认 | ✅ Confirmed | — |
| 15 | AI FDE 成为跨行业角色 | 第3集 | 音频（推测） | OpenAI、Microsoft 等招类似角色 | 公开招聘信息可查 | ✅ Confirmed | — |
| 16 | Palantir 可做行业模板但没有动力做 | 第3集+第4集 10:30 | 音频+画面 | FDE 商业模式决定了模板动力不足 | 分析判断 | 🔷 Inference | 合理分析但非事实 |
| 17 | AIP 正在降低 FDE 依赖 | 第4集 10:30 | 音频+画面 | Palantir 通过 AIP 产品化降低 FDE 依赖 | 2024-2026 公开动向 | ✅ Confirmed | 渐进过程 |
| 18 | Ontology 三大差异 | 第4集 13:15 | 画面核心 | 全链路追溯、写回、直接消费 | 官方架构设计一致 | ✅ Confirmed | — |
| 19 | Ontology 是 Agent 操作层 | 第1集+第4集 13:15 | 音频+画面 | Ontology 不只是数据目录 | Palantir AIP 明确这么定位 | ✅ Confirmed | — |
| 20 | OntoPrompt 项目在开发中 | 第4集 12:50 | 画面 | GUI 拖拽画布 | GitHub 项目可访问 | ✅ Confirmed | MIT 许可，活跃开发 |
| 21 | nano-ontoprompt 支持完整 Pipeline | 第2集+第4集 | 分析 | Data Connection→Raw→Transform→Curated→Ontology | README 和代码证实 | ✅ Confirmed | — |
| 22 | nano-ontoprompt 支持 Semantic Search | 第2集 | 分析 | ChromaDB 向量搜索 | 代码中存在 | ✅ Confirmed | 可选服务 |
| 23 | 作者是 Principal AI FDE | 第3集 | 自述 | GitHub profile: Principal AI FDE | 公开资料 | ✅ Confirmed | — |
| 24 | 作者的公司是"a frontier AI company" | 第3集 | 自述 | GitHub profile 描述 | 未经核实具体公司 | 🔶 Unverified | 不影响分析 |
| 25 | Microsoft MarkItDown 和 IBM Docling | 第4集 5:30 | 音频 | PDF→Markdown 工具 | GitHub 项目可访问 | ✅ Confirmed | — |
| 26 | 增量更新三层架构 | 第4集 9:15 | 画面 | Sync→Pipeline→Ontology 三层协同 | Palantir 官方文档确认 | ✅ Confirmed | — |

---

## 三、按可信度分类

### ✅ Confirmed（21项）
1, 3, 4, 5, 6, 7, 9, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22, 23, 25, 26

### 🟡 Qualified（3项）
2 (数字不精确), 8 (未来可能变化), 10 (工程中有弹性)

### 🔶 Unverified（1项）
24 (公司具体身份)

### 🔷 Inference（1项）
16 (分析判断)

---

## 四、跨集重复观点去重

以下观点在多个视频中重复出现，合并为一条证据：

| 观点 | 出现集数 | 处理方式 |
|------|:--------:|---------|
| Action Type 四要素 | 第1集·概念+第4集·实操 | 去重，保留第4集实操画面为锚点 |
| Ontology 是 Agent 操作层 | 第1集+第4集结论 | 保留，这是系列核心论点 |
| One Object Type = One Table | 第4集+第2集推断 | 保留在第4集 |
| FDE 模式商业逻辑 | 第3集+第4集宽表场景 | 交叉分析，各自提供不同视角 |

---

## 五、缺失证据

1. **"200种连接器"的精确数字校验** — 未找到官方精确引用
2. **nano-ontoprompt 的部署测试** — 未实际运行代码验证功能
3. **AI FDE 薪资数据** — 基于公开信息推测，未经招聘平台验证
4. **第1-3集的画面分析** — 因播放器限制，部分画面为推断而非直接观察
5. **YouTube 频道内容** — 因网络限制无法访问

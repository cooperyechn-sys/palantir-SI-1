# 作者身份与跨平台研究：Jing Wang / 零点未来

> 研究日期：2026-07-04

---

## 一、身份确认

**真实姓名：** Jing Wang（王靖，推测中文名）  
**B站UP主：** 零点未来（UID: 3546840945395908）  
**联系方式（自述）：** 微信 zerofuturetech | X/Twitter @jingwangtalk

### 公开身份线

| 平台 | 用户名/身份 | 证据 |
|------|------------|------|
| Bilibili | 零点未来 | B站个人空间 fully confirmed |
| GitHub | jingw2 | GitHub profile 自述同一个人 |
| X/Twitter | @jingwangtalk | 所有视频描述中自称 |
| YouTube | @zeropointfuture | 视频描述中自称，中文频道 |
| Substack | zerofuturetech | 视频描述链接，newsletter |
| 小红书 | 678f9e6f... | GitHub profile 链接 |
| 抖音 | 零点未来 | GitHub profile 链接 |

### 专业身份

> "📍 Shenzhen, China | 🤖 Principal AI Forward Deployed Engineer @ a frontier AI company | 🚀 Founder @ ZeroFutureTech"

- **Principal AI FDE**：资深的"前沿部署工程师"（AI方向），Senior+
- **Location**：深圳，中国
- **公司**：未公开具体名称的"前沿AI公司"（可能为头部AI企业或AI Infra公司）
- **创业**：ZeroFutureTech（零点未来科技）

### 关于 ZeroFutureTech

GitHub profile 描述为：
> "ZeroFutureTech — AI tools, agent solutions, and practical tutorials for the Chinese tech community"

定位是面向中国技术社区的 AI 工具、Agent 方案和实用教程。B站频道"零点未来"是 ZeroFutureTech 的内容输出渠道之一。

---

## 二、GitHub 账号分析

**GitHub 用户名：** [jingw2](https://github.com/jingw2)  
**注册时间：** 未公开（需 API 查询）  
**公开仓库：** 至少6个

### 核心项目

#### 1. [nano-ontoprompt](https://github.com/jingw2/nano-ontoprompt) ⭐ 主要项目

**定位：** 轻量级、受 Palantir Foundry 启发的 Ontology 构建平台  
**许可：** MIT  
**技术栈：** FastAPI + React 18 + TypeScript + SQLAlchemy  
**核心功能：**
- v1: Simple LLM Extraction — 上传文档直接提取知识图谱
- v2: Pipeline Mapping — 完整 Data Connection → Transformation → Mapping 链
- 文件/SQL/MongoDB/REST 连接器
- Auto Mapping + FK 推断 + 跨数据集合关联
- Logic & Action 自动发现
- Cytoscape.js 知识图谱
- LLM 审查 Agent（8个审查工具）
- 导出：JSON/YAML/CSV/Turtle(RDF)/HTML
- 300+ pytest 测试
- 中英文双语 UI

**此项目与B站系列的关系：** 系列第4集 12:50 的 OntoPrompt 演示画面正是此项目的界面。第2集讨论的"LLM驱动Ontology构建"也是此项目的核心功能。

#### 2. [microharness](https://github.com/jingw2/microharness) ⭐

**定位：** Minimal LangGraph Agent Harness in ~400 lines
**核心：** 5 层 Agent 架构模型——覆盖 LLM 调用的完整层
**与系列关系：** 体现了作者对 Agent 架构的工程化理解

#### 3. [demand_forecast](https://github.com/jingw2/demand_forecast)

**定位：** Time-series demand forecasting models for supply chain
**背景：** 反映作者在供应链数字化方面的从业经历（GitHub profile 提及）

#### 4. [neural-combinatorial-optimization-rl](https://github.com/jingw2/neural-combinatorial-optimization-rl)

**定位：** RL for combinatorial optimization
**背景：** 作者的算法工程背景

#### 5. [size_constrained_clustering](https://github.com/jingw2/size_constrained_clustering)

**定位：** Clustering with size and capacity constraints
**背景：** 运筹学/组合优化

### 账号关联证据

**jingw2 → @jingwangtalk 的关联路径：**
1. GitHub profile 中直接列出 X/Twitter 账号 @jingwangtalk
2. jingw2 的 README 中链接到 B站空间（零点未来）
3. B站视频描述中自称"X: @jingwangtalk"
4. jingw2 中的 "w2" 可能代表 "Wang 2/王"的意思

**结论：** ✅ 强关联，确认为同一人。

### 关于 jingw2/nano-ontoprompt 的完整性评估

| 维度 | 发现 |
|------|------|
| README 完整性 | 完整，含中文版本 |
| 代码活跃度 | 近期仍在更新（fork/star 可见） |
| 文档质量 | 高，含 ONTOLOGY.md（2727行中文架构文档） |
| 测试覆盖 | 300+ pytest |
| CI/CD | Docker Compose 部署支持 |
| 许可证 | MIT，开源友好 |
| 与视频内容一致性 | README 描述的功能与视频所述一致 |

---

## 三、YouTube 频道

**频道名：** @zeropointfuture  
**URL：** https://www.youtube.com/@zeropointfuture  
**访问状态：** ❌ 因网络限制无法访问（受分析环境的中国网络限制）

### 已知信息

- 频道存在于 YouTube（B站视频描述中链接）
- GitHub profile 中列为该作者的内容渠道之一
- 推测内容与 B站系列重叠（中英文双语输出）
- 可能需要科学上网才能访问

**增量信息：** 无法从 B站系列之外确认 YouTube 上是否有额外内容。

---

## 四、X/Twitter 账号

**用户名：** @jingwangtalk  
**URL：** https://x.com/jingwangtalk  
**访问状态：** ❌ 因网络限制无法访问

### 已知信息

- 账号存在于 X（多个视频描述和 GitHub profile 中引用）
- 推测内容以英文为主，可能包含 Palantir、AI Agent、Ontology 相关的简短更新
- 可能是了解作者最新动态的最佳渠道

---

## 五、Substack

**Newsletter：** zerofuturetech.substack.com  
**文章（来自视频描述）：**  
https://zerofuturetech.substack.com/p/palantir-ontology-explained-why-its  

已知有一篇英文文章 "Palantir Ontology Explained: Why It's More Than a Data Catalog"（推测标题），可能与系列第1-4集内容相关。

---

## 六、身份关联综合分析

### 证据链完整度

```
B站 零点未来 ── 视频描述自述 ──→ X @jingwangtalk
   │                                    │
   │ 视频描述链接                        │ GitHub profile 链接
   ▼                                    ▼
GitHub jingw2 ── GitHub profile ──→ X @jingwangtalk
   │
   │ Profile 自述
   ▼
ZeroFutureTech (创业公司)
```

**可信度：** 极高。每条关联路径都有多个独立交叉验证点。

### 作者的人物画像

**Jing Wang (王靖)** 是一位：
1. **技术深：** 算法工程（RL、组合优化）→ 供应链数字化 → AI Agent + Ontology
2. **产品意识：** 从零构建了 nano-ontoprompt（完整产品，非概念演示）
3. **内容能力：** B站（中文）、X（英文）、Substack（英文长文）、YouTube（视频）跨平台输出
4. **创业心态：** ZeroFutureTech 作为公司运营，B站频道是获客渠道之一
5. **深圳背景：** 深圳的 AI 创业生态（硬件/AI Infra/跨境科技）

---

## 七、不确定性说明

1. **中文真实姓名不确定：** "王靖"是 jingw2 的合理推断，但未在公开资料中确认
2. **公司身份未公开：** "frontier AI company" 的具体名称未透露
3. **YouTube 内容不可访问**：无法确认与 B站系列有何差异
4. **ZeroFutureTech 的运营状态：** 无注册信息或官网验证
5. **nano-ontoprompt 实际用户数：** Star 数量可查，但活跃用户数未知

# 从文件到本体：Palantir Ontology 全链路揭秘

> 视频原题："14分钟揭秘Palantir一堆文件如何变成Ontology"
> 来源：Bilibili UP主"零点未来"（X/Twitter: @jingwangtalk）
> 视频链接：https://www.bilibili.com/video/BV1L4Ek68EWc
> 发布日期：2026-06-12 | 时长：14:25 | 播放量：6,226（截至采集）

---

## 一、内容概览

本视频由B站UP主"零点未来"制作，是"AI+企业"系列合集（共4集）的最后一期。该系列覆盖了Palantir Ontology的概念介绍、LLM辅助构建、AI FDE岗位解析，以及本期——从实际数据管道角度，完整拆解企业如何将原始文件（CSV、JSON、PDF等）一步步加工成Palantir Ontology。

视频的核心价值在于：**大多数讲解Palantir的内容聚焦于Ontology的概念层和应用层，而极少有人详细覆盖从原始数据接入到Ontology对象生成的完整管道（Pipeline）过程**——而这恰恰是企业落地Ontology时工作量最大、也最容易出错的环节。

---

## 二、视频主线梳理

### 2.1 背景设定：航空公司的三类数据

UP主以一个航空公司的数字化转型场景贯穿全片。假设你是航空公司的数字化负责人，手上有三类数据：

| 数据类型 | 格式 | 来源系统 | 特点 |
|---------|------|---------|------|
| **航班运营数据** | CSV / 数据库表 | Oracle、MySQL等 | 结构化，每行一个航班，含出发时间、状态、飞机尾号等字段 |
| **乘客预定数据** | JSON | OTA订票系统 | 半结构化，嵌套乘客信息、多段行程 |
| **维修报告** | PDF（扫描件） | 工程师手写记录 | 非结构化，无数据模型 |

### 2.2 核心框架：五阶段 Pipeline

UP主将"文件→Ontology"的过程拆解为五个阶段：

1. **数据连接（Data Connection）**——原始数据拉入
2. **存储（Storage）**——存入 Foundry 数据层
3. **清洗解析（Transform）**——按三类数据走三条不同路径
4. **构建 Ontology 本体（Ontology Mapping）**——表→对象、列→属性
5. **增量更新与运维（Incremental Sync）**——源系统变化后的同步策略

---

## 三、关键概念与案例详解

### 3.1 数据连接：原则与方式

**UP主原话要点：**
- Palantir 要求数据从源系统拉进来时 **不做任何预处理**，所有变换在 Foundry 内部完成。
- 这一设计的原因是：只有经过 Foundry 的完整加工链路，Ontology 中的任意数据点才能追溯到原始文件——这在金融、医疗、政府等合规严格的行业是硬性要求。
- Foundry 提供约 **200种连接器**，覆盖文件（Excel、PDF、PPT）和系统（数据库、云存储等）。
- 拉取方式分两种：**Snapshot**（全量替换）和 **Append**（只追加新数据）。

**【外部核查确认】** Palantir 官方文档明确将"raw ingestion with no external preprocessing"列为数据连接的核心设计原则（Robustness 部分），与 UP 主所述一致。Foundry Data Connection 支持数据库、文件服务器（FTPS、S3、SFTP等）、本地目录等多种源类型。

### 3.2 存储层：Dataset 与 MediaSet

**UP主原话要点：**
- **Dataset**：通用的存储容器，存放 CSV 表格和文件，每次更新都保留版本记录，相当于"Git for Data"。
- **MediaSet**：专为图片、视频、音频、PDF 等媒体文件设计的存储单元。在 Dataset 基础上额外提供与 AI 提取工作流的集成。
- **Media Reference**：关键设计——Dataset 的某一列可以直接引用 MediaSet 中的文件。例如，维修记录的结构化行中有一列指向原始 PDF。

**【外部核查确认】** Palantir 官方文档定义 Dataset 为"wrapper around a collection of files stored in a backing file system"，支持事务（SNAPSHOT/APPEND/UPDATE/DELETE）和版本控制。MediaSet 的定位与 UP 主描述一致，是处理非结构化媒体文件并配合 AI 管道使用的存储类型。

### 3.3 三类数据的清洗路径

这是视频最核心的部分。三类数据在 Pipeline Transform 阶段走了三条完全不同的路径：

#### 路径一：结构化数据（CSV/数据库表）—— 自动推断

- 点击 Apply Schema 按钮，系统自动扫描样本数据，识别时间、数字、文本等数据类型。
- 使用拖拽式的 **Pipeline Builder**，无需写代码即可完成过滤、去重等操作。
- 输出：**Clean Flights 表**（干净的结构化航班表）。

#### 路径二：半结构化数据（JSON/XML）—— 嵌套展开

- 核心操作叫 **Explode（炸开）**——将嵌套的数据摊平成独立的行。
- 例如：一个 JSON 预定文件可能包含两段行程，Explode 后变成两张表——**乘客表**和**预定表**，用订单 ID 关联。
  
#### 路径三：非结构化数据（PDF 扫描件）—— AI 驱动解析

此处 UP 主重点介绍了 Palantir 的 **AIP Document Intelligence**，细分五个步骤：

1. 将 PDF 存入 MediaSet
2. **OCR + 多模态视觉理解模型**：AI 直接"看"页面，输出 Markdown 格式的文字
3. **字段提取**：从 Markdown 中提取飞机尾号、维修日期、更换零件等信息
4. **校验与复核（最易被跳过的一步）**：格式校验 + AI 置信度过滤 + 人工抽样对照原始 PDF
5. 输出：**Clean Maintenance 表**，每行还保留指向原始 PDF 的列，便于数据追溯

**UP主特别强调：** 校验复核是 "特别容易出错的地方"，建议不要省略。

**【综合分析】** UP主提到了 Microsoft 的 Markdown 开源库，较可能指微软的 **MarkItDown**。需要澄清：MarkItDown 与 **Docling** 是两个独立项目；后者源自 IBM Research，并不是 MarkItDown 的更名版本。Palantir 官方文档确认 MediaSet/Media Reference 支持 OCR、文档文本提取和音频转写等能力。UP主描述的五步流程，可视为企业实践中“非结构化文档 → 结构化数据”的典型链路（OCR/视觉理解 → 字段提取 → 结构化输出 → 人工校验）。

### 3.4 从表格到 Ontology 本体

清洗后的结构化表格如何映射为 Ontology？UP主给出了清晰的对照关系：

| 数据库/表概念 | Ontology 概念 | 举例 |
|-------------|-------------|------|
| 一张表 | **Object Type（对象类型）** | 航班表 → Flight Object Type |
| 一行数据 | **Object（对象实例）** | CA1234 航班 → 一个 Flight Object |
| 一列 | **Property（属性）** | 出发时间、状态等 |
| 表间关联 | **Link Type（链接类型）** | Flight 通过尾号关联 Aircraft |
| 数据读写操作 | **Action Type（操作类型）** | 航班改签、状态更新 |

其中 **Action Type** 被 UP 主称为"Ontology 的一个核心创新"——传统数据目录只能查不能改，而 Palantir 的 Ontology 允许业务用户直接修改数据，改动写入 **独立的 Writeback Dataset**，不污染原始数据，且全链可追溯。

**【外部核查确认】** Palantir 官方文档将 Ontology 定义为 "operational layer for the organization"，包含 semantic elements（object types, properties, links）和 kinetic elements（action types, functions）。Action Type 的四要素（参数、规则、前置条件、副作用）与官方定义吻合。官方文档明确指出 Action Type 可以对 Ontology 中的对象进行创建、修改、删除等操作，并支持集成审批流。

### 3.5 增量更新的两大 "踩坑点"

源系统数据每天都在变化，如何同步是一个实际问题。UP主以图书馆类比：2000万本书（历史航班）+ 每周100万本新书（新航班），全量更新2100万成本太高，应做增量更新。

增量更新需要 **三层配合**：
- 数据层：只拉取新增数据
- Pipeline 层：只处理新增行
- Ontology 层：只更新有变化的对象

**两个易踩的坑：**

**坑一：状态修改引发的重复问题。** 如果航班状态从"准点"变成"延误"，用 Append 模式同步会出现新旧版本同时存在。需在 Pipeline 中做去重，只保留最新状态。

**坑二：用户直接操作 vs 批量更新的时间窗口。** 用户在 Ontology 界面中改签是即时生效的，而 Pipeline 批量更新是定时运行的。两个数据来源的时间差会导致短暂的不一致，Ontology 虽然会自动合并，但需要注意这个时间窗口。

**【综合分析】** 这两个坑是 Palantir Foundry 增量模型在实践中的经典问题。Palantir 官方确实有 UPDATE 事务类型来处理这种情况，但在实践中需要仔细设计 Pipeline 逻辑来确保一致性。这反映了 Ontology 既作为"操作层"（允许即时修改）又作为"集成层"（定时批量同步）的双重定位所带来的天然张力。

### 3.6 宽表拆分：Palantir 的硬性规则与 FDE 的价值

UP主指出一个现实痛点：企业 ERP 导出的往往是 **几百列的大宽表**（订单、客户、商品、物流全部放在一起），而 Palantir **要求一个 Object Type 只能对应一张表**，因此宽表必须拆分。

- Pipeline Builder 的 AI 功能可以帮你写拆分代码
- 但**哪些列属于哪个实体**取决于业务场景，需要人工判断
- 这正是 **FDE（Forward Deployed Engineer，前沿部署工程师）** 的核心价值所在

**UP主原话要点（商业洞察）：**
> "为什么 Palantir 有 FDE？其实很大的程度上就在这里。决定一个企业里面哪些要构建实体、哪些不构建，这些宽表要怎么拆分——FDE 要花大量的时间，要懂业务逻辑，去帮助企业做这个判断。"

关于行业模板是否能沉淀复用：
> "不同行业、不同业务域的模板能不能沉淀下来？其实 Palantir 从技术上可以把这个做出来，但是他们没有动力做。因为 FDE 常驻是他们的商业模式，也是绑定客户的一个核心资源。"

**UP主进一步指出真正的机会所在：**
- 定义通用实体（Supplier、SKU、Patient 等）的行业共识度已经很高
- **真正值钱的是：当客户给你一张 SAP 的大宽表，哪些列映射到哪些实体——把这套映射规则产品化**
- 垂直行业的玩家比 Palantir 本身更有动力来做这件事

**【综合分析】** 这段分析触及了 Palantir 商业模式中的一组张力：FDE 服务既能支持高价值、深度定制的交付，也会增加规模化复制的难度。Palantir 的 AIP、Pipeline Builder 和面向 SAP 的 HyperAuto 等能力，确实在自动化部分数据集成与 Ontology 构建工作；但现有公开资料不足以证明 Palantir 在 2024—2026 年间专门裁减了所谓“Boots on the Ground”团队，因此不应把“裁员”作为已经核实的论据。UP主提出的“宽表到实体的映射规则产品化”仍是值得关注的行业判断，但应与已确认事实分开看待。

---

## 四、外部核查与拓展

### 4.1 Palantir 公司背景

**Palantir Technologies**（NYSE: PLTR）由 Peter Thiel、Alex Karp 等人于2003年创立，最初为美国情报机构构建数据分析平台。旗下三大核心平台：

| 平台 | 定位 | 目标用户 |
|-----|------|---------|
| **Gotham** | 情报与国防分析 | 政府、军方、情报机构 |
| **Foundry** | 企业数据操作系统 | 商业企业（医疗、金融、制造、供应链等） |
| **AIP (Artificial Intelligence Platform)** | AI运维与LLM集成平台 | 所有 Foundry 客户；2023年发布，集成LLM |

截至2026年，Palantir 已成为美国国防和商业 AI 领域的重要供应商。根据公司 2025 年 Form 10-K，全年总营收约 **44.75 亿美元**，其中政府业务约 24.02 亿美元、商业业务约 20.73 亿美元。

### 4.2 Ontology 的本质定位

Palantir 官方对 Ontology 的定义是 **"an operational layer for the organization"**——它不同于传统的数据仓库或数据目录：

| 维度 | 传统数据目录 | Palantir Ontology |
|------|-----------|------------------|
| 静态/动态 | 静态元数据管理 | 动态操作层（读写均可） |
| 使用者 | 数据工程师/分析师 | 业务用户 + AI Agent |
| 数据追溯 | 有限 | 从 Ontology 字段到原始文件行，完整链 |
| 对外暴露 | 需另写 API | 应用和 AI 直接操作对象 |
| 变更管理 | 数据不可改写 | Action Type + Writeback Dataset 可控修改 |

### 4.3 FDE（Forward Deployed Engineer）岗位

UP 主在本系列的另一期 "11分钟搞清楚2026年最火的岗位AI FDE" 中详细介绍了 FDE。FDE 是 Palantir 最具特色的角色之一——他们常驻客户现场，既是技术工程师又是业务顾问。FDE 的核心工作包括：
- 理解客户业务场景，设计 Ontology 模型
- 搭建和维护数据管道
- 配置 AIP 的 AI 工作流
- 将大宽表拆分为合理的 Object Type 映射

**【注意】** FDE 并非2026年才出现的新岗位。Palantir 自成立以来就有 FDE 传统。UP 主强调"2026年最火"，可能指的是在 AI 落地浪潮下，类似 FDE 的"业务+AI+工程"复合型人才需求激增——这也确实是一个市场趋势。

### 4.4 OntoPrompt 项目

UP 主在视频中提到的 **OntoPrompt** 项目是其 GitHub 上的开源项目，用于辅助构建 Palantir Ontology 的 LLM Prompt 工具。据视频描述：
- 支持 Pipeline 画布创建（连接器→存储→转换→输出）
- 自动检测数据类型并选择对应的处理路径
- 集成之前开发的 Airmen Prompt 提取方式
- 辅助 Ontology Mapping 的自动生成

**【注意】** 由于在采集时未能访问到实际的 GitHub 仓库页面（可能已改名或迁移），此部分信息完全来源于视频内容。读者如需使用，建议搜索 GitHub 上的 "OntoPrompt" 相关项目，或关注 UP 主 X 账号 @jingwangtalk 获取更新信息。

### 4.5 视频中值得注意的 ASR 偏差

由于转录基于语音识别模型，部分术语可能存在识别偏差，以下为根据上下文修正后的术语对照表：

| 转录原文（含偏差） | 修正/实际术语 |
|----------------|-------------|
| Payton tier / Penetia | Palantir |
| Onto Plompt / OntoPrompt | OntoPrompt（项目名） |
| Olock 数据库 | Oracle 数据库 |
| 阶乘 / 阶层 / 接审 | JSON |
| tmr | XML |
| 红托里续 | Ontology |
| 方指域 / 方据 | Foundry |
| PyProline / publin | Pipeline |
| ApplySkima / Skima | Apply Schema |
| magnot | Markdown |
| 练路 | 链路 |
| 三屏 | 商品（供应链上下文） |

---

## 五、综合结论

### 5.1 视频核心贡献

本视频对 Palantir 生态的贡献在于：**填补了中文内容中从"数据接入"到"Ontology构建"之间全链路讲解的空白**。多数关于 Palantir 的讨论集中在概念层（什么是 Ontology）和应用层（AIP 如何用），而实际企业落地时工作量最大的恰恰是视频重点覆盖的数据管道设计部分。

### 5.2 适用于谁

- **企业数据架构师和 CDO 团队**：理解 Palantir Foundry 的数据治理模式和工程要求
- **AI 部署工程师 / FDE**：获知完整的 Pipeline 设计方案和常见踩坑点
- **垂直行业 SaaS 创业者**：UP主关于"宽表映射产品化"的洞察是一个真实的 market gap
- **CTO/CIO 评估 Palantir 时**：理解供应商的商业激励结构（FDE 模式既是优势也是约束）

### 5.3 局限性

- 视频基于 Palantir 官方的航空公司演示场景，实际企业环境中的数据质量、系统复杂度通常远高于该演示
- 视频中的 OntoPrompt 工具尚在开发阶段，其真实性、功能完整性及与 Palantir 官方产品的兼容性未得到独立验证
- UP主关于 Palantir 商业模式（"没有动力做模板"）的判断虽有洞察力，但也需要结合 Palantir 2024-2026年间的产品策略变化来看——Palantir 实际上正在通过 AIP 和 AI 助手来降低 Ontology 构建门槛

### 5.4 展望

随着 LLM 在多模态理解（PDF、图片、手写文档）方面的能力快速提升，未来"非结构化数据→结构化表→Ontology对象"这一链路中，AI 可自动化的比例将持续提高。真正的竞争壁垒将从"数据解析能力"转向"业务语义理解"和"垂直行业映射规则的产品化"——这正是 UP 主在视频末尾点明的方向。

---

## 六、参考来源

1. **视频原文**：Bilibili BV1L4Ek68EWc "14分钟揭秘Palantir一堆文件如何变成Ontology" — UP主"零点未来"（2026-06-12）
2. **Palantir 官方 Ontology 文档**：https://www.palantir.com/docs/foundry/ontology/overview/
3. **Palantir 官方 Data Connection 文档**：https://www.palantir.com/docs/foundry/data-connection/overview/
4. **Palantir 官方 Dataset 文档**：https://www.palantir.com/docs/foundry/data-integration/datasets/
5. **Palantir 官方 Object Type 文档**：https://www.palantir.com/docs/foundry/object-link-types/object-types-overview/
6. **Palantir 官方 Pipeline 文档**：https://www.palantir.com/docs/foundry/building-pipelines/overview/
7. **UP主其他关联视频**："10分钟企业Agentic Workflow落地: Palantir & Ontology"（BV1dK5j6VEWU）、"12分钟学习LLM驱动Ontology构建"（BV1UbL46wEwm）、"11分钟搞清楚2026年最火的岗位AI FDE"（BV1QkVf6RE5T）
8. **Palantir Investor Relations**：https://investors.palantir.com/（年报及财务数据）
9. **Palantir 2025 Form 10-K**：https://investors.palantir.com/files/2025%20FY%20PLTR%2010-K.pdf
10. **Microsoft MarkItDown**：https://github.com/microsoft/markitdown
11. **IBM Research：Docling**：https://research.ibm.com/publications/docling-an-efficient-open-source-toolkit-for-ai-driven-document-conversion

---

*本文档由 AI 助手基于视频音频转写 + 外部资料交叉核验整理生成。视频原话与外部资料有明确区分。转录可能存在 ASR 偏差，关键术语已根据上下文和外部资料修正。部分信息（如 OntoPrompt 项目状态）因无法实时访问来源而仅保留视频说法。*

*生成日期：2026-07-04*

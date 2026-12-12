# 信息架构

本文件记录 Microneedles Wiki 当前已实现的信息组织、导航关系、内容规则与后续边界。结构以 `index.html` 的实际 hash 视图为准。

## 状态

- 版本：0.2
- 状态：Cover、Introduction、How They Work、Types of Microneedles、Needle Design、Patch Design 四模块与 Functional Integration 已实现
- 负责人：待项目负责人确认
- 最近更新：2026-12-11
- 关联设计决策：ADR-0015—ADR-0037

## 当前视图结构

1. Cover
   - 项目标题、主视觉与 Explore 入口
   - 不显示 CONTENTS
2. `#oral` / `#transdermal` / `#injection`
   - Traditional Drug Delivery Methods 的三个视图
   - 使用 Previous / Next 与 01 / 03 进度
3. `#what-are`
   - 微针定义、尺度与基本组成
4. `#structure`
   - 结构原图与 Tip、Needle Base、Backing Layer 三个图上热点
5. `#crossing-barrier`
   - 皮肤屏障拖动演示
   - 插入后显示 Delivery、Sampling、Sensing 三个共享功能入口
6. `#functions`
   - Three Core Functions 目录入口
   - 复用 `crossing-barrier` 视图并直接显示共同已插入状态
7. `#delivery` / `#sampling` / `#sensing`
   - 在共享已插入状态上显示对应概念结果
   - 功能之间直接切换；Reset 返回共同已插入状态，Restart demo 返回插入前
8. `#types`
   - Solid、Coated、Dissolving、Hollow 四面旋转展板
   - 可展开为平面比较
9. `#needle-design`
   - Circular、Square、Triangular 三种内部腔体与四种内部材料组合
   - 固定单针外壳、动态内部结构、组合相关研究与工程说明
   - Reset 返回 Circular Lumen + Empty Cavity
10. `#patch-design`
    - 单页连续切换四个子模块：
      - `#patch-backing-geometry`
      - `#patch-array-distribution`
      - `#patch-backing-flexibility`
      - `#patch-skin-conformity`
    - Backing Geometry：三张同画布概念图、Patch geometry only 范围说明、设计考虑与 Lee et al. (2025) Research Insight
    - Array Distribution：Spatial Arrangement 与 Needle Spacing 两个独立双图区，不生成原图未表达的交叉组合
    - Backing Flexibility：Rigid / Flexible 概念对比、性能边界提示与 Rajabi et al. (2016) 原始 Figure 4
    - Skin Conformity：Curved / Wrinkled Skin 两张同画布概念图，以及影响贴合的 Backing Flexibility、Array Configuration 与 Skin Topography
    - 页面目录、`01 / 04` 至 `04 / 04` 进度和 Previous / Next 共用同一状态机
    - 桌面端页面保持单视口；Backing Geometry 与 Backing Flexibility 可在模块画布内纵向滚动；移动端使用页面自然滚动
11. `#functional-integration`
    - 中心微针贴片与 Fixation、Sample Collection、Electronic、Readout 四个外围模块
    - 选择外围模块后在同一页面更新用途与关键词
    - 明确标记为 Concept Design，不表示某一专利、实验设备或完整商业化产品
    - 桌面端保持单视口；窄屏改为自然纵向布局
12. `#case-study`
    - 章节标识：`05 · 一个具体应用实例`
    - 主标题：从人体皮肤采集组织液
    - 三阶段概念图、与图片列对应的 HTML 标签、研究内容框架与论文来源
    - 目的、研究结果、优势与局限均依据 Samant et al. (2020) 全文概括，并保留样本量、体积和适用范围

### 页面标题（前四组）

| 一级标题 | 子页面标题 |
| --- | --- |
| 认识微针 | 传统给药方式；微针简介 |
| 理解原理 | 药物递送；组织采样；现场传感 |
| 区分类型 | 实心微针；涂层微针；可溶微针；中空微针 |
| 探索设计 | 整体结构；针体设计；背衬设计；外接附件 |

## 全局导航

- 顶部固定显示 MICRONEEDLES 与 CONTENTS。
- MICRONEEDLES 返回 Cover。
- CONTENTS 通过 hash 链接切换同一文档中的视图。
- How They Work 子菜单只包含 `Crossing the Skin Barrier` 与 `Three Core Functions`；Delivery、Sampling、Sensing 保留为演示内部按钮与直达 hash。
- Structural Design 子菜单包含 Structure、Needle Design、Patch Design 与 Functional Integration。
- A Case Study 作为 05 章节通过 `#case-study` 接入 Contents，并由 Functional Integration 的 Next Section 进入。
- Patch Design 的四个子 hash 和旧兼容 hash 均映射到同一页面视图。
- CONTENTS 搜索覆盖当前已实现视图，并返回标题、所属章节与目标 hash。

## 项目目标

- 结构化呈现微针领域知识，并区分事实、观点、设计假设与待核实信息。
- 为文献、图片和外部分析建立可追溯来源与使用边界。
- 使用响应式、可访问的交互帮助读者比较结构、功能和设计参数。
- 保持内容、设计、开发与测试记录同步，便于后续评审和扩展。

成功判断标准：读者可从 Cover 或 CONTENTS 进入目标主题；交互可使用键盘完成；桌面与窄屏均无横向溢出；科学陈述与已登记来源一致；未核实内容有显式标记。

## 目标用户与任务

| 用户类型 | 核心需求 | 典型任务 | 所需信息 | 潜在障碍 |
| --- | --- | --- | --- | --- |
| 科研人员与工程人员 | 快速核对概念、结构与研究边界 | 浏览类型、结构设计与研究案例 | 题录、DOI、研究设计、局限 | 不把概念示意误认为实验数据 |
| 学生与教师 | 建立直观理解 | 拖动插入、旋转类型、组合设计参数 | 分层说明、图示、术语 | 交互复杂或术语缺少解释 |
| 科普读者 | 了解微针的基本用途 | 从 Cover 进入 Introduction 并顺序阅读 | 简洁正文与清晰图注 | 专业缩写与证据等级 |
| 项目协作者 | 编写、设计、开发和评审 | 查看 IA、设计决策、来源与测试记录 | 稳定导航、来源编号、实际验证记录 | 文档与页面状态不一致 |

## 内容清单

| 内容编号 | 页面或主题 | 核心问题 | 内容类型 | 目标用户 | 来源要求 | 状态 |
| --- | --- | --- | --- | --- | --- | --- |
| IA-001 | Traditional Drug Delivery Methods | 传统给药方式与微针的差别是什么？ | 科普概览 | 学生、科普读者 | 概述性来源待映射 | 已实现 |
| IA-002 | Crossing the Skin Barrier | 微针如何通过微观通路跨越屏障？ | 交互概念演示 | 学生、科普读者 | STMT-0001—STMT-0002 待核实 | 已实现 |
| IA-003 | Three Core Functions | Delivery、Sampling、Sensing 分别表达什么？ | 交互概念演示 | 科研人员、学生 | STMT-0004—STMT-0006 待核实 | 已实现 |
| IA-004 | Types of Microneedles | 四类微针的结构与限制有何差异？ | 比较与概念图 | 学生、科研人员 | STMT-0003 待核实 | 已实现 |
| IA-005 | Needle Design | 腔体与材料组合如何影响潜在功能？ | 交互设计器 | 工程人员、学生 | LIT-0001 与设计假设边界 | 已实现 |
| IA-006 | Backing Geometry | 外形如何影响覆盖规划？ | 概念比较与研究案例 | 工程人员、学生 | LIT-0002 | 已实现 |
| IA-007 | Array Distribution | 排列与间距有哪些独立比较维度？ | 图像比较 | 工程人员、学生 | 项目概念图，不作性能结论 | 已实现 |
| IA-008 | Backing Flexibility | 刚性与柔性背衬如何影响贴合？ | 概念比较与研究案例 | 科研人员、工程人员 | LIT-0003 | 已实现 |
| IA-009 | Skin Conformity | 曲面与皱纹皮肤对贴片设计提出什么要求？ | 概念比较 | 学生、科普读者 | 项目概念图，不作性能结论 | 已实现 |
| IA-010 | Functional Integration | 外围固定、采样、电子和读数模块可以承担什么角色？ | 概念组件选择 | 工程人员、学生 | Yu et al. (2026)、Rajabi et al. (2016) 提供项目背景，组装本身为概念设计 | 已实现 |

## 内容模型

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| 标题 | 文本 | 是 | 页面或章节层级使用清晰、稳定的英文名称 |
| 摘要 | 文本 | 是 | 供 Contents 搜索与页面导语使用 |
| 正文 | 结构化内容 | 是 | 标题、导语、对比项、图注和限制说明 |
| 术语 | 术语列表 | 按需 | 首次出现时保留必要英文原词 |
| 来源 | 来源编号列表 | 科学陈述必填 | 对应 `research/LITERATURE_SOURCES_TEMPLATE.md` |
| 图片 | 素材编号列表 | 有图时必填 | 对应 `research/IMAGE_SOURCES_TEMPLATE.md` 与图片登记 |
| 更新时间 | 日期 | 是 | 使用 ISO 日期 `YYYY-MM-DD` |

## 导航结构

```text
Cover
└── Contents
    ├── Introduction
    │   └── Oral / Transdermal / Injection / What Are Microneedles? / Explore the Structure
    ├── How They Work
    │   └── Crossing the Skin Barrier / Three Core Functions
    ├── Types of Microneedles
    ├── Structural Design
        ├── Structure
        ├── Needle Design
        ├── Patch Design
        │   ├── Backing Geometry
        │   ├── Array Distribution
        │   ├── Backing Flexibility
        │   └── Skin Conformity
        └── Functional Integration
    └── A Case Study
```

## 关键用户路径

```text
入口：Cover
→ 用户动作：选择 Explore 或 CONTENTS
→ 系统反馈：切换对应 hash 视图、更新 CONTENTS 当前项
→ 目标结果：阅读或操作目标主题
```

```text
入口：Patch Design
→ 用户动作：选择模块、滚动研究区或打开图片
→ 系统反馈：更新子 hash、目录、进度与对话框
→ 目标结果：比较背衬设计并查看来源边界
```

## 检索与筛选

- 搜索范围：当前 `data-wiki-view` 中的标题、段落、定义列表文本与配置的搜索标题。
- 匹配规则：查询按空白分词，所有 token 必须出现；标题精确包含优先。
- 排序规则：标题命中优先，其余按当前索引顺序。
- 结果上限：6 条。
- 空结果：显示 `No matching sections.`
- 键盘：输入框按 Down Arrow 进入首个结果，结果按 Up Arrow 返回输入框。

## 跨页面规则

- 当前章节：顶部 CONTENTS 使用 `aria-current="page"`；Patch Design 页面目录使用 `aria-current="step"`。
- 页间动作：统一使用 Previous / Next 胶囊按钮；末项使用明确的 End 状态。
- 来源提示：研究区写明题录、DOI 或官方链接、研究范围与解释边界。
- 图片来源：概念图和论文图使用不同图注；外部论文图注明作者与许可。
- 更新时间：项目记录按日期追加；页面本身不伪造文献访问日期。
- 术语链接：当前未实现独立术语表，必要英文原词保留在页面中。

## 后续边界

1. STMT-0001—STMT-0006 仍需补充直接来源与证据映射。
2. Firefox、Safari、真实触屏设备、真实屏幕阅读器与真实浏览器 200% 缩放仍需最终验收。
3. Cover 参考图来源、项目素材生成工具与公开再分发许可仍需项目负责人确认。

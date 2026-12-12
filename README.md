# Microneedles Wiki

## 项目定位

Microneedles Wiki 是一个面向微针领域的开放知识库与展示项目。项目计划以可追溯、易检索和便于教学的方式组织微针相关知识，并通过清晰的网页体验帮助读者理解概念、研究进展与应用边界。

当前仓库已完成 Cover、Introduction、How They Work 的共享屏障演示与 Delivery / Sampling / Sensing 三分支、Types of Microneedles，以及 Structural Design 下的 Structure、Needle Design、Patch Design 与 Functional Integration，并统一集中在 `index.html` 中。Needle Design 支持三种内部腔体与四种内部材料的 12 种组合；Patch Design 的 Backing Geometry、Array Distribution、Backing Flexibility 与 Skin Conformity 四个模块均已实现并可连续切换。Functional Integration 使用中心贴片与 Fixation、Sample Collection、Electronic、Readout 四个外围模块进行概念性组件选择。A Case Study 以 Samant et al. (2020) 的组织液采样研究为章节框架，当前完成三阶段概念图、研究内容模块、题录与 DOI 链接。Backing Geometry 使用带研究边界的三种外形对比，Backing Flexibility 区分概念图与 Rajabi et al. (2016) 原始论文 Figure 4，Skin Conformity 使用两张同画布透明概念图比较曲面与皱纹皮肤。Array Distribution 将 Spatial Arrangement 与 Needle Spacing 作为两个独立双图对比区，不把原始四联图解释成四种交叉组合。独立内容页已移除，设计、开发、调试和测试记录继续保留。

## 技术栈

- HTML5：`index.html` 为唯一网页入口，已实现内容视图通过 URL hash 在同一文档内切换
- 原生 CSS，使用媒体查询、CSS 遮罩和响应式 Art Direction
- 原生 JavaScript，无框架、无构建工具、无第三方运行时依赖
- CONTENTS 包含桌面左侧悬停子菜单和同页关键词搜索
- Cover 图片以内嵌 WebP data URI 保存，不依赖外部图片路径
- Introduction 插画使用本地 PNG，保持原始 4:3 宽高比
- Crossing the Skin Barrier 使用独立皮肤与透明微针图层，通过 Pointer Events 和键盘操作完成概念拖拽；共同屏障阶段后提供三种功能结果态，功能之间直接切换而不重播插入
- Types of Microneedles 使用 CSS 3D Transform 在四面旋转结构与四列/两列平面比较之间切换
- Needle Design 使用固定单针外壳、动态 SVG 内部裁剪和既有材质裁图实现 3×4 组合；无新增运行时依赖
- Patch Design 使用单页四模块结构、hash 子视图、页面目录和 Next / Previous 连续切换；四个模块均使用项目提供的概念图，论文 Figure 4 单独标记来源与 CC BY 4.0 许可
- Backing Geometry 与 Backing Flexibility 包含独立 Research Insight；Skin Conformity 只呈现概念比较和设计因素，不把示意图写成实验结论
- Functional Integration 使用中心贴片与四个外围模块的按钮选择；四模块派生图和中心贴片均标记为概念设计，不作为某一专利或实验设备复原
- A Case Study 使用单页上图下文布局；三阶段概念图与 HTML 标签对应，研究内容按 PubMed / PMC 全文概括目的、结果、优势与局限，论文来源通过 DOI 链接提供
- Git 与 GitHub 负责版本管理和远程协作

## 运行方式

这是无需安装依赖的静态项目。可以直接用现代浏览器打开 `index.html`。

如需通过本地 HTTP 服务预览，且本机已安装 Python，可在项目根目录运行：

```powershell
python -m http.server 8000
```

然后访问 `http://localhost:8000/`。

## 目标读者

- 从事微针及相关领域研究的科研人员与工程人员
- 生物医学、材料、药学、化学工程等专业的学生与教师
- 希望快速了解微针基本概念和技术脉络的科普读者
- 参与内容编写、设计、开发和评审的项目协作者

## 主要功能（规划）

- 结构化呈现微针领域知识，并区分事实、观点与待核实信息
- 为文献、数据、图片和其他外部材料建立可追溯来源
- 支持概念检索、主题浏览、术语解释和内容关联
- 为研究笔记、设计探索、演示和开发记录提供统一工作空间
- 提供响应式、可访问且适合长时间阅读的网站体验

以上为项目方向说明，不代表功能已经实现。

## 目录结构

```text
Microneedles-Wiki/
├── index.html                         # 唯一网页入口：Cover、Introduction、How They Work、Types 与 Structural Design
├── README.md                          # 项目说明
├── AGENTS.md                          # 项目级协作与开发规范
├── .gitignore                         # Git 忽略规则
├── assets/
│   ├── illustrations/                 # 插图资源
│   ├── images/                        # 位图照片与图像素材
│   ├── icons/                         # 图标资源
│   ├── backgrounds/                   # 背景素材
│   ├── fonts/                         # 字体文件及许可说明
│   ├── images/
│   │   ├── oral-delivery.png           # 口服给药
│   │   ├── transdermal-delivery.png    # 经皮给药
│   │   ├── injection.png               # 注射给药
│   │   ├── microneedle-hero.png        # 微针主视觉
│   │   ├── microneedle-detail.png      # 微针结构图
│   │   ├── 完整参考图.png               # Crossing 构图参考，不进入运行时
│   │   ├── 皮肤底图.png                 # 独立皮肤横截面图层
│   │   ├── 微针素材.png                 # 独立透明微针图层
│   │   ├── 药物进入.png                 # 药物进入皮肤的最终递送图
│   │   ├── 组织液采样.png               # 组织液采样的概念结果图
│   │   ├── 现场传感.png                 # 目标分子检测与读出的概念结果图
│   │   ├── 实心微针.png                 # Solid Microneedles
│   │   ├── 涂层微针.png                 # Coated Microneedles
│   │   ├── 可溶微针.png                 # Dissolving Microneedles
│   │   └── 中空微针.png                 # Hollow Microneedles
│   ├── normalized/                    # 统一画布与确定性派生运行时图像
│   │   ├── function-delivery-open-channels.png
│   │   └── function-sensing-signal.png
│   ├── needle-design/                 # 腔体裁图、材质裁图与固定单针外壳
│   ├── backing-geometry/              # 三种背衬外形的统一画布裁图
│   ├── backing-flexibility/           # 刚柔与皮肤贴合概念图、Rajabi et al. 原始 Figure 4
│   ├── functional-integration/        # 中心贴片与四个功能集成概念模块
│   └── sources/
│       └── image-sources.md            # 内容页插画来源登记
├── css/
│   ├── site-nav.css                    # 全站导航与页面淡入淡出
│   ├── site-pages.css                  # 内容页布局、切换与结构交互
│   ├── needle-design.css               # Needle Design 独立布局与模型样式
│   ├── patch-design.css                # Patch Design 四模块、研究区与放大查看
│   └── functional-integration.css      # Functional Integration 爆炸式组件选择
├── js/
│   ├── site-nav.js                     # CONTENTS 菜单与站内 hash 导航
│   ├── page-interactions.js            # 图片回退、渐入、屏障分支与结构缩放交互
│   ├── needle-design.js                # 腔体/材料组合、预览、摘要与研究结果
│   ├── patch-design.js                 # Patch Design 模块切换与图片放大
│   └── functional-integration.js        # 外围模块选择与详情更新
├── content/                           # 可发布的知识内容与内容数据
├── research/
│   ├── LITERATURE_SOURCES_TEMPLATE.md # 科学文献记录与核实
│   └── IMAGE_SOURCES_TEMPLATE.md      # 图片来源、许可与署名记录
├── design/
│   ├── INFORMATION_ARCHITECTURE.md    # 信息架构与当前视图规则
│   ├── DESIGN_DECISIONS.md            # 已接受设计决策与取舍
│   ├── VISUAL_GUIDELINES.md           # 视觉规范模板
│   ├── references/
│   │   └── cover-reference.png        # Cover 视觉参考图，仅用于设计参考
│   └── wireframes/                    # 线框图和界面结构草案
├── development/
│   ├── 问题记录.md                     # 问题、风险和修复跟踪
│   ├── 设计思考.md                     # 设计判断与实现思考入口
│   ├── 开发日志.md                     # 中文开发过程索引
│   ├── DEVELOPMENT_LOG.md             # 详细开发日志
│   ├── CODEX_INSTRUCTIONS.md          # Codex 指令与执行记录模板
│   ├── DEBUGGING_LOG.md               # 调试日志模板
│   └── TEST_REPORT.md                 # 测试报告模板
└── presentation/
    ├── slides/                        # 演示文稿及其素材
    └── demo/                          # 演示版本与展示样例
```

空目录中的 `.gitkeep` 仅用于让 Git 保留目录，不包含实际内容资源。

## 目录用途

| 目录 | 实际用途 |
| --- | --- |
| `assets/` | 保存网页实际使用的图片、插画和其他视觉资源，不含设计参考图 |
| `assets/illustrations/` | 网站实际使用的插图 |
| `assets/images/` | 网站实际使用的照片和位图 |
| `assets/icons/` | 网站实际使用的图标 |
| `assets/backgrounds/` | 网站实际使用的背景素材 |
| `assets/fonts/` | 字体文件及其许可说明 |
| `css/` | 网页样式、设计 Token 和动效 |
| `js/` | 网页交互脚本 |
| `content/` | 可发布的知识内容与内容数据 |
| `research/` | 文献、科学事实核查和外部素材来源记录 |
| `design/` | 信息架构、设计决策、视觉规范与线框草案 |
| `design/references/` | 视觉参考图，仅用于设计分析，不作为网页素材 |
| `design/wireframes/` | 线框图和界面结构草案 |
| `development/` | 开发日志、Codex 指令、调试记录和测试报告 |
| `presentation/` | 最终展示材料 |
| `presentation/slides/` | 演示文稿及素材 |
| `presentation/demo/` | 演示版本与展示样例 |

## 内容与媒体原则

- 科学陈述必须有可靠来源支持，不以推测替代事实。
- 文献、图片、数据和外部资源应记录来源、访问日期与许可信息。
- 项目初始化阶段不预置虚构的科学内容、参考文献、调试记录或测试结果。
- 新增媒体资源前应确认版权、许可、准确性和可访问替代文本。
- `design/references/` 中的图片仅用于视觉参考，不直接用于网页；网页实际素材放 `assets/`，并按来源类型记录为 Reference、Original Asset 或 External Source。

## 当前状态

- 项目基础设施：已初始化
- 网站页面：`index.html` 单页入口已完成 Cover、完整 Introduction、How They Work 共享屏障与三分支结果、Types of Microneedles、Needle Design、Patch Design 四模块、Functional Integration 与 A Case Study
- 页面视图：`#oral`、`#transdermal`、`#injection`、`#what-are`、`#structure`、`#needle-design`、`#patch-backing-geometry`、`#patch-array-distribution`、`#patch-backing-flexibility`、`#patch-skin-conformity`、`#functional-integration`、`#case-study`、`#backing-geometry`、`#crossing-barrier`、`#delivery`、`#sampling`、`#sensing`、`#types`
- 兼容入口：`#backing-geometry`、`#array-distribution`、`#backing-flexibility`、`#skin-conformity` 均映射到对应 Patch Design 模块
- 知识内容：已实现任务指定的 Introduction、Crossing the Skin Barrier、Delivery / Sampling / Sensing、Types of Microneedles、Needle Design、Backing Geometry、Backing Flexibility、Skin Conformity、Functional Integration 与 A Case Study；Lee et al. (2025)、Rajabi et al. (2016) 与 Samant et al. (2020) 的相关研究已按全文核实。Samant 案例页只概括原文直接报告的目的、样本、结果和局限，不把概念图当作论文原图
- 媒体资源：Cover WebP 内嵌图、5 张 Introduction 原创插画、Crossing 分层素材与三张功能结果图、4 张单针类型插画、3 张统一画布的背衬外形裁图、Backing Flexibility 与 Skin Conformity 的透明概念图、Functional Integration 的五张概念派生图、A Case Study 的三阶段透明概念图，以及原始论文 Figure 4
- 视觉参考：`design/references/cover-reference.png` 已存在
- Git 基线：`d9d0600`（`Complete responsive cover page`）
- Git 状态：管理文档更新尚未提交；未执行新的 commit 或 push

## 项目管理入口

- [问题记录](development/问题记录.md)
- [设计思考](development/设计思考.md)
- [开发日志](development/开发日志.md)
- [代码与执行记录](development/CODEX_INSTRUCTIONS.md)
- [测试报告](development/TEST_REPORT.md)
- [素材来源记录](research/IMAGE_SOURCES_TEMPLATE.md)
- [Introduction 插画来源](assets/sources/image-sources.md)
- [科学文献记录](research/LITERATURE_SOURCES_TEMPLATE.md)

## 协作入口

开始修改项目前，请阅读 [AGENTS.md](AGENTS.md)。文献与图片来源应在发布内容前补充到 `research/` 对应记录中；设计、开发和测试记录应只填写实际发生的决策与结果。Cover 的 EXPLORE 会进入同页 Traditional Drug Delivery Methods 视图，后续内容通过 CONTENTS 与 Section / Previous / Next 在同一 `index.html` 中切换。

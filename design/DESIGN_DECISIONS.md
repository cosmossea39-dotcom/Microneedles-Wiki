# 设计决策记录

本文件用于保存影响用户体验、信息表达或视觉系统的设计决策。只记录实际发生的讨论和结论，不预填虚构的评审意见。

## 决策模板

复制以下结构建立新决策。编号建议使用 `ADR-0001`。

```markdown
## ADR-0001：决策标题

- 状态：提议 / 已接受 / 已拒绝 / 已取代 / 已废弃
- 日期：
- 负责人：
- 参与者：
- 关联页面或模块：

### 背景

描述需要解决的问题、用户需求和约束。

### 备选方案

1. 方案 A：
2. 方案 B：
3. 方案 C：

### 决策

说明选择了什么，以及为什么。

### 取舍与风险

说明收益、成本、未解决问题和潜在风险。

### 验证方式

说明如何通过可用性测试、内容评审、技术验证或数据评估决策。

### 后续行动

- 待填写
```

## 决策索引

| 编号 | 标题 | 状态 | 日期 | 负责人 | 取代关系 |
| --- | --- | --- | --- | --- | --- |
| ADR-0001 | Cover 采用 CSS 构成的抽象视觉主体 | 已取代 | 2026-12-08 | Codex | 由 ADR-0002 取代 |
| ADR-0002 | Cover 以用户提供的单文件重建原型为唯一视觉基准 | 已接受 | 2026-12-08 | Codex | 取代 ADR-0001 |
| ADR-0003 | Cover 移动端采用独立纵向艺术指导 | 已接受 | 2026-12-08 | Codex | 补充 ADR-0002 |
| ADR-0004 | Cover 使用 4K WebP 保留高分辨率显示 | 已接受 | 2026-12-08 | Codex | 补充 ADR-0002 |
| ADR-0005 | Introduction 使用原创插画与结构热点 | 已接受 | 2026-12-08 | Codex | 新增页面 |
| ADR-0006 | Introduction 拆分为三个一级页面并共用全局导航 | 已接受 | 2026-12-08 | Codex | 取代 ADR-0005 的单页组织 |
| ADR-0007 | 内容页插画融入背景，结构缩放基于原图 | 已接受 | 2026-12-08 | Codex | 补充 ADR-0006 |
| ADR-0008 | Introduction 使用章节标题层级与页间衔接 | 已接受 | 2026-12-08 | Codex | 补充 ADR-0006、ADR-0007 |
| ADR-0009 | 桌面结构页单屏呈现，章节副标题保持单行 | 已接受 | 2026-12-08 | Codex | 补充 ADR-0008 |
| ADR-0010 | 结构热点使用编号与常驻标签强化可交互性 | 已接受 | 2026-12-08 | Codex | 补充 ADR-0007、ADR-0009 |
| ADR-0011 | 页间切换使用明显按钮并精简结构页重复提示 | 已接受 | 2026-12-08 | Codex | 补充 ADR-0008、ADR-0010 |
| ADR-0012 | 统一放宽内容页正文行宽 | 已接受 | 2026-12-08 | Codex | 补充 ADR-0006、ADR-0011 |
| ADR-0013 | 封面绿调匹配内容页浅黄绿色 | 已接受 | 2026-12-08 | Codex | 补充 ADR-0002、ADR-0004 |
| ADR-0014 | Cover 增加克制绿调与磨砂纹理 | 已接受 | 2026-12-08 | Codex | 补充 ADR-0013 |
| ADR-0015 | Introduction 合并为 index 单页入口 | 已接受 | 2026-12-08 | Codex | 取代 ADR-0006 的多文件页面组织 |
| ADR-0016 | Contents 子菜单左侧悬停展开并加入关键词搜索 | 已接受 | 2026-12-08 | Codex | 补充 ADR-0015 |
| ADR-0017 | 左上角品牌入口返回 Cover | 已接受 | 2026-12-08 | Codex | 补充 ADR-0015 |
| ADR-0018 | How They Work 双层插画与直接拖拽演示 | 已接受 | 2026-12-09 | Codex | 新增页面 |
| ADR-0019 | 两阶段递送演示与四面板旋转展板 | 部分被 ADR-0022 替代 | 2026-12-09 | Codex | Types 参数由 ADR-0022 调整 |
| ADR-0020 | How They Work 共享分叉与三个独立功能结果 | 部分被 ADR-0021 替代 | 2026-12-09 | Codex | 插入与结果状态由 ADR-0021 调整 |
| ADR-0021 | 插入即分叉与直接覆盖式插入画面 | 部分被 ADR-0024 替代 | 2026-12-09 | Codex | 结果图由 ADR-0024 更新 |
| ADR-0022 | Types 独立旋转控制与开放环形观察 | 已接受 | 2026-12-09 | Codex | 默认视角由 ADR-0023 调整 |
| ADR-0023 | Types 正面主导的窄角空间构图 | 已接受 | 2026-12-09 | Codex | 补充 ADR-0022 |
| ADR-0024 | Delivery 开放通道与 Sensing 外部读数结果图 | 已被 ADR-0025 替代 | 2026-12-09 | Codex | 由 ADR-0025 替代 |
| ADR-0025 | Delivery 保留贴片并表达药物经针尖扩散 | 已被 ADR-0026 替代 | 2026-12-10 | Codex | 由 ADR-0026 替代 |
| ADR-0026 | Delivery 改为实心微针 Poke-and-Patch 机制 | 已接受 | 2026-12-10 | Codex | 功能内容由 ADR-0029 调整 |
| ADR-0027 | Sampling 使用针尖汇聚与针内向上流路 | 已接受 | 2026-12-10 | Codex | 功能几何由 ADR-0029 调整 |
| ADR-0028 | How They Work 二级目录压缩为介绍与交互演示 | 已接受 | 2026-12-10 | Codex | 补充 ADR-0016 |
| ADR-0029 | 功能之间直接切换并固定共享插入几何 | 已接受 | 2026-12-10 | Codex | 补充 ADR-0026、ADR-0027 |
| ADR-0030 | Needle Design 复用既有微针轮廓与材质语言 | 已接受 | 2026-12-10 | Codex | 新增页面 |
| ADR-0031 | Backing Geometry 使用统一画布与静态概念对比 | 已接受 | 2026-12-10 | Codex | 页面组织由 ADR-0033 调整 |
| ADR-0032 | 长方形腔体使用内嵌材料面与腔壁光影 | 已接受 | 2026-12-10 | Codex | 补充 ADR-0030 |
| ADR-0033 | Patch Design 重建为四模块单页连续切换 | 已接受 | 2026-12-10 | Codex | Array Distribution 由 ADR-0034 修正 |
| ADR-0034 | Array Distribution 改为两个独立双图对比区 | 已接受 | 2026-12-10 | Codex | 修正 ADR-0033 |
| ADR-0035 | Backing Flexibility 使用统一透明概念画布与独立论文图 | 已接受 | 2026-12-10 | Codex | 补充 ADR-0033 |
| ADR-0036 | 完成 Patch Design 四模块并移除旧 Backing Geometry 路由残留 | 已接受 | 2026-12-11 | Codex | 补充 ADR-0033—ADR-0035 |
| ADR-0037 | Functional Integration 使用中心贴片与四个概念模块 | 已接受 | 2026-12-11 | Codex | 新增 Structural Design 页面 |

## 变更规则

- 已接受的决策不静默修改；结论发生变化时建立新决策并标记取代关系。
- 决策应链接到相关线框图、规范、原型或实现。
- 未验证的假设应明确标记，不写成已验证结论。

## ADR-0001：Cover 采用 CSS 构成的抽象视觉主体

- 状态：已由 ADR-0002 取代
- 日期：2026-12-08
- 负责人：Codex
- 关联页面或模块：`index.html`、`css/main.css`

### 背景

Cover 需要以极少的文字和抽象科学视觉作为首屏，参考图为 `design/references/cover-reference.png`。该图只用于设计参考，不能作为网页背景或素材使用。文字、按钮和视觉主体需要保持独立、可编辑和可交互。

### 备选方案

1. 直接使用参考图作为背景：不符合约束，且会导致文字和素材不可分离。
2. 使用位图素材作为视觉主体：当前没有已确认许可的素材，会增加来源管理负担。
3. 使用 HTML 和 CSS 构建半透明层叠形态与微针阵列几何暗示：无需新增依赖，视觉元素可独立缩放和调整。

### 决策

采用方案 3。视觉主体由多层半透明渐变、柔化边缘和少量垂直锥形几何组成，色调取自参考图的奶白与浅鼠尾草绿关系。文字与按钮使用语义化 HTML，不嵌入图片。

### 取舍与风险

- 收益：不引入素材许可风险，视觉参数可通过 CSS 变量统一调整。
- 成本：抽象层次需要手工调校，移动端需要单独安排布局。
- 风险：CSS 渐变和滤镜在不同浏览器上可能存在轻微差异，需要进一步跨浏览器目视检查。

### 验证方式

- 无头浏览器渲染并截图，检查桌面与移动端区域亮度、鼠尾草绿色像素分布和深色文字像素。
- 通过 CDP 模拟点击，确认封面淡出并显示占位状态。
- 通过 `prefers-reduced-motion` 模拟确认过渡时长归零。

### 后续行动

- 在目标浏览器中做人工目视微调。
- 补充高对比度和 200% 缩放检查。

## ADR-0002：Cover 以用户提供的单文件重建原型为唯一视觉基准

- 状态：已接受
- 日期：2026-12-08
- 负责人：Codex
- 关联页面或模块：`index.html`

### 背景

此前多次尝试的 CSS/SVG Cover 与最终认可的视觉仍有差距。用户提供了新的单文件重建原型，其中完整封面图已以内嵌 PNG 保存，并包含与画面 EXPLORE 对齐的透明按钮命中区和淡出交互。

### 备选方案

1. 继续用 CSS/SVG 重建画面：无法保持原型中的完整透明质感和构图，且会再次偏离视觉基准。
2. 保留原型作为独立页面：会导致项目出现重复入口，不符合整合要求。
3. 直接采用原型 `index.html` 作为正式 Cover，并删除只服务旧 Cover 的 CSS、JS 和 SVG：视觉一致，整合成本最低。

### 决策

采用方案 3。正式 `index.html` 与用户提供的原型逐字节一致，视觉图片保留 data URI 嵌入方式。Explore 按钮继续通过透明命中区覆盖画面按钮位置，并保留淡出及 `microneedles:explore` 事件接口。

### 取舍与风险

- 收益：完整保留认可原型，不依赖图片相对路径，不需要构建工具。
- 成本：HTML 约 3 MB，内嵌图片会增加源码体积。
- 风险：后续若直接编辑 base64 图片容易破坏资源；应通过明确的图片替换流程处理。

### 验证方式

- 校验正式入口与压缩包原型 SHA-256 一致。
- 检查桌面和移动视口实际渲染。
- 验证按钮点击、淡出动画、URL hash 和自定义事件。

### 后续行动

- 等待项目负责人验收视觉。
- 后续将 `microneedles:explore` 接到真实 Introduction 页面。

## ADR-0003：Cover 移动端采用独立纵向艺术指导

- 状态：已接受
- 日期：2026-12-08
- 负责人：Codex
- 关联页面或模块：`index.html`

### 背景

将完整 16:9 桌面图缩放到竖屏会在上下产生大面积空白，并让文字和微针都显得过小。

### 决策

- 桌面使用铺满视口的 16:9 舞台；舞台按 cover 规则放大并对齐左侧，避免留白且不拉伸图片。
- 竖屏移动端使用 HTML 重建顶部文字，Explore 位于标题下方。
- 微针图片放在屏幕最底部，放大到 225% 并右对齐，顶部通过 `mask-image` 渐隐到页面背景。
- 手机横屏恢复满屏横向构图。

### 验证

在 375×812、390×844、430×932、768×1024、1366×768、1920×1080 和 844×390 下检查布局、溢出与按钮位置。

## ADR-0004：Cover 使用 4K WebP 保留高分辨率显示

- 状态：已接受
- 日期：2026-12-08
- 负责人：Codex
- 关联页面或模块：`index.html`

### 背景

原始内嵌 PNG 为 1672×941，在高分屏和较大视口下会被浏览器继续放大，导致栅格文字和微针细节偏软。

### 决策

- 保持原构图、文字和画面元素不变。
- 使用 Pillow Lanczos 将图片重采样至 3840×2161。
- 应用轻微 Unsharp Mask，并以 WebP quality 95 输出。
- 继续以内嵌 data URI 保存，不引入外部路径。

### 限制

- 该处理提高显示像素密度并改善感知清晰度，但无法恢复低分辨率原图中不存在的真实细节。
- 真正的一手高分辨率版本仍应优先于任何重采样版本。

### 验证

- 浏览器读取尺寸为 3840×2161。
- 桌面 1920×1080 和移动端 390×844 渲染正常。
- HTML 从约 2.98 MB 降至约 384 KB。

## ADR-0005：Introduction 使用原创插画与结构热点

- 状态：已接受
- 日期：2026-12-08
- 负责人：Codex
- 关联页面或模块：`introduction.html`、`css/introduction.css`、`js/introduction.js`

### 背景

项目需要在不改写科学正文的前提下，将五张项目原创插画组织为可浏览、可交互的 Introduction。

### 决策

- 第一板块使用三列无卡片边框的插画布局展示传统给药方式。
- 第二板块使用主视觉与简短定义构成左右布局。
- 第三板块使用结构图与 Tip、Needle base、Backing 三个热点。
- 图片保持原始 4:3 比例，不做拉伸或裁切。
- 图片进入视口时淡入；热点说明切换时使用短暂淡入。
- 移动端改为单列，结构热点最小触控高度为 44px。

### 取舍与风险

- 收益：图片承担主要表达任务，文字保持克制。
- 风险：当前科学说明为概述，后续扩展正文时需要补充可核实来源。
- 素材工具和确切生成日期仍需项目负责人确认。

### 验证

- 五张图片均以 1448×1086 原始比例加载。
- 桌面端与 390px 移动端无横向溢出。
- 结构热点可通过点击切换，并更新 `aria-pressed` 和说明文本。
- 图片加载失败时显示备用提示。

## ADR-0006：Introduction 拆分为三个一级页面并共用全局导航

- 状态：已接受
- 日期：2026-12-08
- 负责人：Codex
- 关联页面或模块：`traditional-delivery.html`、`what-are-microneedles.html`、`explore-structure.html`

### 背景

单页纵向结构把传统给药方式、微针定义和结构探索放在同一长页面中，与确认后的独立一级内容结构不一致，也使导航和页面内切换边界不清。

### 决策

- Cover 和三个内容页共用固定的 MICRONEEDLES / CONTENTS 导航。
- CONTENTS 直接链接三个一级页面，不建立二级菜单。
- Traditional Drug Delivery Methods 保留为单页，使用 Back / Next、进度和淡入更新三个场景。
- What Are Microneedles? 和 Explore the Structure 各自成为独立页面。
- 全站页面切换使用轻量淡出/淡入；页面内部切换不重新加载。

### 验证

- CONTENTS 在桌面和移动端可展开，三个链接正确。
- Back / Next 在 Oral、Transdermal、Injection 间切换并更新 01–03 进度。
- 结构热点点击后在固定窗口内缩放并切换说明。
- 桌面和 390px 移动端无横向溢出。

## ADR-0007：内容页插画融入背景，结构缩放基于原图

- 状态：已接受
- 日期：2026-12-08
- 负责人：Codex
- 关联页面或模块：`explore-structure.html`、Traditional Delivery 页面、What Are Microneedles、`css/site-pages.css`、`js/page-interactions.js`

### 背景

内容页插画带有浅色矩形底，与页面背景之间出现明显边界。结构探索此前同时展示完整图和独立放大窗口，交互对象不统一。传统给药方式页面将优势与局限性并列，信息层级不符合本次确认后的阅读要求。

### 备选方案

1. 保留独立放大窗口：热点与放大结果分属两张图，视觉上重复。
2. 直接裁切插画边缘：会损失插画内容，且难以适应不同宽度。
3. 使用固定容器的边缘遮罩与混合模式，并让原图自身完成缩放动画：不修改源图，可保持交互对象统一。

### 决策

- 结构探索只保留一张原图，点击热点后在原图容器内通过 `transform` 缩放并切换说明。
- 文字区域只显示当前部位名称和说明，不在下方增加重复的部位按钮。
- 结构图、传统给药插画和微针主插画统一使用横向与纵向交叉渐隐遮罩，并以 `multiply` 方式和页面背景融合。
- 传统给药方式的优势并入介绍句，不单独设置标题；局限性继续保留独立区块。

### 取舍与风险

- 边缘渐隐会让插画最外侧内容略微变淡。
- `mask-composite` 与混合模式可能需要目标浏览器回归；当前仅在 Microsoft Edge 中验证。
- 热点仍按原图坐标布置，缩放时说明更新与热点位置保持独立。

### 验证

- 结构页仅加载一张结构插画，不存在独立放大窗口或说明下方部位按钮。
- 点击 Needle Base 后原图缩放矩阵为 `1.52`，说明与 `aria-pressed` 同步更新。
- 1440px、1001px、1000px、900px、768px 和 390px 下三个传统给药页面无横向溢出。
- 390×844 下三个结构热点均保持 44×44px。
- 减少动态效果下原图缩放过渡为 `0s`。

## ADR-0008：Introduction 使用章节标题层级与页间衔接

- 状态：已接受
- 日期：2026-12-08
- 负责人：Codex
- 关联页面或模块：Traditional Delivery 页面、What Are Microneedles、Explore the Structure

### 背景

Introduction 各页缺少统一的章节标题层级；What Are Microneedles 与 Explore the Structure 只能通过 Contents 菜单跳转；结构页进入后直接放大到 Tip，用户无法先看到完整结构。

### 决策

- 所有 Introduction 页面左上角使用 `Introduction · 当前页面` 的标题结构：Introduction 为主要标题，页面名称作为较小副标题。
- Traditional Delivery 页面继续以 Oral、Transdermal、Injection 作为当前场景标题，章节标题统一为 `Introduction · Traditional Drug Delivery Methods`。
- Explore the Structure 初次进入时保持完整原图，不激活热点；首次点击热点后才执行缩放动画。
- What Are Microneedles 页面增加进入 Explore the Structure 的可见链接。
- Explore the Structure 页面增加返回 What Are Microneedles 的可见链接。
- Traditional Delivery 的介绍与优势合并为简短介绍句，局限性文案保持不变。

### 取舍与风险

- 章节标题在大尺寸下占用更多横向空间，需要响应式换行。
- 结构页初始状态不显示当前部位说明，需通过明确的 Overview 文案引导首次交互。

### 验证

- 结构页初始缩放矩阵为 `matrix(1, 0, 0, 1, 0, 0)`，无热点处于激活状态。
- 首次点击 Needle Base 后缩放为 `1.52`，说明和进度同步更新。
- 两个页面间的 Next / Previous 链接目标正确。
- 390px 下五个 Introduction 页面无横向溢出。

## ADR-0009：桌面结构页单屏呈现，章节副标题保持单行

- 状态：已接受
- 日期：2026-12-08
- 负责人：Codex
- 关联页面或模块：所有 Introduction 页面、Explore the Structure

### 背景

章节副标题在桌面被宽度限制拆成多行，视觉上打断标题层级。桌面结构页内容高于视口，需要纵向滚动才能看到完整布局。页面衔接文字同时包含 Next / Previous 与页面名称，表达不够直接。

### 决策

- `.chapter-title` 不换行，`Introduction` 与页面副标题保持在同一条基线。
- 移动端通过缩小章节标题字号避免横向溢出，而不是重新拆分副标题。
- 页间衔接统一显示为 `Previous Section` 与 `Next Section`，目标页面名称保留在 `aria-label` 中。
- 在宽度大于 1000px 时，Explore the Structure 使用单视口布局：页面高度固定为 `100svh`，图片高度按视口计算，主体不滚动。
- 390px 移动端仍允许正常纵向滚动。

### 验证

- 1440×900、1366×768、1920×1080 下标题副标题均只有一个行盒。
- 相同桌面视口下结构页 `documentElement.scrollHeight` 等于 `innerHeight`，页面主体 `overflow-y=hidden`。
- 390px 下五个 Introduction 页面无横向溢出。
- 结构页初始完整图与点击缩放行为保持正常。

## ADR-0010：结构热点使用编号与常驻标签强化可交互性

- 状态：已接受
- 日期：2026-12-08
- 负责人：Codex
- 关联页面或模块：`explore-structure.html`、`css/site-pages.css`

### 背景

结构图上的原始热点只显示小型空心圆，部位名称仅在悬停或激活后出现，用户不容易识别这些位置可以点击。

### 决策

- 将热点点击区域扩大到 52×52px。
- 热点使用深色实心编号按钮显示 1、2、3。
- Needle Tip、Needle Base、Backing Layer 标签常驻显示，不再依赖悬停。
- 激活状态使用深色标签，保留键盘焦点轮廓与非颜色提示。

### 验证

- 三个热点点击区域均为 52×52px。
- 三个标签默认 `opacity=1`，激活后保持可见。
- 点击 Needle Base 后说明和激活标签同步更新。
- 1440×900 桌面与 390×844 移动端均无横向溢出。

## ADR-0011：页间切换使用明显按钮并精简结构页重复提示

- 状态：已接受
- 日期：2026-12-08
- 负责人：Codex
- 关联页面或模块：Introduction 页间链接、Traditional Delivery 页内分页、Explore the Structure

### 背景

结构热点已经足够明显，但 Previous Section、Next Section 与传统方法页的 Previous / Next 仍是弱化文字链接。结构页标题下方与右侧说明区同时提示选择部位，信息重复。

### 决策

- `Previous Section`、`Next Section` 和传统方法页分页统一样式为带边框的胶囊按钮。
- 可点击按钮使用实线边框，禁用状态使用虚线边框并降低对比度。
- 所有页间切换按钮最小高度为 44px。
- 移除结构页标题下方的 `Select a part of the model to explore it.`，只保留右侧说明。
- 删除重复提示后，将桌面结构图高度从约 57vh 提升到 60vh。

### 验证

- 页间切换按钮与分页按钮实际高度均为 44px。
- 结构页重复说明数量为 0，右侧保留一条操作提示。
- 1440×900 下结构图高度由 513px 增至 540px，页面仍保持单屏。
- 1366×768、1920×1080 与 390×844 下无横向溢出。

## ADR-0012：统一放宽内容页正文行宽

- 状态：已接受
- 日期：2026-12-08
- 负责人：Codex
- 关联页面或模块：What Are Microneedles、Traditional Delivery、Explore the Structure、`css/site-pages.css`

### 背景

多个正文段落受到较小的 `ch` 宽度或右侧栏宽限制，阅读时形成过多短行，页面留白关系显得零碎。

### 决策

- 微针定义导语由 30ch 放至 34ch，说明项由 36ch 放至 40ch。
- 传统方法介绍由 35ch 放至 40ch，局限性说明由 37ch 放至 42ch。
- 结构页布局栏由 `1.58fr / 0.42fr` 调整为 `1.4fr / 0.6fr`，说明段落上限由 27rem 放至 34rem。
- 保持字号、行高、内容和响应式断点不变。

### 验证

- 1440×900 下微针定义导语宽约 381px，说明项宽约 345px。
- 传统方法介绍宽约 373px，局限性说明宽约 326px。
- 结构说明栏宽约 376px。
- 桌面结构页仍保持单屏，移动端无横向溢出。

## ADR-0013：封面绿调匹配内容页浅黄绿色

- 状态：已接受
- 日期：2026-12-08
- 负责人：Codex
- 关联页面或模块：Cover、内容页插画

### 背景

Cover 主色偏冷薄荷绿，后续插画以浅黄绿色为主，切换页面时存在明显色调断层。

### 决策

- 保持 Cover 原始 WebP、构图、文字和分辨率不变。
- 在 `.cover-art` 上使用 `sepia(.18) saturate(.85) hue-rotate(-10deg) brightness(1.03)` 做轻量 CSS 调色。
- 桌面与移动端共用同一调色规则，确保封面自身一致。

### 取舍与风险

- CSS filter 同时轻微影响封面图中的文字和背景，但不会改动源图像。
- 不同浏览器对滤镜插值的显示可能存在细微差异，需要后续跨浏览器复查。

### 验证

- 浏览器计算样式包含完整过滤链。
- 桌面 1440×900 与移动端 390×844 截图检查通过。
- 页面无横向溢出，Explore 点击区域与导航未受影响。

## ADR-0014：Cover 增加克制绿调与磨砂纹理

- 状态：已接受
- 日期：2026-12-08
- 负责人：Codex
- 关联页面或模块：Cover、`index.html`

### 背景

ADR-0013 的首次调色偏白，封面仍显得过于透明，与后续插画中的黄绿色和磨砂材料感不够接近。

### 决策

- 将滤镜调整为 `sepia(.08) saturate(1.1) hue-rotate(-6deg) brightness(.98) contrast(1.02)`。
- 在 `.cover-art-window::after` 增加浅黄绿色柔光叠层与极细颗粒纹理。
- 纹理以 `soft-light` 混合，整体 `opacity=.2`，避免压暗文字和微针主体。
- 原始 Cover WebP 数据保持不变。

### 验证

- 桌面和移动端计算滤镜、叠层透明度与混合模式均生效。
- 1440×900 与 390×844 截图检查通过。
- Explore 点击区域保持正常，页面无横向溢出。

## ADR-0015：Introduction 合并为 index 单页入口

- 状态：已接受
- 日期：2026-12-08
- 负责人：Codex
- 关联页面或模块：`index.html`、`js/site-nav.js`、`css/site-pages.css`

### 背景

Cover 与 Introduction 原先分散在多个 HTML 文件中。项目要求只通过 `index.html` 浏览完整版本，并删除多余网页；Cover 上的 Contents 入口和副标题也不再保留。

### 决策

- Cover、三个传统方法、What Are Microneedles 和 Explore the Structure 全部合并进 `index.html`。
- 使用 `#oral`、`#transdermal`、`#injection`、`#what-are`、`#structure` 切换同页视图，并支持直接深链。
- 将 CONTENTS 导航移入 Introduction 内容容器，Cover 不显示目录入口。
- 删除 `oral-delivery.html`、`transdermal-delivery.html`、`injection.html`、`traditional-delivery.html`、`what-are-microneedles.html`、`explore-structure.html`。
- 从内嵌 Cover 位图和移动端 HTML 中移除 `Small needles. New possibilities.`，同步更新替代文本。

### 取舍与风险

- `index.html` 体积增加，但减少多页面跳转和重复导航。
- 同页视图切换依赖 JavaScript 和 URL hash。
- 被删除的六个独立 HTML 在删除前未进入 Git 跟踪，Git 历史中无法恢复。

### 验证

- 文件系统中仅保留 `index.html` 一个 HTML。
- Cover 上 CONTENTS 不可见，副标题在桌面与移动端均不存在。
- Explore 可进入 `#oral`，所有 Section 链接可在同页切换。
- 直接打开或刷新 `#structure` 可进入结构视图。
- 1440×900 结构视图保持单屏，390×844 无横向溢出。

## ADR-0016：Contents 子菜单左侧悬停展开并加入关键词搜索

- 状态：已接受
- 日期：2026-12-08
- 负责人：Codex
- 关联页面或模块：`index.html`、`css/site-nav.css`、`js/site-nav.js`

### 背景

桌面 Contents 中 01 的子项向下展开会挤压主菜单，查看和切换不便。项目还需要在不增加新页面的前提下快速找到 Introduction 的关键词内容。

### 决策

- 桌面端悬停或键盘聚焦 01 时，子菜单从主 Contents 面板左侧展开。
- 子菜单使用独立浮层、固定宽度和轻量阴影，与主菜单保持视觉关联。
- 640px 以下不继承左侧浮层，改为点击箭头在当前菜单内展开。
- 主菜单下方增加关键词搜索输入框和结果列表。
- 搜索索引覆盖 `#oral`、`#transdermal`、`#injection`、`#what-are`、`#structure` 的标题与正文。
- 搜索结果使用 hash 链接跳转，输入支持 `ArrowDown` 进入结果，结果列表支持 `ArrowUp` 返回输入框。

### 验证

- 1440×900 下悬停 01 后子菜单可见，右边缘位于主菜单左边缘之外。
- 关键词 `delivery` 返回三个传统方法结果，`structure` 可跳转至 `#structure`。
- 搜索输入高度为 44px，结果链接可通过键盘和鼠标使用。
- 390×844 下子菜单为普通内联展开，页面无横向溢出。

## ADR-0017：左上角品牌入口返回 Cover

- 状态：已接受
- 日期：2026-12-08
- 负责人：Codex
- 关联页面或模块：`index.html`、`js/site-nav.js`

### 背景

Introduction 合并为单页后，左上角 MICRONEEDLES 原本链接到 `#oral`，进入内容后无法通过品牌入口返回 Cover。

### 决策

- 将左上角品牌入口链接改为 `index.html`。
- 增加 `aria-label="Back to cover"`。
- 保留现有站内页面过渡与导航关闭逻辑。

### 验证

- 从 `#structure` 点击左上角后，URL 返回 `/index.html`，hash 清空。
- Cover 恢复显示，Introduction 内容隐藏，Contents 不可见。

## ADR-0018：How They Work 双层插画与直接拖拽演示

- 状态：已接受
- 日期：2026-12-09
- 负责人：Codex
- 关联页面或模块：Crossing the Skin Barrier、Contents、`index.html`、`css/site-pages.css`、`js/page-interactions.js`

### 背景

项目已收到完整构图参考、独立皮肤横截面和透明微针图层。页面需要通过直接操作，说明角质层屏障和微针建立微观通路的概念，同时避免模拟真实穿刺深度或展示具体药物释放。

### 决策

- 完整参考图只用于构图核对，不加载为页面主视觉。
- 页面运行时使用独立皮肤图层和独立透明微针图层，通过 CSS 在统一 4:3 舞台内叠放。
- 桌面端采用约 60/40 的左图右文布局；1000px 以下切换为插画在上、说明在下。
- 微针按钮直接接收 Pointer Events 拖拽；焦点位于微针时可用 Down/Up Arrow 调整，Enter 或 Space 完成，Escape 复位。
- 拖动期间停止悬浮动画、淡出向下箭头，并让角质层局部高亮随进度增强。
- 完成状态吸附到固定概念终点，保留最终画面、切换说明文字并显示 44px 高的 Reset 按钮。
- 所有位移都以插画高度比例计算，不使用实际毫米深度、力度或速度参数。

### 取舍与风险

- 两层图片分别保留原始透明通道与像素，CSS 只处理比例、位置、轻微调色和混合；不同浏览器的混合与滤镜结果可能存在细微色差。
- 微针按钮使用透明 PNG，键盘焦点因此采用沿轮廓的阴影提示，避免出现与插画无关的大矩形焦点框。
- 桌面端锁定单屏；移动端保留页面纵向滚动，但微针交互区域设置 `touch-action: none`，防止拖动时同时滚动页面。

### 验证

- 1440×900、1366×768、1920×1080 和 1001×768 下页面高度等于视口高度，无滚动与横向溢出。
- 390×844 下为插画在上、文字在下；390×667 下页面高度约 771px，`overflow-y=auto`，可正常纵向滚动。
- 鼠标拖拽和 390px 触屏拖动均进入完成状态，初始微针可见区域与皮肤之间约 50px 间距，完成后微针端部进入高亮角质层。
- Reset、键盘 Down Arrow、目录子项、Previous/Next 衔接与 420ms 淡出切换均通过 Edge 自动化检查。

## ADR-0019：两阶段递送演示与四面板旋转展板

- 状态：部分被 ADR-0022 替代
- 日期：2026-12-09
- 负责人：Codex
- 关联页面或模块：Crossing the Skin Barrier、Types of Microneedles、`index.html`、`css/site-pages.css`、`js/page-interactions.js`

### 背景

Crossing the Skin Barrier 需要区分“跨越屏障”和“药物递送”两个可观察停靠状态。最终药物递送参考图与皮肤底图尺寸不同，直接叠放会出现两套皮肤轮廓和色调。Types of Microneedles 需要同时支持空间旋转观察和平面对比，并避免将文字放进展板本体。

### 决策

- 第一次向下拖动停在 `Crossing the Barrier`；第二次向上拖动后微针回到初始高度，并进入 `Drug Delivery` 状态。
- 最终递送图使用项目负责人重新提供的 `药物进入.png`；不再使用本地派生的替换图。
- 最终状态先淡出皮肤底图，再显示递送图，稳定画面不叠加两张皮肤图。CSS 仅调整递送图的尺寸和位置以贴合前序画面。
- 四张类型展板均为正方形；类型名称置于卡片下方，不进入卡片内部。
- 旋转状态默认 yaw 为 `-10deg`，只显示正面与一侧窄边。拖动超过阈值后吸附到相邻面并重新回到约 10° 的展示视角。
- 左右提示只保留两个淡色弧形箭头，表达俯视顺时针旋转：左侧切向向上，右侧切向向下；不显示文字提示，也不保留底部椭圆轨迹。
- 展开模式继续使用同一组 DOM 面板，通过 CSS 3D transform 平滑平移到同一平面；桌面四列，窄屏两列。

### 验证

- 最终状态皮肤底图透明度为 0，`药物进入.png` 透明度为 1；不使用本地生成的递送成品图。
- 向下、向上、键盘 Down/Up、Reset 均可完成两个停靠状态。
- 四张类型展板循环顺序为 Solid → Coated → Dissolving → Hollow → Solid，吸附角度为 `-10deg` 的 `90deg` 倍数。
- 1440×900、1366×768、1920×1080 下旋转与展开模式均为单屏且无横向溢出。
- 390×844 下旋转模式无横向溢出；展开模式为两列两行正方形展板，正文位于展板下方并可纵向滚动。

## ADR-0020：How They Work 共享分叉与三个独立功能结果

- 状态：部分被 ADR-0021 替代
- 日期：2026-12-09
- 负责人：Codex
- 关联页面或模块：Crossing the Skin Barrier、`index.html`、`css/site-pages.css`、`js/page-interactions.js`

### 背景

上一版把 Delivery、Sampling 和 Sensing 处理为同一结果槽位内的图片切换，并在共同屏障阶段结束后自动进入 Delivery。该实现没有保留明确的共同分叉画面，也没有表达三种功能对应不同微针设计、不同结果状态和不同概念动画。

### 决策

- 共同阶段仍由向下跨越屏障、向上回撤组成；回撤完成后停在共享皮肤与微针画面，并同时显示三个并列功能入口。
- 三个入口使用按钮组与 `aria-pressed` 表示当前结果；进入分叉态时默认不选中任何功能。
- Delivery、Sampling、Sensing 分别使用 `is-function-delivery`、`is-function-sampling`、`is-function-sensing` 结果类，不再共用一个无差异切换态。
- Delivery 将实心微针阵列轻轻抬升并淡出，再显示移除阵列后的 `药物进入.png`；文案与图注明确这是实心微针概念示例，不将结果推广为所有微针的通用递送机制。
- Sampling 让微针贴片与皮肤保持视觉关联，以同位交叉淡化显示 `组织液采样.png`；该分支不出现电子显示屏或信号曲线。
- Sensing 显示 `现场传感.png`，并用独立的 SVG 波形描画动画强调检测结果；图注说明波形仅作示意、不代表实验数据。
- 从已有结果选择另一功能时，先移除结果类并恢复共享分叉画面，停留后再进入目标结果。读者无需重复拖拽。
- Reset 清除所有结果类、入口选中态、波形和功能说明，返回章节初始可拖拽状态。
- 所有图层继续位于同一个 4:3 舞台，皮肤底图定位规则不改；结果图使用统一透明画布和 `object-fit: contain`，避免页面布局跳动。
- `prefers-reduced-motion` 下结果直接切换，不运行微针抬升、贴片淡化、波形描画或结果层过渡。

### 取舍与风险

- 三张结果图来自不同源画布，虽然已统一到 1600 × 1200 透明运行时画布，皮肤软边缘仍可能有少量像素级差异。
- Sensing 波形覆盖层需要与结果图读出面框位置保持同步；窗口缩放时使用百分比定位，避免固定像素偏移。
- 三个入口在窄屏保持三列；按钮文字采用短设计标签，仍需在长本地化术语出现时重新检查换行与触控宽度。

### 验证

- 共享分叉态不含活动结果图，三个 `aria-pressed` 均为 `false`；皮肤与微针均可见。
- Delivery 过渡中微针上移淡出，稳定态结果为 Delivery；Sampling 与 Sensing 稳定态分别使用对应图片。
- 跨分支切换在 520ms 时已恢复共享分叉画面与说明，随后进入新结果。
- Down / Up Arrow 可连续完成共享阶段并将焦点移至 Delivery 入口；Reset 恢复章节初始状态。
- 1440×900、1366×768、1001×768 和 1920×1080 保持单屏与零横向溢出；390×844、390×667 保持上图下文并允许纵向滚动。

## ADR-0021：插入即分叉与直接覆盖式插入画面

- 状态：部分被 ADR-0024 替代
- 日期：2026-12-09
- 负责人：Codex
- 关联页面或模块：Crossing the Skin Barrier、Types of Microneedles、`index.html`、`css/site-pages.css`、`js/page-interactions.js`

### 背景

审查反馈指出，微针尖端与皮肤之间仍存在明显间隙，并且插入时出现了一个透明圆角高亮框；共同阶段还需要第二次上拉才出现功能分类。Sensing 的独立波形覆盖层与结果图读出面发生错位。

### 决策

- 下拉一次即完成插入，并立即显示三个功能分类；不再要求上拉进入分叉。
- 插入终点按舞台高度比例计算，使针尖越过皮肤表面约 28px（1440×900 插画区域），只形成轻微压入效果。
- 删除角质层透明高亮框，微针图层直接覆盖皮肤表面；所有尺寸继续按插画舞台比例计算，不表示真实深度。
- 进入任一分类后，三个分类入口全部隐藏；CONTENTS 中也只保留当前分类。需要 Reset 后才能重新选择，不再提供结果间切换入口。
- 共同皮肤与插入微针保持固定。结果图只从针尖以下的皮肤效果区域开始显现，避免结果素材自带皮肤和微针造成位置跳变或双针。
- Sampling 与 Sensing 保留同一个微针图层和同一插入位移，不重播插入过程。
- Sensing 的原始读出面从 `现场传感.png` 中单独显现；目标分子使用独立的 SVG 示意层放在皮肤内，保证可见且不引入第二套针体。删除额外波形和遮盖层。
- 为标题、说明和图注预留固定高度，分类面板隐藏时保留布局占位，避免右侧高度变化导致整个 4:3 舞台上下移动。
- Types of Microneedles 右侧旋转箭头垂直翻转，使箭头在视觉上朝左上。

### 验证

- 1440×900 下初始针尖距皮肤表面约 54.4px；完成插入后针尖进入皮肤约 27.75px。
- 插入完成时分类入口已经可见，三个入口默认未选中；透明高亮框与 Sensing 覆盖层 DOM 数量均为 0。
- 进入 Sampling 或 Sensing 后分类面板保持不可见，脚本也无法切换到另一分类。
- 插入分叉、Sampling、Sensing 和 Delivery 在 1440×900 下皮肤上边界坐标均为 `466.18px`；Sampling 与 Sensing 的微针位移均为 `86.10px`、透明度均为 1。
- 结果图裁剪区不再引入第二套针体；Sensing 读出面使用同一原图的上部区域单独显示。
- 右箭头 SVG 计算变换为 `scaleY(-1)`，截图中箭头朝左上。

## ADR-0022：Types 独立旋转控制与开放环形观察

- 状态：已接受（默认视角参数已由 ADR-0023 调整）
- 日期：2026-12-09
- 负责人：Codex
- 关联页面或模块：Types of Microneedles、`index.html`、`css/site-pages.css`、`js/page-interactions.js`

### 背景

上一版把两个手绘弧形箭头放进每张卡片内部，箭头会随卡片 3D transform 移动，左右方向也难以区分。初始 yaw 为 `-10°`，侧卡接近正侧面，只呈现细线宽度。

### 决策

- 删除卡片内的全部手绘箭头。
- 在 `.types-rotation` 外层建立独立的左右 chevron 按钮，固定在旋转展示区外侧并垂直居中。
- 左右按钮不进入 `.types-track` 或任何 `.types-panel`，不参与卡片 3D transform。
- 左按钮切换到上一类型，右按钮切换到下一类型；按钮使用深鼠尾草绿色。
- 初始观察角改为 `-34°`，透视距离改为 `1800px`，环形半径改为卡片宽度的 `0.66`。
- 侧卡保持直立并提高基础可见度，正面卡继续占据主要面积。
- 保留四张独立卡片组成的开放式环形、鼠标拖动、自动吸附和键盘方向键。
- 展开比较时隐藏并禁用旋转按钮，折叠后恢复；不改变原有展开与折叠布局。

### 取舍与风险

- 四张外向直立卡在单一观察角下会看到正面和一侧卡片，背面与其他侧卡由透视遮挡；这是开放环形的自然遮挡，不增加封闭顶面或底面。
- 移动端需要同时容纳两张控制按钮和环形卡片，因此卡片宽度和环形半径按窄屏比例缩小。

### 验证

- 1440×900 下初始 yaw 为 `-34°`；左右按钮尺寸为 `48×48px`，均位于场景外，垂直中心偏差为 0，与卡片矩形无重叠。
- 正面卡投影宽度约 `290.7px`，右侧卡约 `168px`；正面保持主导，侧卡具有明确可见面积。
- 点击右键进入 `02 / 04 Coated Microneedles`，yaw 吸附为 `-124°`；点击左键返回 Solid。
- 水平拖动后自动吸附到相邻类型；展开比较后按钮不可见且为 disabled，四张卡为 `324×324px` 平面排列。
- 390×844 下左右按钮为 `42.4×42.4px`，正面卡约 `135.7px`、侧卡约 `86.4px`，无横向溢出。

## ADR-0023：Types 正面主导的窄角空间构图

- 状态：已接受
- 日期：2026-12-09
- 负责人：Codex
- 关联页面或模块：Types of Microneedles、`css/site-pages.css`、`js/page-interactions.js`

### 背景

项目负责人反馈，`-34°` 的初始 yaw 使正面卡片与相邻卡片看起来像两张并列展示的图片，偏离了以正面卡片为主的展示意图。需要保留四面开放式环形结构，同时让主卡接近正视、侧卡只作为空间结构提示。

### 决策

- 默认整体 yaw 改为 `-12°`，不增加 X 轴或 Z 轴旋转。
- 透视距离改为 `5000px`，降低相邻卡片的近景宽度和透视拉伸。
- 环形半径设为卡片宽度的 `0.52`，四张卡片仍按 90° 间隔围绕同一中心轴排列。
- 不再根据当前卡片索引或旋转角度计算横向补偿；父级 track 只执行统一的 `rotateY`，固定场景中心和旋转轴。
- `.types-scene` 固定透视中心，`.types-track` 与四张卡固定 `transform-origin`；卡片继续通过各自的 90° 朝向和统一 `translateZ` 分布在同一环上。
- 保留四张卡片的固定局部 90° 朝向，不通过单独倾斜卡片制造立体效果。
- 保留拖动旋转、左右切换、自动吸附和展开比较；不修改图片素材或页面其他章节。

### 取舍与风险

- 侧卡特写面积比旧版更小，视觉重点更集中在当前类型；环形结构仍由相邻卡片的窄投影和连续旋转提示。
- 透视距离较长，空间深度更克制；拖动时的方向感和吸附反馈仍由 track 旋转提供。

### 验证

- Edge 158 下初始 yaw 为 `-12°`，四个 90° 吸附位置的主卡中心均约为 `459.81px`，主卡投影宽约 `334.73px`。
- 父级 track 的变换平移量始终为 `-165.59px, -165.59px`，没有随索引变化的 `translateX`；场景中心和两侧箭头坐标保持不变。
- 1440×900 下侧卡露出宽度约 `64px`，约为主卡宽度的 `19%`，两卡间距约 `8px`。
- 连续四次 90° 旋转后 yaw 累计为 `-372°`，变换矩阵与初始 `-12°` 构图一致。
- 快速连续点击、鼠标拖动、键盘方向键、展开/折叠及减少动态效果均通过检查；390×844 无横向溢出。

## ADR-0024：Delivery 开放通道与 Sensing 外部读数结果图

- 状态：已被 ADR-0025 替代
- 日期：2026-12-09
- 负责人：Codex
- 关联页面或模块：Crossing the Skin Barrier 的 Delivery、Sensing 结果态，`index.html`、`css/site-pages.css`

### 背景

审查反馈指出两点：实心微针移除后，皮肤表面应明确显示通向外界的开放通道；Sensing 不能只通过裁切和 DOM 叠层复用原图，需要有一张可见差异的数据读取结果图。

### 决策

- Delivery 使用从 `药物进入.png` 确定性派生的 `function-delivery-open-channels.png`。
- 派生图在同一皮肤与通道位置上增加五个开放通道口、暖色内缘和轻微外部光晕，使微针移除后的皮肤表面与下方组织之间的通路可以单独辨认。
- Delivery 结果态显示完整派生图，不再把皮肤表面以上的通道口裁掉。
- Sensing 使用从 `现场传感.png` 确定性派生的 `function-sensing-signal.png`。
- Sensing 派生图保留下半层目标分子，放大外部读出面，并增加一条带脉冲点的示意连接路径；页面继续使用共同微针图层，因此派生图不包含第二套针体。
- 删除 Sensing 的独立 SVG 分子层和单独裁剪读出面 DOM；稳定态只显示共同微针、共同皮肤与一张活动结果图。
- 两张派生图均不新增科学数据；读数和信号路径继续由图注标记为示意。

### 取舍与风险

- 开放通道口是概念放大示意，不是真实尺度、孔径或持续时间。
- Sensing 结果图只保留源图中针尖以下的目标分子区域，部分上部分子会被共同皮肤覆盖；这样优先保证没有重复针体。
- 外部读数和信号路径属于界面示意，不能用于推断真实传感器输出、灵敏度或诊断性能。

### 验证

- Delivery 活动图为 `function-delivery-open-channels.png`，桌面与 390×844 截图均能看见五个开放通道口。
- Sensing 活动图为 `function-sensing-signal.png`，读出面与信号路径只出现一次，页面中没有第二排针尖。
- 两种结果态均保持 `1600×1200` 图像尺寸；390×844 下横向溢出为 0。
- Edge 158 运行时异常数为 0。

## ADR-0025：Delivery 保留贴片并表达药物经针尖扩散

- 状态：已被 ADR-0026 替代
- 日期：2026-12-10
- 负责人：Codex
- 关联页面或模块：Crossing the Skin Barrier 的 Delivery 结果态，`index.html`、`css/site-pages.css`、`js/page-interactions.js`

### 背景

审查反馈指出，Delivery 结果态在微针移除后才显示通道和少量均匀颗粒，贴片离开皮肤会削弱“正在给药”的读法，也容易与采样或监测混淆。新的要求是保持共享皮肤、贴片轮廓和插入位置不变，只在现有画面上强化药物沿微针进入并扩散的过程。

### 决策

- 不生成、替换、拉伸或重绘 `assets/normalized/skin-base.png` 与 `assets/normalized/microarray.png`。
- Delivery 稳定态保留同一个已插入微针贴片，不再上移或淡化阵列。
- 在现有 SVG/CSS 覆盖层内增加七条与针体中心对齐的浅黄色渐隐药芯，使药物从背衬下方连续延伸至针尖。
- 针尖处增加克制的暖色释放光晕；不再加入箭头、文字标签或复杂装饰。
- 药物颗粒按“针尖附近较密、向下和向周围逐渐稀疏”布置，并延伸至浅层至中层真皮；柔和曲线仅作为扩散方向提示。
- Delivery 的设计标签与文案改为 drug-loaded microneedle concept，并继续注明为概念示意、非真实比例、非通用递送机制。
- 保留轻微药芯闪烁与颗粒漂移动画；`prefers-reduced-motion` 下全部关闭。

### 取舍与风险

- 药芯、光晕和颗粒是解释性示意，不表示真实药物浓度、扩散系数、释放速度或精确深度。
- 该结果态采用药物负载微针的概念读法，不代表所有微针递送设计；其他机制仍需分别说明。
- 七条药芯需要与共享微针图的固定针位对齐；若未来替换微针素材，必须重新测量针尖中心，不能沿用当前坐标。

### 验证

- 1440×900 下共同插入态与 Delivery 稳定态的皮肤、贴片矩形坐标和尺寸完全一致；贴片透明度保持 `1`。
- DOM 中存在 7 条药芯、7 条柔和释放轨迹、14 条扩散方向曲线和 60 个颗粒；药芯与针尖中心按当前微针素材逐针对齐。
- Delivery 直链显示 `Deliver into the Skin`、`Drug-loaded array` 和药物扩散说明；Reset 返回共同插入态且覆盖层隐藏。
- Sampling 与 Sensing 直链回归通过，未出现 Delivery 黄色覆盖层。
- 1440×900 无横向溢出，390×844 保持上图下文且无横向溢出；Edge 运行时异常数为 0。
- 模拟 `prefers-reduced-motion: reduce` 后，药芯与颗粒动画均为 `none / 0s`。

## ADR-0026：Delivery 改为实心微针 Poke-and-Patch 机制

- 状态：部分被 ADR-0029 替代（功能内容保留，微针位移与缩放已移除）
- 日期：2026-12-10
- 负责人：Codex
- 关联页面或模块：Crossing the Skin Barrier 的 Delivery 结果态、`index.html`、`css/site-pages.css`、`js/page-interactions.js`

### 背景

前一版把药物绘制在针体内部，并从针尖释放，适用于药物负载型微针，但不能代表本页指定的 Solid Microneedles。审查要求明确以实心微针为例，并表达标准的 Poke-and-Patch 顺序：插入形成暂时性微通道，拔出贴片，再将制剂施用于皮肤表面。

### 决策

- Delivery 文案明确写明本页使用 Solid Microneedles 作为示例。
- 页面按 Poke-and-Patch 解释：微针先形成暂时性微通道；贴片拔出后，药物制剂施用于皮肤表面，并通过这些通道进入皮肤。
- Delivery 稳定态淡出并上移共享微针贴片，保留 7 条与现有针位对齐的微通道。
- 删除针内药芯和针尖释放表达；在皮肤表面增加克制的浅黄色制剂层，表达拔针后施药。
- 保留由浅层向更深层、由密到疏的颗粒扩散，但不再把药物描绘为来自针体内部。
- 在图注中增加“Poke-and-Patch concept”，并说明制剂与时间安排取决于具体流程。
- 在 Delivery 状态下显示小型 `Explore Microneedle Types` 链接按钮，复用现有 `#types` 路由。
- 该按钮仅在 Delivery 中显示，放在现有 `.barrier-tools` 内，沿用现有胶囊按钮样式；不新增重复页面。

### 取舍与风险

- 这是实心微针的概念示意，不表示具体制剂的黏度、停留时间、微通道持续时间或药物渗透量。
- 稳定态展示拔针后施药阶段；完整的“插入—拔出—施药”顺序由过渡动画和正文共同表达。
- Types 跳转依赖现有 hash 路由；未来若更改路由，必须同步更新链接目标。

### 验证

- 1440×900 下 Delivery 稳定态贴片透明度为 `0`，上移并缩小淡出；7 条通道、10 个表面制剂形状和 60 个扩散颗粒存在，针内药芯数量为 `0`。
- 页面显示 `Solid array`、Poke-and-Patch 说明和具体流程限制；图注与正文一致。
- `Explore Microneedle Types` 实际尺寸约 `162×44px`，与 Reset、Restart 保持同一行；点击后 `#types` 可见，`#crossing-barrier` 隐藏。
- Sampling 与 Sensing 不显示 Types 按钮或 Delivery 覆盖层。
- 1440×900 与 390×844 均无横向溢出；减少动态效果下颗粒动画为 `none / 0s`；运行时异常数为 0。

## ADR-0027：Sampling 使用针尖汇聚与针内向上流路

- 状态：部分被 ADR-0029 替代（采样图层保留，Sampling 独立 7px 下移已移除）
- 日期：2026-12-10
- 负责人：Codex
- 关联页面或模块：Crossing the Skin Barrier 的 Sampling 结果态、`index.html`、`css/site-pages.css`、`js/page-interactions.js`

### 背景

上一版 Sampling 以皮肤内分散蓝点和斜向虚线为主，微针内部没有明显采样路径，容易被理解为组织液或目标分子在皮肤中随机分布，而不是被微针采集。

### 决策

- 保持共享皮肤、微针数量、整体构图和样式不变，只修改 Sampling 覆盖层及 Sampling 状态下的少量插入位置。
- Sampling 中微针仅额外下移 7px，使七根针尖进入真皮浅层；Delivery 与 Sensing 的微针位置不变。
- 每根针尖周围增加局部浅蓝色半透明汇集区，不使用整层皮肤着色。
- 每根针体内部增加由针尖向上延伸的浅蓝液柱，并在针体中央加入统一向上的白色细箭头。
- 每根针尖外侧增加两条细曲线箭头，从周围组织指向针尖；删除原先不清晰的长斜虚线。
- 颗粒集中在针尖和针内路径附近，减少跨整层真皮的均匀分布。
- 正文和图注明确说明组织液从周围组织向针尖汇聚，再沿针体向上移动。

### 取舍与风险

- 蓝色液柱、箭头和汇集区为解释性示意，不表示真实采集体积、流速、压力或针内结构。
- Sampling 的 7px 额外插入仅用于视觉上明确进入真皮浅层，不表示真实插入深度或尺度。
- 若未来更换微针素材，需重新测量七根针的中心位置并同步更新液体路径与箭头坐标。

### 验证

- 共享皮肤位置与尺寸保持 `x=59.59375px, y=246.859375px, 787.078125×524.71875px`。
- Sampling 中存在 7 个针尖汇集区、7 条针内液柱、7 个白色向上箭头、14 条针尖汇聚曲线和 27 个局部颗粒。
- 1440×900 与 390×844 均无横向溢出；Delivery 与 Sensing 回归时 Sampling 覆盖层透明度为 `0`。
- 减少动态效果下液柱和颗粒动画均为 `none / 0s`；运行时异常数为 0。

## ADR-0028：How They Work 二级目录压缩为介绍与交互演示

- 状态：已接受
- 日期：2026-12-10
- 负责人：Codex
- 关联页面或模块：全局 CONTENTS、How They Work、`index.html`、`js/page-interactions.js`

### 背景

原二级目录把 Crossing the Skin Barrier、Delivery、Sampling、Sensing 并列为同级项目，但后三项是同一个交互演示内部的功能选项，不属于独立内容层级。

### 决策

- How They Work 二级目录只保留 `Crossing the Skin Barrier` 与 `Three Core Functions` 两项。
- `Crossing the Skin Barrier` 继续使用 `#crossing-barrier`，进入屏障与微针基本工作原理介绍状态。
- `Three Core Functions` 使用现有单页 hash 别名 `#functions`，映射到同一 `crossing-barrier` 视图，并直接显示共同已插入状态与三个功能入口。
- Delivery、Sampling、Sensing 继续作为页面内部的 `[data-barrier-function]` 控件存在，不再出现在全局目录。
- 保留原有悬停展开、键盘展开、当前项样式和其他章节目录。
- 保留 `#delivery`、`#sampling`、`#sensing` 直达地址，以免破坏书签和现有交互链接。

### 验证

- How They Work 子菜单只有两项，文字与 href 分别为 `Crossing the Skin Barrier → #crossing-barrier` 和 `Three Core Functions → #functions`。
- 悬停后子菜单 `visibility=visible`、`opacity=1`；Introduction、Types 与 Structural Design 子菜单未改动。
- 点击第一项显示屏障介绍和未插入状态；点击第二项显示已插入共享状态与三个功能按钮。
- 三个功能直达 hash 仍能打开对应功能；运行时异常数为 0。

## ADR-0029：功能之间直接切换并固定共享插入几何

- 状态：已接受
- 日期：2026-12-10
- 负责人：Codex
- 关联页面或模块：Crossing the Skin Barrier 的 Delivery、Sampling、Sensing，`js/page-interactions.js`、`css/site-pages.css`

### 背景

原有分支切换先调用共享已插入状态并等待约 260ms，再进入新功能，导致功能页闪回共同画面，看起来像重新开始微针操作。Sampling 还使用独立 7px 下移，Delivery 使用位移与缩放淡化，破坏三种功能之间的共享插入几何。

### 决策

- 从已插入共同态首次选择功能时保留短淡入；功能之间切换时直接调用目标功能状态，不再经过共享已插入状态中转。
- 删除功能间切换的 260ms 中间等待；旧功能层淡出、新功能层淡入，皮肤、贴片几何、插入深度、舞台和视角不变。
- Sampling 删除独立 7px 下移，与原共同插入位置一致。
- Delivery 删除上移和缩放，只保留淡出与隐藏，确保贴片矩形始终不移动。
- `#delivery`、`#sampling`、`#sensing` 直达时直接显示对应功能，不再先显示共享态。
- 修复说明文字切换的计时器竞态：更新目标前先取消旧计时器，避免快速切换后旧标题覆盖当前标题。
- Reset branch 仍返回共享已插入状态；只有 Restart demo 返回插入前状态。

### 验证

- 连续 Delivery → Sampling → Sensing → Delivery 后，舞台、皮肤和贴片矩形在四个稳定状态中完全一致；贴片变换始终为 `matrix(1, 0, 0, 1, 0, 116.85)`。
- MutationObserver 未记录到功能切换期间缺少 `is-result` 或 `is-function-*` 的共享态闪回。
- 快速点击序列最终 hash、标题和按压状态均为 Delivery。
- Reset 保持 `is-inserted` 且贴片可见；Restart demo 才回到插入前位置。
- 1440×900、390×844 和减少动态效果均通过；运行时异常数为 0。

## ADR-0030：Needle Design 复用既有微针轮廓与材质语言

- 状态：已接受
- 日期：2026-12-10
- 负责人：Codex
- 关联页面或模块：Needle Design 中央预览、`index.html`、`css/needle-design.css`、`js/needle-design.js`、`assets/needle-design/`

### 背景

首版中央模型使用新绘 SVG 外壳，视觉上形成细长漏斗和过度突出的顶部椭圆，偏离项目已有的单针素材。页面左右选项和互动逻辑已经成立，因此本次只替换中央模型。

### 决策

- 从既有 `assets/normalized/hollow-microneedle.png` 确定性派生固定外壳，只将原图内部黄色填充区域改为透明，不重绘针体。
- 保持原有针根、外轮廓、锥度、针尖、手绘颗粒和鼠尾草绿色；所有组合共用同一外壳图层，切换时不改变尺寸和位置。
- 内部通道使用同一剖视区域内的动态裁剪路径；Circular、Square 和 Triangular 只改变通道截面和内部边界。
- Porous、Hydrogel 与 Functional 的中央纹理直接取自右侧既有材质卡片的内部裁图；Empty Cavity 使用无填充的半透明空腔。
- 预留的材料裁剪均位于固定外壳内部；外部针壁和针尖由同一图片覆盖，避免材料穿透。
- 按用户后续要求，页面不再提供第四种开放式异形腔体，其运行时图片与交互数据已删除。
- 研究区只在 Circular Lumen + Porous Material 中把 Yu et al. (2026) 标为直接相关研究；另外两种封闭腔体标为结构类比，其余材料组合明确显示设计假设。

### 取舍与风险

- 外壳是既有插画的确定性透明化派生图，不是解剖级 CAD 模型，不能用于尺寸、壁厚或流体计算。
- 顶部的背衬形状来自原始插画；本次保留其原始比例，没有另行添加或重新设计。
- 内部截面为科普示意，不代表真实制造中的精确截面、壁厚或针内压力分布。
- 文献结论支持的是研究中的宏孔结构，不外推为所有 12 种组合均经过实验验证。

### 验证

- 1440×1000 和 390×844 下外壳在全部 12 种组合中保持同一固定位置与尺寸。
- 每组只显示一个内部材料层；Porous、Hydrogel 和 Functional 纹理来自对应卡片派生素材。
- 悬停简介、点击保持、Reset、移动端顺序、站内路由和减少原有 Delivery 回归均通过。
- 浏览器运行时异常数为 0；Firefox、Safari、真实触屏设备和屏幕阅读器仍未测试。

## ADR-0031：Backing Geometry 使用统一画布与静态概念对比

- 状态：已接受
- 日期：2026-12-10
- 负责人：Codex
- 关联页面或模块：Patch Design / Backing Geometry、`index.html`、`css/backing-geometry.css`、`js/backing-geometry.js`、`assets/backing-geometry/`

### 背景

需要向非专业读者比较 Circular、Square、Rectangular 三种微针贴片背衬外轮廓，同时将 9 根微针的 3 × 3 阵列、针形、尺寸、间距和居中关系作为视觉控制变量。项目已有三种外形的合成图，但没有独立运行时裁图或页面。

### 决策

- 将 `assets/images/不同形状的贴片.png` 拆为三张独立 PNG；对象保持原始像素比例，分别放入统一的 800 × 640 白色画布。
- 每张图保留完整背衬边缘、全部 9 根微针和统一留白；不重绘、不缩放对象、不改颜色或内部结构。
- 页面采用三列静态卡片，不提供形状选择器、动态组合或中央 3D 模型；平板使用两列加整行 Rectangular，窄屏改为单列。
- 图片点击使用原生 `<dialog>` 放大；JavaScript 不可用时链接直接打开原始 PNG，键盘 Escape 可关闭并恢复触发焦点。
- 页面明确标记 Conceptual illustration、Not to scale 和 Not equal-area，不把视觉并排当作等面积实验。
- Research Insight 使用 Lee et al. (2025) 的样本观察和作者解释；几何设计考量继续作为设计假设，不转写为性能优势。
- 按用户严格范围要求，不修改全局导航、Needle Design、首页、字体或全局配色；视图由 `#backing-geometry` 直达并进入 Contents 搜索索引。

### 取舍与风险

- 原始三种背衬的真实总面积不相等，因此页面不进行面积归一化或数值化比较。
- 同一白色画布和对象像素比例能够支持视觉比对，但不是测量标尺；图注继续声明非比例示意。
- 10 款市售化妆品贴片的单研究分布不能代表全部微针产品，也不能证明任一外形的性能优势。
- 全局导航按范围保持不变，当前入口依赖 hash 直达或 Contents 搜索。

### 验证

- 三张运行时图片均为 800 × 640，桌面三列图片和说明卡片顶边、宽度一致。
- 800px 视口使用两列加整行 Rectangular；390px 视口为单列且无横向溢出。
- 键盘 Enter 打开放大视图，Escape 关闭并将焦点返回图片链接；减少动态效果下 Hover 过渡为 `0s`。
- Contents 搜索可返回 `#backing-geometry`；Needle Design 回归正常，浏览器运行时异常数为 0。

## ADR-0032：长方形腔体使用内嵌材料面与腔壁光影

- 状态：已接受
- 日期：2026-12-10
- 负责人：Codex
- 关联页面或模块：Needle Design 中央预览、`index.html`、`css/needle-design.css`、`js/needle-design.js`

### 背景

长方形腔体最初将材料纹理裁成接近整个开口的直边矩形，材料像一张贴图覆在针面上，顶部边框、侧壁和前壁的深度关系不明显。纹理还使用重复图案映射，局部会形成拼接感和重复接缝。功能材料在主图中的覆盖也偏强。

### 决策

- 保留 Rectangular Cavity 的几何类别和现有固定外壳，不改页面布局、左右选项、材料名称或交互逻辑。
- 将长方形材料区域改为带轻微透视角的内嵌底面轮廓，轮廓四周保留原有腔壁、白色边缘和前后深度。
- 把材料裁切统一放到一个动态腔体栈上，由腔体选择同步更新 `clip-path`；各材料层只控制自身显示状态。
- Porous、Hydrogel 和 Functional 纹理改为单次映射到内腔底面，不再使用重复 pattern，避免纹理边界接缝。
- 在所有材料上方叠加顶部阴影、左右收边和柔和表面高光，使材料与内壁共享同一光照关系。
- Functional Material 在主图中的有效透明度降为 `0.58`，保留可辨识的淡黄色差异，同时避免遮盖腔体结构。

### 取舍与风险

- 内嵌底面和光影是科普插画的视觉增强，不代表实际制造尺寸、壁厚、表面粗糙度或流动路径。
- 材料仍来自右侧卡片的既有裁图，没有新增生成式图片或第三方素材。
- 这次只针对材料与长方形腔体的视觉结合，不改变组合研究证据级别或工程结论。

### 验证

- 长方形多孔材料保留顶部、左右和前方腔壁，未再出现重复纹理接缝。
- 12 种组合仍保持每组单一活动材料层，圆形和方形腔体截图目检正常。
- 3 种腔体对应正确的动态裁剪路径；Functional Material 计算透明度为 `0.58`。
- 1440×1000 与 390×844 渲染检查通过，移动端无横向溢出，运行时异常数为 0。

## ADR-0033：Patch Design 重建为四模块单页连续切换

- 状态：页面组织已接受；Array Distribution 图片组织已由 ADR-0034 修正
- 日期：2026-12-10
- 负责人：Codex
- 关联页面或模块：Patch Design、`index.html`、`css/patch-design.css`、`js/patch-design.js`
- 关系：本决策替代 ADR-0031 中的页面组织方式，保留其统一画布与既有背衬图片的使用原则

### 背景

原 Backing Geometry 是单独的长页面，只覆盖 Patch Design 的第一部分。新的页面目标要求 Patch Design 与 Needle Design 同级，在一个连续页面中呈现 Backing Geometry、Array Distribution、Backing Flexibility 与 Skin Conformity 四个模块，同时不进入具体对比卡片、文献和详细交互阶段。

### 决策

- 使用 `#patch-design` 作为唯一页面视图，四个模块分别对应 `#patch-backing-geometry`、`#patch-array-distribution`、`#patch-backing-flexibility` 与 `#patch-skin-conformity`。
- 桌面端采用固定高度页面、左侧四项目录和右侧单模块画布；每次只显示一个模块，避免把页面重新做成纵向长文。
- 所有模块切换沿用全站现有 420ms 淡入淡出、顶部 CONTENTS 和统一的胶囊形 Previous / Next 按钮。
- Backing Geometry 直接复用 `assets/backing-geometry/` 中三张既有背衬图；Array Distribution 直接读取既有 `assets/images/不同排布的贴片.png`，以四个固定画框分别显示合成图中的四种状态。
- Backing Flexibility 与 Skin Conformity 没有本次可直接复用的对应素材，因此只提供明确标注的视觉占位，不使用近似图片冒充比较结果。
- 不在本轮加入具体对比卡片、研究结论或新文献；`Backing Geometry` 与 `Array Distribution` 的模块介绍只描述待组织的信息范围。
- 桌面端保持单视口，移动端改为自然纵向滚动；减少动态效果时取消模块和按钮过渡。

### 取舍与风险

- CSS 裁切复用一张既有合成图，不会改变源图片像素，但各状态不附带独立运行时素材文件。
- Backing Flexibility 与 Skin Conformity 的空白是范围明确的待评审占位，不代表它们没有设计差异或科学结论。
- 最后一个模块没有已确认的下一章节，因此 Next 按钮显示 Planned，而不是临时指向未完成页面。
- 旧的 Backing Geometry 静态页面结构不再进入路由；历史样式与脚本文件暂时保留，未在本轮清理。

### 验证

- 1440×900 下四个模块均完整落在单视口内，页面目录、顶部 Contents 当前项、模块标题和 01 / 04 至 04 / 04 同步。
- 键盘 Enter 可从 Backing Geometry 目录进入 Array Distribution；模块 hash、可见画面和分页按钮同步。
- 390×844 下四个 Array Distribution 状态按单列纵向排列，页面无横向溢出。
- `prefers-reduced-motion: reduce` 下可直接切换至目标模块；浏览器运行时异常数为 0。

## ADR-0034：Array Distribution 改为两个独立双图对比区

- 状态：已接受
- 日期：2026-12-10
- 负责人：Codex
- 关联页面或模块：Patch Design / Array Distribution、`index.html`、`css/patch-design.css`、`js/patch-design.js`
- 关系：修正 ADR-0033 中 Array Distribution 的四画框组织方式

### 背景

既有 `不同排布的贴片.png` 是四张独立设计示意组成的合成图。初版将四个画框同时标成 Aligned / Staggered 与 Closer / Wider 的交叉组合，超出了原图实际表达的信息。

### 决策

- 将 Array Distribution 改为两个独立对比区，不再使用四列卡片或四种组合方案。
- `Section A · Spatial Arrangement` 只比较原图左上 Aligned 与右上 Staggered。
- `Section B · Needle Spacing` 只比较原图左下 Closer Spacing 与右下 Wider Spacing。
- 每组内部固定为左右双图；桌面端两组纵向排列，移动端仍保持每组双图并排。
- 每个对比区增加独立标题和克制的说明，只描述原图提供的比较维度。
- 图片继续从同一既有 PNG 中以 CSS 方形画框裁切对应象限，不生成、重绘或替换微针图像。

### 取舍与风险

- CSS 裁切依赖原始四联图的规则四象限布局；若源图再次更换，需要重新核对裁切边界。
- 两个对比区只呈现原图中的独立示例，不推断四张图之间没有表达的交叉组合或性能差异。
- 为在桌面单视口内同时显示两组，图片画框在桌面端保持统一较小尺寸；移动端恢复为等宽方形容器。

### 验证

- 桌面 1440×900 下两个独立对比区同时完整显示，`overflowX=0`。
- 四个画框分别对应原图左上、右上、左下、右下；未再同时显示组合属性。
- 390×844 下每组保持左右双图，页面无横向溢出。
- `node --check js/patch-design.js` 和浏览器运行时检查通过。

## ADR-0035：Backing Flexibility 使用统一透明概念画布与独立论文图

- 状态：已接受
- 日期：2026-12-10
- 负责人：Codex
- 关联页面或模块：Patch Design / Backing Flexibility、`index.html`、`css/patch-design.css`、`js/patch-design.js`、`assets/backing-flexibility/`

### 背景

Backing Flexibility 原有左右两个视觉占位。用户已提供一张包含刚性背衬和柔性背衬的左右合成概念图，并要求保留完整背衬、微针和皮肤组织，清除外围背景；同时补充 Rajabi et al. (2016) 的研究依据。

### 决策

- 将 `刚柔对比.png` 确定性地拆为 Rigid 与 Flexible 两张 PNG，均为 900 × 620 透明画布；对象保持相同缩放比例和统一画布坐标系。
- 清除背景只改变外围近白区域的 Alpha；所有保留像素仍来自用户原图，不重绘、拉伸或改变微针数量和皮肤层次。
- 两张卡片使用相同宽度、图片高度、边框和内部文字结构；网页使用 `object-fit: contain`，防止卡片比例变化造成拉伸。
- 桌面端 Backing Flexibility 模块在右侧画布内纵向滚动，以保留左侧目录和底部 Previous / Next；移动端随页面自然滚动。
- Research Insight 放在两个对比卡片之外，使用 PLOS ONE 官方 Figure 4 大图。该图与用户提供的概念示意图采用不同图注、替代文本和来源说明。
- Figure 4 依据 PLOS ONE 页面确认的 CC BY 4.0 许可原样展示，并写明作者、论文、图号和许可。
- 页面明确提示：柔性背衬可能改善曲面接触，但不保证更好的微针插入性能。

### 取舍与风险

- 透明背景采用连通背景分割，保留原图阴影与抗锯齿边缘；不对浅色对象区域做重绘式修补。
- 两张图片承载概念比较，不提供等比例尺寸、材料参数或实验性能证据。
- Rajabi et al. (2016) 的人体观察仅有一名志愿者，页面不把该结果扩展为所有柔性背衬的普遍优势。
- Figure 4 为 1552 × 2287 的原始论文组合图，卡片中按完整图像比例缩小，点击后可放大查看。

### 验证

- 两张概念图均为 900 × 620、32bpp RGBA；四角 Alpha 为 0，保留像素与用户原图对应区域逐像素一致。
- 1440 × 900 下两张卡片顶边、宽度和图片高度一致，图片计算样式为 `object-fit: contain`，`overflowX=0`。
- 390 × 844 下两张卡片按单列排列，`overflowX=0`；研究区位于卡片之后。
- 鼠标点击与键盘 Enter 均可打开放大视图，Escape 关闭并将焦点返回触发按钮。
- DOI、Figure 4 DOI 与 CC BY 4.0 链接均返回 HTTP 200；浏览器运行时异常和资源加载失败数均为 0。

## ADR-0036：完成 Patch Design 四模块并移除旧 Backing Geometry 路由残留

- 状态：已接受
- 日期：2026-12-11
- 负责人：Codex
- 关联页面或模块：Patch Design、`index.html`、`css/patch-design.css`、`js/patch-design.js`、`assets/backing-flexibility/`

### 背景

Patch Design 的四模块骨架已经建立，但 Backing Geometry 仍保留占位文案，旧独立 Backing Geometry 页面作为隐藏标记继续存在于 `index.html`；Backing Flexibility 的页面记录要求研究区，而当前视图缺少对应的 caution 与 Research Insight。Skin Conformity 已有项目提供的 `适应皮肤.png` 及两张确定性派生图，但尚未纳入完成状态、来源记录和测试记录。

### 决策

- 将四模块统一收口到 `#patch-design`，删除隐藏的旧 `#legacy-backing-geometry` 页面结构及未被引用的 `css/backing-geometry.css`、`js/backing-geometry.js`。
- Backing Geometry 使用三张同画布概念图、`Patch geometry only` 范围提示、三张设计考虑卡片和 Lee et al. (2025) Research Insight。
- Backing Flexibility 恢复柔性不等于插入性能优势的 caution，并加入 Rajabi et al. (2016) 研究摘要、样本限制和 CC BY 4.0 Figure 4。
- Skin Conformity 使用 `适应皮肤.png` 确定性拆分的 Curved Skin 与 Wrinkled Skin 两张 900 × 620 RGBA 透明画布图，比较曲面和皱纹皮肤上的概念性贴合。
- 研究区统一使用 `pd-research-panel` 组件，概念图和原始实验图分别保留独立图注、替代文本与放大入口。
- 删除不再使用的 `pd-placeholder-tile` 样式和临时 QA / 素材处理脚本。
- 将次级灰绿色统一为 `#62766a`，使普通文本在纸张表面上的对比度从低于 4.5:1 提升到约 4.78:1。

### 取舍与风险

- Backing Geometry 的图片来自项目提供素材的确定性裁切，提供视觉比较而非等面积测量；页面明确标记示意、非比例和非等面积。
- Skin Conformity 仍是设计概念，不宣称任一背衬或皮肤表面在所有应用中具有更优插入性能。
- 桌面端的 Backing Geometry 与 Backing Flexibility 内容较长，模块画布允许内部滚动；移动端切换为自然页面滚动。
- 旧 Backing Geometry 静态页面的历史实现已删除，但历史决策和测试记录保留，以维持审计链。

### 验证

- 四个 Patch Design 子 hash 均可进入；Backing Geometry 有 3 张图和研究区，Backing Flexibility 有 2 张概念图、caution 和 Figure 4，Skin Conformity 有 2 张图。
- 1440 × 900 下四模块 `overflowX=0`；Backing Geometry / Backing Flexibility 的画布内部滚动正常，移动端 390 × 844 无横向溢出。
- Backing Geometry 图片均为 800 × 640；Backing Flexibility 与 Skin Conformity 概念图均为 900 × 620；Figure 4 为 1552 × 2287。
- 图片缩放对话框打开后焦点进入 Close，Escape 关闭后返回触发按钮；减少动态效果下卡片、图片和模块动画均为 `0s` / `none`。
- 720px 等效 200% 重排、强制高对比度和 Edge 158 运行时检查通过，异常与资源失败数为 0。

## ADR-0037：Functional Integration 使用中心贴片与四个概念模块

- 状态：已接受
- 日期：2026-12-11
- 负责人：Codex
- 关联页面或模块：Functional Integration、`index.html`、`css/functional-integration.css`、`js/functional-integration.js`、`assets/functional-integration/`

### 背景

Structural Design 需要展示微针贴片与外围结构的组合关系。项目负责人提供了包含 Fixation、Sample Collection、Electronic 和 Readout 四个模块的合成概念图，并补充了中心微针贴片素材。该页面不能把概念组装误写成某一专利、实验设备或商业产品的复原。

### 决策

- 将 `附件.png` 确定性地拆为四个透明背景模块，并为每个模块保留统一 30px 留白。
- 中心贴片从既有 `backing-square.png` 去除白底并裁切对象，保留相同的九针方形结构。
- 以中心贴片为视觉核心，四模块分布在上、左、右两侧；桌面使用虚线连接关系，移动端改为单列模块网格。
- 四模块使用原生按钮和 `aria-pressed` 表示选择状态；同一详情面板显示用途、边界与关键词。
- 页面明确标记 `Conceptual Design · Not to scale`；研究背景只引用已登记的 Yu et al. (2026) 与 Rajabi et al. (2016)，不引用未核实专利。
- Patch Design 最后一项分页改为 Next Section · Functional Integration，Applications 继续保持 Planned。

### 取舍与风险

- 爆炸式组装用于说明潜在模块关系，不代表同一贴片必须包含全部模块。
- 电路板、电池、采样腔和读数界面均为概念素材，不提供电气、容量、采样效率或性能指标。
- 四模块与中心贴片共享项目插画语言，但不同素材的来源和处理方式分别记录。

### 验证

- 1440 × 900 下中心贴片、四个模块、详情区、Replace or Reuse 区和分页均落在视口内，`overflowX=0`。
- 四个模块按钮分别更新标题、用途与关键词；每次只有一个 `aria-pressed="true"`。
- 390 × 844 和 720 × 900 等效 200% 重排无横向溢出，移动端页面自然纵向滚动。
- 强制高对比度、减少动态效果、Contents 搜索、Patch Design 后续导航和运行时资源检查通过。

## ADR-0038：A Case Study 使用上图下文与固定研究框架

- 状态：已接受
- 日期：2026-12-11
- 负责人：Codex
- 关联页面或模块：A Case Study、`index.html`、`css/case-study.css`、`assets/case-study/isf-sampling.png`

### 背景

第五章节需要从 Applications 的泛应用入口收束为一个真实研究案例，同时保留现有 Wiki 的浅鼠尾草绿色、暖白背景、衬线研究标题和轻量分隔线体系。当前阶段只完成视觉与内容框架，不能根据摘要或示意图扩写实验结论。

### 决策

- 使用单页上图下文结构：章节标题与题录、三阶段概念图、对应 HTML 标签、Research 分隔线、2×2 内容模块、论文来源与章节分页。
- 三阶段题目采用三等分网格，与图片左、中、右三个主体列产生同一中心线。
- Research 内容使用四个无厚卡片、以留白和细线组织的模块；正文在全文核实后替换为“目的、研究结果、优势、局限”的严格摘要。
- `应用主图.png` 仅执行 Alpha 清理、孤立噪点移除和内容边界裁切；原始三阶段结构不缩放、不拉伸、不重绘。
- 通过 `#case-study` 接入 Contents 和站点搜索；Functional Integration 的 Next Section 指向本页，References & Credits 保持 Planned。

### 取舍与风险

- 桌面使用固定单视口网格，图片在 1366×768 与 1440×900 下分别采用适合可用高度的宽度；移动端恢复自然纵向滚动。
- 示意图不当作论文原图，图片只说明采样流程，不用于推断实验参数或研究结论。
- 研究正文只使用全文直接报告的数据和作者明确讨论的边界，不扩写为临床可用性或产品性能结论。

### 验证

- 1440×900 与 1366×768 下页面文档尺寸等于视口，三个阶段标签中心与图片对应三等分中心一致。
- 390×844 下四个模块单列、无横向溢出，三阶段图和标签保持对应。
- Contents、关键词搜索、当前章节状态、Functional Integration 进入链接和 DOI / Handle 题录解析通过。

## ADR-0039：A Case Study 用全文证据替换占位正文

- 状态：已接受
- 日期：2026-12-11
- 负责人：Codex
- 关联页面或模块：A Case Study、`index.html`、`research/LITERATURE_SOURCES_TEMPLATE.md`

### 背景

ADR-0038 建立了案例页结构，但四个研究模块仍是占位文字。PubMed / PMC 已提供 Samant et al. (2020) 的作者稿件全文，足以核实研究目的、样本、主要结果、耐受性比较和作者列出的限制。

### 决策

- “目的”概括五针微针形成微孔并配合温和负压的采样方法，以及人体耐受性、生物标志物、咖啡因药代动力学和葡萄糖药效学评价。
- “研究结果”保留关键样本量与数值，包括 21 名参与者、20 名高质量质谱样本、2.3 ± 2.6 μL 优化采样量、咖啡因 `r² = 0.73` 和葡萄糖 Clarke 误差网格条件结果。
- “优势”只比较原文实际观察的耐受性指标，并把“不凝血、可连续监测”表述为作者讨论的潜在路径。
- “局限”写明体积波动、样本量与统计目的、前臂单部位、特定人群、LC-MS 相对定量、污染边界和设备便携性。
- 页面继续使用项目概念图；论文正文只作为文字证据来源，不复用论文图片。

### 取舍与风险

- 四块摘要压缩了大量实验分层结果，因此不能用单页替代原文；页面保留 DOI 与 PMC 来源供回查。
- 数值贴近原文报告单位与条件，不把咖啡因或葡萄糖结果外推到其他分子、人群或临床决策。
- 原文作者稿件与正式出版版本可能排版不同；页面只采用 PubMed、PMC 与 Crossref 一致可核实的题录及内容。

### 验证

- 1440×900 与 1366×768 下页面仍保持单视口，四块正文完整可见且无滚动。
- 390×844 下四个模块单列、自然纵向滚动，无横向溢出。
- 页面不再包含案例正文占位文案；文献映射覆盖四条正文陈述。

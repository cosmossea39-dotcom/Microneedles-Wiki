# Microneedles Wiki

## 项目定位

Microneedles Wiki 是一个面向微针领域的开放知识库与展示项目。项目计划以可追溯、易检索和便于教学的方式组织微针相关知识，并通过清晰的网页体验帮助读者理解概念、研究进展与应用边界。

当前仓库已完成首个页面 Cover（独立封面），并保留设计、开发、调试和测试记录。Introduction、分类页面和知识正文尚未开发。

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
├── index.html                         # 网站入口，当前为单文件 Cover 封面（内嵌 PNG）
├── README.md                          # 项目说明
├── AGENTS.md                          # 项目级协作与开发规范
├── .gitignore                         # Git 忽略规则
├── assets/
│   ├── illustrations/                 # 插图资源
│   ├── images/                        # 位图照片与图像素材
│   ├── icons/                         # 图标资源
│   ├── backgrounds/                   # 背景素材
│   └── fonts/                         # 字体文件及许可说明
├── css/
│   └── main.css                       # Cover 样式、设计 Token 与动效
├── js/
│   └── main.js                        # Cover 进入、淡出与占位状态切换
├── content/                           # 可发布的知识内容与内容数据
├── research/
│   ├── LITERATURE_SOURCES_TEMPLATE.md # 文献与证据来源记录模板
│   └── IMAGE_SOURCES_TEMPLATE.md      # 图片来源、许可与署名记录模板
├── design/
│   ├── INFORMATION_ARCHITECTURE.md    # 信息架构模板
│   ├── DESIGN_DECISIONS.md            # 设计决策记录模板
│   ├── VISUAL_GUIDELINES.md           # 视觉规范模板
│   ├── references/
│   │   └── cover-reference.png        # Cover 视觉参考图，仅用于设计参考
│   └── wireframes/                    # 线框图和界面结构草案
├── development/
│   ├── DEVELOPMENT_LOG.md             # 开发日志模板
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
- 网站页面：Cover 已完成桌面原版与移动端独立构图，其余页面未开发
- 知识内容：未编写
- 媒体资源：Cover 图片以内嵌 PNG data URI 保存于 `index.html`
- 视觉参考：`design/references/cover-reference.png` 已存在
- Git 仓库：已初始化并有远程；当前 Cover 改动尚未提交、未推送

## 协作入口

开始修改项目前，请阅读 [AGENTS.md](AGENTS.md)。文献与图片来源应在发布内容前补充到 `research/` 对应记录中；设计、开发和测试记录应只填写实际发生的决策与结果。Cover 的 EXPLORE 已提供 `microneedles:explore` 事件和 `#introduction` 标记，等待后续接入真实 Introduction 页面。

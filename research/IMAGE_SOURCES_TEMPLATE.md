# 素材来源、许可与署名记录

本文件同时作为素材登记册和使用规则，记录网站使用的照片、插图、图表、图标、背景、字体预览图及其他视觉材料。复制记录块建立新条目；在许可和来源核实前，不将外部素材用于公开页面。

## 当前使用规则

- `design/references/` 中的图片只用于设计参考，不得自动视为网页素材。
- 未记录作者、原始出处和许可的外部图片，不得新增到 `assets/` 或页面运行资源。
- AI 生成视觉应记录生成方式、使用页面和人工修改范围。
- 参考图如果已存在于公开仓库，应单独记录公开状态和再分发授权；不得用来源不明的图片替代说明。
- 2026-12-12 性能优化后，网页运行资源统一改用同目录 WebP；原始 PNG 与来源记录继续保留，用于追溯和后续编辑。

## 记录规则

- 每条记录使用唯一编号，建议格式为 `IMG-0001`。
- 区分原始作者、上传者、权利持有者和素材发布平台。
- 许可名称应记录准确版本或官方链接，不只写“可免费使用”。
- 修改裁剪、标注、配色或合成前确认许可是否允许，并记录修改内容。
- 为图片准备准确的替代文本；纯装饰图片才可使用空替代文本。
- 不得通过 AI 生成、搜索引擎缓存或截图绕过来源与许可核实。

## 记录模板

```markdown
### IMG-0001

- 素材文件：
- 标题或简短描述：
- 作者/创作者：
- 发布者或上传者：
- 原始来源链接：
- 下载或获取日期：
- 原始文件规格：宽 × 高 / 格式 / 文件大小
- 许可名称及版本：
- 许可官方链接：
- 所需署名文字：
- 是否允许商业使用：
- 是否允许修改：
- 本项目中的用途：
- 使用的页面或章节：
- 修改说明：
- 替代文本：
- 图注：
- 核实状态：待核实 / 已核实 / 不允许使用 / 已替换
- 核实人与日期：
- 本地存档策略：
- 备注：
```

## 素材登记表

| 编号 | 本地文件 | 原始来源 | 创作者 | 许可 | 用途 | 替代文本状态 | 核实状态 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| IMG-0001 | `assets/images/cover-microneedle.webp` | 项目负责人提供的 `assets/images/新封面.png` | 项目负责人提供；生成方式未独立记录 | 项目原创；仓库许可证尚未确定 | Cover 整页视觉 | 已提供描述性中文替代文本 | 已记录源文件、透明背景处理与当前编码规格 |
| IMG-0002 | `assets/backing-geometry/` 三张派生 PNG | 用户提供的 `assets/images/不同形状的贴片.png` | 项目负责人提供原图；Codex 确定性裁切 | 项目原创；仓库再分发许可证待确认 | Backing Geometry 三种外形对比 | 三张图均提供描述性英文替代文本 | 已记录；未复用研究图像 |
| IMG-0003 | `assets/backing-flexibility/` 两张派生 PNG | 用户提供的 `assets/images/刚柔对比.png` | 项目负责人提供原图；Codex 确定性拆分与背景透明化 | 项目原创；仓库再分发许可证待确认 | Backing Flexibility 刚性 / 柔性背衬概念对比 | 两张图均提供描述性英文替代文本 | 已核实；统一画布，未重绘或缩放对象 |
| IMG-0004 | `assets/backing-flexibility/rajabi-2016-figure-4.png` | Rajabi et al. (2016)，PLOS ONE 官方 Figure 4 | Mina Rajabi 等论文作者；PLOS ONE | CC BY 4.0 | Research Insight 原始实验图 | 已提供描述性英文替代文本并独立标注实验图来源 | 已核实完整下载、MD5 与许可 |
| IMG-0005 | `assets/backing-flexibility/conformity-curved-skin.png`、`conformity-wrinkled-skin.png` | 用户提供的 `assets/images/适应皮肤.png` | 项目负责人提供原图；Codex 确定性左右拆分 | 项目原创；仓库再分发许可证待确认 | Skin Conformity 曲面 / 皱纹皮肤概念对比 | 两张图均提供描述性英文替代文本 | 已核实；统一画布，像素与派生结果一致 |
| IMG-0006 | `assets/functional-integration/` 五张派生 PNG | 用户提供的 `assets/images/附件.png`；中心贴片派生自 `assets/backing-geometry/backing-square.png` | 项目负责人提供原图；Codex 确定性拆分与背景处理 | 项目原创；仓库再分发许可证待确认 | Functional Integration 核心贴片与四个外围模块 | 五张图均提供描述性英文替代文本 | 已记录；未使用外部专利图或研究图 |
| IMG-0007 | `assets/case-study/isf-sampling.png` | 用户提供的 `assets/images/应用主图.png` | 项目负责人提供原图；Codex 确定性裁切与 Alpha 清理 | 项目原创；仓库再分发许可证待确认 | A Case Study 的三阶段组织液采样概念插画 | 页面 `img` 提供描述性英文替代文本 | 已核实尺寸、透明边界与确定性处理结果 |
| REF-0001 | `design/references/cover-reference.png` | 用户提供 | 尚未记录 | 尚未记录；不得作为独立网页素材再分发 | Cover 设计参考 | 不适用 | 待补充来源与许可 |

### IMG-0001

- 素材文件：`assets/images/cover-microneedle.webp`
- 标题或简短描述：Microneedles Cover 完整视觉
- 作者/创作者：项目负责人提供；具体生成方式未独立记录
- 发布者或上传者：项目负责人
- 原始来源链接：无外部链接；本地文件为 `assets/images/新封面.png`
- 下载或获取日期：2026-12-12
- 原始文件规格：PNG，1672 × 941，1,537,317 bytes；SHA-256 `2782e96f37d4fe0b29559b3b8d3324b8164a4cb70f06d43e4e1d8d2074e60ff1`
- 当前网页规格：WebP，1672 × 941，25,930 bytes，SHA-256 `6e72f30411d8b82b80904e3640f2f68fbc140ef73f2611bde3ead1882a02988e`
- 许可名称及版本：项目原创；仓库许可证尚未确定
- 所需署名文字：无外部署名信息
- 是否允许商业使用：取决于项目后续确定的仓库许可证
- 是否允许修改：由项目负责人决定
- 本项目中的用途：Cover 的标题、按钮和全部视觉背景
- 使用的页面或章节：Cover
- 修改说明：从项目负责人提供的 1672×941 PNG 中移除右侧微针贴片周围的白色矩形背景，保留贴片、柔和阴影和透明画布；以 WebP 输出。未重绘或改变贴片结构，网页不再叠加 CSS 滤镜与柔光合成层
- 替代文本：`微针贴片插画。`
- 核实状态：本地源文件、尺寸、文件大小与哈希已记录；生成方式和日期仍待项目负责人补充
- 备注：新封面不含烘焙文字或按钮；标题与入口由 HTML/CSS 单独呈现。透明背景使页面米白底色自然显露，不再形成独立白色方框

### REF-0001

- 素材文件：`design/references/cover-reference.png`
- 标题或简短描述：Cover 视觉参考图
- 作者/创作者：尚未记录
- 发布者或上传者：用户
- 原始来源链接：尚未记录
- 原始文件规格：PNG，1672 × 941
- 许可名称及版本：尚未记录
- 本项目中的用途：仅供设计和视觉对标，不直接作为网页背景
- 核实状态：待补充来源与公开再分发许可
- 公开状态：文件已进入仓库历史；公开再分发权限仍需项目负责人确认

### IMG-0002

- 素材文件：`assets/backing-geometry/backing-circular.png`、`backing-square.png`、`backing-rectangular.png`
- 标题或简短描述：Circular、Square、Rectangular 微针贴片背衬概念示意
- 作者/创作者：项目负责人提供原始插画；Codex 进行确定性裁切与统一画布处理
- 发布者或上传者：项目负责人
- 原始来源链接：无外部链接；本地原始文件为 `assets/images/不同形状的贴片.png`
- 下载或获取日期：原图与项目素材一并提供；本次处理日期为 2026-12-10
- 原始文件规格：PNG，2061 × 763，24bpp RGB，白色背景
- 当前网页规格：三张 PNG 均为 800 × 640；像素内容按原始比例 1:1 放入统一白色画布
- 许可名称及版本：项目原创；仓库再分发许可证尚未确定
- 所需署名文字：无外部研究图像署名信息
- 是否允许商业使用：取决于项目后续确定的仓库许可证
- 是否允许修改：项目负责人已要求拆分为三张独立图片
- 本项目中的用途：`#backing-geometry` 的三种外形静态对比与放大查看
- 使用的页面或章节：`#backing-geometry`
- 修改说明：仅按三个互不重叠区域裁切，并居中放入 800 × 640 白色画布；未缩放对象像素、重绘微针、改变颜色或内部结构；每张保留 9 根微针与完整背衬边缘
- 替代文本：`Circular / Square / Rectangular backing with nine microneedles arranged in a centered 3 by 3 array; conceptual illustration`
- 图注：`Conceptual illustration · Not to scale · Not equal-area`
- 核实状态：已核实
- 核实人与日期：Codex，2026-12-10
- 本地存档策略：原始合成图保持不改动；三张派生图存放在独立运行时目录
- 备注：未使用或嵌入 Lee et al. (2025) 的研究照片、图 2 或图 3

### IMG-0003

- 素材文件：`assets/backing-flexibility/backing-rigid.png`、`assets/backing-flexibility/backing-flexible.png`
- 标题或简短描述：Rigid Backing 与 Flexible Backing 微针贴片概念对比图
- 作者/创作者：项目负责人提供原始插画；Codex 执行确定性左右拆分与透明背景处理
- 发布者或上传者：项目负责人
- 原始来源链接：无外部链接；本地原始文件为 `assets/images/刚柔对比.png`
- 下载或获取日期：原图与项目素材一并提供；本次处理日期为 2026-12-10
- 原始文件规格：PNG，1774 × 887，24bpp RGB，近白背景；SHA-256 `8a63103d5a9c49ae16e0a4bdf50694e8508861c3939cb36b39ca065c861874ac`
- 当前网页规格：两张 PNG 均为 900 × 620，32bpp RGBA，透明背景
- 当前文件校验：Rigid `16b8fe030ce3e80b254d3256c7abb8de72cd4e80f97fea2a992c38ebcb99551c`；Flexible `482cce488637fd87de9ab98c133c7c79080c09f378474d4ab52bdcd6b6d44b3c`
- 许可名称及版本：项目原创；仓库再分发许可证尚未确定
- 所需署名文字：无外部研究图像署名信息
- 是否允许商业使用：取决于项目后续确定的仓库许可证
- 是否允许修改：项目负责人已要求拆分为两张独立图片并清理外围背景
- 本项目中的用途：`#patch-backing-flexibility` 的左右概念对比与放大查看
- 使用的页面或章节：`#patch-backing-flexibility`
- 修改说明：从原图左右区域确定性拆分；以原图近白背景的连通区域生成透明 Alpha，保留背衬、三根微针、皮肤组织、阴影和抗锯齿边缘像素；左右对象按统一 1:1 比例放入相同 900 × 620 透明画布，未重绘、拉伸、缩放、改色或改变对象结构
- 替代文本：Rigid 为 `Conceptual illustration of a straight rigid backing above a curved skin surface, with three microneedles.`；Flexible 为 `Conceptual illustration of a flexible backing bending above a curved skin surface, with three microneedles.`
- 图注：`Conceptual illustration · Not to scale`
- 核实状态：已核实
- 核实人与日期：Codex，2026-12-10
- 本地存档策略：原始合成图保持不改动；两张派生图存放在独立运行时目录
- 备注：页面和放大说明明确写明它们不是 Rajabi et al. (2016) 的实验图片

### IMG-0004

- 素材文件：`assets/backing-flexibility/rajabi-2016-figure-4.png`
- 标题或简短描述：Rajabi et al. (2016) Figure 4，两种贴片设计在上臂皮肤上的佩戴、移除及染料穿刺点
- 作者/创作者：Mina Rajabi、Niclas Roxhed、Reza Zandi Shafagh、Tommy Haraldson、Andreas Christin Fischer、Wouter van der Wijngaart、Göran Stemme、Frank Niklaus
- 发布者或上传者：PLOS ONE
- 原始来源链接：https://journals.plos.org/plosone/article/figure/image?download&size=large&id=10.1371/journal.pone.0166330.g004
- 图表 DOI：https://doi.org/10.1371/journal.pone.0166330.g004
- 下载或获取日期：2026-12-10
- 原始文件规格：PNG，1552 × 2287，7,440,173 bytes，24bpp RGB；MD5 Base64 `ipax21V33Vv33A5kuGEMnQ==`，与 PLOS 响应头一致；SHA-256 `d833e8ce17bbcc3099cdf216841daf91853ced798bb1e64c4660cea3e9e200f5`
- 许可名称及版本：Creative Commons Attribution 4.0 International（CC BY 4.0）
- 许可官方链接：https://creativecommons.org/licenses/by/4.0/
- 所需署名文字：Rajabi et al. (2016), PLOS ONE, Figure 4, CC BY 4.0
- 是否允许商业使用：允许，需符合 CC BY 4.0 署名等条件
- 是否允许修改：允许，需说明修改；本项目未修改图内内容
- 本项目中的用途：`#patch-backing-flexibility` Research Insight 的原始论文实验图与放大查看
- 使用的页面或章节：`#patch-backing-flexibility`
- 修改说明：无；官方大图原样保存和展示，未裁切、重绘、重采样或改色
- 替代文本：`Figure 4 from Rajabi et al.: two microneedle patch designs on a human upper arm and microscope images of dye-stained insertion sites.`
- 图注：`Original experimental figure · Figure 4. Rajabi et al. (2016), PLOS ONE. © 2016 Rajabi et al. · CC BY 4.0`
- 核实状态：已核实
- 核实人与日期：Codex，2026-12-10
- 本地存档策略：保存官方 PNG 大图，不使用截图或搜索缓存
- 备注：独立于项目概念示意图展示，页面替代文本和图注均明确标记为原始实验图

### IMG-0005

- 素材文件：`assets/backing-flexibility/conformity-curved-skin.png`、`assets/backing-flexibility/conformity-wrinkled-skin.png`
- 标题或简短描述：Curved Skin 与 Wrinkled Skin 微针贴片概念对比图
- 作者/创作者：项目负责人提供原始插画；Codex 执行确定性左右拆分、Alpha 噪声清理和统一画布放置
- 发布者或上传者：项目负责人
- 原始来源链接：无外部链接；本地原始文件为 `assets/images/适应皮肤.png`
- 下载或获取日期：原图与项目素材一并提供；本次处理与登记日期为 2026-12-11
- 原始文件规格：PNG，1774 × 887，32bpp RGBA，1,678,503 bytes；SHA-256 `4a4bf5c8c99b8c988d5b4490e3c4b2d8675a7cde5bf4a25cb9d9946df6e3bb8b`
- 当前网页规格：两张 PNG 均为 900 × 620，32bpp RGBA，透明背景；Curved `692,949 bytes`，SHA-256 `bef1e8d83e245e67e8a525d96e45dc297ca770cbaafe25b0959ea7a34cdbe0a1`；Wrinkled `647,301 bytes`，SHA-256 `786d9d13ee39e3418e4bab44bc84f16b9b3e1d701fc77b202696cc4cec6d8928`
- 许可名称及版本：项目原创；仓库再分发许可证尚未确定
- 所需署名文字：无外部图像署名信息
- 是否允许商业使用：取决于项目后续确定的仓库许可证
- 是否允许修改：项目负责人已提供该合成图用于 Skin Conformity 概念比较
- 本项目中的用途：`#patch-skin-conformity` 的 Curved / Wrinkled Skin 概念对比与放大查看
- 使用的页面或章节：`#patch-skin-conformity`
- 修改说明：按原图左右区域拆分；仅将 Alpha 小于 8 的像素清零并移除小于 80px 的孤立 Alpha 连通区域；保留内容按原像素放入相同 900 × 620 透明画布，以共同底线对齐；未重绘、拉伸、缩放、改色或改变微针与皮肤结构
- 像素核验：按上述确定性步骤重建的两张图与运行时文件逐像素不匹配数均为 0
- 透明核验：两张图四个角 Alpha 均为 0
- 替代文本：Curved 为 `Conceptual illustration of a conformable microneedle patch following a gently curved skin surface.`；Wrinkled 为 `Conceptual illustration of a conformable microneedle patch adapting to uneven, wrinkled skin.`
- 图注：`Conceptual Illustration · Not to scale`
- 核实状态：已核实
- 核实人与日期：Codex，2026-12-11
- 本地存档策略：原始合成图保持不改动；两张派生图存放在 `assets/backing-flexibility/`
- 备注：该模块只作概念比较，不提供尺寸、插入力、药效或临床表现数据

### IMG-0006

- 素材文件：`assets/functional-integration/fixation-frame.png`、`sample-collection.png`、`electronic-module.png`、`readout-interface.png`、`microneedle-patch.png`
- 标题或简短描述：Functional Integration 的微针贴片核心与 Fixation、Sample Collection、Electronic、Readout 四个概念模块
- 作者/创作者：项目负责人提供核心贴片与四模块合成图；Codex 执行确定性拆分、透明背景处理和统一留白
- 发布者或上传者：项目负责人
- 原始来源链接：无外部链接；四模块原图为 `assets/images/附件.png`，中心贴片派生自 `assets/backing-geometry/backing-square.png`
- 下载或获取日期：原图与项目素材一并提供；本次处理日期为 2026-12-11
- 原始文件规格：`附件.png` 为 1254 × 1254、32bpp RGBA、1,120,613 bytes、SHA-256 `95c04021edd7482cc3c9b2da152ffd01bba0f4d4ff2236c08ece4fd5431ba3f8`；中心贴片源图为 800 × 640 白底 PNG
- 当前网页规格：Fixation 625 × 430；Sample Collection 578 × 468；Electronic 623 × 432；Readout 627 × 486；Microneedle Patch 553 × 548；均为 32bpp RGBA
- 当前文件校验：Fixation `bcb76a30cf9fff7f7322b98ebc20d063aa23a6796b56be01f407629a03de77c8`；Sampling `677e4bb84561f14135f2cbea96e3791f71e371b300c58340ed0a20dc05d1a34e`；Electronics `01b656fc0c9a7c8972b967079be974687ca0cb92b359caf1db99746a3b7b7207`；Readout `9f339a80492aa432128d38e8fa05138dd339d1e4db0edc0320a9ccb837582cdb`；Patch `e910a78265c4dff13c668bb9531492a9eebb5db7734882a7039b7b7ee72a6ec6`
- 许可名称及版本：项目原创；仓库再分发许可证尚未确定
- 所需署名文字：无外部图像署名信息
- 是否允许商业使用：取决于项目后续确定的仓库许可证
- 是否允许修改：项目负责人已提供该合成图用于 Functional Integration 概念展示
- 本项目中的用途：`#functional-integration` 的爆炸式组件选择与详情
- 使用的页面或章节：`#functional-integration`
- 修改说明：四个外围模块按原图四个区域确定性拆分，清理透明背景并保留 30px 统一留白；中心贴片由既有方形背衬图去除白底、裁切对象并保留统一留白；未重绘对象、改色或改变模块结构
- 替代文本：五个运行时图像均在页面 `img` 中提供描述性英文替代文本
- 图注：`Conceptual Design · Not to scale`
- 核实状态：已记录；来源为项目提供概念图，不是专利图或实验照片
- 核实人与日期：Codex，2026-12-11
- 本地存档策略：原始合成图与既有方形背衬图保持不改动；五个派生文件存放在 `assets/functional-integration/`
- 备注：页面不宣称该组合是某一个已测试产品的完整结构

### IMG-0007

- 素材文件：`assets/case-study/isf-sampling.png`
- 标题或简短描述：A Case Study 的 Micropore Formation、Vacuum-Assisted Sampling、Fluid Collection 三阶段概念插画
- 作者/创作者：项目负责人提供原图；Codex 执行确定性裁切与 Alpha 清理
- 发布者或上传者：项目负责人
- 原始来源链接：无外部链接；原图为 `assets/images/应用主图.png`
- 下载或获取日期：原图随任务提供；处理日期为 2026-12-11
- 原始文件规格：1671 × 941、32bpp RGBA、1,124,817 bytes
- 当前网页规格：1662 × 607、32bpp RGBA；有效内容边界为 `(12, 12, 1650, 595)`；SHA-256 `720e2c607e61a3ce4d4465bf09bb0e934889ec45a8f4dd8b31b0d7b278380e47`
- 许可名称及版本：项目原创；仓库再分发许可证尚未确定
- 所需署名文字：无外部图像署名信息
- 是否允许商业使用：取决于项目后续确定的仓库许可证
- 是否允许修改：项目负责人已提供该图用于 Case Study 概念说明
- 本项目中的用途：`#case-study` 的三阶段研究原理示意
- 使用的页面或章节：`#case-study`
- 修改说明：将 Alpha 小于 12 的低透明度背景像素清零，移除小于 25px 的孤立 Alpha 连通区域，并按有效内容边界外加 12px 透明留白裁切；未重绘、拉伸、缩放或改变微针、负压罩、皮肤和液滴结构
- 透明核验：输出四角 Alpha 均为 0；完整保留三个阶段
- 替代文本：`Simplified three-stage illustration of microneedle-based interstitial fluid sampling, showing micropore formation, vacuum-assisted sampling and fluid collection.`
- 图注：`Simplified scientific illustration based on Samant et al. (2020). Not to scale.`
- 核实状态：已核实处理参数、输出尺寸与透明边界
- 核实人与日期：Codex，2026-12-11
- 本地存档策略：原始图保持不改动；运行时文件存放在 `assets/case-study/`
- 备注：该图是按研究原理绘制的示意图，不是论文原图或真实实验装置照片

## 内容页插画登记

Introduction 使用的五张项目原创插画，How They Work 使用的完整参考图、皮肤横截面、透明微针和三张功能结果图，以及 Types of Microneedles 的四张单针插画，采用独立登记册：

- 登记文件：`assets/sources/image-sources.md`
- 图片目录：`assets/images/`
- 当前确认：图片由项目负责人提供，未从外部网站下载或替换
- How They Work 当前只把 `assets/normalized/skin-base.png` 作为页面皮肤结构；该文件是 `皮肤底图.png` 的无重绘归一化派生图，并固定在底层
- `assets/normalized/microarray.png` 是唯一插入状态微针图片，以完整前景层显示在皮肤上方；未使用重复皮肤、mask 或 clip-path 遮挡针体。共同插入态、Sampling 与 Sensing 保留微针；Delivery 使用同一图片完成拔出过渡后隐藏微针。
- 三个分支效果改为页面内 SVG/CSS 轻量覆盖层；Delivery 改为实心微针 Poke-and-Patch 逻辑，拔出后显示暂时性微通道、皮肤表面制剂和由密到疏的真皮扩散；Sampling 显示组织液在针尖汇聚、进入针体并向上流动。原始 `药物进入.png`、`组织液采样.png`、`现场传感.png` 只作为视觉参考，完整场景及其皮肤不加载
- Needle Design 的针体外壳由既有 `assets/normalized/hollow-microneedle.png` 确定性派生，只移除内部黄色填充并保留原图片像素轮廓；内部材质纹理由左右选项的原有图片裁剪得到，没有生成新的 AI 微针图
- Backing Geometry 的三张图片由 `assets/images/不同形状的贴片.png` 确定性裁切得到，统一为 800 × 640 白色画布；每张保留完整的背衬轮廓与 9 根微针
- Backing Flexibility 的两张图片由 `assets/images/刚柔对比.png` 确定性拆分得到，统一为 900 × 620 透明画布；每张保留完整的背衬、微针和皮肤组织
- Backing Flexibility 的论文 Figure 4 直接来自 PLOS ONE 官方下载地址，依据 CC BY 4.0 展示；它不是本项目的概念示意图
- Skin Conformity 的两张图片由 `assets/images/适应皮肤.png` 确定性拆分得到，统一为 900 × 620 透明画布；分别展示曲面和皱纹皮肤上的概念性贴合
- Functional Integration 的四张外围模块图由 `assets/images/附件.png` 确定性拆分；中心贴片由既有 `backing-square.png` 派生；五张图均作为概念组件展示，不是某一专利或实验设备的复原
- 页面当前只提供 Circular、Square 与 Triangular 三种腔体；第四种开放式腔体的运行时裁图已删除
- 之前的 `function-delivery-open-channels.png`、`function-sampling.png`、`function-sensing-signal.png` 仍保留在仓库中，但 How They Work 已不再引用
- Sensing 读出面、信号路径与目标分子均为示意，不代表真实实验数据
- 待补充：具体生成工具和确切生成日期；公开再分发许可仍需项目负责人确认

本文件不重复复制每张插画的完整记录，以避免登记信息出现两份不一致的版本。

## 变更记录

| 日期 | 记录编号 | 变更内容 | 操作人 | 备注 |
| --- | --- | --- | --- | --- |
| 2026-12-08 | IMG-0001 | 登记用户提供的 Cover 内嵌 AI 生成图 | Codex | 生成提示尚未提供 |
| 2026-12-08 | IMG-0001 | 重采样并替换为 3840×2161 WebP | Codex | 构图和元素未改变 |
| 2026-12-08 | IMG-0001 | 增加 Cover CSS 调色以匹配内容页浅绿 | Codex | 未改动原始图片数据 |
| 2026-12-08 | IMG-0001 | 增强 Cover 黄绿色并增加轻量磨砂层 | Codex | 仍通过 CSS 呈现，未改动图片数据 |
| 2026-12-08 | IMG-0001 | 去除内嵌图副标题并重新编码 WebP | Codex | 新文件 267,736 bytes；同时移除页面 Contents 入口 |
| 2026-12-08 | REF-0001 | 登记设计参考图 | Codex | 来源与许可待确认 |
| 2026-12-09 | 内容页插画 | 登记 Sampling 与 Sensing 结果图，并确认三分支运行时用途 | Codex | 未新增或替换原始素材 |
| 2026-12-09 | 内容页派生图 | 登记 Delivery 开放通道图与 Sensing 外部读出示意合成图 | Codex | 原始素材保留；两个派生文件均记录在 `assets/sources/image-sources.md` |
| 2026-12-09 | How They Work 分层 | 改为单一皮肤底图、同一微针图和 SVG/CSS 分支覆盖层 | Codex | 三个旧整场景派生图不再作为运行资源 |
| 2026-12-10 | Delivery 机制修正 | 改为实心微针 Poke-and-Patch：拔出贴片后显示暂时性微通道、表面制剂与真皮扩散 | Codex | 未修改 `skin-base.png` 与 `microarray.png`；针内药芯数量为 0 |
| 2026-12-10 | Sampling 采样表达 | 增加针尖局部汇集区、针内液柱、统一向上白色箭头和指向针尖的细曲线箭头 | Codex | 未修改 `skin-base.png` 与 `microarray.png`；桌面、移动端与减少动态效果检查通过 |
| 2026-12-10 | Needle Design 模型 | 固定外轮廓复用既有中空微针素材，内部纹理复用选项卡片图片 | Codex | 确定性派生，无 AI 新图；3×4 共 12 种组合已测试 |
| 2026-12-10 | Backing Geometry 图像 | 将三种贴片外形拆为三张同画布 PNG，页面支持静态对比和放大查看 | Codex | 未使用研究图像；对象像素未缩放或重绘 |
| 2026-12-10 | Backing Flexibility 图像 | 将用户提供的刚柔对比图拆为两张同画布透明 PNG，并引入 PLOS ONE 官方 Figure 4 | Codex | 概念示意图与论文实验图明确区分；Figure 4 为 CC BY 4.0，原样展示 |
| 2026-12-11 | Skin Conformity 图像 | 将用户提供的适应皮肤图拆为 Curved / Wrinkled 两张同画布透明 PNG，并登记像素、透明与哈希核验 | Codex | 仅作概念比较；运行时图像与原图确定性派生结果逐像素一致 |
| 2026-12-11 | Functional Integration 图像 | 登记四张外围模块派生图与中心贴片派生图 | Codex | 不使用未核实专利图或实验图；页面标明概念组装 |
| 2026-12-11 | Case Study 图像 | 将 `应用主图.png` 确定性裁切并清理透明边缘噪点，输出 `isf-sampling.png` | Codex | 保留完整三阶段结构；不是论文原图 |

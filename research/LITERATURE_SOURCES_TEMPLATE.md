# 科学文献记录与证据核实

本文件用于记录支持项目内容的文献、数据和权威资料。复制记录块建立新条目；未核实的信息不要填写为确定事实。不得为了补全模板而编造文献或数据。

## 当前状态

- 项目当前已实现任务指定的 Introduction、Crossing the Skin Barrier、Types of Microneedles、Needle Design、Patch Design 四模块和 Functional Integration 页面文案。
- Needle Design 的 Yu et al. (2026) 研究结果已按 Crossref 题录与 Europe PMC 摘要核实，并限定为文献摘要层面的证据。
- Backing Geometry 的 Lee et al. (2025) 题录、样本描述、外形分布和数据来源已按 PMC 全文核实。
- Backing Flexibility 的 Rajabi et al. (2016) 题录、实验描述、Figure 4 图注和 CC BY 4.0 许可已按 PLOS ONE 全文与官方图片文件核实。
- Functional Integration 的四类外接组件只作为任务指定的概念设计展示；页面没有把它们归为单一实验设备或已验证产品。
- References & Credits 的正式清单仅纳入当前网页实际使用的来源；未在当前页面形成可追溯引用关系的候选文献不进入正式清单。
- 其他页面新增科学说明的独立来源与证据映射仍待补充。
- Crossing the Skin Barrier 的两段正文按任务指定文本实现；其独立来源与证据映射仍待项目负责人或内容评审补充。

## 记录规则

- 每条记录使用唯一编号，建议格式为 `LIT-0001`。
- DOI、PMID、官方报告编号等稳定标识优先于普通网页链接。
- 正文中的科学陈述应能映射到至少一条已核实的记录。
- 同一文献存在预印本、正式版本或更正版本时，应分别说明版本关系。
- 访问日期用于网页和动态资料；正式出版物仍应记录出版日期。
- 证据等级和结论范围必须基于实际研究设计，不能仅凭标题推断。

## 记录模板

```markdown
### LIT-0001

- 标题：
- 作者：
- 出版年份：
- 期刊/会议/出版机构：
- 文献类型：原始研究 / 综述 / 指南 / 监管资料 / 标准 / 其他
- DOI：
- PMID：
- 稳定链接：
- 访问日期：
- 版本或更正信息：
- 研究目的：
- 研究对象或系统：
- 方法与样本量：
- 关键结果：
- 局限与不确定性：
- 与项目内容相关的陈述：
- 支持的页面或章节：
- 可复用图表及许可：
- 核实状态：待核实 / 已核实 / 有争议 / 已失效
- 核实人与日期：
- 备注：
```

## 陈述—来源映射

### LIT-0001

- 标题：Macroporous-channel hollow microneedles enable vacuum-free interstitial fluid sampling and on-patch sensing
- 作者：Yang Yu、Suisui Liu、Zhenlong Meng、Xiaoxu Dong、Junchao Lao、Yuanpeng Wang
- 出版年份：2026
- 期刊/会议/出版机构：Acta Biomaterialia，第 214 卷，572–583 页
- 文献类型：原始研究
- DOI：10.1016/j.actbio.2026.03.028
- PMID：41856263
- 稳定链接：https://doi.org/10.1016/j.actbio.2026.03.028
- 访问日期：2026-12-10
- 版本或更正信息：期刊电子出版日期为 2026-03-17，印刷期号标注为 2026 年 4 月
- 研究目的：实现无需外部真空的皮肤组织液采样，并在贴片上完成电化学或比色读出
- 研究对象或系统：刚性聚合物外壳、互连微米级多孔网络和轴向宏孔通道组成的中空微针
- 方法与样本量：摘要报告使用离体皮肤模型和大鼠在体研究；摘要未给出具体样本量
- 关键结果：在匹配条件下，采样产量和启动时间与负压采集器相当；代表性电解质和代谢物的组织液结果与配对血液结果一致；电化学模块定量钾和葡萄糖，比色模块报告葡萄糖、乙酰乙酸和肌酐
- 局限与不确定性：本次核实依据 Crossref 题录与 Europe PMC 摘要，未读取全文；该结构不等同于页面中任意的“几何 + 材料”组合
- 与项目内容相关的陈述：`STMT-0007`
- 支持的页面或章节：`#needle-design` 的 Research Findings
- 可复用图表及许可：未复用文献图表；文章在 Europe PMC 中标记为非开放获取
- 核实状态：已核实（摘要层面）
- 核实人与日期：Codex，2026-12-10
- 备注：页面只在 Circular Lumen + Porous Material 下标记为直接相关研究；其他封闭腔体标记为结构类比

### LIT-0002

- 标题：Assessing the integrity and mechanical properties of commercial microneedles: innovation or fad?
- 作者：Jing Yi Lee、Shi Hui Dong、Keng Wooi Ng、Choon Fu Goh
- 出版年份：2025
- 期刊/会议/出版机构：Drug Delivery and Translational Research，第 15 卷，第 11 期，3986–4003 页
- 文献类型：原始研究
- DOI：10.1007/s13346-025-01888-8
- PMID：40450125
- PMCID：PMC12507953
- 稳定链接：https://pmc.ncbi.nlm.nih.gov/articles/PMC12507953/
- 访问日期：2026-12-10
- 版本或更正信息：2025-05-18 接收；2025-05-31 在线发表；页面标注 2025 年 5 月 31 日、第 15 卷第 11 期
- 研究目的：评估市售聚合物基化妆品微针贴片的完整性、机械性能、皮肤穿刺表现及其与针体几何、包装和贴片设计的关系
- 研究对象或系统：从电商平台和本地商店随机购买的 10 款市售化妆品微针贴片
- 方法与样本量：光学显微测量贴片外形、整体尺寸、微针阵列面积和针体尺寸；进行轴向压缩、Parafilm M 插入、离体猪耳皮肤插入及 OCT 分析
- 关键结果：10 款贴片中有 8 款为圆形，其余为豆形和梯形；圆形贴片的估计微针阵列面积约为 28–201 mm²，豆形与梯形样本的估计面积分别为 192 mm² 和 165 mm²
- 局限与不确定性：样本量为 10 款化妆品贴片，产品成分、规格和应用部位并非受控实验变量；研究设计未纳入同一贴片设计的几何形状变体对照，因此外形与性能之间不能建立因果关系
- 与项目内容相关的陈述：`STMT-0009`—`STMT-0012`
- 支持的页面或章节：`#backing-geometry` 的 Research Insight
- 可复用图表及许可：文章为 CC BY 4.0；本次未复制或再分发研究照片、图 2 或图 3，页面仅引用文字数据和题录
- 核实状态：已核实（全文）
- 核实人与日期：Codex，2026-12-10
- 备注：作者对形状与目标应用部位关系的解释在页面中明确标记为作者提出的可能性，不作为实验验证的性能优势

### LIT-0003

- 标题：Flexible and Stretchable Microneedle Patches with Integrated Rigid Stainless Steel Microneedles for Transdermal Biointerfacing
- 作者：Mina Rajabi、Niclas Roxhed、Reza Zandi Shafagh、Tommy Haraldson、Andreas Christin Fischer、Wouter van der Wijngaart、Göran Stemme、Frank Niklaus
- 出版年份：2016
- 期刊/会议/出版机构：PLOS ONE，第 11 卷，第 12 期，e0166330
- 文献类型：原始研究
- DOI：10.1371/journal.pone.0166330
- PMID：未在本轮核实
- 稳定链接：https://doi.org/10.1371/journal.pone.0166330
- 访问日期：2026-12-10
- 版本或更正信息：2016-10-26 接收；2016-12-09 在线发表
- 研究目的：将坚硬、尖锐的不锈钢微针与柔软、可拉伸的聚合物基底结合，研究贴片对皮肤形变的适应和微针穿刺表现
- 研究对象或系统：两种带有集成不锈钢微针的柔性聚合物贴片设计；论文中的贴片类型 A 层压于普通膏贴，类型 B 具有更薄、弹性模量更低的基底
- 方法与样本量：将两种贴片人工按压到一名 37 岁男性志愿者的上臂；每种贴片完成两次插入，连续佩戴 30 分钟；以染料标记和显微观察检查穿刺点，并进行微针脱离力测试
- 关键结果：类型 A 可顺应身体曲面，但未顺应受试皮肤上的皱纹；类型 B 顺应了皮肤形变且未脱落。染料点表明在本文实验条件下所有微针均穿透皮肤。类型 B 的微针脱离力低于类型 A，作者将部分原因归于基底更薄且弹性模量更低
- 局限与不确定性：人体佩戴与插入观察仅一名志愿者；两种贴片设计并非单独改变柔性的完整析因实验；不能据此把材料、厚度或结构差异单独归因于柔性，也不能推广为所有柔性背衬均优于刚性背衬
- 与项目内容相关的陈述：`STMT-0013`—`STMT-0016`
- 支持的页面或章节：`#patch-backing-flexibility` 的对比说明与 Research Insight
- 可复用图表及许可：文章采用 CC BY 4.0；Figure 4 官方大图已下载并原样使用，未裁切、重绘或改变图内内容；页面明确标注为 Rajabi et al. (2016) 原始论文实验图
- 核实状态：已核实（全文、Figure 4 图注、官方图片文件与许可）
- 核实人与日期：Codex，2026-12-10
- 备注：Figure 4 的文件大小、MD5、尺寸 1552 × 2287 和官方来源分别记录在 `research/IMAGE_SOURCES_TEMPLATE.md`

### LIT-0004

- 标题：Sampling interstitial fluid from human skin using a microneedle patch
- 作者：Pradnya P. Samant、Megan M. Niedzwiecki、Nicholas Raviele、Vilinh Tran、Juan Mena-Lapaix、Douglas I. Walker、Eric I. Felner、Dean P. Jones、Gary W. Miller、Mark R. Prausnitz
- 出版年份：2020
- 期刊/会议/出版机构：Science Translational Medicine
- 文献类型：原始研究
- DOI：10.1126/scitranslmed.aaw0285
- PMID：33239384
- PMCID：PMC7871333
- 稳定链接：https://doi.org/10.1126/scitranslmed.aaw0285
- 访问日期：2026-12-11
- 版本或更正信息：Crossref 与 PubMed 记录发布日期为 2020-11-25；PMC7871333 提供作者稿件全文，PMC 释放日期为 2021-02-09
- 研究目的：开发并评价一种微针形成皮肤微孔、再以温和负压驱动组织液流向表面的采样方法；评估人体耐受性和生物标志物组成，并比较咖啡因药代动力学与 1 型糖尿病儿童和年轻成人的餐后葡萄糖变化
- 研究对象或系统：五针平面不锈钢微针阵列、标准负压系统、无菌纱布；21 名健康成人、9 名健康成人的咖啡因研究、15 名 1 型糖尿病儿童和年轻成人，以及用于组织病理学的无毛大鼠
- 方法与样本量：在健康成人前臂用五针贴片重复形成约 100 个微孔，优化负压从 0 逐渐降至 −50 kPa 并持续最多 20 分钟；比较微针组织液、负压吸疱液、血浆和皮肤拭子，进行 LC-MS 代谢组分析；咖啡因研究在饮用含 43 mg 咖啡因饮料后 8 小时内采样，葡萄糖研究在标准餐和胰岛素给药后 3 小时内采样
- 关键结果：优化方案在 20 分钟内平均收集 2.3 ± 2.6 μL 透明组织液，未观察到肉眼可见血液；21 名参与者提供样本，20 名获得高质量 LC-MS 数据，组织液与血浆共享多数分子特征，同时存在组织液特有特征；咖啡因在组织液与血浆中的相关性为 `r² = 0.73`，平均组织液/血液浓度为 `0.95 ± 0.52`；葡萄糖样本量至少 0.6 μL 时，Clarke 误差网格 A+B 区为 90%，至少 0.25 μL 时为 76%
- 局限与不确定性：组织液体积存在个体内和个体间波动；葡萄糖研究平均仅收集 0.7 ± 1.4 μL，体积越小与血浆葡萄糖的一致性越差；研究样本量有限且未以统计显著性为目标，采样仅限前臂，并纳入健康成人和特定糖尿病青年；LC-MS 结果不等同于绝对定量；皮肤表面或损伤来源干扰、较大或疏水分子、设备便携性与更多临床验证仍待研究
- 与项目内容相关的陈述：`STMT-0020`—`STMT-0023`
- 支持的页面或章节：`#case-study` 的目的、研究结果、优势与局限模块
- 可复用图表及许可：未复用论文图表；页面插画为项目提供的概念示意图。本次仅使用 PMC BioC 全文文本核对事实，不复制论文图内内容
- 核实状态：已核实（PubMed 摘要、PMC 作者稿件全文、Crossref 题录）
- 核实人与日期：Codex，2026-12-11
- 备注：PMC 页面标记为作者稿件；页面按原文单位的条件概括关键数值，不将结果扩展为临床性能或产品声明

### LIT-0005

- 标题：Insertion of microneedles into skin: measurement and prediction of insertion force and needle fracture force
- 作者：Shawn P. Davis、Benjamin J. Landis、Zachary H. Adams、Mark G. Allen、Mark R. Prausnitz
- 出版年份：2004
- 期刊/会议/出版机构：Journal of Biomechanics，第 37 卷，第 8 期，1155–1163 页
- 文献类型：原始研究
- DOI：10.1016/j.jbiomech.2003.12.010
- PMID：未记录
- 稳定链接：https://doi.org/10.1016/j.jbiomech.2003.12.010
- 访问日期：2026-12-11
- 版本或更正信息：待在线复核
- 研究目的：测量并预测微针插入皮肤所需插入力与针体断裂力
- 研究对象或系统：不同针尖几何与接触面积的微针及相关皮肤模型
- 方法与样本量：本次更新未重新读取全文
- 关键结果：在论文测试范围内，针尖接触面积增大与所需插入力增大相关
- 局限与不确定性：结果不能直接推广到所有材料、尺寸和皮肤条件
- 与项目内容相关的陈述：`STMT-0024`
- 支持的页面或章节：`#structure` 的针尖说明
- 可复用图表及许可：未复用论文图表
- 核实状态：题录与网页有限陈述已记录；原始页面待本轮在线复核
- 核实人与日期：Codex，2026-12-11
- 备注：页面保留“在其测试形状范围内”的范围限定

### LIT-0006

- 标题：Dissolving microneedles for transdermal drug delivery
- 作者：Jeong Woo Lee、Jung-Hwan Park、Mark R. Prausnitz
- 出版年份：2008
- 期刊/会议/出版机构：Biomaterials，第 29 卷，第 13 期，2113–2124 页
- 文献类型：原始研究
- DOI：10.1016/j.biomaterials.2007.12.048
- PMID：未记录
- 稳定链接：https://doi.org/10.1016/j.biomaterials.2007.12.048
- 访问日期：2026-12-11
- 版本或更正信息：待在线复核
- 研究目的：研究可溶性微针用于透皮递送
- 研究对象或系统：以可溶解聚合物构成针体的微针
- 方法与样本量：本次更新未重新读取全文
- 关键结果：可溶性微针插入后可在皮肤内溶解并释放所载物质
- 局限与不确定性：页面仅用于类型层面的机制说明，不扩展为具体药物、剂量或临床结论
- 与项目内容相关的陈述：`STMT-0025`
- 支持的页面或章节：`#types` 的 Dissolving Microneedles
- 可复用图表及许可：未复用论文图表
- 核实状态：题录与网页有限陈述已记录；原始页面待本轮在线复核
- 核实人与日期：Codex，2026-12-11
- 备注：文献题名、作者、期刊、卷期、页码与 DOI 保留英文原始形式

### LIT-0007

- 标题：Hydrogel-Forming Microneedle Arrays for Enhanced Transdermal Drug Delivery
- 作者：Ryan F. Donnelly、Thakur Raghu Raj Singh、Martin J. Garland、Karen Migalska、Rita Majithiya、Catherine M. McCrudden、Pradeep L. Kole、Tasneem M. T. Mahmood、Helen O. McCarthy、A. David Woolfson
- 出版年份：2012
- 期刊/会议/出版机构：Advanced Functional Materials，第 22 卷，第 23 期，4879–4890 页
- 文献类型：原始研究
- DOI：10.1002/adfm.201200864
- PMID：未记录
- 稳定链接：https://doi.org/10.1002/adfm.201200864
- 访问日期：2026-12-11
- 版本或更正信息：待在线复核
- 研究目的：研究可形成水凝胶的微针阵列及其透皮递送表现
- 研究对象或系统：水凝胶形成型微针阵列
- 方法与样本量：本次更新未重新读取全文
- 关键结果：水凝胶微针可吸水形成含水聚合物网络，并用于透皮递送研究
- 局限与不确定性：页面只用于解释材料结构，不扩展为具体疗效或产品性能结论
- 与项目内容相关的陈述：`STMT-0026`
- 支持的页面或章节：`#needle-design` 的内部材料选项
- 可复用图表及许可：未复用论文图表
- 核实状态：题录与网页有限陈述已记录；原始页面待本轮在线复核
- 核实人与日期：Codex，2026-12-11
- 备注：页面不将水凝胶描述为所有微针设计的通用材料

| 陈述编号 | 正文位置 | 陈述摘要 | 来源编号 | 依据页码/章节 | 核实状态 |
| --- | --- | --- | --- | --- | --- |
| STMT-0001 | `#crossing-barrier` 初始正文 | 角质层位于皮肤最外层，并对许多药物分子的通过形成保护性屏障 | 待补充 | 待补充 | 待核实 |
| STMT-0002 | `#crossing-barrier` 完成正文 | 微针通过微观通路帮助药物进入皮肤，具体递送机制取决于微针设计 | 待补充 | 待补充 | 待核实 |
| STMT-0003 | `#types` 四种类型说明 | Solid、Coated、Dissolving、Hollow 微针的结构、递送方式和局限说明按任务指定英文文案实现 | 待补充 | 待补充 | 待核实 |
| STMT-0004 | `#delivery` 结果文案 | 实心微针 Poke-and-Patch 示例中，微针先形成暂时性微通道；贴片拔出后制剂施用于皮肤表面并通过微通道进入 | 待补充 | 待补充 | 待核实 |
| STMT-0005 | `#sampling` 结果文案 | 微针采样贴片中，组织液和小分子从周围组织向针尖汇聚，随后沿针体向上移动并以贴片作为采样界面 | 待补充 | 待补充 | 待核实 |
| STMT-0006 | `#sensing` 结果文案 | 微针传感贴片检测目标分子并将示意信号传至外部读数；读数不代表实验数据 | 待补充 | 待补充 | 待核实 |
| STMT-0007 | `#needle-design` Research Findings | 宏孔中空微针由刚性壳、多孔网络和轴向宏孔通道组成；离体与在体研究比较了无真空采样、贴片读出和配对血液结果 | LIT-0001 | 摘要 | 已核实（摘要层面） |
| STMT-0008 | `#needle-design` Potential Function / Design Rationale | 无直接对应研究的组合仅显示设计假设，不作为实验结论 | 不适用 | 页面明确标记 | 设计假设 |
| STMT-0009 | `#backing-geometry` Research Insight | 研究评估 10 款市售聚合物基化妆品微针贴片，并记录外形、整体尺寸和估计微针阵列面积 | LIT-0002 | Materials and methods；Table 1 | 已核实 |
| STMT-0010 | `#backing-geometry` Research Insight | 10 款研究样本中有 8 款采用圆形外观，其余为豆形和梯形 | LIT-0002 | Results & discussion | 已核实 |
| STMT-0011 | `#backing-geometry` Research Insight | 作者提出，不同贴片形状与尺寸可能对应目标应用部位和覆盖需求；页面明确不使用因果或性能优越性措辞 | LIT-0002 | Results & discussion | 已核实（作者解释） |
| STMT-0012 | `#backing-geometry` Design Considerations | Circular、Square、Rectangular 的覆盖、边界、方向与贴合考量基于几何特征，不代表已通过实验比较 | 不适用 | 页面明确标记 | 设计考量 |
| STMT-0013 | `#patch-backing-flexibility` Design Characteristics | Rigid Backing 保持形状并提供结构支撑；Flexible Backing 可弯曲并更易适应曲面，同时继续支撑微针阵列 | 不适用 | 页面明确标记为概念比较 | 设计考量 |
| STMT-0014 | `#patch-backing-flexibility` Research Insight | 研究把刚性不锈钢微针集成到柔性聚合物基底，并比较两种贴片设计对皮肤形变的适应 | LIT-0003 | Abstract；Methods；Fig 4 | 已核实 |
| STMT-0015 | `#patch-backing-flexibility` Research Insight | Figure 4 显示两种设计在上臂皮肤上的佩戴情况和移除后的染料穿刺点 | LIT-0003 | Fig 4 及其正文；Fig 4 图注 | 已核实 |
| STMT-0016 | `#patch-backing-flexibility` Engineering Considerations / caution | 柔性可潜在改善曲面接触，但不等于一定改善微针插入；材料、厚度、阵列结构和应用部位均可能影响实际表现 | LIT-0003；页面边界说明 | Results & discussion；engineering scope note | 已核实（限定为工程考量，不扩展为性能结论） |
| STMT-0017 | `#patch-skin-conformity` Design Characteristics / summary | 曲面与皱纹皮肤提出不同表面轮廓；Skin Conformity 取决于背衬柔性、阵列配置与皮肤地形等整体因素 | 不适用 | 页面明确标记为概念比较 | 设计考量 |
| STMT-0018 | `#functional-integration` 四个组件卡片与详情 | Fixation、Sample Collection、Electronic Module 和 Readout Interface 是可组合的外部角色示例；采样储液腔、电路、电池和读出设备并非所有贴片必需 | 不适用 | 任务指定概念文案；页面明确限定范围 | 设计假设 |
| STMT-0019 | `#functional-integration` Research context / Conceptual Design | 组合图不是单一已测试设备；Yu et al. (2026) 与 Rajabi et al. (2016) 只作为既有项目研究背景，不用于证明该组合结构或性能 | LIT-0001；LIT-0003 | 既有研究记录；页面概念边界 | 设计边界已记录 |
| STMT-0020 | `#case-study` 目的 | 研究开发五针微针形成皮肤微孔并配合温和负压的组织液采样方法，并评价人体耐受性、生物标志物、咖啡因药代动力学与葡萄糖药效学 | LIT-0004 | Abstract；Introduction；Methods | 已核实 |
| STMT-0021 | `#case-study` 研究结果 | 优化方案 20 分钟内平均收集 2.3 ± 2.6 μL 透明组织液；20 名参与者的高质量质谱数据包含与血浆共享及组织液特有的分子特征；咖啡因 `r² = 0.73`；葡萄糖 Clarke 误差网格 A+B 区在至少 0.6 μL 时为 90% | LIT-0004 | Results；“Collection of ISF…”；图 4–5 对应正文 | 已核实 |
| STMT-0022 | `#case-study` 优势 | 在原文研究流程中，微针法总体上比负压吸疱法耐受性更好，且组织液不凝血，作者讨论其用于重复或连续监测的潜在路径 | LIT-0004 | Results；Discussion | 已核实（潜在用途限定为作者讨论） |
| STMT-0023 | `#case-study` 局限 | 采样体积低且波动、样本量与统计目的有限、仅限前臂和特定人群、LC-MS 非绝对定量，皮肤表面或损伤干扰、较大或疏水分子及设备便携性仍需验证 | LIT-0004 | “Variability of ISF volume collected”；Discussion | 已核实 |
| STMT-0024 | `#structure` 针尖说明 | 在 Davis et al. 测试的针尖形状范围内，接触面积增大与插入力增大相关；不能直接推广到所有微针 | LIT-0005 | 待在线复核原始页面 | 有限陈述 |
| STMT-0025 | `#types` 可溶性微针 | 可溶性微针的针体材料插入皮肤后可逐渐溶解并释放所载物质 | LIT-0006 | 待在线复核原始页面 | 有限陈述 |
| STMT-0026 | `#needle-design` 水凝胶材料 | 水凝胶能够吸水形成含水聚合物网络，具体行为取决于材料配方与交联程度 | LIT-0007 | 待在线复核原始页面 | 有限陈述 |

## 使用边界

- 本文件中的模板占位符不是文献记录。
- 搜索结果摘要、AI 输出和无法访问的二手转述不能作为一手来源。
- 涉及临床、安全性或监管状态时，应优先核查原始研究和官方监管资料。
- 需要复用的外部图表必须同时登记来源与许可。

## 变更记录

| 日期 | 记录编号 | 变更内容 | 操作人 | 备注 |
| --- | --- | --- | --- | --- |
| 2026-12-09 | STMT-0001 / STMT-0002 / STMT-0003 | 登记 How They Work 修正与 Types of Microneedles 任务指定文案，等待来源与证据映射 | Codex | 页面文字未作额外科学扩充 |
| 2026-12-09 | STMT-0004 / STMT-0005 / STMT-0006 | 登记 How They Work 三分支结果文案，等待来源与证据映射 | Codex | Delivery 限定为实心微针概念示例 |
| 2026-12-10 | STMT-0004 | 更新 Delivery 文案映射摘要为实心微针 Poke-and-Patch 流程 | Codex | 继续标记待核实；图为非比例示意 |
| 2026-12-10 | STMT-0005 | 更新 Sampling 文案映射摘要为组织液向针尖汇聚并沿针体向上移动 | Codex | 继续标记待核实；图为非比例示意 |
| 2026-12-10 | LIT-0001 / STMT-0007 / STMT-0008 | 核实 Yu et al. (2026) 题录与摘要，并登记 Needle Design 的研究结果和设计假设边界 | Codex | 仅支持直接相关组合，不扩展为全部 12 种组合的实验结论 |
| 2026-12-10 | LIT-0002 / STMT-0009—STMT-0012 | 核实 Lee et al. (2025) 全文，并登记 Backing Geometry 的样本分布、数据来源和解释边界 | Codex | 研究图像未复用；几何设计考量继续标记为非实验性能结论 |
| 2026-12-10 | LIT-0003 / STMT-0013—STMT-0016 | 核实 Rajabi et al. (2016) 全文、Figure 4 与 CC BY 4.0 许可，登记 Backing Flexibility 的研究依据和适用边界 | Codex | 概念示意图与论文 Figure 4 在页面和替代文本中明确区分 |
| 2026-12-11 | STMT-0017 | 登记 Skin Conformity 的概念比较多因素说明 | Codex | 不新增实验结论或文献外推 |
| 2026-12-11 | STMT-0018 / STMT-0019 | 登记 Functional Integration 的概念组件范围、组合图边界和既有研究背景 | Codex | 未补充或虚构专利题录；页面不宣称组合设备已经实验验证 |
| 2026-12-11 | LIT-0004 / STMT-0020—STMT-0023 | 核对 PubMed、PMC 作者稿件全文与 Crossref，用原文目的、样本、结果和局限替换 Case Study 占位正文 | Codex | 未复用论文图片；数值保留原文单位与适用条件，不扩展为临床结论 |
| 2026-12-11 | LIT-0005—LIT-0007 / STMT-0024—STMT-0026 | 建立 References &amp; Credits 页面所需 Davis、Lee 与 Donnelly 的可追溯记录，并为网页中的有限陈述建立来源映射 | Codex | 本轮网络访问不可用；三项题录已登记，在线原始页面仍待复核 |

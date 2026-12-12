(function () {
  "use strict";

  var references = document.getElementById("references");

  if (references) {
    references.dataset.searchTitle = "参考文献";
    references.dataset.searchChapter = "参考文献";
    references.innerHTML = [
      '<header class="refs-header reveal">',
      '  <p class="refs-eyebrow">06 References</p>',
      '  <h1 class="refs-title">参考文献</h1>',
      '  <p class="refs-subtitle">Supporting research, visual resources and development.</p>',
      '</header>',
      '<div class="refs-sections">',
      '  <section class="refs-section refs-section--references reveal" id="scientific-literature" aria-labelledby="scientific-literature-title">',
      '    <header class="refs-section__header">',
      '      <h2 id="scientific-literature-title"><span>01</span> Scientific Literature</h2>',
      '      <p>仅收录与当前网页内容形成可追溯对应关系的文献</p>',
      '    </header>',
      '    <ol class="refs-list">',
      '      <li class="refs-entry" id="ref-davis-2004">',
      '        <p class="refs-entry__citation">Davis, S. P., Landis, B. J., Adams, Z. H., Allen, M. G., &amp; Prausnitz, M. R. (2004). Insertion of microneedles into skin: measurement and prediction of insertion force and needle fracture force. <em>Journal of Biomechanics, 37</em>(8), 1155–1163. <a href="https://doi.org/10.1016/j.jbiomech.2003.12.010" target="_blank" rel="noopener noreferrer">https://doi.org/10.1016/j.jbiomech.2003.12.010</a></p>',
      '        <p class="refs-entry__note">用于说明针尖接触面积与插入力之间的实验观察及适用范围。对应：<a href="#structure">探索设计 · 整体结构</a>。</p>',
      '      </li>',
      '      <li class="refs-entry" id="ref-lee-2008">',
      '        <p class="refs-entry__citation">Lee, J. W., Park, J.-H., &amp; Prausnitz, M. R. (2008). Dissolving microneedles for transdermal drug delivery. <em>Biomaterials, 29</em>(13), 2113–2124. <a href="https://doi.org/10.1016/j.biomaterials.2007.12.048" target="_blank" rel="noopener noreferrer">https://doi.org/10.1016/j.biomaterials.2007.12.048</a></p>',
      '        <p class="refs-entry__note">用于支持可溶微针以针体材料在皮肤内溶解并释放药物的类型说明。对应：<a href="#dissolving">03 区分类型 · 可溶微针</a>。</p>',
      '      </li>',
      '      <li class="refs-entry" id="ref-donnelly-2012">',
      '        <p class="refs-entry__citation">Donnelly, R. F., Singh, T. R. R., Garland, M. J., Migalska, K., Majithiya, R., McCrudden, C. M., Kole, P. L., Mahmood, T. M. T., McCarthy, H. O., &amp; Woolfson, A. D. (2012). Hydrogel-forming microneedle arrays for enhanced transdermal drug delivery. <em>Advanced Functional Materials, 22</em>(23), 4879–4890. <a href="https://doi.org/10.1002/adfm.201200864" target="_blank" rel="noopener noreferrer">https://doi.org/10.1002/adfm.201200864</a></p>',
      '        <p class="refs-entry__note">用于支持水凝胶材料吸水形成含水聚合物网络的结构说明。对应：<a href="#needle-design">探索设计 · 针体设计 · 内部材料</a>。</p>',
      '      </li>',
      '      <li class="refs-entry" id="ref-rajabi-2016">',
      '        <p class="refs-entry__citation">Rajabi, M., Roxhed, N., Zandi Shafagh, R., Haraldson, T., Fischer, A. C., van der Wijngaart, W., Stemme, G., &amp; Niklaus, F. (2016). Flexible and stretchable microneedle patches with integrated rigid stainless steel microneedles for transdermal biointerfacing. <em>PLOS ONE, 11</em>(12), e0166330. <a href="https://doi.org/10.1371/journal.pone.0166330" target="_blank" rel="noopener noreferrer">https://doi.org/10.1371/journal.pone.0166330</a></p>',
      '        <p class="refs-entry__note">用于说明刚性微针与柔性背衬结合、贴片适应皮肤形变的实验背景与观察边界。对应：<a href="#patch-backing-flexibility">探索设计 · 背衬柔韧性</a>；<a href="#functional-integration">外接附件</a>。</p>',
      '      </li>',
      '      <li class="refs-entry" id="ref-samant-2020">',
      '        <p class="refs-entry__citation">Samant, P. P., Niedzwiecki, M. M., Raviele, N., Tran, V., Mena-Lapaix, J., Walker, D. I., Felner, E. I., Jones, D. P., Miller, G. W., &amp; Prausnitz, M. R. (2020). Sampling interstitial fluid from human skin using a microneedle patch. <em>Science Translational Medicine, 12</em>(571), eaaw0285. <a href="https://doi.org/10.1126/scitranslmed.aaw0285" target="_blank" rel="noopener noreferrer">https://doi.org/10.1126/scitranslmed.aaw0285</a></p>',
      '        <p class="refs-entry__note">用于支撑案例页的微孔形成、负压辅助采样、组织间液结果与适用限制。对应：<a href="#case-study">05 从人体皮肤采集组织液</a>。</p>',
      '      </li>',
      '      <li class="refs-entry" id="ref-yu-2026">',
      '        <p class="refs-entry__citation">Yu, Y., Liu, S., Meng, Z., Dong, X., Lao, J., &amp; Wang, Y. (2026). Macroporous-channel hollow microneedles enable vacuum-free interstitial fluid sampling and on-patch sensing. <em>Acta Biomaterialia, 214</em>, 572–583. <a href="https://doi.org/10.1016/j.actbio.2026.03.028" target="_blank" rel="noopener noreferrer">https://doi.org/10.1016/j.actbio.2026.03.028</a></p>',
      '        <p class="refs-entry__note">用于支持宏孔中空微针、无真空组织间液采样与贴片原位传感的研究背景。对应：<a href="#needle-design">探索设计 · 针体设计</a>；<a href="#functional-integration">外接附件</a>。</p>',
      '      </li>',
      '    </ol>',
      '    <p class="refs-note">仅在网页正文、交互说明或视觉依据中存在可追溯使用关系的文献列入正式清单；未形成明确对应关系的候选条目不予收录。</p>',
      '  </section>',
      '  <section class="refs-section refs-section--images reveal" id="visual-credits" aria-labelledby="visual-credits-title">',
      '    <header class="refs-section__header">',
      '      <h2 id="visual-credits-title"><span>02</span> Image &amp; Visual Credits</h2>',
      '      <p>论文原图、研究示意图与原创视觉素材</p>',
      '    </header>',
      '    <dl class="refs-images">',
      '      <div><dt>原论文图片</dt><dd>Rajabi et al. (2016), Figure 4。原样用于“探索设计 · 背衬柔韧性”，来源为 <em>PLOS ONE</em>，CC BY 4.0。<a href="https://doi.org/10.1371/journal.pone.0166330" target="_blank" rel="noopener noreferrer">查看论文</a>。</dd></div>',
      '      <div><dt>根据论文重新绘制</dt><dd>三阶段组织间液采样示意图。该图为基于 Samant et al. (2020) 所述流程重新绘制的科学示意图，并非论文原图或真实实验设备照片。<a href="https://doi.org/10.1126/scitranslmed.aaw0285" target="_blank" rel="noopener noreferrer">查看论文</a>。<span class="credit-citation">Scientific illustration based on Samant et al. (2020).</span></dd></div>',
      '      <div><dt>AI 生成图片</dt><dd>网页封面为项目负责人提供的 AI 生成图像；来源记录说明其由 OpenAI 图像生成创建，不作为科学实验结果使用。具体模型版本与提示词未记录。</dd></div>',
      '      <div><dt>其他原创插画</dt><dd>微针、皮肤、贴片与功能模块等插画为项目原创设计或由项目负责人提供的原创视觉素材；页面内 SVG 图示亦为原创设计。部分简介插画的生成工具与日期未记录。</dd></div>',
      '    </dl>',
      '  </section>',
      '</div>',
      '<nav class="method-pager refs-pager" aria-label="参考文献页面">',
      '  <a class="method-pager__link method-pager__link--previous method-pager__link--subsection" href="#case-study" aria-label="上一章节：一个具体应用实例">',
      '    <svg class="method-pager__icon method-pager__icon--double" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M13 4.5 6.5 12 13 19.5"></path><path d="M20 4.5 13.5 12 20 19.5"></path></svg>',
      '  </a>',
      '  <span class="method-pager__spacer" aria-hidden="true"></span>',
      '</nav>'
    ].join("");

    var sectionId = window.location.hash.replace(/^#/, "");
    if (
      ["scientific-literature", "visual-credits"].indexOf(sectionId) !== -1
    ) {
      window.requestAnimationFrame(function () {
        var target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ block: "start" });
        }
      });
    }
  }

  var caseTitle = document.querySelector("#case-study .cs-title");
  if (caseTitle) {
    caseTitle.textContent = "从人体皮肤采集组织液";
  }

  var caseHeadings = document.querySelectorAll("#case-study .cs-topic h3");
  ["研究目的", "研究发现", "研究局限"].forEach(function (label, index) {
    if (caseHeadings[index]) {
      caseHeadings[index].textContent = label;
    }
  });

  var caseLists = document.querySelectorAll("#case-study .cs-topic ul");
  if (caseLists[0]) {
    caseLists[0].innerHTML =
      "<li>优化方案在 20 分钟内平均采集 2.3 ± 2.6 μL 组织间液。</li>" +
      "<li>从人体样本中检测到多种具有生物学意义的标志物。</li>" +
      "<li>咖啡因及葡萄糖在组织间液中的变化呈现与血浆相似的趋势。</li>";
  }
  if (caseLists[1]) {
    caseLists[1].innerHTML =
      "<li>采样量存在明显个体差异。</li>" +
      "<li>不同微孔的液体产量不均匀。</li>" +
      "<li>样本量和检测方法仍有进一步验证的必要。</li>";
  }

  var caseSource = document.querySelector("#case-study .cs-source p");
  if (caseSource) {
    caseSource.innerHTML =
      "<strong>Samant, P. P., Niedzwiecki, M. M., Raviele, N., Tran, V., Mena-Lapaix, J., Walker, D. I., Felner, E. I., Jones, D. P., Miller, G. W., &amp; Prausnitz, M. R. (2020).</strong> " +
      "Sampling interstitial fluid from human skin using a microneedle patch. " +
      "<em>Science Translational Medicine, 12</em>(571), eaaw0285.";
  }

  var caseCaption = document.querySelector("#case-study .cs-figure figcaption");
  if (caseCaption) {
    caseCaption.textContent =
      "三阶段简化科学示意图，对应微孔形成、负压辅助采样与组织间液收集；非论文原图，非等比例。";
  }
})();

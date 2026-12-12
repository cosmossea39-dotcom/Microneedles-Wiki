(function () {
  "use strict";

  var designer = document.querySelector("[data-needle-designer]");

  if (!designer) {
    return;
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var preview = designer.querySelector("[data-nd-preview]");
  var baseImage = designer.querySelector("[data-nd-base-image]");
  var modelTitle = designer.querySelector("[data-nd-model-title]");
  var modelDescription = designer.querySelector("[data-nd-model-description]");
  var announcement = designer.querySelector("[data-nd-announcement]");
  var resetButton = designer.querySelector("[data-nd-reset]");
  var geometryButtons = Array.prototype.slice.call(
    designer.querySelectorAll("[data-nd-geometry]")
  );
  var materialButtons = Array.prototype.slice.call(
    designer.querySelectorAll("[data-nd-material]")
  );
  var materialLayers = Array.prototype.slice.call(
    designer.querySelectorAll(".nd-model__material-current[data-nd-material-layer]")
  );
  var cavityStack = designer.querySelector("[data-nd-cavity-stack]");
  var combinationNote = designer.querySelector("[data-nd-combination-note]");
  var combinationTitle = designer.querySelector("[data-nd-combination-title]");
  var combinationFeature = designer.querySelector("[data-nd-combination-feature]");
  var combinationMeaning = designer.querySelector("[data-nd-combination-meaning]");

  var geometries = {
    circular: {
      label: "圆形腔体",
      shortName: "圆形腔体",
      image: "assets/needle-design/cavity-circular.webp",
      mask: "url(#nd-material-mask-circular)"
    },
    square: {
      label: "方形腔体",
      shortName: "方形腔体",
      image: "assets/needle-design/cavity-square.webp",
      mask: "url(#nd-material-mask-square)"
    },
    rectangular: {
      label: "长方形腔体",
      shortName: "长方形腔体",
      image: "assets/needle-design/cavity-rectangular.webp",
      mask: "url(#nd-material-mask-rectangular)"
    }
  };

  var materials = {
    empty: { label: "空腔" },
    porous: { label: "多孔材料" },
    hydrogel: { label: "水凝胶" },
    functional: { label: "功能材料" }
  };

  var combinationContent = {
    circular: {
      empty: {
        title: "圆形腔体 + 空腔",
        feature: "内部形成圆形空腔，腔体边界连续。",
        meaning: "可作为内部储液或其他结构设计的基础，但需要考虑腔体尺寸及周围结构的稳定性。"
      },
      porous: {
        title: "圆形腔体 + 多孔材料",
        feature: "多孔网络分布在圆形腔体内部，形成多个相互分布的孔隙。",
        meaning: "如果孔隙彼此连通，可以为液体流动提供空间。实际效果取决于孔隙大小和连通程度。"
      },
      hydrogel: {
        title: "圆形腔体 + 水凝胶",
        feature: "水凝胶填充在圆形腔体内，形成含水的聚合物网络。",
        meaning: "水凝胶的吸水和膨胀特性可能影响腔体内部空间及物质传递，需要考虑材料配方和交联程度。"
      },
      functional: {
        title: "圆形腔体 + 功能材料",
        feature: "在圆形腔体内部引入具有特定功能的材料。",
        meaning: "材料性质决定其能够承担的功能，同时需要考虑材料与腔体结构的相容性。"
      }
    },
    square: {
      empty: {
        title: "方形腔体 + 空腔",
        feature: "内部形成具有直边和角部的方形空间。",
        meaning: "腔体几何形状会影响内部空间分布，需要关注角部区域的结构稳定性。"
      },
      porous: {
        title: "方形腔体 + 多孔材料",
        feature: "多孔网络分布在方形腔体内，形成内部孔隙结构。",
        meaning: "连通孔隙可能为液体流动提供通道，其传输表现与孔隙结构及材料特性有关。"
      },
      hydrogel: {
        title: "方形腔体 + 水凝胶",
        feature: "水凝胶填充方形腔体，形成具有一定含水量的内部网络。",
        meaning: "水凝胶吸水后可能发生体积变化，因此需要考虑膨胀行为与腔体空间之间的关系。"
      },
      functional: {
        title: "方形腔体 + 功能材料",
        feature: "功能材料被引入方形腔体内部，形成特定的材料组合。",
        meaning: "可以根据材料性质探索不同功能，但需要兼顾材料稳定性及其与腔体的相容性。"
      }
    },
    rectangular: {
      empty: {
        title: "长方形腔体 + 空腔",
        feature: "内部形成较为狭长的空腔空间。",
        meaning: "狭长结构可以改变内部空间的分布方式，需要考虑腔体宽度、长度与结构稳定性。"
      },
      porous: {
        title: "长方形腔体 + 多孔材料",
        feature: "多孔网络分布在狭长腔体内部，形成连续或非连续的孔隙空间。",
        meaning: "相互连通的孔隙可能为液体传输提供通道，但实际表现还取决于孔隙连通性和流动阻力。"
      },
      hydrogel: {
        title: "长方形腔体 + 水凝胶",
        feature: "水凝胶填充在狭长腔体内，形成具有吸水能力的聚合物网络。",
        meaning: "水凝胶的吸水膨胀可能改变内部空间，需要考虑材料体积变化与腔体尺寸的匹配。"
      },
      functional: {
        title: "长方形腔体 + 功能材料",
        feature: "功能材料分布在长方形腔体内部，形成特定的材料结构。",
        meaning: "可以根据材料特性探索不同的功能设计，同时需要考虑材料分布、稳定性和结构相容性。"
      }
    }
  };

  var state = {
    geometry: null,
    material: null
  };

  var defaultGeometry = "circular";
  var defaultMaterial = "empty";

  function buildDesignName(geometry, material) {
    var prefixes = {
      empty: "",
      porous: "多孔",
      hydrogel: "水凝胶",
      functional: "功能材料"
    };

    var materialPrefix = prefixes[material] ? prefixes[material] + "填充的" : "";
    return materialPrefix + geometries[geometry].shortName + "微针";
  }

  function markSelectedButtons() {
    geometryButtons.forEach(function (button) {
      var selected = button.dataset.ndGeometry === state.geometry;
      var card = button.closest(".nd-option");
      if (card) {
        card.classList.toggle("is-selected", selected);
      }
      button.setAttribute("aria-pressed", String(selected));
    });

    materialButtons.forEach(function (button) {
      var selected = button.dataset.ndMaterial === state.material;
      var card = button.closest(".nd-option");
      if (card) {
        card.classList.toggle("is-selected", selected);
      }
      button.setAttribute("aria-pressed", String(selected));
    });
  }

  function renderCombinationNote() {
    var content = combinationContent[state.geometry][state.material];

    combinationTitle.textContent = content.title;
    combinationFeature.textContent = content.feature;
    combinationMeaning.textContent = content.meaning;

    if (!reduceMotion.matches) {
      combinationNote.classList.remove("is-refreshing");
      void combinationNote.offsetWidth;
      combinationNote.classList.add("is-refreshing");
    }
  }

  function renderSelection() {
    var hasCompleteSelection =
      state.geometry !== null &&
      state.material !== null &&
      Object.prototype.hasOwnProperty.call(geometries, state.geometry) &&
      Object.prototype.hasOwnProperty.call(materials, state.material);

    preview.classList.toggle("is-cleared", !hasCompleteSelection);
    combinationNote.classList.toggle("is-cleared", !hasCompleteSelection);

    if (!hasCompleteSelection) {
      combinationNote.classList.remove("is-refreshing");
      combinationTitle.textContent = "";
      combinationFeature.textContent = "";
      combinationMeaning.textContent = "";
      modelTitle.textContent = "微针预览未显示";
      modelDescription.textContent = "请选择腔体形状和内部材料。";
      announcement.textContent = "未选择腔体形状和内部材料。";
      return;
    }

    var geometry = geometries[state.geometry];
    var material = materials[state.material];
    var name = buildDesignName(state.geometry, state.material);
    var modelText = name + "。半透明锥形微针的明亮俯视图，内部为" +
      geometry.label;

    if (state.material === "empty") {
      modelText += "，腔体内未填充材料。";
    } else {
      modelText += "，填充" + material.label + "。";
    }

    markSelectedButtons();
    baseImage.setAttribute("href", geometry.image);
    cavityStack.setAttribute("clip-path", geometry.mask);
    cavityStack.dataset.ndActiveMaterial = state.material;

    materialLayers.forEach(function (layer) {
      layer.classList.toggle(
        "is-active",
        layer.dataset.ndMaterialLayer === state.material
      );
    });

    modelTitle.textContent = name;
    modelDescription.textContent = modelText;
    renderCombinationNote();

    var content = combinationContent[state.geometry][state.material];
    announcement.textContent =
      "已选择" +
      name +
      "。" +
      content.title +
      "。结构特点：" +
      content.feature +
      "设计意义：" +
      content.meaning;
  }

  function scheduleRender() {
    markSelectedButtons();
    preview.classList.remove("is-updating");
    renderSelection();
  }

  function selectGeometry(value) {
    if (!Object.prototype.hasOwnProperty.call(geometries, value)) {
      return;
    }

    state.geometry = value;
    if (state.material === null) {
      state.material = defaultMaterial;
    }
    scheduleRender();
  }

  function selectMaterial(value) {
    if (!Object.prototype.hasOwnProperty.call(materials, value)) {
      return;
    }

    state.material = value;
    if (state.geometry === null) {
      state.geometry = defaultGeometry;
    }
    scheduleRender();
  }

  geometryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      selectGeometry(button.dataset.ndGeometry);
    });
  });

  materialButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      selectMaterial(button.dataset.ndMaterial);
    });
  });

  if (resetButton) {
    resetButton.addEventListener("click", function () {
      state.geometry = null;
      state.material = null;
      scheduleRender();
      announcement.textContent =
        "设计已重置，未选择腔体形状和内部材料。";
    });
  }

  renderSelection();
})();

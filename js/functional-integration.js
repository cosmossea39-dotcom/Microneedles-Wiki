(function () {
  "use strict";

  var page = document.querySelector("[data-functional-integration]");

  if (!page) {
    return;
  }

  var stage = page.querySelector("[data-fi-stage]");
  var components = Array.prototype.slice.call(
    page.querySelectorAll("[data-fi-component]")
  );
  var detail = page.querySelector("[data-fi-detail]");
  var detailTitle = page.querySelector("[data-fi-detail-title]");
  var detailPurpose = page.querySelector("[data-fi-detail-purpose]");

  var componentData = {
    fixation: {
      title: "固定组件",
      purpose: "帮助贴片保持稳定。"
    },
    sampling: {
      title: "样本收集模块",
      purpose: "收集微针获取的组织液样本。"
    },
    electronics: {
      title: "电子模块",
      purpose: "处理检测信号。"
    },
    readout: {
      title: "结果显示界面",
      purpose: "呈现检测结果。"
    }
  };

  function selectComponent(button) {
    var key = button.dataset.fiComponent;
    var data = componentData[key];

    if (!data) {
      return;
    }

    components.forEach(function (item) {
      var selected = item === button;
      item.classList.toggle("is-selected", selected);
      item.setAttribute("aria-pressed", String(selected));
    });

    stage.classList.add("has-selection");
    detailTitle.textContent = data.title;
    detailPurpose.textContent = data.purpose;
    detail.classList.add("is-active");
  }

  components.forEach(function (button) {
    button.addEventListener("click", function () {
      selectComponent(button);
    });
  });
})();

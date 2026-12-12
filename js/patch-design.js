(function () {
  "use strict";

  var page = document.querySelector("[data-patch-design]");

  if (!page) {
    return;
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var modules = [
    {
      key: "backing-geometry",
      hash: "patch-backing-geometry",
      label: "背衬外形",
      title: "背衬外形"
    },
    {
      key: "array-distribution",
      hash: "patch-array-distribution",
      label: "阵列排布",
      title: "阵列排布"
    },
    {
      key: "backing-flexibility",
      hash: "patch-backing-flexibility",
      label: "背衬柔韧性",
      title: "背衬柔韧性"
    },
    {
      key: "skin-conformity",
      hash: "patch-skin-conformity",
      label: "皮肤贴合性",
      title: "皮肤贴合性"
    }
  ];

  var hashAliases = {
    "patch-design": 0,
    "backing-geometry": 0,
    "array-distribution": 1,
    "backing-flexibility": 2,
    "skin-conformity": 3
  };

  modules.forEach(function (module, index) {
    hashAliases[module.hash] = index;
  });

  var stages = Array.prototype.slice.call(page.querySelectorAll("[data-pd-stage]"));
  var directoryLinks = Array.prototype.slice.call(
    page.querySelectorAll("[data-pd-directory]")
  );
  var headings = Array.prototype.slice.call(page.querySelectorAll("[data-pd-heading]"));
  var previousLink = page.querySelector("[data-pd-previous]");
  var nextLink = page.querySelector("[data-pd-next]");
  var nextDisabled = page.querySelector("[data-pd-next-disabled]");
  var position = page.querySelector("[data-pd-position]");
  var announcement = page.querySelector("[data-pd-announcement]");
  var lightbox = page.querySelector("[data-pd-lightbox]");
  var lightboxTriggers = Array.prototype.slice.call(
    page.querySelectorAll("[data-pd-lightbox-trigger]")
  );
  var lightboxImage = lightbox
    ? lightbox.querySelector("[data-pd-lightbox-image]")
    : null;
  var lightboxTitle = lightbox
    ? lightbox.querySelector("#pd-lightbox-title")
    : null;
  var lightboxCaption = lightbox
    ? lightbox.querySelector("[data-pd-lightbox-caption]")
    : null;
  var lightboxClose = lightbox
    ? lightbox.querySelector("[data-pd-lightbox-close]")
    : null;
  var flexPages = Array.prototype.slice.call(
    page.querySelectorAll("[data-pd-flex-page]")
  );
  var flexPrevious = page.querySelector("[data-pd-flex-previous]");
  var flexNext = page.querySelector("[data-pd-flex-next]");
  var flexPosition = page.querySelector("[data-pd-flex-position]");
  var currentIndex = 0;
  var currentFlexPage = 0;
  var announcementTimer = 0;
  var lightboxTrigger = null;

  function indexFromHash(hash) {
    if (Object.prototype.hasOwnProperty.call(hashAliases, hash)) {
      return hashAliases[hash];
    }

    return 0;
  }

  function createChevron(direction) {
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    var path = document.createElementNS("http://www.w3.org/2000/svg", "path");

    svg.setAttribute("class", "method-pager__icon");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    path.setAttribute(
      "d",
      direction === "previous" ? "M15 4.5 7.5 12 15 19.5" : "M9 4.5 16.5 12 9 19.5"
    );
    svg.appendChild(path);
    return svg;
  }

  function createDoubleChevron(direction) {
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    var firstPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    var secondPath = document.createElementNS("http://www.w3.org/2000/svg", "path");

    svg.setAttribute("class", "method-pager__icon method-pager__icon--double");
    svg.setAttribute("viewBox", "0 0 30 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");

    if (direction === "previous") {
      firstPath.setAttribute("d", "M13 4.5 5.5 12 13 19.5");
      secondPath.setAttribute("d", "M25 4.5 17.5 12 25 19.5");
    } else {
      firstPath.setAttribute("d", "M5 4.5 12.5 12 5 19.5");
      secondPath.setAttribute("d", "M17 4.5 24.5 12 17 19.5");
    }

    svg.append(firstPath, secondPath);
    return svg;
  }

  function setLinkContent(link, direction, module) {
    link.replaceChildren(createChevron(direction));

    link.href = "#" + module.hash;
  }

  function updatePager(index) {
    var previousModule = index === 0 ? null : modules[index - 1];
    var nextModule = index === modules.length - 1 ? null : modules[index + 1];

    if (previousModule) {
      setLinkContent(previousLink, "previous", previousModule);
      previousLink.setAttribute(
        "aria-label",
        "上一个背衬设计部分：" + previousModule.label
      );
    } else {
      previousLink.href = "#needle-design";
      previousLink.replaceChildren(createDoubleChevron("previous"));
      previousLink.setAttribute(
        "aria-label",
        "上一个小标题：针体设计"
      );
    }

    if (nextModule) {
      nextLink.hidden = false;
      nextDisabled.hidden = true;
      setLinkContent(nextLink, "next", nextModule);
      nextLink.setAttribute(
        "aria-label",
        "下一个背衬设计部分：" + nextModule.label
      );
    } else {
      nextLink.hidden = false;
      nextDisabled.hidden = true;
      nextLink.href = "#functional-integration";
      nextLink.replaceChildren(createDoubleChevron("next"));
      nextLink.setAttribute(
        "aria-label",
        "下一个小标题：外接附件"
      );
    }

    position.textContent =
      String(index + 1).padStart(2, "0") + " / " + String(modules.length).padStart(2, "0");
  }

  function updateFlexPager(index) {
    if (flexPrevious) {
      flexPrevious.disabled = index === 0;
    }

    if (flexNext) {
      flexNext.disabled = index === flexPages.length - 1;
    }

    if (flexPosition) {
      flexPosition.textContent =
        String(index + 1).padStart(2, "0") +
        " / " +
        String(flexPages.length).padStart(2, "0");
    }
  }

  function setFlexPage(index, options) {
    options = options || {};
    var nextIndex = Math.max(0, Math.min(flexPages.length - 1, index));
    var changed = nextIndex !== currentFlexPage;
    var direction = nextIndex > currentFlexPage ? "next" : "previous";

    currentFlexPage = nextIndex;

    flexPages.forEach(function (flexPage, pageIndex) {
      flexPage.hidden = pageIndex !== nextIndex;
      flexPage.classList.remove(
        "is-entering-next",
        "is-entering-previous"
      );
    });

    updateFlexPager(currentFlexPage);

    if (changed && options.animate !== false && !reduceMotion.matches) {
      var activePage = flexPages[currentFlexPage];
      void activePage.offsetWidth;
      activePage.classList.add(
        direction === "next" ? "is-entering-next" : "is-entering-previous"
      );
    }

    if (options.announce === false || !changed) {
      return;
    }

    window.clearTimeout(announcementTimer);
    announcement.textContent =
      "背衬柔韧性第 " +
      (currentFlexPage + 1) +
      " 页，共 " +
      flexPages.length +
      " 页：" +
      (currentFlexPage === 0 ? "背衬对比" : "研究案例") +
      "。";
    announcementTimer = window.setTimeout(function () {
      announcement.textContent = "";
    }, 1200);
  }

  function setStage(index, options) {
    options = options || {};
    var nextIndex = Math.max(0, Math.min(modules.length - 1, index));
    var nextModule = modules[nextIndex];
    var changed = nextIndex !== currentIndex;

    currentIndex = nextIndex;

    stages.forEach(function (stage) {
      stage.hidden = stage.dataset.pdStage !== nextModule.key;
    });

    directoryLinks.forEach(function (link) {
      if (link.dataset.pdDirectory === nextModule.key) {
        link.setAttribute("aria-current", "step");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    updatePager(currentIndex);

    if (nextModule.key === "backing-flexibility" && changed) {
      setFlexPage(0, { announce: false, animate: false });
    }

    if (!changed && options.announce !== true) {
      return;
    }

    window.clearTimeout(announcementTimer);
    var moduleName =
      nextModule.label === nextModule.title
        ? nextModule.label
        : nextModule.label + "。" + nextModule.title;
    announcement.textContent =
        "背衬设计第 " +
      (currentIndex + 1) +
      " 部分，共 " +
      modules.length +
      " 部分：" +
      moduleName +
      "。";

    if (options.focus) {
      var heading = headings.find(function (item) {
        return item.closest("[data-pd-stage]").dataset.pdStage === nextModule.key;
      });

      if (heading) {
        window.requestAnimationFrame(function () {
          heading.focus({ preventScroll: true });
          announcementTimer = window.setTimeout(function () {
            announcement.textContent = "";
          }, 1000);
        });
      }
    }
  }

  if (lightbox && lightboxImage && lightboxTitle && lightboxCaption) {
    lightboxTriggers.forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        var triggerImage = trigger.querySelector("img");

        lightboxTrigger = trigger;
        lightboxImage.src = trigger.dataset.pdLightboxSrc;
        lightboxImage.alt = triggerImage ? triggerImage.alt : "";
        lightboxTitle.textContent = trigger.dataset.pdLightboxTitle;
        lightboxCaption.textContent = trigger.dataset.pdLightboxCaption;
        lightbox.showModal();
        lightboxClose.focus();
      });
    });

    lightboxClose.addEventListener("click", function () {
      lightbox.close();
    });

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        lightbox.close();
      }
    });

    lightbox.addEventListener("close", function () {
      if (lightboxTrigger) {
        lightboxTrigger.focus();
      }
    });
  }

  if (flexPrevious) {
    flexPrevious.addEventListener("click", function () {
      setFlexPage(currentFlexPage - 1);
    });
  }

  if (flexNext) {
    flexNext.addEventListener("click", function () {
      setFlexPage(currentFlexPage + 1);
    });
  }

  window.addEventListener("microneedles:view-change", function (event) {
    if (event.detail.viewId !== "patch-design") {
      return;
    }

    setStage(indexFromHash(event.detail.hashId), { focus: true });
  });

  setFlexPage(0, { announce: false, animate: false });
  setStage(indexFromHash(window.location.hash.replace(/^#/, "")), {
    announce: false
  });
})();

(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  root.classList.add("js");

  function getImageContainer(image) {
    return image.closest(".image-frame");
  }

  function markMissingImage(image) {
    var container = getImageContainer(image);
    if (container) {
      container.classList.add("is-missing");
    }
  }

  function attachImageFallback(image) {
    image.addEventListener("error", function () {
      markMissingImage(image);
    });

    image.addEventListener("load", function () {
      var container = getImageContainer(image);
      if (container) {
        container.classList.remove("is-missing");
      }
    });

    if (image.complete && image.naturalWidth === 0) {
      markMissingImage(image);
    }
  }

  document.querySelectorAll(".image-frame img").forEach(attachImageFallback);

  var viewSequence = [
    "oral",
    "transdermal",
    "injection",
    "what-are",
    "crossing-barrier",
    "types",
    "structure",
    "needle-design",
    "patch-design",
    "functional-integration",
    "case-study",
    "references"
  ];
  var prefetchedImages = Object.create(null);
  var prefetchQueue = [];
  var prefetchScheduled = false;

  function collectImageUrls(scope) {
    var urls = [];

    if (!scope) {
      return urls;
    }

    scope.querySelectorAll("img[src]").forEach(function (image) {
      urls.push(image.getAttribute("src"));
    });

    scope.querySelectorAll("a[href$='.webp'], [data-pd-lightbox-src]").forEach(function (item) {
      urls.push(item.getAttribute("href") || item.getAttribute("data-pd-lightbox-src"));
    });

    return urls;
  }

  function warmImage(url) {
    if (!url || (prefetchedImages[url] && prefetchedImages[url] !== "queued")) {
      return;
    }

    prefetchedImages[url] = "loading";
    var image = new Image();
    image.decoding = "async";
    image.addEventListener("load", function () {
      prefetchedImages[url] = "ready";
      if (typeof image.decode === "function") {
        image.decode().catch(function () {});
      }
    }, { once: true });
    image.addEventListener("error", function () {
      prefetchedImages[url] = "failed";
    }, { once: true });
    image.src = url;
  }

  function schedulePrefetch() {
    if (prefetchScheduled || !prefetchQueue.length) {
      return;
    }

    prefetchScheduled = true;
    var run = function (deadline) {
      prefetchScheduled = false;
      var processed = 0;

      while (
        prefetchQueue.length &&
        processed < 3 &&
        (!deadline || deadline.didTimeout || deadline.timeRemaining() > 5)
      ) {
        warmImage(prefetchQueue.shift());
        processed += 1;
      }

      schedulePrefetch();
    };

    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(run, { timeout: 900 });
    } else {
      window.setTimeout(run, 80);
    }
  }

  function prefetchView(viewId) {
    if (!viewId) {
      return;
    }

    var view = document.getElementById(viewId);
    collectImageUrls(view).forEach(function (url) {
      if (url && !prefetchedImages[url]) {
        prefetchedImages[url] = "queued";
        prefetchQueue.push(url);
      }
    });
    schedulePrefetch();
  }

  function prefetchViewNeighborhood(viewId) {
    var index = viewSequence.indexOf(viewId);
    prefetchView(viewId);
    if (index >= 0) {
      prefetchView(viewSequence[index + 1]);
    }
  }

  function visibleViewId() {
    var visibleView = document.querySelector("[data-wiki-view]:not([hidden])");
    return visibleView ? visibleView.id : "";
  }

  window.addEventListener("microneedles:explore", function () {
    prefetchViewNeighborhood("oral");
  });

  window.addEventListener("microneedles:view-change", function (event) {
    prefetchViewNeighborhood(event.detail.viewId);
  });

  document.addEventListener("pointerover", function (event) {
    var link = event.target.closest('a[href^="#"]');
    var target = link ? document.getElementById(link.hash.slice(1)) : null;
    var view = target ? target.closest("[data-wiki-view]") : null;
    if (view) {
      prefetchView(view.id);
    }
  });

  document.addEventListener("focusin", function (event) {
    var link = event.target.closest('a[href^="#"]');
    var target = link ? document.getElementById(link.hash.slice(1)) : null;
    var view = target ? target.closest("[data-wiki-view]") : null;
    if (view) {
      prefetchView(view.id);
    }
  });

  window.addEventListener("load", function () {
    var currentViewId = visibleViewId();
    prefetchViewNeighborhood(currentViewId || "oral");
  }, { once: true });

  var revealItems = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window) || reduceMotion.matches) {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.16,
      rootMargin: "0px 0px -6% 0px"
    });

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  }

  var barrierStage = document.querySelector("[data-barrier-stage]");

  if (barrierStage) {
    var barrierNeedle = barrierStage.querySelector("[data-barrier-needle]");
    var barrierTitle = document.getElementById("barrier-title");
    var barrierDescription = document.getElementById("barrier-description");
    var barrierCopy = barrierStage.closest(".barrier-layout").querySelector(".barrier-copy");
    var barrierStateNav = document.querySelector("[data-barrier-state-nav]");
    var barrierStepBack = document.querySelector("[data-barrier-step-back]");
    var barrierFunctionReset = document.querySelector("[data-barrier-function-reset]");
    var barrierFunctionOptions = document.querySelector("[data-barrier-function-options]");
    var barrierFunctionButtons = Array.prototype.slice.call(
      document.querySelectorAll("[data-barrier-function-choice]")
    );
    var initialDescription = barrierDescription
      ? barrierDescription.textContent.trim().replace(/\s+/g, " ")
      : "";
    var sharedStates = {
      start: {
        title: "理解原理",
        description: initialDescription,
        label: "微针阵列位于皮肤上方。向下拖动即可刺入皮肤。"
      },
      inserted: {
        title: "三种核心功能",
        description:
          "微针穿过角质层后，可以承担不同的任务：将药物送入皮肤、获取组织液样本，或检测皮肤中的生物信号。",
        label: "微针阵列已穿过角质层，可以承担递送、采样或传感功能。"
      }
    };
    var barrierFunctionData = {
      delivery: {
        title: "药物递送",
        description:
          "以实心微针为例，微针刺入皮肤后，会在角质层形成微小通道。拔出微针后，再将药物涂在皮肤表面，使其通过这些通道进入皮肤。"
      },
      sampling: {
        title: "组织采样",
        description:
          "微针贴片保持刺入状态，组织液和小分子从周围组织被引向针尖，再沿微针内部向上移动。贴片本身即采样界面；示意图中未展示独立的收集容器。"
      },
      sensing: {
        title: "现场传感",
        description:
          "微针贴片保持刺入状态，在针体附近检测目标分子。小型抽象读数用来说明分子识别如何表示为信号；它不是实际测量结果。"
      }
    };
    var DEMO_START = "start";
    var DEMO_INSERTED = "inserted";
    var demoState = DEMO_START;
    var activePointer = null;
    var dragProgress = 0;
    var copyTimer = 0;
    var insertionTimer = 0;
    var resizeFrame = 0;
    var isInserting = false;

    function clampProgress(value) {
      return Math.max(0, Math.min(1, value));
    }

    function isFunctionState(stateName) {
      return Object.prototype.hasOwnProperty.call(barrierFunctionData, stateName);
    }

    function setProgress(value) {
      var progress = clampProgress(value);
      var travel = barrierStage.clientHeight * 0.19 * progress;
      barrierStage.style.setProperty("--barrier-progress", String(progress));
      barrierStage.style.setProperty("--barrier-travel", travel.toFixed(2) + "px");
      return progress;
    }

    function updateBarrierCopy(title, description) {
      window.clearTimeout(copyTimer);

      if (
        barrierTitle.textContent.trim() === title &&
        barrierDescription.textContent.trim() === description
      ) {
        barrierCopy.classList.remove("is-changing");
        return;
      }

      var fadeDuration = reduceMotion.matches ? 0 : 180;
      barrierCopy.classList.add("is-changing");

      copyTimer = window.setTimeout(function () {
        barrierTitle.textContent = title;
        barrierDescription.textContent = description;
        window.requestAnimationFrame(function () {
          barrierCopy.classList.remove("is-changing");
        });
      }, fadeDuration);
    }

    function clearFunctionResult() {
      barrierStage.classList.remove(
        "is-result",
        "is-function-delivery",
        "is-function-sampling",
        "is-function-sensing"
      );
    }

    function updateStateNavigation(stateName, isFunction) {
      if (!barrierStateNav) {
        return;
      }

      barrierStateNav.hidden = stateName === DEMO_START;
      if (barrierStepBack) {
        barrierStepBack.hidden = stateName !== DEMO_INSERTED;
      }
      if (barrierFunctionReset) {
        barrierFunctionReset.hidden = !isFunction;
      }
    }

    function updateFunctionOptions(stateName) {
      if (!barrierFunctionOptions) {
        return;
      }

      barrierFunctionOptions.hidden = stateName === DEMO_START;
      barrierFunctionButtons.forEach(function (button) {
        button.setAttribute(
          "aria-pressed",
          String(button.dataset.barrierFunctionChoice === stateName)
        );
      });
    }

    function focusControl(control) {
      if (control) {
        window.requestAnimationFrame(function () {
          control.focus({ preventScroll: true });
        });
      }
    }

    function applyDemoState(stateName, options) {
      options = options || {};
      var nextState = stateName;
      var isFunction = isFunctionState(nextState);
      var sharedState = sharedStates[nextState];
      var functionCopy = isFunction ? barrierFunctionData[nextState] : null;

      if (!isFunction && !sharedState) {
        return;
      }

      window.clearTimeout(insertionTimer);
      isInserting = false;
      demoState = nextState;
      activePointer = null;
      dragProgress = 0;
      barrierNeedle.classList.remove("is-dragging");
      barrierStage.classList.remove(
        "is-engaged",
        "is-inserted",
        "is-functions",
        "is-inserting"
      );
      clearFunctionResult();
      if (options.restartAnimation) {
        void barrierStage.offsetWidth;
      }

      if (nextState === DEMO_START) {
        setProgress(0);
        barrierNeedle.setAttribute("aria-label", sharedState.label);
        updateBarrierCopy(sharedState.title, sharedState.description);
      } else {
        barrierStage.classList.add("is-engaged", "is-inserted", "is-functions");
        setProgress(1);
        barrierNeedle.setAttribute(
          "aria-label",
          isFunction ? sharedStates.inserted.label : sharedState.label
        );

        if (isFunction) {
          barrierStage.classList.add("is-result", "is-function-" + nextState);
          updateBarrierCopy(functionCopy.title, functionCopy.description);
        } else {
          updateBarrierCopy(sharedState.title, sharedState.description);
        }
      }

      updateStateNavigation(nextState, isFunction);
      updateFunctionOptions(nextState);

      if (options.updateHash !== false) {
        if (!document.getElementById("crossing-barrier").hidden) {
          var nextHash =
            nextState === DEMO_START
              ? "crossing-barrier"
              : nextState === DEMO_INSERTED
                ? "functions"
                : nextState;
          history.replaceState(null, "", "#" + nextHash);
        }
      }

      if (options.focus === "needle") {
        focusControl(barrierNeedle);
      } else if (options.focus === "functionOptions") {
        focusControl(barrierFunctionButtons[0] || barrierStepBack);
      } else if (options.focus === "functions") {
        focusControl(barrierStepBack);
      } else if (options.focus === "back" && barrierStepBack) {
        focusControl(barrierStepBack);
      } else if (options.focus === "reset" && barrierFunctionReset) {
        focusControl(barrierFunctionReset);
      }
    }

    function resetFunctionDemo() {
      window.clearTimeout(copyTimer);
      applyDemoState(DEMO_INSERTED, {
        updateHash: true,
        focus: "back"
      });
    }

    function returnToInitialDemo() {
      window.clearTimeout(copyTimer);
      applyDemoState(DEMO_START, {
        updateHash: true,
        focus: "needle",
        restartAnimation: true
      });
    }

    function beginInsertion() {
      if (demoState !== DEMO_START || isInserting) {
        return;
      }

      activePointer = null;
      dragProgress = 0;
      isInserting = true;
      barrierNeedle.classList.remove("is-dragging");
      barrierStage.classList.add("is-inserting", "is-engaged");
      setProgress(1);

      var insertionDuration = reduceMotion.matches ? 0 : 560;
      insertionTimer = window.setTimeout(function () {
        applyDemoState(DEMO_INSERTED, {
          focus: "functionOptions"
        });
      }, insertionDuration);
    }

    function beginInteraction() {
      if (demoState !== DEMO_START || isInserting) {
        return;
      }

      barrierStage.classList.add("is-engaged");
    }

    barrierNeedle.addEventListener("pointerdown", function (event) {
      if (
        demoState !== DEMO_START ||
        isInserting ||
        (event.pointerType === "mouse" && event.button !== 0)
      ) {
        return;
      }

      event.preventDefault();
      barrierNeedle.focus({ preventScroll: true });
      barrierNeedle.setPointerCapture(event.pointerId);
      activePointer = {
        id: event.pointerId,
        startY: event.clientY,
        baseState: demoState,
        progress: 0
      };
      barrierNeedle.classList.add("is-dragging");
      beginInteraction();
    });

    barrierNeedle.addEventListener("pointermove", function (event) {
      if (!activePointer || event.pointerId !== activePointer.id) {
        return;
      }

      event.preventDefault();
      var travel = barrierStage.clientHeight * 0.19;
      var delta = event.clientY - activePointer.startY;
      dragProgress = travel > 0 ? clampProgress(delta / travel) : 0;
      activePointer.progress = dragProgress;
      setProgress(dragProgress);
    });

    function endPointerDrag(event, cancelled) {
      if (!activePointer || event.pointerId !== activePointer.id) {
        return;
      }

      var pointerState = activePointer.baseState;
      var progress = cancelled ? 0 : activePointer.progress;
      activePointer = null;
      barrierNeedle.classList.remove("is-dragging");

      if (barrierNeedle.hasPointerCapture(event.pointerId)) {
        barrierNeedle.releasePointerCapture(event.pointerId);
      }

      if (pointerState === DEMO_START && progress >= 0.3) {
        applyDemoState(DEMO_INSERTED, {
          updateHash: false,
          focus: "functionOptions"
        });
      } else {
        applyDemoState(DEMO_START, {
          updateHash: false,
          focus: "none"
        });
      }
    }

    barrierNeedle.addEventListener("pointerup", function (event) {
      endPointerDrag(event, false);
    });
    barrierNeedle.addEventListener("pointercancel", function (event) {
      endPointerDrag(event, true);
    });

    barrierNeedle.addEventListener("click", function (event) {
      if (event.detail !== 0) {
        return;
      }

      if (demoState === DEMO_START) {
        beginInsertion();
      }
    });

    barrierNeedle.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown") {
        event.preventDefault();

        if (demoState === DEMO_START) {
          beginInsertion();
        }
        return;
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();
        return;
      }

      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        if (demoState === DEMO_START) {
          beginInsertion();
        }
        return;
      }

      if (event.key === "Escape" && demoState !== DEMO_START) {
        event.preventDefault();
        if (isFunctionState(demoState)) {
          resetFunctionDemo();
        } else {
          returnToInitialDemo();
        }
      }
    });

    if (barrierStepBack) {
      barrierStepBack.addEventListener("click", returnToInitialDemo);
    }

    if (barrierFunctionReset) {
      barrierFunctionReset.addEventListener("click", resetFunctionDemo);
    }

    barrierFunctionButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        applyDemoState(button.dataset.barrierFunctionChoice, {
          updateHash: true,
          focus: "reset"
        });
      });
    });

    function applyBarrierHash(hash) {
      if (isFunctionState(hash)) {
        applyDemoState(hash, {
          updateHash: false,
          focus: "none"
        });
      } else if (hash === "crossing-barrier") {
        applyDemoState(DEMO_START, {
          updateHash: false,
          focus: "none"
        });
      } else if (hash === "functions") {
        applyDemoState(DEMO_INSERTED, {
          updateHash: false,
          focus: "none"
        });
      }
    }

    window.addEventListener("microneedles:view-change", function (event) {
      if (event.detail.viewId === "crossing-barrier") {
        applyBarrierHash(event.detail.hashId);
      }
    });

    applyBarrierHash(window.location.hash.replace(/^#/, ""));

    function syncBarrierPosition() {
      if (demoState !== DEMO_START || isInserting) {
        setProgress(1);
      } else {
        setProgress(0);
      }
    }

    window.addEventListener("resize", function () {
      window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(syncBarrierPosition);
    });
  }

  var typesPage = document.querySelector(".types-page");

  if (typesPage) {
    var typesScene = typesPage.querySelector("[data-types-carousel]");
    var typesTrack = typesPage.querySelector("[data-types-track]");
    var typesPanels = Array.prototype.slice.call(typesPage.querySelectorAll("[data-type-panel]"));
    var typesToggle = typesPage.querySelector("[data-types-toggle]");
    var typesDetail = typesPage.querySelector("[data-types-detail]");
    var typesIndex = typesPage.querySelector("[data-types-index]");
    var typesTitle = typesPage.querySelector("[data-types-title]");
    var typesStructure = typesPage.querySelector("[data-types-structure]");
    var typesDescription = typesPage.querySelector("[data-types-description]");
    var typesLimitation = typesPage.querySelector("[data-types-limitation]");
    var typesPrevious = typesPage.querySelector("[data-types-previous]");
    var typesNext = typesPage.querySelector("[data-types-next]");
    var TYPES_REST_ANGLE = -8;
    var types = [
      {
        title: "实心微针",
        structure: "针体为实心结构",
        description:
          "微针先在皮肤上形成微小通道；随后拔出微针，再通过涂抹等方式让药物经这些通道进入皮肤。",
        limitation: "递送依赖微针拔出后形成的通道，还需要另外施用药物制剂。"
      },
      {
        title: "涂层微针",
        structure: "针体表面带有治疗性涂层",
        description:
          "药物预先附着在针体表面；插入皮肤后，涂层中的药物释放到局部组织。",
        limitation: "可携带的药物量受涂层容量限制。"
      },
      {
        title: "可溶微针",
        structure: "药物分散在可溶解的针体基质中",
        description:
          "针体由可溶解材料构成；插入皮肤后，针体逐渐溶解并释放其中所载药物。",
        limitation: "需要谨慎平衡药物稳定性与材料强度。"
      },
      {
        title: "中空微针",
        structure: "针体内部具有贯穿的通道",
        description:
          "针体内部具有通道；液体制剂可以通过内部通道进入皮肤。",
        limitation: "针内通道较细，容易发生堵塞，对制造精度和使用过程都有一定要求。"
      }
    ];
    var activeType = 0;
    var currentAngle = TYPES_REST_ANGLE;
    var typePointer = null;
    var detailTimer = 0;
    var isExpanded = false;

    function normalizedModulo(value, length) {
      return ((value % length) + length) % length;
    }

    function nearestEquivalent(target, reference) {
      return target + Math.round((reference - target) / 360) * 360;
    }

    function setTypesAngle(angle, animate) {
      currentAngle = angle;
      if (!animate) {
        typesTrack.style.transition = "none";
      } else {
        typesTrack.style.transition = "";
      }
      typesTrack.style.setProperty("--types-yaw", angle + "deg");
      if (!animate) {
        typesTrack.getBoundingClientRect();
        window.requestAnimationFrame(function () {
          typesTrack.style.transition = "";
        });
      }
    }

    function updateTypesDetail(index) {
      var item = types[index];
      if (!item) {
        return;
      }

      activeType = index;
      typesPanels.forEach(function (panel, panelIndex) {
        panel.classList.toggle("is-current", panelIndex === index);
      });
      typesScene.setAttribute(
        "aria-label",
        "四种微针类型展示面板。当前面板：" + item.title + "。"
      );

      window.clearTimeout(detailTimer);
      var fadeDuration = reduceMotion.matches ? 0 : 150;
      typesDetail.classList.add("is-changing");
      detailTimer = window.setTimeout(function () {
        typesIndex.textContent = String(index + 1).padStart(2, "0") + " / 04";
        typesTitle.textContent = item.title;
        typesStructure.textContent = item.structure;
        typesDescription.textContent = item.description;
        typesLimitation.textContent = item.limitation;
        window.requestAnimationFrame(function () {
          typesDetail.classList.remove("is-changing");
        });
      }, fadeDuration);
    }

    function rotateToAdjacent(direction) {
      if (isExpanded) {
        return;
      }

      activeType = normalizedModulo(activeType + direction, types.length);
      updateTypesDetail(activeType);
      var baseTarget = TYPES_REST_ANGLE - activeType * 90;
      setTypesAngle(
        nearestEquivalent(baseTarget, currentAngle),
        !reduceMotion.matches
      );
    }

    function snapTypesDrag() {
      var baseTarget = TYPES_REST_ANGLE - activeType * 90;
      setTypesAngle(
        nearestEquivalent(baseTarget, currentAngle),
        !reduceMotion.matches
      );
    }

    function setExpanded(nextExpanded) {
      isExpanded = nextExpanded;
      typesPage.classList.toggle("is-expanded", isExpanded);
      typesToggle.setAttribute("aria-pressed", String(isExpanded));
      typesToggle.textContent = isExpanded ? "收起" : "展开比较";
      typesPrevious.disabled = isExpanded;
      typesNext.disabled = isExpanded;
      typesScene.setAttribute(
        "aria-label",
        isExpanded
          ? "四种微针类型面板并排展示，便于比较。"
          : "四种微针类型展示面板。当前面板：" + types[activeType].title + "。"
      );
    }

    typesScene.addEventListener("pointerdown", function (event) {
      if (isExpanded || (event.pointerType === "mouse" && event.button !== 0)) {
        return;
      }

      typesScene.setPointerCapture(event.pointerId);
      typePointer = {
        id: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        startAngle: currentAngle,
        horizontal: false
      };
      typesTrack.style.transition = "none";
    });

    typesScene.addEventListener("pointermove", function (event) {
      if (!typePointer || event.pointerId !== typePointer.id) {
        return;
      }

      var deltaX = event.clientX - typePointer.startX;
      var deltaY = event.clientY - typePointer.startY;
      if (!typePointer.horizontal && Math.abs(deltaX) > 8 && Math.abs(deltaX) > Math.abs(deltaY)) {
        typePointer.horizontal = true;
        typesScene.classList.add("is-dragging");
      }

      if (!typePointer.horizontal) {
        return;
      }

      event.preventDefault();
      setTypesAngle(typePointer.startAngle + deltaX * 0.38, false);
    });

    function endTypesDrag(event, cancelled) {
      if (!typePointer || event.pointerId !== typePointer.id) {
        return;
      }

      var wasHorizontal = typePointer.horizontal;
      var deltaX = event.clientX - typePointer.startX;
      typePointer = null;
      typesScene.classList.remove("is-dragging");
      typesTrack.style.transition = "";

      if (typesScene.hasPointerCapture(event.pointerId)) {
        typesScene.releasePointerCapture(event.pointerId);
      }

      if (!cancelled && wasHorizontal && Math.abs(deltaX) >= 36) {
        activeType = normalizedModulo(activeType + (deltaX < 0 ? 1 : -1), types.length);
        updateTypesDetail(activeType);
        var baseTarget = TYPES_REST_ANGLE - activeType * 90;
        setTypesAngle(
          nearestEquivalent(baseTarget, currentAngle),
          !reduceMotion.matches
        );
      } else {
        snapTypesDrag();
      }
    }

    typesScene.addEventListener("pointerup", function (event) {
      endTypesDrag(event, false);
    });
    typesScene.addEventListener("pointercancel", function (event) {
      endTypesDrag(event, true);
    });

    typesScene.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        rotateToAdjacent(1);
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        rotateToAdjacent(-1);
        return;
      }

      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setExpanded(!isExpanded);
        return;
      }

      if (event.key === "Escape" && isExpanded) {
        event.preventDefault();
        setExpanded(false);
      }
    });

    typesToggle.addEventListener("click", function () {
      setExpanded(!isExpanded);
    });

    typesPrevious.addEventListener("click", function () {
      rotateToAdjacent(-1);
    });

    typesNext.addEventListener("click", function () {
      rotateToAdjacent(1);
    });

    var typeHashIndexes = {
      solid: 0,
      coated: 1,
      dissolving: 2,
      hollow: 3
    };

    function applyTypesHash(hash) {
      var nextIndex = Object.prototype.hasOwnProperty.call(typeHashIndexes, hash)
        ? typeHashIndexes[hash]
        : 0;
      if (isExpanded) {
        setExpanded(false);
      }
      activeType = nextIndex;
      updateTypesDetail(activeType);
      setTypesAngle(TYPES_REST_ANGLE - activeType * 90, false);
    }

    window.addEventListener("microneedles:view-change", function (event) {
      if (event.detail.viewId === "types") {
        applyTypesHash(event.detail.hashId);
      }
    });

    setTypesAngle(TYPES_REST_ANGLE, false);
    updateTypesDetail(0);
    applyTypesHash(window.location.hash.replace(/^#/, ""));
  }

  var structureExplorer = document.querySelector("[data-structure-explorer]");

  if (!structureExplorer) {
    return;
  }

  var parts = {
    tip: {
      title: "针尖",
      summary: "针尖负责刺入皮肤表层。",
      description: "它需要足够细以减少阻力，同时保持强度。",
      scale: 1.64,
      originX: "52.5%",
      originY: "13%"
    },
    base: {
      title: "针根",
      summary: "针根连接针尖与背衬。",
      description: "它把刺入时的力量传递到背衬。",
      scale: 1.62,
      originX: "52%",
      originY: "65%"
    },
    backing: {
      title: "背衬",
      summary: "背衬支撑整片微针阵列。",
      description: "它的柔韧性会影响贴片在弯曲皮肤上的接触。",
      scale: 1.5,
      originX: "30%",
      originY: "86%"
    }
  };

  var structureWindow = document.getElementById("structure-full-window");
  var title = document.getElementById("structure-title");
  var summary = document.getElementById("structure-summary");
  var description = document.getElementById("structure-description");
  var caption = structureExplorer.querySelector(".structure-caption");
  var buttons = Array.prototype.slice.call(structureExplorer.querySelectorAll("[data-structure-part]"));

  function updatePart(button) {
    var part = parts[button.dataset.structurePart];
    if (!part) {
      return;
    }

    if (structureWindow) {
      structureWindow.style.setProperty("--structure-scale", String(part.scale));
      structureWindow.style.setProperty("--structure-origin-x", part.originX);
      structureWindow.style.setProperty("--structure-origin-y", part.originY);
    }
    if (title) {
      title.textContent = part.title;
    }
    if (summary) {
      summary.textContent = part.summary;
    }
    if (description) {
      description.textContent = part.description;
    }
    if (caption) {
      caption.classList.remove("is-changing");
      void caption.offsetWidth;
      caption.classList.add("is-changing");
    }
  }

  function showPart(button) {
    buttons.forEach(function (item) {
      var active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    updatePart(button);
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      showPart(button);
    });
  });
})();

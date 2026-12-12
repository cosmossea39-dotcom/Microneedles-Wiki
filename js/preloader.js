(function () {
  "use strict";

  var root = document.documentElement;
  var preloader = document.getElementById("preloader");
  var main = document.getElementById("main-content");

  if (!preloader) {
    root.classList.remove("is-preloading");
    if (main) {
      main.inert = false;
    }
    return;
  }

  var initialNavigationType = root.dataset.navigationType || "navigate";
  var percentage = preloader.querySelector("[data-preloader-percentage]");
  var progressBar = preloader.querySelector("[data-preloader-progress]");
  var progressTip = preloader.querySelector("[data-preloader-tip]");
  var progressMeter = preloader.querySelector("[data-preloader-meter]");
  var statusText = preloader.querySelector("[data-preloader-status]");
  var announcement = preloader.querySelector("[data-preloader-announcement]");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var resourceAbort = new AbortController();
  var totalTasks = 0;
  var settledTasks = 0;
  var completedWeight = 0;
  var totalWeight = 0;
  var targetProgress = 0;
  var displayedProgress = 0;
  var lastRenderedGeometry = -1;
  var resourcesSettled = false;
  var hadResourceFailure = false;
  var timedOut = false;
  var startedAt = performance.now();
  var completionReachedAt = 0;
  var timeoutReachedAt = 0;
  var lastFrame = startedAt;
  var lastMetric = -1;
  var lastAnnouncement = 0;
  var exiting = false;
  var exitTimer = 0;
  var hardTimeout = 0;
  var frameRequest = 0;
  var MINIMUM_VISIBLE_MS = reduceMotion.matches ? 350 : 1500;
  var COMPLETION_HOLD_MS = reduceMotion.matches ? 40 : 220;
  var TIMEOUT_HOLD_MS = reduceMotion.matches ? 40 : 420;
  var HARD_TIMEOUT_MS = 6500;
  var PROGRESS_CENTER_X = 250;
  var PROGRESS_CENTER_Y = 252;
  var PROGRESS_RADIUS = 220;
  var PROGRESS_START_Y = PROGRESS_CENTER_Y - PROGRESS_RADIUS;

  function revealRestoredPage() {
    window.clearTimeout(exitTimer);
    window.clearTimeout(hardTimeout);
    window.cancelAnimationFrame(frameRequest);
    resourceAbort.abort();

    root.classList.remove("is-preloading", "is-preloader-leaving");
    root.classList.add("is-preloader-complete");
    preloader.hidden = true;
    preloader.classList.remove("is-active", "is-leaving", "is-timeout");
    preloader.setAttribute("aria-busy", "false");
    document.body.removeAttribute("aria-busy");

    if (main) {
      main.inert = false;
    }
  }

  window.addEventListener("pageshow", function (event) {
    if (event.persisted) {
      revealRestoredPage();
    }
  });

  if (initialNavigationType === "back_forward") {
    revealRestoredPage();
    return;
  }

  preloader.setAttribute("aria-busy", "true");
  document.body.setAttribute("aria-busy", "true");

  if (main) {
    main.inert = true;
  }

  window.requestAnimationFrame(function () {
    preloader.classList.add("is-active");
  });

  function settleTask(weight, succeeded) {
    completedWeight += weight;
    settledTasks += 1;
    hadResourceFailure = hadResourceFailure || !succeeded;
    updateTargetProgress();
  }

  function trackTask(task, weight) {
    totalTasks += 1;
    totalWeight += weight;

    Promise.resolve(task)
      .then(
        function (succeeded) {
          settleTask(weight, succeeded !== false);
        },
        function () {
          settleTask(weight, false);
        }
      );
  }

  function updateTargetProgress() {
    if (totalTasks === 0 || settledTasks === totalTasks) {
      resourcesSettled = true;
      targetProgress = 100;
      return;
    }

    var resourceProgress = totalWeight > 0 ? completedWeight / totalWeight : 0;

    // Only reserve the top one percent while work is still outstanding.
    targetProgress = Math.max(targetProgress, Math.min(99, resourceProgress * 100));
  }

  function addOneTimeEvent(target, eventName, promiseResolve) {
    target.addEventListener(
      eventName,
      function (event) {
        promiseResolve(event);
      },
      { once: true, signal: resourceAbort.signal }
    );
  }

  function waitForStylesheet(link) {
    if (link.sheet) {
      return Promise.resolve(true);
    }

    return new Promise(function (resolve) {
      addOneTimeEvent(link, "load", function () {
        resolve(true);
      });
      addOneTimeEvent(link, "error", function () {
        resolve(false);
      });
    });
  }

  function waitForImage(image) {
    function decodeLoadedImage() {
      if (typeof image.decode !== "function") {
        return Promise.resolve(image.naturalWidth > 0);
      }

      return image.decode().then(
        function () {
          return image.naturalWidth > 0;
        },
        function () {
          return false;
        }
      );
    }

    if (image.complete) {
      return image.naturalWidth > 0 ? decodeLoadedImage() : Promise.resolve(false);
    }

    return new Promise(function (resolve) {
      function finish(event) {
        if (event.type === "error" || image.naturalWidth === 0) {
          resolve(false);
          return;
        }

        decodeLoadedImage().then(resolve);
      }

      addOneTimeEvent(image, "load", finish);
      addOneTimeEvent(image, "error", finish);
    });
  }

  // Deferred stylesheets, cover imagery, and navigation chrome gate the cover.
  // Illustrations for later wiki views remain lazy and do not delay entry.
  document.querySelectorAll('link[rel~="stylesheet"]').forEach(function (link) {
    trackTask(waitForStylesheet(link), 1);
  });

  document.querySelectorAll(".cover img, [data-site-nav] img").forEach(function (image) {
    trackTask(waitForImage(image), 5);
  });

  if (document.fonts && document.fonts.ready) {
    trackTask(document.fonts.ready.then(function () {
      return true;
    }), 1.5);
  }

  function setStatus(progress) {
    if (!statusText) {
      return;
    }

    if (timedOut && !resourcesSettled) {
      statusText.textContent = "继续显示已加载的内容";
    } else if (resourcesSettled && hadResourceFailure) {
      statusText.textContent = "已加载可用内容";
    } else if (progress >= 100) {
      statusText.textContent = "开始探索";
    } else if (progress >= 66) {
      statusText.textContent = "正在整理内容";
    } else if (progress >= 33) {
      statusText.textContent = "正在加载示意图";
    } else {
      statusText.textContent = "正在绘制知识轨迹";
    }
  }

  function getArcEndpoint(progress) {
    var angle = (-90 + progress * 3.6) * (Math.PI / 180);
    return {
      x: PROGRESS_CENTER_X + PROGRESS_RADIUS * Math.cos(angle),
      y: PROGRESS_CENTER_Y + PROGRESS_RADIUS * Math.sin(angle)
    };
  }

  function getArcPath(progress) {
    if (progress <= 0.01) {
      return "";
    }

    var endpoint = getArcEndpoint(progress);

    if (progress >= 99.99) {
      return (
        "M " + PROGRESS_CENTER_X + " " + PROGRESS_START_Y +
        " A " + PROGRESS_RADIUS + " " + PROGRESS_RADIUS + " 0 1 1 " +
        PROGRESS_CENTER_X + " " + (PROGRESS_CENTER_Y + PROGRESS_RADIUS) +
        " A " + PROGRESS_RADIUS + " " + PROGRESS_RADIUS + " 0 1 1 " +
        PROGRESS_CENTER_X + " " + PROGRESS_START_Y
      );
    }

    return (
      "M " + PROGRESS_CENTER_X + " " + PROGRESS_START_Y +
      " A " + PROGRESS_RADIUS + " " + PROGRESS_RADIUS +
      " 0 " + (progress > 50 ? 1 : 0) + " 1 " +
      endpoint.x.toFixed(2) + " " + endpoint.y.toFixed(2)
    );
  }

  function renderGeometry(progress) {
    if (Math.abs(progress - lastRenderedGeometry) < 0.01) {
      return;
    }

    lastRenderedGeometry = progress;
    var endpoint = getArcEndpoint(progress);

    if (progressBar) {
      progressBar.setAttribute("d", getArcPath(progress));
    }

    if (progressTip) {
      progressTip.setAttribute("cx", endpoint.x.toFixed(2));
      progressTip.setAttribute("cy", endpoint.y.toFixed(2));
      progressTip.style.opacity = progress > 0.8 ? "1" : "0";
    }
  }

  function renderProgress(now) {
    if (exiting) {
      return;
    }

    var elapsed = Math.min(64, Math.max(0, now - lastFrame));
    lastFrame = now;
    var minimumElapsed = now - startedAt >= MINIMUM_VISIBLE_MS;

    if (resourcesSettled && !timedOut) {
      targetProgress = 100;
    }

    if (reduceMotion.matches) {
      displayedProgress = targetProgress;
    } else {
      var smoothing = 1 - Math.exp(-elapsed / 190);
      var nextProgress = displayedProgress + (targetProgress - displayedProgress) * smoothing;
      displayedProgress = Math.max(displayedProgress, nextProgress);

      if (targetProgress - displayedProgress < 0.08) {
        displayedProgress = targetProgress;
      }
    }

    var roundedProgress = Math.round(displayedProgress);
    renderGeometry(displayedProgress);

    if (roundedProgress !== lastMetric) {
      lastMetric = roundedProgress;

      if (percentage) {
        percentage.textContent = String(roundedProgress).padStart(2, "0");
      }

      if (progressMeter) {
        progressMeter.setAttribute("aria-valuenow", String(roundedProgress));
        progressMeter.setAttribute("aria-valuetext", "已加载 " + roundedProgress + "%");
      }

      setStatus(roundedProgress);
    }

    if (announcement && roundedProgress >= 50 && lastAnnouncement < 50) {
      announcement.textContent = "关键页面资源至少已加载一半。";
      lastAnnouncement = 50;
    }

    if (
      resourcesSettled &&
      displayedProgress >= 99.96 &&
      completionReachedAt === 0
    ) {
      completionReachedAt = now;
      announcement.textContent = hadResourceFailure
        ? "加载完成，但有部分资源暂时不可用。"
        : "交互式科学网站已准备好。";
      lastAnnouncement = 100;
    }

    var holdElapsed =
      completionReachedAt > 0 &&
      now - completionReachedAt >= COMPLETION_HOLD_MS;

    if (resourcesSettled && minimumElapsed && holdElapsed) {
      beginExit();
      return;
    }

    if (timedOut && now - timeoutReachedAt >= TIMEOUT_HOLD_MS) {
      beginExit();
      return;
    }

    frameRequest = window.requestAnimationFrame(renderProgress);
  }

  function handleHardTimeout() {
    if (exiting || resourcesSettled) {
      return;
    }

    timedOut = true;
    timeoutReachedAt = performance.now();
    targetProgress = Math.max(displayedProgress, targetProgress);
    preloader.classList.add("is-timeout");

    if (statusText) {
      statusText.textContent = "继续显示已加载的内容";
    }

    if (announcement) {
      announcement.textContent =
        "加载时间较长，现继续显示已经可用的内容。";
    }
  }

  function beginExit() {
    if (exiting) {
      return;
    }

    exiting = true;
    window.cancelAnimationFrame(frameRequest);
    window.clearTimeout(hardTimeout);
    resourceAbort.abort();

    var completedSuccessfully = resourcesSettled && !hadResourceFailure;

    if (completedSuccessfully) {
      displayedProgress = 100;
      renderGeometry(100);

      if (percentage) {
        percentage.textContent = "100";
      }

      if (progressMeter) {
        progressMeter.setAttribute("aria-valuenow", "100");
        progressMeter.setAttribute("aria-valuetext", "已加载 100%");
      }
    } else if (progressMeter) {
      var finalProgress = Math.round(displayedProgress);
      progressMeter.setAttribute(
        "aria-valuetext",
        timedOut
          ? "超时前已加载 " + finalProgress + "%"
          : "已加载 " + finalProgress + "%；部分资源不可用"
      );
    }

    setStatus(Math.round(displayedProgress));
    preloader.classList.add("is-leaving");
    root.classList.add("is-preloader-leaving");

    exitTimer = window.setTimeout(function () {
      root.classList.remove("is-preloading", "is-preloader-leaving");
      root.classList.add("is-preloader-complete");
      preloader.hidden = true;
      preloader.setAttribute("aria-busy", "false");
      document.body.removeAttribute("aria-busy");

      if (main) {
        main.inert = false;
      }
    }, reduceMotion.matches ? 30 : 760);
  }

  hardTimeout = window.setTimeout(handleHardTimeout, HARD_TIMEOUT_MS);

  updateTargetProgress();
  frameRequest = window.requestAnimationFrame(function (now) {
    lastFrame = now;
    renderProgress(now);
  });
})();

(function ensureReferencesEnhancements() {
  if (!document.getElementById("references")) {
    return;
  }

  if (!document.querySelector('link[data-references-final]')) {
    var stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = "css/references-final.css";
    stylesheet.dataset.referencesFinal = "";
    document.head.appendChild(stylesheet);
  }

  if (!document.querySelector('script[data-references-content]')) {
    var contentScript = document.createElement("script");
    contentScript.src = "js/references-content.js";
    contentScript.async = false;
    contentScript.dataset.referencesContent = "";
    document.head.appendChild(contentScript);
  }
})();

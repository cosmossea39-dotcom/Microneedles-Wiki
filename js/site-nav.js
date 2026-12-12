(function () {
  "use strict";

  var nav = document.querySelector("[data-site-nav]");
  var trigger = nav ? nav.querySelector("[data-contents-trigger]") : null;
  var menu = nav ? nav.querySelector("[data-contents-menu]") : null;
  var groups = nav ? Array.prototype.slice.call(nav.querySelectorAll("[data-contents-group]")) : [];

  var transition = document.createElement("div");
  transition.className = "page-transition";
  transition.setAttribute("aria-hidden", "true");
  document.body.appendChild(transition);

  window.requestAnimationFrame(function () {
    window.requestAnimationFrame(function () {
      transition.classList.add("is-ready");
    });
  });

  function setGroupOpen(group, open) {
    var toggle = group.querySelector("[data-submenu-toggle]");
    group.classList.toggle("is-open", open);
    if (toggle) {
      toggle.setAttribute("aria-expanded", String(open));
    }
  }

  function closeAllGroups() {
    groups.forEach(function (group) {
      setGroupOpen(group, false);
    });
  }

  function setMenuOpen(open) {
    if (!trigger || !menu) {
      return;
    }

    trigger.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;

    if (!open) {
      closeAllGroups();
      if (searchResults) {
        searchResults.hidden = true;
      }
      if (searchInput) {
        searchInput.setAttribute("aria-expanded", "false");
      }
    }
  }

  if (trigger && menu) {
    trigger.addEventListener("click", function () {
      var willOpen = trigger.getAttribute("aria-expanded") !== "true";
      setMenuOpen(willOpen);
    });

    nav.querySelectorAll("[data-submenu-toggle]").forEach(function (toggle) {
      toggle.addEventListener("click", function () {
        var group = toggle.closest("[data-contents-group]");
        if (group) {
          setGroupOpen(group, !group.classList.contains("is-open"));
        }
      });
    });
    document.addEventListener("click", function (event) {
      if (!nav.contains(event.target)) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape" || trigger.getAttribute("aria-expanded") !== "true") {
        return;
      }

      event.preventDefault();
      setMenuOpen(false);
      trigger.focus();
    });

    menu.querySelectorAll("a[href]").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    window.addEventListener("hashchange", function () {
      setMenuOpen(false);
    });
    window.addEventListener("microneedles:view-change", function () {
      setMenuOpen(false);
    });
    window.addEventListener("pageshow", function () {
      setMenuOpen(false);
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        setMenuOpen(false);
      }
    });

    setMenuOpen(false);
  }

  var searchInput = nav ? nav.querySelector(".contents-search__input") : null;
  var searchResults = nav ? nav.querySelector(".contents-search__results") : null;
  var searchStatus = nav ? nav.querySelector(".contents-search__status") : null;
  var searchViews = Array.prototype.slice.call(document.querySelectorAll("[data-wiki-view]"));

  function normalizeSearchText(value) {
    return value
      .toLocaleLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  var searchIndex = searchViews.map(function (view) {
    var title = view.dataset.searchTitle || view.querySelector("h1, h2")?.textContent || view.id;
    var text = Array.prototype.slice.call(view.querySelectorAll("h1, h2, h3, p, dt, dd"))
      .map(function (node) {
        return node.textContent;
      })
      .join(" ");

    return {
      id: view.id,
      title: title,
      titleText: normalizeSearchText(title),
      bodyText: normalizeSearchText(text),
      chapter: view.dataset.searchChapter || "认识微针"
    };
  });

  var referenceSearchEntry = searchIndex.find(function (entry) {
    return entry.id === "references";
  });

  if (referenceSearchEntry) {
    referenceSearchEntry.title = "参考文献";
    referenceSearchEntry.titleText = normalizeSearchText(
      "参考文献 References"
    );
    referenceSearchEntry.bodyText = normalizeSearchText(
      "科学文献 图片来源 DOI 论文引用"
    );
    referenceSearchEntry.chapter = "参考文献";
  }

  function setSearchVisible(visible) {
    if (!searchInput || !searchResults || !searchStatus) {
      return;
    }

    searchResults.hidden = !visible;
    searchInput.setAttribute("aria-expanded", String(visible));
    searchStatus.hidden = visible || searchInput.value.trim() === "";
  }

  function runSearch() {
    if (!searchInput || !searchResults || !searchStatus) {
      return;
    }

    var query = normalizeSearchText(searchInput.value);
    searchResults.replaceChildren();

    if (!query) {
      searchStatus.hidden = true;
      setSearchVisible(false);
      return;
    }

    var tokens = query.split(" ");
    var matches = searchIndex
      .map(function (entry) {
        var allText = entry.titleText + " " + entry.bodyText;
        var matchesQuery = tokens.every(function (token) {
          return allText.includes(token);
        });

        if (!matchesQuery) {
          return null;
        }

        return {
          entry: entry,
          score: entry.titleText.includes(query) ? 0 : 1
        };
      })
      .filter(Boolean)
      .sort(function (a, b) {
        return a.score - b.score;
      })
      .slice(0, 6);

    matches.forEach(function (match) {
      var item = document.createElement("li");
      var link = document.createElement("a");
      var title = document.createElement("strong");
      var context = document.createElement("span");

      link.href = "#" + match.entry.id;
      title.textContent = match.entry.title;
      context.textContent = match.entry.chapter;
      link.append(title, context);
      item.appendChild(link);
      searchResults.appendChild(item);

      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    searchStatus.textContent = "没有找到相关页面。";
    searchStatus.hidden = matches.length > 0;
    setSearchVisible(matches.length > 0);
  }

  if (searchInput && searchResults && searchStatus) {
    searchInput.addEventListener("input", runSearch);
    searchInput.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown" && !searchResults.hidden) {
        var firstResult = searchResults.querySelector("a");
        if (firstResult) {
          event.preventDefault();
          firstResult.focus();
        }
      }
    });

    searchResults.addEventListener("keydown", function (event) {
      var link = event.target.closest("a");
      if (!link) {
        return;
      }

      if (event.key === "ArrowUp" && link === searchResults.querySelector("a")) {
        event.preventDefault();
        searchInput.focus();
      }
    });
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest("a[href]");
    if (!link || event.defaultPrevented || event.button !== 0) {
      return;
    }

    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    if (link.target || link.hasAttribute("download")) {
      return;
    }

    var destination = new URL(link.href, window.location.href);
    var current = new URL(window.location.href);

    if (destination.protocol !== current.protocol) {
      return;
    }

    if (destination.pathname === current.pathname && destination.hash) {
      setMenuOpen(false);
      return;
    }

    event.preventDefault();
    setMenuOpen(false);
    transition.classList.add("is-leaving");

    window.setTimeout(function () {
      window.location.href = destination.href;
    }, 300);
  });
})();

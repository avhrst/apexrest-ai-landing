(() => {
  const menuToggle = document.getElementById("menu-toggle");
  const navigation = document.getElementById("site-nav");
  const isUkrainian = document.documentElement.lang === "uk";
  const messages = isUkrainian ? {
    copy: "Скопіювати",
    copied: "Скопійовано",
    manualCopy: "Текст виділено. Щоб скопіювати, натисніть Ctrl+C або ⌘C.",
    openNavigation: "Відкрити навігацію",
    closeNavigation: "Закрити навігацію",
    awaitingApproval: (id) => `У демонстраційному прикладі ${id} перевірки завершено. Імпорт можливий лише в межах вашого дозволу. Реальні дії не виконуються.`,
  } : {
    copy: "Copy",
    copied: "Copied",
    manualCopy: "Text selected. Press Ctrl+C or ⌘C to copy.",
    openNavigation: "Open navigation",
    closeNavigation: "Close navigation",
    awaitingApproval: (id) => `In example ${id}, checks are complete. Import stays within your authorization. No live actions are performed.`,
  };

  const setMenuState = (open) => {
    if (!menuToggle || !navigation) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? messages.closeNavigation : messages.openNavigation);
    navigation.classList.toggle("is-open", open);
  };

  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      const opening = menuToggle.getAttribute("aria-expanded") !== "true";
      setMenuState(opening);
      if (opening) {
        window.requestAnimationFrame(() => navigation.querySelector("a")?.focus());
      }
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuState(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenuState(false);
        menuToggle.focus();
      }
    });

    const header = document.querySelector(".site-header");
    for (const event of ["pointerdown", "focusin"]) {
      document.addEventListener(event, ({ target }) => {
        if (navigation.classList.contains("is-open") && !header.contains(target)) setMenuState(false);
      });
    }
    matchMedia("(max-width: 1010px)").addEventListener("change", () => setMenuState(false));
  }

  const scenarios = {
    change: {
      id: "APX–01",
      prompt: isUkrainian
        ? "Додайте звіт про статуси замовлень із фільтром за датою до мого тестового застосунку."
        : "Add an order status report with a date filter to my existing test application.",
      artifact: "order-status.apx"
    },
    create: {
      id: "APX–02",
      prompt: isUkrainian
        ? "Створіть клієнтську CRM із пошуком, формою редагування та дашбордом у моєму dev-середовищі."
        : "Create a customer CRM with search, an edit form and a dashboard in my development environment.",
      artifact: "customer-crm.apx"
    },
    repair: {
      id: "APX–03",
      prompt: isUkrainian
        ? "Виправте фільтр дашборду: він має оновлювати потрібні регіони. Перевірте взаємодію в тестовому застосунку."
        : "Fix the dashboard filter so it refreshes the affected regions. Verify the interaction in the test app.",
      artifact: "dashboard-filters.apx"
    }
  };

  const scenarioButtons = Array.from(document.querySelectorAll(".scenario-button"));
  const missionId = document.getElementById("mission-id");
  const missionPrompt = document.getElementById("mission-prompt");
  const artifactName = document.getElementById("artifact-name");
  const missionStatus = document.getElementById("mission-status");
  const gates = Array.from(document.querySelectorAll(".gate"));
  const finishGateSequence = (scenarioKey) => {
    gates.slice(0, -1).forEach((gate) => gate.classList.add("is-complete"));
    const finalGate = gates.at(-1);
    if (finalGate) finalGate.classList.add("is-hold");
    if (missionStatus) {
      missionStatus.textContent = messages.awaitingApproval(scenarios[scenarioKey].id);
    }
  };

  const selectScenario = (scenarioKey) => {
    const scenario = scenarios[scenarioKey];
    if (!scenario) return;
    scenarioButtons.forEach((button) => {
      const selected = button.dataset.scenario === scenarioKey;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });

    if (missionId) missionId.textContent = scenario.id;
    if (missionPrompt) missionPrompt.textContent = scenario.prompt;
    if (artifactName) artifactName.textContent = scenario.artifact;
    finishGateSequence(scenarioKey);
  };

  scenarioButtons.forEach((button) => {
    button.addEventListener("click", () => selectScenario(button.dataset.scenario));
  });

  if (gates.length) finishGateSequence("change");

  const isModifiedClick = (event) => event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
  const screenshot = document.querySelector(".screenshot");
  if (screenshot?.showModal) {
    const zoom = screenshot.querySelector(".zoom");
    const caption = document.getElementById("shot-caption");
    for (const link of document.querySelectorAll(".showcase-shot a")) {
      link.addEventListener("click", event => {
        if (isModifiedClick(event)) return;
        event.preventDefault();
        const img = link.querySelector("img").cloneNode();
        img.loading = "eager";
        caption.textContent = img.alt;
        zoom.replaceChildren(img);
        zoom.classList.remove("full-size");
        zoom.setAttribute("aria-pressed", "false");
        screenshot.showModal();
      });
    }
    zoom.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        zoom.click();
      }
    });
    zoom.addEventListener("click", event => {
      const rect = zoom.getBoundingClientRect();
      const magnify = !zoom.classList.contains("full-size");
      const x = event.detail ? (event.clientX - rect.left) / rect.width : 0.5;
      const y = event.detail ? (event.clientY - rect.top) / rect.height : 0.5;
      zoom.setAttribute("aria-pressed", String(magnify));
      zoom.classList.toggle("full-size", magnify);
      if (magnify) {
        zoom.scrollLeft = zoom.scrollWidth * x - zoom.clientWidth / 2;
        zoom.scrollTop = zoom.scrollHeight * y - zoom.clientHeight / 2;
      }
    });
    screenshot.addEventListener("click", event => {
      if (event.target === screenshot) screenshot.close();
    });
  }

  const showcaseTabs = Array.from(document.querySelectorAll(".showcase-tab"));
  if (showcaseTabs.length) {
    const panelFor = (tab) => document.getElementById(tab.getAttribute("aria-controls"));
    const tabFromHash = () => showcaseTabs.find((tab) => tab.hash === window.location.hash);
    const selectTab = (tab) => {
      showcaseTabs.forEach((item) => {
        const selected = item === tab;
        item.classList.toggle("is-selected", selected);
        item.setAttribute("aria-selected", String(selected));
        item.tabIndex = selected ? 0 : -1;
        const panel = panelFor(item);
        if (panel) {
          panel.hidden = !selected;
          panel.tabIndex = 0;
        }
      });
      // Reveal a clipped tab on narrow screens without moving the page vertically.
      const strip = tab.parentElement;
      const bounds = strip.getBoundingClientRect();
      const item = tab.getBoundingClientRect();
      if (item.left < bounds.left) strip.scrollLeft += item.left - bounds.left;
      else if (item.right > bounds.right) strip.scrollLeft += item.right - bounds.right;
    };

    const activateTab = (tab) => {
      selectTab(tab);
      tab.focus({ preventScroll: true });
      if (window.location.hash !== tab.hash) history.replaceState(history.state, "", tab.hash);
      updateLanguageLinks(tab.hash);
    };

    showcaseTabs.forEach((tab, index) => {
      tab.addEventListener("click", (event) => {
        if (isModifiedClick(event)) return;
        event.preventDefault();
        activateTab(tab);
      });
      tab.addEventListener("keydown", (event) => {
        if (event.key === " ") {
          event.preventDefault();
          activateTab(tab);
          return;
        }
        const last = showcaseTabs.length - 1;
        const next = { ArrowRight: index === last ? 0 : index + 1, ArrowLeft: index === 0 ? last : index - 1, Home: 0, End: last }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        activateTab(showcaseTabs[next]);
      });
    });

    selectTab(tabFromHash() || showcaseTabs.find((tab) => tab.classList.contains("is-selected")) || showcaseTabs[0]);
    window.addEventListener("hashchange", () => {
      const tab = tabFromHash();
      if (!tab) return;
      const panel = panelFor(tab);
      const wasHidden = panel?.hidden;
      selectTab(tab);
      if (wasHidden) tab.parentElement.scrollIntoView({ block: "start" });
    });
  }

  function updateLanguageLinks(hash) {
    for (const link of document.querySelectorAll(".language-switch a")) link.hash = hash;
  }
  function followFragment() {
    updateLanguageLinks(location.hash);
    const target = document.getElementById(location.hash.slice(1));
    if (target instanceof HTMLDetailsElement) target.open = true;
  }
  followFragment();
  window.addEventListener("hashchange", followFragment);
  // A second visit to the same fragment does not fire hashchange.
  document.querySelectorAll('a[href="#jev-setup"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      if (!isModifiedClick(event)) document.getElementById("jev-setup").open = true;
    });
  });

  const copyStatus = document.getElementById("copy-status");
  document.querySelectorAll("button[data-copy]").forEach((button) => {
    const code = document.getElementById(button.dataset.copy);
    if (!code) return;
    let resetTimer;
    const label = button.dataset.label || messages.copy;
    button.textContent = label;
    button.hidden = false;
    button.addEventListener("click", async () => {
      window.clearTimeout(resetTimer);
      if (copyStatus) copyStatus.textContent = "";
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = messages.copied;
        if (copyStatus) copyStatus.textContent = messages.copied;
        resetTimer = window.setTimeout(() => { button.textContent = label; }, 2000);
      } catch {
        button.textContent = label;
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        if (copyStatus) copyStatus.textContent = messages.manualCopy;
      }
    });
  });

  const overviewFilm = document.getElementById("overview-film");
  if (overviewFilm) {
    const chapters = Array.from(document.querySelectorAll("#overview a[data-start]"));
    const markChapter = () => {
      const current = chapters.filter((link) => Number(link.dataset.start) <= overviewFilm.currentTime).pop();
      for (const chapter of chapters) {
        if (chapter === current && !overviewFilm.ended) chapter.setAttribute("aria-current", "true");
        else chapter.removeAttribute("aria-current");
      }
    };
    overviewFilm.addEventListener("timeupdate", markChapter);
    overviewFilm.addEventListener("ended", markChapter);
    document.querySelectorAll("a[data-watch-overview], #overview a[data-start]").forEach((link) => {
      link.addEventListener("click", (event) => {
        if (isModifiedClick(event)) return;
        event.preventDefault();
        if (window.location.hash !== "#overview") history.pushState(null, "", "#overview");
        updateLanguageLinks("#overview");
        overviewFilm.focus({ preventScroll: true });
        overviewFilm.scrollIntoView({ block: "center" });
        if (link.hasAttribute("data-start")) overviewFilm.currentTime = Number(link.dataset.start);
        overviewFilm.play().catch(() => {
          // Leave native playback controls available if the browser blocks playback.
          overviewFilm.controls = true;
        });
      });
    });
  }

  // Content stays visible if animation or observation is unavailable.
  if ("IntersectionObserver" in window) {
    const sections = document.querySelectorAll(".section-index, .card-change, .trace-list li, .setup-panel");
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("entered");
        reveal.unobserve(entry.target);
      }
    });
    sections.forEach(section => reveal.observe(section));
  }

  const year = document.getElementById("current-year");
  if (year) year.textContent = String(new Date().getFullYear());
})();

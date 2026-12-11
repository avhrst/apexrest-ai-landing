(() => {
  const menuToggle = document.getElementById("menu-toggle");
  const navigation = document.getElementById("site-nav");
  const isUkrainian = document.documentElement.lang === "uk";
  const messages = isUkrainian ? {
    copy: "Скопіювати",
    copied: "Скопійовано",
    manualCopy: "Команди виділено. Скопіюйте їх за допомогою Ctrl+C або ⌘C.",
    openNavigation: "Відкрити навігацію",
    closeNavigation: "Закрити навігацію",
    awaitingApproval: (id) => `У демонстраційному прикладі ${id} перевірки завершено. Імпорт можливий лише в межах вашого дозволу. Реальні дії не виконуються.`,
  } : {
    copy: "Copy",
    copied: "Copied",
    manualCopy: "Commands selected. Press Ctrl+C or ⌘C to copy.",
    openNavigation: "Open navigation",
    closeNavigation: "Close navigation",
    awaitingApproval: (id) => `In example ${id}, checks are complete. Import stays within your authorization. No live actions are performed.`,
  };

  const setMenuState = (open) => {
    if (!menuToggle || !navigation) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? messages.closeNavigation : messages.openNavigation);
    navigation.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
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

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) setMenuState(false);
    });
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
        if (panel) panel.hidden = !selected;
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
    };

    showcaseTabs.forEach((tab, index) => {
      tab.addEventListener("click", (event) => {
        if (isModifiedClick(event)) return;
        event.preventDefault();
        activateTab(tab);
      });
      tab.addEventListener("keydown", (event) => {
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
      if (wasHidden) panel.scrollIntoView({ block: "start" });
    });
  }

  const copyStatus = document.getElementById("copy-status");
  document.querySelectorAll("button[data-copy]").forEach((button) => {
    const code = document.getElementById(button.dataset.copy);
    if (!code) return;
    let resetTimer;
    button.textContent = messages.copy;
    button.hidden = false;
    button.addEventListener("click", async () => {
      window.clearTimeout(resetTimer);
      if (copyStatus) copyStatus.textContent = "";
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = messages.copied;
        if (copyStatus) copyStatus.textContent = messages.copied;
        resetTimer = window.setTimeout(() => { button.textContent = messages.copy; }, 2000);
      } catch {
        button.textContent = messages.copy;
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

  const year = document.getElementById("current-year");
  if (year) year.textContent = String(new Date().getFullYear());
})();

(() => {
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const navigation = document.getElementById("site-nav");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const isUkrainian = document.documentElement.lang === "uk";
  const messages = isUkrainian ? {
    openNavigation: "Відкрити навігацію",
    closeNavigation: "Закрити навігацію",
    selected: (id) => `Демонстраційний приклад ${id} обрано. Показуємо контрольні етапи.`,
    awaitingApproval: (id) => `У демонстраційному прикладі ${id} перевірки завершено. Імпорт можливий лише в межах вашого дозволу. Реальні дії не виконуються.`,
    episodeLabel: "ЕПІЗОД",
    play: "Відтворити епізод",
    episodeSelected: (number, title) => `Обрано епізод ${number}: ${title}.`,
    episodePlaying: (number, title) => `Відтворюється епізод ${number}: ${title}.`
  } : {
    openNavigation: "Open navigation",
    closeNavigation: "Close navigation",
    selected: (id) => `Example ${id} selected. Illustrating delivery gates.`,
    awaitingApproval: (id) => `In example ${id}, checks are complete. Import stays within your authorization. No live actions are performed.`,
    episodeLabel: "EPISODE",
    play: "Play episode",
    episodeSelected: (number, title) => `Episode ${number} selected: ${title}.`,
    episodePlaying: (number, title) => `Playing episode ${number}: ${title}.`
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

  const updateHeader = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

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
  const gateTimers = [];
  let currentScenario = "change";
  let gateObserver = null;

  const clearGateTimers = () => {
    while (gateTimers.length) window.clearTimeout(gateTimers.pop());
  };

  const finishGateSequence = (scenarioKey) => {
    gates.slice(0, -1).forEach((gate) => gate.classList.add("is-complete"));
    const finalGate = gates.at(-1);
    if (finalGate) finalGate.classList.add("is-hold");
    if (missionStatus) {
      missionStatus.textContent = messages.awaitingApproval(scenarios[scenarioKey].id);
    }
  };

  const runGateSequence = (scenarioKey = "change") => {
    clearGateTimers();
    gates.forEach((gate) => gate.classList.remove("is-complete", "is-hold"));

    if (prefersReducedMotion.matches) {
      finishGateSequence(scenarioKey);
      return;
    }

    gates.forEach((gate, index) => {
      gateTimers.push(window.setTimeout(() => {
        if (index === gates.length - 1) {
          gate.classList.add("is-hold");
          if (missionStatus) {
            missionStatus.textContent = messages.awaitingApproval(scenarios[scenarioKey].id);
          }
        } else {
          gate.classList.add("is-complete");
        }
      }, 260 + index * 430));
    });
  };

  const selectScenario = (scenarioKey) => {
    const scenario = scenarios[scenarioKey];
    if (!scenario) return;
    currentScenario = scenarioKey;
    gateObserver?.disconnect();
    gateObserver = null;

    scenarioButtons.forEach((button) => {
      const selected = button.dataset.scenario === scenarioKey;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });

    if (missionId) missionId.textContent = scenario.id;
    if (missionPrompt) missionPrompt.textContent = scenario.prompt;
    if (artifactName) artifactName.textContent = scenario.artifact;
    if (missionStatus) missionStatus.textContent = messages.selected(scenario.id);
    runGateSequence(scenarioKey);
  };

  scenarioButtons.forEach((button) => {
    button.addEventListener("click", () => selectScenario(button.dataset.scenario));
  });

  const workOrder = document.querySelector(".work-order");
  if (workOrder && "IntersectionObserver" in window) {
    gateObserver = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      gateObserver.disconnect();
      gateObserver = null;
      runGateSequence(currentScenario);
    }, { threshold: 0.3 });
    gateObserver.observe(workOrder);
  } else if (workOrder) {
    runGateSequence(currentScenario);
  }

  const showcaseTabs = Array.from(document.querySelectorAll(".showcase-tab"));
  if (showcaseTabs.length) {
    const panelFor = (tab) => document.getElementById(tab.getAttribute("aria-controls"));
    const selectTab = (tab, focus = false) => {
      showcaseTabs.forEach((item) => {
        const selected = item === tab;
        item.classList.toggle("is-selected", selected);
        item.setAttribute("aria-selected", String(selected));
        item.tabIndex = selected ? 0 : -1;
        const panel = panelFor(item);
        if (panel) panel.hidden = !selected;
      });
      if (focus) tab.focus();
      tab.scrollIntoView({ block: "nearest", inline: "nearest" });
    };

    showcaseTabs.forEach((tab, index) => {
      tab.addEventListener("click", (event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        selectTab(tab);
      });
      tab.addEventListener("keydown", (event) => {
        const last = showcaseTabs.length - 1;
        const next = { ArrowRight: index === last ? 0 : index + 1, ArrowLeft: index === 0 ? last : index - 1, Home: 0, End: last }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        selectTab(showcaseTabs[next], true);
      });
    });

    const fromHash = showcaseTabs.find((tab) => `#${tab.getAttribute("aria-controls")}` === window.location.hash);
    const initial = fromHash || showcaseTabs.find((tab) => tab.classList.contains("is-selected")) || showcaseTabs[0];
    showcaseTabs.forEach((item) => {
      const selected = item === initial;
      item.classList.toggle("is-selected", selected);
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
      const panel = panelFor(item);
      if (panel) panel.hidden = !selected;
    });
  }

  const videoFrame = document.getElementById("video-frame");
  const episodeLinks = Array.from(document.querySelectorAll(".episode[data-video]"));
  if (videoFrame && episodeLinks.length) {
    const posterTemplate = videoFrame.innerHTML;
    const videoTitle = document.getElementById("video-title");
    const videoDescription = document.getElementById("video-description");
    const videoMeta = document.getElementById("video-meta");
    const videoYouTube = document.getElementById("video-youtube");
    const videoStatus = document.getElementById("video-status");
    let current = episodeLinks.find((link) => link.classList.contains("is-selected")) || episodeLinks[0];
    let playing = false;

    const isModifiedClick = (event) => event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;

    const markEpisodes = () => {
      episodeLinks.forEach((link) => {
        const selected = link === current;
        link.classList.toggle("is-selected", selected);
        link.classList.toggle("is-playing", selected && playing);
        if (selected) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    };

    const play = () => {
      const { video, number, title } = current.dataset;
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video)}?autoplay=1&rel=0&playsinline=1`;
      iframe.title = `${number} — ${title}`;
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.allowFullscreen = true;
      videoFrame.replaceChildren(iframe);
      playing = true;
      markEpisodes();
      if (videoStatus) videoStatus.textContent = messages.episodePlaying(number, title);
      iframe.focus();
    };

    const showPoster = () => {
      const { video, number, title } = current.dataset;
      videoFrame.innerHTML = posterTemplate;
      const poster = videoFrame.querySelector(".video-poster");
      const image = videoFrame.querySelector("img");
      const label = videoFrame.querySelector(".video-play-label");
      poster.href = `https://youtu.be/${video}`;
      poster.dataset.video = video;
      image.src = `${image.getAttribute("src").replace(/[^/]+\.jpg$/, "")}${video}.jpg`;
      label.textContent = `${messages.play} ${number} — ${title}`;
      poster.addEventListener("click", (event) => {
        if (isModifiedClick(event)) return;
        event.preventDefault();
        play();
      });
    };

    const select = (link) => {
      const keepPlaying = playing;
      current = link;
      const { video, number, title, description, duration } = link.dataset;
      if (videoTitle) videoTitle.textContent = title;
      if (videoDescription) videoDescription.textContent = description;
      if (videoMeta) videoMeta.textContent = `${messages.episodeLabel} ${number} · ${duration}`;
      if (videoYouTube) videoYouTube.href = `https://youtu.be/${video}`;
      if (keepPlaying) {
        play();
      } else {
        playing = false;
        showPoster();
        markEpisodes();
        if (videoStatus) videoStatus.textContent = messages.episodeSelected(number, title);
      }
      const stage = videoFrame.getBoundingClientRect();
      if (stage.top < 64 || stage.bottom > window.innerHeight) {
        videoFrame.scrollIntoView({ behavior: prefersReducedMotion.matches ? "auto" : "smooth", block: "center" });
      }
    };

    episodeLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        if (isModifiedClick(event)) return;
        event.preventDefault();
        select(link);
      });
    });

    document.querySelectorAll("a[data-episode]").forEach((link) => {
      link.addEventListener("click", (event) => {
        const episode = episodeLinks.find((item) => item.dataset.video === link.dataset.episode);
        if (!episode || isModifiedClick(event)) return;
        event.preventDefault();
        select(episode);
        videoFrame.scrollIntoView({ behavior: prefersReducedMotion.matches ? "auto" : "smooth", block: "center" });
      });
    });

    showPoster();
  }

  const year = document.getElementById("current-year");
  if (year) year.textContent = String(new Date().getFullYear());
})();

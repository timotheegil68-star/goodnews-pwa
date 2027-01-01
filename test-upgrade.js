;(() => {
  const STORAGE_KEY = "goodnews_v2_state";
  const PLANS_KEY = "goodnews_v2_plans";
  const THEME_PREF_KEY = "goodnews_v2_theme_pref";
  const REPORT_SENT_PREFIX = "goodnews_v2_report_sent_";

  // Protection XSS systématique sur toutes les données locales affichées
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));

  const readState = () => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); }
    catch { return {}; }
  };
  const readPlans = () => {
    try { return JSON.parse(localStorage.getItem(PLANS_KEY) || "[]"); }
    catch { return []; }
  };

  const isoToday = (d = new Date()) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

  // 1. THÈME SYSTÈME AUTO / CLAIR / SOMBRE
  const mqDark = window.matchMedia("(prefers-color-scheme: dark)");

  function applyThemePreference(pref, persist = true) {
    const mode = ["auto", "light", "dark"].includes(pref) ? pref : "auto";
    if (persist) localStorage.setItem(THEME_PREF_KEY, mode);
    const resolved = mode === "auto" ? (mqDark.matches ? "dark" : "light") : mode;

    document.documentElement.setAttribute("data-theme", resolved);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", resolved === "dark" ? "#121212" : "#FFFFFF");

    const setSel = document.getElementById("setThemeSelect");
    if (setSel && setSel.value !== resolved) {
      setSel.value = resolved;
      setSel.dispatchEvent(new Event("change"));
    }

    document.querySelectorAll("[data-theme-pref]").forEach((b) => {
      b.classList.toggle("active", b.dataset.themePref === mode);
    });
    const sysLbl = document.getElementById("detectedSysThemeLbl");
    if (sysLbl) {
      sysLbl.textContent = mode === "auto"
        ? `Auto · téléphone ${mqDark.matches ? "Sombre" : "Clair"}`
        : (mode === "dark" ? "Sombre forcé" : "Clair forcé");
    }
  }

  mqDark.addEventListener("change", () => {
    if ((localStorage.getItem(THEME_PREF_KEY) || "auto") === "auto") {
      applyThemePreference("auto", false);
    }
  });

  // 2. SYNCHRONISATION DU TITRE D'EN-TÊTE & MASQUAGE DU SÉLECTEUR DE MOIS HORS ACCUEIL
  function syncActiveTabHeader() {
    const activePane = document.querySelector(".tab-pane.active");
    const tabId = activePane ? activePane.id.replace("tab-", "") : "home";
    document.body.setAttribute("data-active-tab", tabId);

    const matchingBtn = document.querySelector(`.nav-btn[data-tab="${tabId}"] .nav-tab-label`);
    const topTitle = document.getElementById("edTopTitle");
    if (topTitle && matchingBtn) {
      topTitle.textContent = matchingBtn.textContent.trim();
    }
  }

  // 3. GLOBE UNIVERSEL DES LANGUES
  function openGlobeModal() {
    const setSel = document.getElementById("setLangSelect");
    const grid = document.getElementById("globeLangGrid");
    if (!setSel || !grid) return;
    const current = setSel.value;
    grid.innerHTML = [...setSel.options].map((opt) => `
      <button type="button" class="lang-choice-btn ${opt.value === current ? "active" : ""}" data-pick-lang="${esc(opt.value)}">
        <span>${esc(opt.textContent)}</span>
        <span>${opt.value === current ? "✓" : ""}</span>
      </button>
    `).join("");
    grid.querySelectorAll("[data-pick-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setSel.value = btn.dataset.pickLang;
        document.getElementById("formSettings")?.requestSubmit();
        document.getElementById("modalGlobeLang")?.classList.remove("open");
        setTimeout(syncActiveTabHeader, 80);
      });
    });
    document.getElementById("modalGlobeLang")?.classList.add("open");
  }

  // 4. BANDEAU CONDITIONNEL DE FIN / DÉBUT DE MOIS
  function getTargetReportYm() {
    const now = new Date();
    const day = now.getDate();
    if (day <= 7) {
      const prev = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      return `${prev.getFullYear()}-${String(prev.getMonth() + 1).padStart(2, "0")}`;
    }
    if (day >= 28) {
      return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    }
    return null;
  }

  function refreshReportBanner() {
    const banner = document.getElementById("reportDueBanner");
    const txt = document.getElementById("reportDueBannerText");
    if (!banner || !txt) return;
    const targetYm = getTargetReportYm();
    if (!targetYm || localStorage.getItem(REPORT_SENT_PREFIX + targetYm) === "1") {
      banner.hidden = true;
      return;
    }
    const [y, m] = targetYm.split("-").map(Number);
    const lang = document.documentElement.lang || "fr";
    const mName = new Date(y, m - 1, 1).toLocaleDateString(lang, { month: "long" }).toUpperCase();
    txt.textContent = `RAPPORT D’ACTIVITÉ · ENVOYER LE RAPPORT DE ${mName}`;
    banner.dataset.reportYm = targetYm;
    banner.hidden = false;
  }

  // 5. LES 66 LIVRES BIBLIQUES COMPLETS -> PROTOCOLE NATIF HORS-LIGNE JW LIBRARY (jwlibrary:///)
  const BIBLE_BOOKS_66 = [
    [1, ["genese","gen","gn","genesis"]],
    [2, ["exode","ex","exod","exodus","exodo"]],
    [3, ["levitique","lev","lv","leviticus","levitico"]],
    [4, ["nombres","nb","nom","numbers","numeros"]],
    [5, ["deuteronome","deut","dt","deuteronomy","deuteronomio"]],
    [6, ["josue","jos","joshua"]],
    [7, ["juges","jg","judges","jueces"]],
    [8, ["ruth","rt","rut"]],
    [9, ["1 samuel","1 sam","1sa","1s"]],
    [10, ["2 samuel","2 sam","2sa","2s"]],
    [11, ["1 rois","1 r","1 kings","1 reyes"]],
    [12, ["2 rois","2 r","2 kings","2 reyes"]],
    [13, ["1 chroniques","1 chr","1ch","1 chronicles","1 cronicas"]],
    [14, ["2 chroniques","2 chr","2ch","2 chronicles","2 cronicas"]],
    [15, ["esdras","esd","ezra"]],
    [16, ["nehemie","neh","ne","nehemiah","nehemias"]],
    [17, ["esther","est"]],
    [18, ["job","jb"]],
    [19, ["psaumes","psaume","ps","psalms","psalm","salmos","salmo"]],
    [20, ["proverbes","prov","pr","proverbs","proverbios"]],
    [21, ["ecclesiaste","eccl","ec","ecclesiastes","eclesiastes"]],
    [22, ["chant de salomon","cantique","ct","song of solomon","cantares"]],
    [23, ["isaie","is","esaie","isaiah","isaias"]],
    [24, ["jeremie","jer","jr","jeremiah","jeremias"]],
    [25, ["lamentations","lam","lm","lamentaciones"]],
    [26, ["ezechiel","ez","eze","ezekiel","ezequiel"]],
    [27, ["daniel","dan","dn"]],
    [28, ["osee","os","hosea","oseas"]],
    [29, ["joel","jl"]],
    [30, ["amos","am"]],
    [31, ["abdias","abd","obadiah"]],
    [32, ["jonas","jon","jonah"]],
    [33, ["michee","mi","mic","micah","miqueas"]],
    [34, ["nahum","nah","na"]],
    [35, ["habacuc","hab","habakkuk"]],
    [36, ["sophonie","soph","zephaniah","sofonias"]],
    [37, ["aggee","agg","haggai","hageo"]],
    [38, ["zacharie","zach","za","zechariah","zacarias"]],
    [39, ["malachie","mal","malachi","malaquias"]],
    [40, ["matthieu","mat","mt","matthew","mateo"]],
    [41, ["marc","mc","mr","mark","marcos"]],
    [42, ["luc","lc","luke","lucas"]],
    [43, ["jean","jn","john","juan"]],
    [44, ["actes","ac","acts","hechos"]],
    [45, ["romains","rom","rm","romans","romanos"]],
    [46, ["1 corinthiens","1 cor","1co","1 corinthians","1 corintios"]],
    [47, ["2 corinthiens","2 cor","2co","2 corinthians","2 corintios"]],
    [48, ["galates","gal","ga","galatians","galatas"]],
    [49, ["ephesiens","eph","ephesians","efesios"]],
    [50, ["philippiens","phil","php","philippians","filipenses"]],
    [51, ["colossiens","col","colossians","colosenses"]],
    [52, ["1 thessaloniciens","1 th","1 thess","1 thessalonians","1 tesalonicenses"]],
    [53, ["2 thessaloniciens","2 th","2 thess","2 thessalonians","2 tesalonicenses"]],
    [54, ["1 timothee","1 tim","1ti","1 timothy","1 timoteo"]],
    [55, ["2 timothee","2 tim","2ti","2 timothy","2 timoteo"]],
    [56, ["tite","tit","titus","tito"]],
    [57, ["philemon","phm","filemon"]],
    [58, ["hebreux","heb","hebrews","hebreos"]],
    [59, ["jacques","jac","jas","james","santiago"]],
    [60, ["1 pierre","1 p","1 pi","1 pet","1 peter","1 pedro"]],
    [61, ["2 pierre","2 p","2 pi","2 pet","2 peter","2 pedro"]],
    [62, ["1 jean","1 jn","1 john","1 juan"]],
    [63, ["2 jean","2 jn","2 john","2 juan"]],
    [64, ["3 jean","3 jn","3 john","3 juan"]],
    [65, ["jude","jud","judas"]],
    [66, ["revelation","rev","apocalypse","apoc","ap","apocalipsis"]]
  ];

  const WTLOCALE_MAP = {
    fr: "F", crf: "F", en: "E", es: "S", it: "I", de: "X", pt: "T",
    nl: "O", pl: "P", ro: "M", ru: "U", uk: "K", ar: "A", tr: "TK"
  };

  const stripAccents = (str) =>
    String(str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  function parseJwVerseOffline(rawText) {
    if (!rawText) return null;
    const m = String(rawText).trim().match(/((?:[1-3]\s*)?[A-Za-zÀ-ÖØ-öø-ÿ.]+(?:\s+de\s+[A-Za-zÀ-ÖØ-öø-ÿ]+)?)\s+(\d{1,3})\s*[:.,]\s*(\d{1,3})(?:\s*[-–]\s*(\d{1,3}))?/i);
    if (!m) return null;

    const bookKey = stripAccents(m[1]).replace(/\./g, "").replace(/\s+/g, " ").trim();
    const chap = parseInt(m[2], 10);
    const vStart = parseInt(m[3], 10);
    const vEnd = m[4] ? parseInt(m[4], 10) : null;

    let bookNum = null;
    for (const [num, aliases] of BIBLE_BOOKS_66) {
      if (aliases.includes(bookKey)) { bookNum = num; break; }
    }
    if (!bookNum) return null;

    const pad = (n, l) => String(n).padStart(l, "0");
    const startCode = `${pad(bookNum, 2)}${pad(chap, 3)}${pad(vStart, 3)}`;
    const bibleParam = vEnd && vEnd >= vStart
      ? `${startCode}-${pad(bookNum, 2)}${pad(chap, 3)}${pad(vEnd, 3)}`
      : startCode;
    const lang = (readState().lang || "fr").toLowerCase();
    const wt = WTLOCALE_MAP[lang] || "F";

    return {
      label: m[0].trim(),
      // Lien natif 100 % HORS-LIGNE vers l'application JW Library
      appUri: `jwlibrary:///finder?bible=${bibleParam}&wtlocale=${wt}`,
      // Fallback universel uniquement si l'appareil n'a pas JW Library
      webFallback: `https://www.jw.org/finder?wtlocale=${wt}&prefer=lang&bible=${bibleParam}&pub=nwtsty`
    };
  }

  // Ouvre JW Library directement hors-ligne (au verset précis OU là où l'utilisateur s'était arrêté)
  function launchJwLibraryOffline(appUri) {
    const isAndroid = /Android/i.test(navigator.userAgent || "");
    if (!appUri) {
      // Simple réouverture de JW Library à l'endroit exact où on s'est arrêté (100 % hors-ligne)
      if (isAndroid) {
        window.location.href = "intent://#Intent;package=org.jw.jwlibrary.mobile;end";
      } else {
        window.location.href = "jwlibrary://";
      }
      return;
    }
    // Deep-link natif vers le verset (ne lance PAS d'onglet navigateur jw.org)
    window.location.href = appUri;
  }

  // 6. ACCUEIL ÉDITORIAL (SÉCURISÉ XSS)
  function syncEditorialHome() {
    const st = readState();
    const md = (st.months && st.months[st.activeMonth]) || { creditsMin: 0, studies: 0, entries: [] };
    const minM = (md.entries || []).filter((e) => e.type !== "credit").reduce((s, e) => s + (Number(e.minutes) || 0), 0);
    const credM = (Number(md.creditsMin) || 0) + (md.entries || []).filter((e) => e.type === "credit").reduce((s, e) => s + (Number(e.minutes) || 0), 0);
    const totalM = minM + credM;
    const fmt = (m) => `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")}`;

    const heroEl = document.getElementById("edHeroHours");
    if (heroEl) {
      heroEl.textContent = credM > 0 ? `${fmt(minM)} · Crédit ${fmt(credM)}` : fmt(minM);
    }
    const barEl = document.getElementById("edProgressBar");
    const goalMin = (Number(st.goalHours) || 0) * 60;
    if (barEl) {
      barEl.style.width = goalMin > 0 ? `${Math.min(100, Math.round((totalM / goalMin) * 100))}%` : (totalM > 0 ? "100%" : "0%");
    }

    const outBox = document.getElementById("edHomeOutingsList");
    if (outBox) {
      const today = isoToday();
      const upcoming = (st.agenda || [])
        .filter((a) => (a.date || "") >= today)
        .sort((a, b) => ((a.date || "") + (a.time || "")).localeCompare((b.date || "") + (b.time || "")))
        .slice(0, 2);

      if (!upcoming.length) {
        outBox.innerHTML = `<p class="empty-msg" style="text-align:start;padding:4px 0;">Aucune sortie programmée. Touchez Agenda pour planifier un créneau.</p>`;
      } else {
        const lang = document.documentElement.lang || "fr";
        outBox.innerHTML = upcoming.map((a) => {
          const [yy, mm, dd] = (a.date || today).split("-").map(Number);
          const monShort = new Date(yy, mm - 1, dd).toLocaleDateString(lang, { month: "short" });
          const gmapsUrl = (typeof a.lat === "number" && typeof a.lon === "number")
            ? `https://www.google.com/maps/dir/?api=1&destination=${a.lat},${a.lon}`
            : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(a.address || "")}`;
          return `
            <div class="ed-outing-row">
              <div class="ed-date-Tile"><span class="d-num">${esc(String(dd).padStart(2, "0"))}</span><span class="d-mon">${esc(monShort)}</span></div>
              <div class="ed-outing-body">
                <p class="ed-outing-title">${esc(a.title || "Rendez-vous")}</p>
                <div class="ed-outing-meta">${esc(a.time || "09:30")}${a.address ? " · " + esc(a.address) : ""}</div>
                ${a.address ? `
                  <div class="ed-outing-links">
                    <a class="ed-chip-link" href="${esc(gmapsUrl)}" target="_blank" rel="noopener noreferrer">↗ Itinéraire Maps</a>
                    <button type="button" class="ed-chip-link" data-jump-ag-map="${esc(a.id)}">📍 Voir sur la carte</button>
                  </div>` : ""}
              </div>
            </div>`;
        }).join("");

        outBox.querySelectorAll("[data-jump-ag-map]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const origLoc = document.querySelector(`#agendaList [data-loc-ag="${CSS.escape(btn.dataset.jumpAgMap)}"]`);
            if (origLoc) origLoc.click();
            else document.querySelector('.nav-btn[data-tab="territories"]')?.click();
            setTimeout(syncActiveTabHeader, 60);
          });
        });
      }
    }

    const plans = readPlans();
    const car = document.getElementById("edHomeTerrCarousel");
    if (car) {
      if (!plans.length) {
        car.innerHTML = `<button type="button" class="ed-terr-card169" id="btnEmptyTerrJump"><div class="ed-terr-card169-overlay"><strong>Ouvrir la carte</strong><span>Suivi des portes &amp; plans</span></div></button>`;
        document.getElementById("btnEmptyTerrJump")?.addEventListener("click", () => {
          document.querySelector('.nav-btn[data-tab="territories"]')?.click();
          setTimeout(syncActiveTabHeader, 60);
        });
      } else {
        car.innerHTML = plans.slice(0, 6).map((p) => {
          const tid = p.territoryId || p.id;
          const doorCount = (st.doors || []).filter((d) => String(d.territoryId || "") === String(tid)).length;
          const safeImg = typeof p.dataUrl === "string" && /^data:image\//i.test(p.dataUrl) ? p.dataUrl : "";
          return `
            <button type="button" class="ed-terr-card169" data-open-terr="${esc(tid)}">
              ${safeImg ? `<img src="${esc(safeImg)}" alt="" />` : ""}
              <div class="ed-terr-card169-overlay">
                <strong>${esc(p.name || "Territoire")}</strong>
                <span>${p.done ? "✓ Terminé" : `${doorCount} porte(s) notée(s)`}</span>
              </div>
            </button>`;
        }).join("");
        car.querySelectorAll("[data-open-terr]").forEach((b) => {
          b.addEventListener("click", () => {
            document.querySelector('.nav-btn[data-tab="territories"]')?.click();
            const sel = document.getElementById("doorTerritoryFilter");
            if (sel) { sel.value = b.dataset.openTerr; sel.dispatchEvent(new Event("change")); }
            setTimeout(syncActiveTabHeader, 60);
          });
        });
      }
    }
  }

  // 7. CALENDRIER MENSUEL INTERACTIF
  let calCursor = new Date();
  let selectedIso = isoToday();

  function renderMonthlyCalendar() {
    const grid = document.getElementById("calGrid");
    const title = document.getElementById("calMonthTitle");
    if (!grid || !title) return;

    const st = readState();
    const lang = document.documentElement.lang || "fr";
    const year = calCursor.getFullYear();
    const month = calCursor.getMonth();
    title.textContent = new Date(year, month, 1).toLocaleDateString(lang, { month: "long", year: "numeric" });

    const agSet = new Set((st.agenda || []).map((a) => a.date));
    const hrSet = new Set();
    Object.values(st.months || {}).forEach((md) => {
      (md.entries || []).forEach((e) => { if (e.date) hrSet.add(e.date); });
    });

    const firstDay = new Date(year, month, 1);
    const startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const todayStr = isoToday();

    const cells = [];
    for (let i = 0; i < startOffset; i++) cells.push(`<div class="cal-cell is-outside"></div>`);
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const cls = ["cal-cell", iso === todayStr ? "is-today" : "", iso === selectedIso ? "is-selected" : ""].filter(Boolean).join(" ");
      cells.push(`
        <button type="button" class="${cls}" data-cal-iso="${iso}">
          <span class="cal-num">${d}</span>
          <span class="cal-dots">
            ${agSet.has(iso) ? '<i class="cal-dot dot-ag"></i>' : ""}
            ${hrSet.has(iso) ? '<i class="cal-dot dot-hr"></i>' : ""}
          </span>
        </button>`);
    }
    grid.innerHTML = cells.join("");

    grid.querySelectorAll("[data-cal-iso]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const iso = btn.dataset.calIso;
        const alreadySelected = iso === selectedIso;
        selectedIso = iso;
        renderMonthlyCalendar();
        const hasItems = renderSelectedDayPanel();
        if (!hasItems || alreadySelected) openActionForSelectedDay();
      });
    });

    renderSelectedDayPanel();
  }

  function renderSelectedDayPanel() {
    const lbl = document.getElementById("calSelectedDayLabel");
    const box = document.getElementById("calSelectedDayList");
    if (!lbl || !box) return false;

    const st = readState();
    const lang = document.documentElement.lang || "fr";
    const [y, m, d] = selectedIso.split("-").map(Number);
    lbl.textContent = new Date(y, m - 1, d).toLocaleDateString(lang, { weekday: "long", day: "numeric", month: "long" });

    const dayAg = (st.agenda || []).filter((a) => a.date === selectedIso);
    const ym = selectedIso.slice(0, 7);
    const dayEntries = ((st.months && st.months[ym] && st.months[ym].entries) || []).filter((e) => e.date === selectedIso);

    if (!dayAg.length && !dayEntries.length) {
      box.innerHTML = `<p class="empty-msg">Aucun créneau ni heure enregistrée ce jour-là.</p>`;
      return false;
    }

    const fmt = (min) => `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, "0")}`;
    const html = [];

    dayAg.forEach((a) => {
      const gmaps = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(a.address || "")}`;
      html.push(`
        <div class="list-item">
          <div class="list-item-main">
            <strong>${esc(a.time || "09:30")} — ${esc(a.title || "Sortie")}</strong>
            ${a.address ? `<small>📍 ${esc(a.address)}</small>` : ""}
          </div>
          <div class="item-actions">
            ${a.address ? `<a class="mini-btn" href="${esc(gmaps)}" target="_blank" rel="noopener noreferrer" title="Google Maps">↗</a>` : ""}
            <button type="button" class="mini-btn" data-proxy-done="${esc(a.id)}" title="Fait">✓</button>
            <button type="button" class="mini-btn" data-proxy-del="${esc(a.id)}" title="Supprimer">✕</button>
          </div>
        </div>`);
    });

    dayEntries.forEach((e) => {
      html.push(`
        <div class="list-item">
          <div class="list-item-main">
            <strong>⏱ ${e.type === "credit" ? "Crédit d'heures" : "Ministère"} — ${fmt(e.minutes)}</strong>
            ${e.note ? `<small>${esc(e.note)}</small>` : ""}
          </div>
        </div>`);
    });

    box.innerHTML = html.join("");
    box.querySelectorAll("[data-proxy-done]").forEach((b) => {
      b.addEventListener("click", () => {
        document.querySelector(`#agendaList [data-done-ag="${CSS.escape(b.dataset.proxyDone)}"]`)?.click();
      });
    });
    box.querySelectorAll("[data-proxy-del]").forEach((b) => {
      b.addEventListener("click", () => {
        document.querySelector(`#agendaList [data-del-ag="${CSS.escape(b.dataset.proxyDel)}"]`)?.click();
      });
    });
    return true;
  }

  function switchDaySheetMode(mode) {
    document.querySelectorAll("[data-day-mode]").forEach((b) => b.classList.toggle("active", b.dataset.dayMode === mode));
    const fAg = document.getElementById("formAgenda");
    const fRv = document.getElementById("formScheduleRevoirDay");
    if (mode === "hours") {
      document.getElementById("modalOuting")?.classList.remove("open");
      const addDate = document.getElementById("addDate");
      if (addDate) addDate.value = selectedIso;
      document.getElementById("modalAddHours")?.classList.add("open");
      return;
    }
    if (fAg) fAg.hidden = mode !== "outing";
    if (fRv) {
      fRv.hidden = mode !== "revoir";
      if (mode === "revoir") {
        const sel = document.getElementById("schedContactSelect");
        const contacts = readState().contacts || [];
        if (sel) {
          sel.innerHTML = contacts.length
            ? contacts.map((c) => `<option value="${esc(c.id)}">${esc(c.name)} ${c.address ? "— " + esc(c.address) : ""}</option>`).join("")
            : `<option value="">Aucune fiche enregistrée dans Visites/Études</option>`;
        }
      }
    }
  }

  function openActionForSelectedDay() {
    const agDate = document.getElementById("agDate");
    if (agDate) agDate.value = selectedIso;
    switchDaySheetMode("outing");
    document.getElementById("modalOuting")?.classList.add("open");
  }

  // 8. VISITES & ÉTUDES : OUVERTURE HORS-LIGNE JW LIBRARY (VERSET + REPRENDRE OÙ ON S'EST ARRÊTÉ)
  let activeFoldContactId = null;

  function enhanceContactsWithJwLibrary() {
    const st = readState();
    const contacts = st.contacts || [];
    const listEl = document.getElementById("contactsList");
    const detailPane = document.getElementById("foldableVisitDetail");
    if (!listEl) return;

    listEl.querySelectorAll(".list-item").forEach((row, idx) => {
      const c = contacts[idx];
      if (!c) return;
      row.classList.add("ct-row-item");
      if (c.id === activeFoldContactId) row.classList.add("is-active-ct");

      const parsed = parseJwVerseOffline(c.scripture || "") || parseJwVerseOffline(c.note || "");

      // Intercepte le badge verset de la liste de gauche pour lancer JW Library HORS-LIGNE (sans jw.org)
      row.querySelectorAll("a.ct-highlight-scripture, a.ct-highlight-question").forEach((aTag) => {
        const localMatch = parseJwVerseOffline(aTag.textContent || "") || parsed;
        if (localMatch) {
          aTag.href = localMatch.appUri;
          aTag.removeAttribute("target");
          aTag.className = "jwlib-verse-pill";
          aTag.title = "Ouvrir dans l'application JW Library (hors-ligne)";
          aTag.onclick = (ev) => {
            ev.preventDefault();
            ev.stopPropagation();
            launchJwLibraryOffline(localMatch.appUri);
          };
        }
      });

      row.onclick = (ev) => {
        if (ev.target.closest("a, button")) return;
        activeFoldContactId = c.id;
        listEl.querySelectorAll(".ct-row-item").forEach((r) => r.classList.remove("is-active-ct"));
        row.classList.add("is-active-ct");
        renderFoldableDetail(c);
      };
    });

    if (detailPane) {
      if (contacts.length) {
        const chosen = contacts.find((x) => x.id === activeFoldContactId) || contacts[0];
        activeFoldContactId = chosen.id;
        renderFoldableDetail(chosen);
      } else {
        detailPane.innerHTML = `
          <p class="empty-msg">Sélectionnez ou ajoutez une visite à gauche.</p>
          <div style="text-align:center;margin-top:10px;">
            <button type="button" class="jwlib-resume-pill" id="btnResumeJwEmpty">📖 Ouvrir JW Library (reprendre ma lecture)</button>
          </div>`;
        document.getElementById("btnResumeJwEmpty")?.addEventListener("click", () => launchJwLibraryOffline(null));
      }
    }
  }

  function renderFoldableDetail(c) {
    const pane = document.getElementById("foldableVisitDetail");
    if (!pane || !c) return;
    const jw = parseJwVerseOffline(c.scripture || "") || parseJwVerseOffline(c.nextQuestion || "") || parseJwVerseOffline(c.note || "");
    const gmaps = c.address ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(c.address)}` : "";
    const cleanTel = c.phone ? c.phone.replace(/[^\d+]/g, "") : "";

    pane.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;flex-wrap:wrap;">
        <div>
          <h3 style="margin:0;font-size:1.18rem;">${esc(c.name || "Visite")}</h3>
          <small style="color:var(--muted);">${c.type === "etude" ? "Étude biblique" : "Personne à revoir"}</small>
        </div>
        ${cleanTel ? `<a class="ed-pill-btn" style="text-decoration:none;" href="tel:${esc(cleanTel)}">📞 ${esc(c.phone)}</a>` : ""}
      </div>

      ${c.address ? `<p style="margin:8px 0;font-size:0.9rem;">📍 ${esc(c.address)} <a href="${esc(gmaps)}" target="_blank" rel="noopener noreferrer" class="ed-link-btn" style="margin-left:6px;">Itinéraire Maps ↗</a></p>` : ""}

      <div style="margin:14px 0;">
        <div style="font-size:0.75rem;color:var(--muted);margin-bottom:4px;">Verset / JW Library (100 % hors-ligne)</div>
        <div class="jwlib-actions-wrap">
          ${jw
            ? `<button type="button" class="jwlib-verse-pill" id="btnFoldOpenVerse">📖 ${esc(jw.label)} · Ouvrir dans JW Library</button>`
            : (c.scripture ? `<strong>${esc(c.scripture)}</strong>` : "")}
          <button type="button" class="jwlib-resume-pill" id="btnFoldResumeJw">↪ Reprendre JW Library où j’étais</button>
        </div>
      </div>

      ${c.nextQuestion ? `<div style="margin:12px 0;"><div style="font-size:0.75rem;color:var(--muted);margin-bottom:4px;">Question pour la prochaine fois</div><div style="font-weight:600;font-size:0.92rem;">${esc(c.nextQuestion)}</div></div>` : ""}
      ${c.note ? `<div style="margin:12px 0;"><div style="font-size:0.75rem;color:var(--muted);margin-bottom:4px;">Notes</div><div style="font-size:0.88rem;line-height:1.45;">${esc(c.note)}</div></div>` : ""}
    `;

    if (jw) {
      document.getElementById("btnFoldOpenVerse")?.addEventListener("click", () => launchJwLibraryOffline(jw.appUri));
    }
    document.getElementById("btnFoldResumeJw")?.addEventListener("click", () => launchJwLibraryOffline(null));
  }

  // INITIALISATION
  window.addEventListener("DOMContentLoaded", () => {
    applyThemePreference(localStorage.getItem(THEME_PREF_KEY) || "auto", false);
    syncActiveTabHeader();

    // Surveille tout changement d'onglet (même déclenché par app.js lors d'un clic sur Localiser 📍)
    document.querySelectorAll(".tab-pane").forEach((pane) => {
      new MutationObserver(syncActiveTabHeader).observe(pane, { attributes: true, attributeFilter: ["class"] });
    });

    document.querySelectorAll("[data-theme-pref]").forEach((btn) => {
      btn.addEventListener("click", () => applyThemePreference(btn.dataset.themePref, true));
    });

    document.getElementById("btnGlobeLang")?.addEventListener("click", openGlobeModal);

    document.getElementById("btnToggleChronoDrawer")?.addEventListener("click", () => {
      const dr = document.getElementById("edChronoDrawer");
      if (dr) dr.hidden = !dr.hidden;
    });
    document.getElementById("btnMinistryPlusQuick")?.addEventListener("click", () => {
      document.getElementById("btnOpenAddHours")?.click();
    });
    document.querySelectorAll("[data-instant-min]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mins = parseInt(btn.dataset.instantMin, 10) || 15;
        document.getElementById("addType").value = "ministry";
        document.getElementById("addH").value = String(Math.floor(mins / 60));
        document.getElementById("addM").value = String(mins % 60);
        document.getElementById("addDate").value = isoToday();
        document.getElementById("formAddHours")?.requestSubmit();
      });
    });

    document.getElementById("reportDueBanner")?.addEventListener("click", (e) => {
      const targetYm = e.currentTarget.dataset.reportYm;
      const mSel = document.getElementById("monthSelect");
      if (targetYm && mSel && [...mSel.options].some((o) => o.value === targetYm)) {
        mSel.value = targetYm;
        mSel.dispatchEvent(new Event("change"));
      }
      document.getElementById("btnOpenReport")?.click();
    });
    document.getElementById("btnMarkReportSent")?.addEventListener("click", () => {
      const mSel = document.getElementById("monthSelect");
      const ym = mSel?.value || getTargetReportYm();
      if (ym) localStorage.setItem(REPORT_SENT_PREFIX + ym, "1");
      document.getElementById("modalReport")?.classList.remove("open");
      refreshReportBanner();
    });
    document.getElementById("btnResetReportBanner")?.addEventListener("click", () => {
      Object.keys(localStorage).forEach((k) => {
        if (k.startsWith(REPORT_SENT_PREFIX)) localStorage.removeItem(k);
      });
      refreshReportBanner();
      document.getElementById("modalSettings")?.classList.remove("open");
    });

    document.getElementById("btnCalPrev")?.addEventListener("click", () => {
      calCursor = new Date(calCursor.getFullYear(), calCursor.getMonth() - 1, 1);
      renderMonthlyCalendar();
    });
    document.getElementById("btnCalNext")?.addEventListener("click", () => {
      calCursor = new Date(calCursor.getFullYear(), calCursor.getMonth() + 1, 1);
      renderMonthlyCalendar();
    });
    document.getElementById("btnCalToday")?.addEventListener("click", () => {
      calCursor = new Date();
      selectedIso = isoToday();
      renderMonthlyCalendar();
    });
    document.getElementById("btnAddForSelectedDay")?.addEventListener("click", openActionForSelectedDay);
    document.querySelectorAll("[data-day-mode]").forEach((b) => {
      b.addEventListener("click", () => switchDaySheetMode(b.dataset.dayMode));
    });

    document.getElementById("formScheduleRevoirDay")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const cid = document.getElementById("schedContactSelect")?.value;
      const c = (readState().contacts || []).find((x) => String(x.id) === String(cid));
      if (!c) return;
      document.getElementById("agDate").value = selectedIso;
      document.getElementById("agTime").value = document.getElementById("schedContactTime")?.value || "10:30";
      document.getElementById("agTitle").value = c.name || "Visite";
      document.getElementById("agType").value = c.type === "etude" ? "study" : "preaching";
      document.getElementById("agAddress").value = c.address || "";
      switchDaySheetMode("outing");
      document.getElementById("formAgenda")?.requestSubmit();
    });

    document.getElementById("btnHomeSeeTerr")?.addEventListener("click", () => {
      document.querySelector('.nav-btn[data-tab="territories"]')?.click();
    });

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        syncActiveTabHeader();
        if (btn.dataset.tab === "agenda") renderMonthlyCalendar();
        if (btn.dataset.tab === "notes") enhanceContactsWithJwLibrary();
      });
    });

    const homeObs = new MutationObserver(() => { syncEditorialHome(); refreshReportBanner(); });
    const statEl = document.getElementById("statMinistry");
    const agEl = document.getElementById("agendaList");
    if (statEl) homeObs.observe(statEl, { childList: true, characterData: true, subtree: true });
    if (agEl) homeObs.observe(agEl, { childList: true });

    const ctObs = new MutationObserver(() => enhanceContactsWithJwLibrary());
    const ctList = document.getElementById("contactsList");
    if (ctList) ctObs.observe(ctList, { childList: true });

    const subDate = document.getElementById("edTopSub");
    if (subDate) {
      subDate.textContent = new Date().toLocaleDateString(document.documentElement.lang || "fr", {
        weekday: "long", day: "numeric", month: "long", year: "numeric"
      });
    }

    refreshReportBanner();
    syncEditorialHome();
    renderMonthlyCalendar();
    setTimeout(enhanceContactsWithJwLibrary, 200);
  });
})();

(() => {
  const STORAGE_KEY = "goodnews_v2_state";
  const PLANS_KEY = "goodnews_v2_plans";
  const AVATAR_KEY = "goodnews_v2_avatar";
  const LOCALE_CACHE_PREFIX = "goodnews_locale_";

  // Secours français intégré (fonctionne hors-ligne ou en file://)
  const FR_FALLBACK = {"_dir":"ltr","_locale":"fr-FR","hello":"Bonjour","themeTitle":"Thème","remindersTitle":"Rappels","settingsTitle":"Paramètres","langLabel":"Langue","monthLabel":"Mois","changePhotoTitle":"Changer la photo","timer":"Chronomètre","reset":"Reset","start":"Démarrer","pause":"Pause","stop":"Arrêter","timerNote":"Chronomètre","ministry":"Ministère","credits":"Crédits d'heures","studies":"Études","daysLeft":"jours restants","perWeek":"/ sem.","serviceYear":"Année de service","goalWord":"Objectif","creditsTapTitle":"Appuyer pour saisir","creditsPrompt":"Total des crédits d'heures (ex. 2 ou 1.5) :","creditsInLogHint":"Modifiez ou supprimez les crédits ajoutés dans le Journal d'activité.","addHours":"Ajouter des heures","sendReport":"Rapport mensuel","nextOutings":"Prochaines sorties & Activité","activityLog":"Journal d'activité & Corrections","seeAll":"Voir tout ›","seeLess":"Réduire","noEntries":"Aucune activité enregistrée ce mois-ci.","navAgenda":"Agenda","navNotes":"À revoir","navTerritories":"Territoires","status_aux_pioneer":"Pionnier auxiliaire","status_reg_pioneer":"Pionnier permanent","status_publisher":"Proclamateur","planOuting":"Planifier une sortie","date":"Date","time":"Heure","notePlace":"Lieu / Compagnon / Note","phAgTitle":"Ex. Rendez-vous prédication...","type":"Type","agTypePreaching":"Rendez-vous","agTypeStudy":"Étude","addressMap":"Adresse (pour la carte, optionnel)","phAgAddress":"Ex. 10 Rue de la Sinne, Mulhouse","save":"Enregistrer","upcomingOutings":"Sorties prévues","noOutings":"Aucune sortie prévue.","defaultOutingTitle":"Rendez-vous","addContact":"Ajouter une personne à revoir / étude","name":"Nom / Prénom","phCtName":"Ex. Marc","category":"Catégorie","ctTypeRevoir":"À revoir","ctTypeEtude":"Étude","address":"Adresse","phCtAddress":"Ex. 12 rue des Fleurs, Mulhouse","topic":"Sujet / Prochaine question","phCtNote":"Sujet abordé, créneau souhaité...","phCtSearch":"Rechercher un nom, une rue...","noContacts":"Aucune personne enregistrée.","defaultContactName":"Contact","territoryPlan":"Plan PDF / Photo du territoire","importPlan":"Importer PDF / Photo","planDisplayed":"Affiché","planTapEye":"Appuyer sur 👁 pour afficher","defaultPlanName":"Plan","doorTracker":"Suivi des portes / Immeubles","phDoorInput":"Ex. 14 Rue de la Paix","doorAbsent":"Absent","doorRevoir":"À revoir","doorFait":"Fait","noDoors":"Aucune porte enregistrée.","interactiveMap":"Carte interactive","myPosition":"Ma position","phMapSearch":"Rechercher une rue, une ville...","go":"Aller","legendOuting":"Rendez-vous (Agenda)","legendRevoir":"À revoir","legendStudy":"Étude","mapLayerPlan":"Plan","mapLayerSat":"Satellite","goToGMaps":"Y aller (Google Maps)","youAreHere":"Vous êtes ici","accuracyLabel":"Précision","locateOnMapTitle":"Placer / voir sur la carte","popupStudy":"Étude","popupRevoir":"À revoir","popupOuting":"Rendez-vous","hours":"Heures","minutes":"Minutes","noteOptional":"Note (optionnel)","phAddNote":"Ex. Porte-à-porte, présentoir...","monthlyReport":"Rapport mensuel","copy":"Copier","share":"Partager","settings":"Paramètres & Sauvegarde","firstName":"Prénom","statusLabel":"Statut","monthlyGoal":"Objectif mensuel (heures)","exportJson":"Export JSON","importJson":"Import JSON","removePhoto":"Supprimer la photo de profil","toastEntryDeleted":"Entrée supprimée","toastLessThanMin":"Moins d'une minute écoulée.","toastSavedFmt":"+{val} enregistré !","toastAddedFmt":"+{val} ajouté !","toastAddedMonthFmt":"+{val} ajouté ({month}) !","toastMinOneMinute":"Saisissez au moins 1 minute.","toastReportCopied":"Rapport copié !","toastCopyError":"Impossible de copier.","toastSettingsSaved":"Paramètres enregistrés","toastAvatarUpdated":"Photo de profil mise à jour !","toastAvatarError":"Image invalide ou illisible.","toastAvatarRemoved":"Photo supprimée","toastBackupRestored":"✅ Sauvegarde restaurée !","toastInvalidJson":"Fichier JSON invalide.","toastOutingAdded":"Sortie ajoutée !","toastOutingPinned":"📍 Rendez-vous placé sur la carte !","toastAddressNotFound":"Adresse non trouvée sur la carte.","toastContactSaved":"Personne enregistrée !","toastAddressPinned":"📍 Adresse placée sur la carte !","toastStorageFull":"Mémoire pleine : supprimez un ancien plan.","toastPlanLoading":"Chargement du plan...","toastPlanDisplayed":"Plan affiché !","toastPlanError":"Erreur : fichier illisible.","toastPdfUnavailable":"Lecteur PDF indisponible","toastGpsUnsupported":"GPS non supporté.","toastGpsSearching":"Recherche GPS haute précision...","toastGpsDenied":"Position refusée ou indisponible.","toastSearching":"Recherche...","toastPlaceNotFound":"Lieu introuvable.","toastLangLoadedFmt":"Langue : {name}","toastLangFallback":"Impossible de charger cette langue (mode hors-ligne ?).","toastInvalidCredits":"Valeur invalide.","territoryModeMap":"Google Maps","territoryModePlan":"Plan territoire","territoryAll":"Tous les territoires","territoryNamePh":"Nom / Numéro (ex. Territoire 4 - Dornach)","territoryFileHint":"Plan / Photo (optionnel) — vous pouvez aussi créer un territoire sans fichier.","territoryRenameTitle":"Renommer","territoryRenamePrompt":"Nouveau nom du territoire :","toastTerritorySaved":"Territoire enregistré !","toastTerritoryRenamed":"Territoire renommé !","confirmDeleteTerritory":"Supprimer ce territoire ?","status_spec_pioneer":"Pionniers spéciaux","onboardingTitle":"Bienvenue dans GoodNews","onboardingStep1Title":"Quelle est votre langue ?","onboardingStep2Title":"Quel est votre prénom ?","onboardingStep2Ph":"Ex. Timothée","onboardingStep3Title":"Quel est votre statut et votre objectif ?","onboardingGoalHint":"Objectif mensuel (heures)","onboardingNext":"Suivant","onboardingBack":"Retour","onboardingFinish":"Commencer","onboardingRelaunch":"Relancer l'assistant d'accueil","spotlightTitle":"Rappels Spotlight","spotlightEmpty":"Aucun rappel urgent pour le moment.","spotlightAgenda":"Rendez-vous à venir","spotlightRevoir":"À revoir en attente","spotlightGoal":"Progression de l'objectif"};
  const DEFAULT_LANG_INDEX = [{"code":"fr","label":"Français","name":"Français","dir":"ltr"},{"code":"en","label":"English","name":"English","dir":"ltr"},{"code":"es","label":"Español","name":"Español","dir":"ltr"},{"code":"it","label":"Italiano","name":"Italiano","dir":"ltr"},{"code":"de","label":"Deutsch","name":"Deutsch","dir":"ltr"},{"code":"pt","label":"Português","name":"Português","dir":"ltr"},{"code":"nl","label":"Nederlands","name":"Nederlands","dir":"ltr"},{"code":"pl","label":"Polski","name":"Polski","dir":"ltr"},{"code":"ro","label":"Română","name":"Română","dir":"ltr"},{"code":"sq","label":"Shqip","name":"Shqip","dir":"ltr"},{"code":"rom","label":"Romani","name":"Romani","dir":"ltr"},{"code":"ru","label":"Русский","name":"Русский","dir":"ltr"},{"code":"uk","label":"Українська","name":"Українська","dir":"ltr"},{"code":"tr","label":"Türkçe","name":"Türkçe","dir":"ltr"},{"code":"ar","label":"العربية","name":"العربية","dir":"rtl"},{"code":"hi","label":"हिन्दी","name":"हिन्दी","dir":"ltr"},{"code":"zh","label":"中文 (简体)","name":"中文 (简体)","dir":"ltr"},{"code":"ja","label":"日本語","name":"日本語","dir":"ltr"},{"code":"ko","label":"한국어","name":"한국어","dir":"ltr"},{"code":"sw","label":"Kiswahili","name":"Kiswahili","dir":"ltr"},{"code":"tl","label":"Tagalog","name":"Tagalog","dir":"ltr"},{"code":"vi","label":"Tiếng Việt","name":"Tiếng Việt","dir":"ltr"}];

  let langList = [...DEFAULT_LANG_INDEX];
  const localeCache = { fr: FR_FALLBACK };
  let activeDict = FR_FALLBACK;

  // Helpers date locale (corrige le décalage UTC minuit–2h)
  function localDateIso(d = new Date()) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }
  const ymKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;

  // Migration transparente des anciens libellés de statut vers des clés neutres
  const LEGACY_STATUS_MAP = {
    "Pionnier auxiliaire": "aux_pioneer",
    "Pionnier permanent": "reg_pioneer",
    "Proclamateur": "publisher",
    "Auxiliary pioneer": "aux_pioneer",
    "Regular pioneer": "reg_pioneer",
    "Publisher": "publisher"
  };
  function normalizeStatus(raw) {
    if (raw === "aux_pioneer" || raw === "reg_pioneer" || raw === "spec_pioneer" || raw === "publisher") return raw;
    return LEGACY_STATUS_MAP[raw] || "aux_pioneer";
  }

  const defaultState = {
    lang: "fr",
    theme: "dark",
    firstName: "Timothée",
    status: "aux_pioneer",
    goalHours: 15,
    hasCompletedSetup: false,
    activeMonth: ymKey(),
    months: {},
    agenda: [],
    contacts: [],
    doors: [],
    timer: { running: false, startedAt: null, elapsedSec: 0 }
  };

  let state = (() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!saved) return structuredClone(defaultState);
      return {
        ...defaultState,
        ...saved,
        status: normalizeStatus(saved.status),
        months: saved.months && typeof saved.months === "object" ? saved.months : {},
        agenda: Array.isArray(saved.agenda) ? saved.agenda : [],
        contacts: Array.isArray(saved.contacts) ? saved.contacts : [],
        doors: Array.isArray(saved.doors) ? saved.doors : [],
        timer: { ...defaultState.timer, ...(saved.timer || {}) }
      };
    } catch {
      return structuredClone(defaultState);
    }
  })();

  let showAllLogs = false;
  let timerInterval = null;
  let map = null, mapMarker = null, accuracyCircle = null, pinsLayer = null;
  let layerControl = null, googlePlanLayer = null, googleSatLayer = null;

  const saveState = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch { showToast(t("toastStorageFull")); }
  };

  function t(key, vars) {
    let str = (activeDict && activeDict[key] !== undefined)
      ? activeDict[key]
      : (FR_FALLBACK[key] !== undefined ? FR_FALLBACK[key] : key);
    if (vars && typeof str === "string") {
      for (const [k, v] of Object.entries(vars)) {
        str = str.replace(new RegExp(`\{${k}\}`, "g"), String(v));
      }
    }
    return str;
  }

  function escapeHtml(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  function getMonthData(key = state.activeMonth) {
    if (!state.months[key]) state.months[key] = { creditsMin: 0, studies: 0, entries: [] };
    if (!Array.isArray(state.months[key].entries)) state.months[key].entries = [];
    return state.months[key];
  }

  function fmtHM(totalMin) {
    const m = Math.max(0, Math.round(totalMin));
    return `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")}`;
  }

  function fmtClock(sec) {
    const s = Math.max(0, Math.floor(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    return h > 0
      ? `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`
      : `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 2700);
  }

  /* === CHARGEMENT DYNAMIQUE DES LANGUES (locales/*.json) === */
  function populateLangSelectors() {
    const topSel = document.getElementById("langSelect");
    const setSel = document.getElementById("setLangSelect");
    if (topSel) {
      topSel.innerHTML = langList.map((l) =>
        `<option value="${escapeHtml(l.code)}">${escapeHtml(l.name || l.label || l.code.toUpperCase())}</option>`
      ).join("");
    }
    if (setSel) {
      setSel.innerHTML = langList.map((l) =>
        `<option value="${escapeHtml(l.code)}">${escapeHtml(l.name || l.label || l.code.toUpperCase())}</option>`
      ).join("");
    }
  }
  async function loadLangIndex() {
    try {
      const res = await fetch("./locales/index.json");
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length) {
          langList = data;
          populateLangSelectors();
        }
      }
    } catch {
      // Utilise la liste embarquée si hors-ligne ou file://
    }
  }

  async function loadLocale(code, notify = false) {
    if (code === "fr" && !localeCache.fr) localeCache.fr = FR_FALLBACK;
    let dict = localeCache[code];

    if (!dict) {
      try {
        const res = await fetch(`./locales/${encodeURIComponent(code)}.json`);
        if (res.ok) {
          dict = await res.json();
          localeCache[code] = dict;
          try { localStorage.setItem(LOCALE_CACHE_PREFIX + code, JSON.stringify(dict)); } catch {}
        }
      } catch {
        // Tentative de secours depuis le cache localStorage
        try {
          const cached = JSON.parse(localStorage.getItem(LOCALE_CACHE_PREFIX + code) || "null");
          if (cached) {
            dict = cached;
            localeCache[code] = cached;
          }
        } catch {}
      }
    }

    if (!dict) {
      if (notify) showToast(t("toastLangFallback"));
      return false;
    }

    activeDict = dict;
    state.lang = code;
    saveState();
    applyI18n();
    renderAll();
    if (map) {
      refreshMapLabels();
      setTimeout(() => map.invalidateSize(), 100);
    }
    if (notify) {
      const meta = langList.find((l) => l.code === code);
      showToast(t("toastLangLoadedFmt", { name: meta ? meta.name : code.toUpperCase() }));
    }
    return true;
  }

  function applyI18n() {
    const dir = activeDict._dir === "rtl" ? "rtl" : "ltr";
    document.documentElement.setAttribute("dir", dir);
    document.documentElement.setAttribute("lang", state.lang === "rom" ? "rom" : state.lang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      el.title = t(el.dataset.i18nTitle);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.dataset.i18nAria));
    });

    document.getElementById("langSelect").value = state.lang;
    document.getElementById("setLangSelect").value = state.lang;
    populateMonths();
  }


  function applyI18n() {
    const dir = activeDict._dir === "rtl" ? "rtl" : "ltr";
    document.documentElement.setAttribute("dir", dir);
    document.documentElement.setAttribute("lang", state.lang === "rom" ? "rom" : state.lang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      el.title = t(el.dataset.i18nTitle);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.dataset.i18nAria));
    });

    document.getElementById("langSelect").value = state.lang;
    document.getElementById("setLangSelect").value = state.lang;
    populateMonths();
  }

  /* === GÉOCODAGE PRÉCIS (Géoplateforme IGN France + secours Nominatim) === */
  async function geocodeAddress(address) {
    if (!address || !address.trim()) return null;
    const q = encodeURIComponent(address.trim());
    // 1. Géoplateforme IGN (France : BAN officielle, seuil 0.65 pour éviter les faux positifs étrangers)
    try {
      const rFr = await fetch(`https://data.geopf.fr/geocodage/search?q=${q}&limit=1`);
      if (rFr.ok) {
        const dFr = await rFr.json();
        if (dFr.features && dFr.features.length && (dFr.features[0].properties?.score || 0) >= 0.65) {
          const [lon, lat] = dFr.features[0].geometry.coordinates;
          return { lat, lon, label: dFr.features[0].properties.label || address.trim() };
        }
      }
    } catch {}
    // 2. Secours international (Nominatim / OpenStreetMap)
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${q}`);
      if (res.ok) {
        const [hit] = await res.json();
        if (hit) return { lat: parseFloat(hit.lat), lon: parseFloat(hit.lon), label: hit.display_name || address.trim() };
      }
    } catch {}
    return null;
  }

  /* === MOIS / THÈME / AVATAR === */
  function monthLabel(ym) {
    const [y, m] = ym.split("-").map(Number);
    const d = new Date(y, m - 1, 1);
    const locale = activeDict._locale || (state.lang === "rom" ? "fr-FR" : state.lang);
    try {
      const lbl = d.toLocaleDateString(locale, { month: "long", year: "numeric" });
      return lbl.charAt(0).toUpperCase() + lbl.slice(1);
    } catch {
      return ym;
    }
  }

  function populateMonths() {
    const sel = document.getElementById("monthSelect");
    const today = new Date();
    const keys = new Set();
    for (let i = -8; i <= 2; i++) {
      keys.add(ymKey(new Date(today.getFullYear(), today.getMonth() + i, 1)));
    }
    Object.keys(state.months).forEach((k) => {
      if (/^\d{4}-\d{2}$/.test(k)) keys.add(k);
    });
    if (state.activeMonth && /^\d{4}-\d{2}$/.test(state.activeMonth)) keys.add(state.activeMonth);

    const sorted = [...keys].sort().reverse();
    sel.innerHTML = sorted.map((val) =>
      `<option value="${val}"${val === state.activeMonth ? " selected" : ""}>${escapeHtml(monthLabel(val))}</option>`
    ).join("");
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.getElementById("btnTheme").textContent = state.theme === "dark" ? "🌙" : "☀️";
  }

  function renderAvatar() {
    const dataUrl = localStorage.getItem(AVATAR_KEY);
    const img = document.getElementById("avatarImg");
    const fb = document.getElementById("avatarFallback");
    if (dataUrl) {
      img.src = dataUrl; img.hidden = false; fb.hidden = true;
    } else {
      img.hidden = true; fb.hidden = false;
      fb.textContent = (state.firstName || "G").trim().charAt(0).toUpperCase();
    }
  }

  function calcServiceYearTotal() {
    const [y, m] = state.activeMonth.split("-").map(Number);
    const syStart = m >= 9 ? y : y - 1;
    const syEnd = syStart + 1;
    let total = 0;
    for (const [k, md] of Object.entries(state.months)) {
      const [ky, km] = k.split("-").map(Number);
      if ((ky === syStart && km >= 9) || (ky === syEnd && km <= 8)) {
        total += (md.entries || []).reduce((acc, e) => acc + (Number(e.minutes) || 0), 0);
        total += Number(md.creditsMin) || 0;
      }
    }
    return { label: `${t("serviceYear")} (${syStart}-${syEnd}) :`, total };
  }

  /* === ACCUEIL === */
  function getMonthTotals(md = getMonthData()) {
    const ministryMin = (md.entries || []).filter((e) => e.type !== "credit").reduce((s, e) => s + (Number(e.minutes) || 0), 0);
    const entryCredits = (md.entries || []).filter((e) => e.type === "credit").reduce((s, e) => s + (Number(e.minutes) || 0), 0);
    const manualCredits = Number(md.creditsMin) || 0;
    const totalCreditsMin = manualCredits + entryCredits;
    return { ministryMin, entryCredits, manualCredits, totalCreditsMin, grandTotalMin: ministryMin + totalCreditsMin };
  }

  function renderHome() {
    const today = new Date();
    const md = getMonthData();
    const { ministryMin, totalCreditsMin, grandTotalMin } = getMonthTotals(md);

    document.getElementById("greetingText").textContent = `${t("hello")}, ${state.firstName || "Timothée"} 👋`;
    const statusText = t("status_" + normalizeStatus(state.status));
    const goalTxt = state.goalHours > 0 ? ` • ${t("goalWord")} ${state.goalHours} h` : "";
    document.getElementById("statusSubtitle").textContent = `${statusText}${goalTxt}`;

    const goalMin = (state.goalHours || 0) * 60;
    const pct = goalMin > 0 ? Math.min(1, grandTotalMin / goalMin) : 0;
    const circ = 2 * Math.PI * 98;
    document.getElementById("ringProgress").style.strokeDashoffset = circ * (1 - pct);
    document.getElementById("ringGoalText").textContent = goalMin > 0
      ? `⏱ ${fmtHM(grandTotalMin)} / ${fmtHM(goalMin)}`
      : `⏱ ${fmtHM(grandTotalMin)}`;

    document.getElementById("statMinistry").textContent = fmtHM(ministryMin);
    document.getElementById("statCredits").textContent = fmtHM(totalCreditsMin);
    document.getElementById("statStudies").textContent = String(md.studies || 0);

    const [y, m] = state.activeMonth.split("-").map(Number);
    const lastDay = new Date(y, m, 0).getDate();
    const isCurrentMonth = y === today.getFullYear() && m === today.getMonth() + 1;
    const daysLeft = isCurrentMonth
      ? Math.max(0, lastDay - today.getDate())
      : (new Date(y, m - 1, 1) > today ? lastDay : 0);
    document.getElementById("daysLeftText").textContent = `📅 ${daysLeft} ${t("daysLeft")}`;

    const remainingMin = Math.max(0, goalMin - grandTotalMin);
    const paceText = goalMin > 0
      ? `≈ ${fmtHM(daysLeft > 0 ? remainingMin / Math.max(1 / 7, daysLeft / 7) : remainingMin)} ${t("perWeek")}`
      : "—";
    document.getElementById("weeklyPaceText").textContent = paceText;

    const sy = calcServiceYearTotal();
    document.getElementById("serviceYearLabel").textContent = sy.label;
    document.getElementById("serviceYearTotal").textContent = fmtHM(sy.total);

    const todayIso = localDateIso(today);
    const nextAg = state.agenda
      .filter((a) => a.date >= todayIso)
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))[0];
    document.getElementById("nextOutingPreview").textContent = nextAg ? `${nextAg.date.slice(5)} ${nextAg.time} ›` : "›";
    document.getElementById("bellDot").hidden = !state.agenda.some((a) => a.date === todayIso);

    const list = document.getElementById("activityLogList");
    const entries = [...(md.entries || [])].reverse();
    const visible = showAllLogs ? entries : entries.slice(0, 3);
    document.getElementById("lblToggleLogAll").textContent = showAllLogs ? t("seeLess") : t("seeAll");
    if (!visible.length) {
      list.innerHTML = `<p class="empty-msg">${escapeHtml(t("noEntries"))}</p>`;
    } else {
      list.innerHTML = visible.map((e) => `
        <div class="list-item">
          <div class="list-item-main">
            <strong>${e.type === "credit" ? "🏅 " + escapeHtml(t("credits")) : "🕒 " + escapeHtml(t("ministry"))} — ${fmtHM(e.minutes)}</strong>
            <small>${escapeHtml(e.date)}${e.note ? " • " + escapeHtml(e.note) : ""}</small>
          </div>
          <button type="button" class="mini-btn" data-del-entry="${escapeHtml(e.id)}">🗑</button>
        </div>
      `).join("");
      list.querySelectorAll("[data-del-entry]").forEach((btn) => {
        btn.addEventListener("click", () => {
          md.entries = md.entries.filter((x) => String(x.id) !== btn.dataset.delEntry);
          saveState(); renderHome(); showToast(t("toastEntryDeleted"));
        });
      });
    }
  }

  /* === CHRONOMÈTRE === */
  function getElapsedSec() {
    const tm = state.timer;
    return tm.running && tm.startedAt
      ? tm.elapsedSec + Math.max(0, Math.floor((Date.now() - tm.startedAt) / 1000))
      : tm.elapsedSec;
  }

  function renderTimer() {
    document.getElementById("timerDisplay").textContent = fmtClock(getElapsedSec());
    const dot = document.getElementById("timerDot");
    const btn = document.getElementById("btnTimerToggle");
    const lbl = document.getElementById("lblTimerToggle");
    if (state.timer.running) {
      dot.classList.add("running"); btn.textContent = "⏸"; lbl.textContent = t("pause");
    } else {
      dot.classList.remove("running"); btn.textContent = "▶"; lbl.textContent = t("start");
    }
  }

  function startTick() {
    clearInterval(timerInterval);
    if (state.timer.running) timerInterval = setInterval(renderTimer, 500);
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && state.timer.running) renderTimer();
  });

  document.getElementById("btnTimerToggle").addEventListener("click", () => {
    if (state.timer.running) {
      state.timer.elapsedSec = getElapsedSec();
      state.timer.running = false;
      state.timer.startedAt = null;
    } else {
      state.timer.running = true;
      state.timer.startedAt = Date.now();
    }
    saveState(); renderTimer(); startTick();
  });

  document.getElementById("btnTimerReset").addEventListener("click", () => {
    state.timer = { running: false, startedAt: null, elapsedSec: 0 };
    saveState(); renderTimer(); startTick();
  });

  document.getElementById("btnTimerStop").addEventListener("click", () => {
    const totalSec = getElapsedSec();
    if (totalSec < 60) { showToast(t("toastLessThanMin")); return; }
    const mins = Math.round(totalSec / 60);
    const todayIso = localDateIso();
    const targetMonth = todayIso.slice(0, 7);
    getMonthData(targetMonth).entries.push({
      id: "e_" + Date.now(), type: "ministry", minutes: mins,
      date: todayIso, note: t("timerNote")
    });
    state.timer = { running: false, startedAt: null, elapsedSec: 0 };
    saveState(); populateMonths(); renderTimer(); startTick(); renderHome();
    if (targetMonth !== state.activeMonth) {
      showToast(t("toastAddedMonthFmt", { val: fmtHM(mins), month: monthLabel(targetMonth) }));
    } else {
      showToast(t("toastSavedFmt", { val: fmtHM(mins) }));
    }
  });

  /* === CRÉDITS D'HEURES & ÉTUDES MANUELS (bug − / saisie corrigé) === */
  document.getElementById("btnCreditPlus").addEventListener("click", () => {
    const md = getMonthData();
    md.creditsMin = (Number(md.creditsMin) || 0) + 30;
    saveState(); renderHome();
  });
  document.getElementById("btnCreditMinus").addEventListener("click", () => {
    const md = getMonthData();
    const { manualCredits, entryCredits } = getMonthTotals(md);
    if (manualCredits > 0) {
      md.creditsMin = Math.max(0, manualCredits - 30);
      saveState(); renderHome();
    } else if (entryCredits > 0) {
      showToast(t("creditsInLogHint"));
    }
  });
  document.getElementById("statCredits").addEventListener("click", () => {
    const md = getMonthData();
    const { totalCreditsMin, entryCredits } = getMonthTotals(md);
    const curH = (totalCreditsMin / 60).toFixed(2).replace(/\.?0+$/, "");
    const val = prompt(t("creditsPrompt"), curH);
    if (val === null) return;
    const num = parseFloat(val.replace(",", "."));
    if (isNaN(num) || num < 0) {
      showToast(t("toastInvalidCredits"));
      return;
    }
    const desiredTotalMin = Math.round(num * 60);
    if (desiredTotalMin < entryCredits) {
      md.creditsMin = 0;
      showToast(t("creditsInLogHint"));
    } else {
      md.creditsMin = desiredTotalMin - entryCredits;
    }
    saveState(); renderHome();
  });

  document.getElementById("btnStudyPlus").addEventListener("click", () => {
    const md = getMonthData(); md.studies = (md.studies || 0) + 1; saveState(); renderHome();
  });
  document.getElementById("btnStudyMinus").addEventListener("click", () => {
    const md = getMonthData(); md.studies = Math.max(0, (md.studies || 0) - 1); saveState(); renderHome();
  });

  /* === MODALES === */
  const openModal = (id) => document.getElementById(id).classList.add("open");
  const closeModals = () => document.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.remove("open"));
  document.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", closeModals));
  document.querySelectorAll(".modal-backdrop").forEach((bg) => bg.addEventListener("click", (e) => {
    if (e.target === bg) closeModals();
  }));

  document.getElementById("btnOpenAddHours").addEventListener("click", () => {
    document.getElementById("addDate").value = localDateIso();
    openModal("modalAddHours");
  });
  document.getElementById("formAddHours").addEventListener("submit", (e) => {
    e.preventDefault();
    const h = Math.max(0, parseInt(document.getElementById("addH").value || "0", 10) || 0);
    const m = Math.max(0, parseInt(document.getElementById("addM").value || "0", 10) || 0);
    const mins = h * 60 + m;
    if (mins <= 0) return showToast(t("toastMinOneMinute"));

    const entryDate = document.getElementById("addDate").value || localDateIso();
    const targetMonth = entryDate.slice(0, 7);
    getMonthData(targetMonth).entries.push({
      id: "e_" + Date.now(),
      type: document.getElementById("addType").value,
      minutes: mins,
      date: entryDate,
      note: document.getElementById("addNote").value.trim()
    });
    saveState(); populateMonths(); renderHome(); closeModals();
    document.getElementById("addNote").value = "";
    if (targetMonth !== state.activeMonth) {
      showToast(t("toastAddedMonthFmt", { val: fmtHM(mins), month: monthLabel(targetMonth) }));
    } else {
      showToast(t("toastAddedFmt", { val: fmtHM(mins) }));
    }
  });

  // Rapport mensuel
  document.getElementById("btnOpenReport").addEventListener("click", () => {
    const md = getMonthData();
    const { ministryMin, totalCreditsMin } = getMonthTotals(md);
    const monthLbl = document.getElementById("monthSelect").selectedOptions[0]?.textContent || monthLabel(state.activeMonth);

    const lines = [
      `📋 ${t("monthlyReport")} — ${monthLbl}`,
      `👤 ${state.firstName}`,
      `🕒 ${t("ministry")} : ${fmtHM(ministryMin)}`
    ];
    if (totalCreditsMin > 0) lines.push(`🏅 ${t("credits")} : ${fmtHM(totalCreditsMin)}`);
    lines.push(`📖 ${t("studies")} : ${md.studies || 0}`);

    document.getElementById("reportText").value = lines.join("\n");
    openModal("modalReport");
  });

  document.getElementById("btnCopyReport").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(document.getElementById("reportText").value);
      showToast(t("toastReportCopied"));
    } catch {
      showToast(t("toastCopyError"));
    }
  });
  document.getElementById("btnShareReport").addEventListener("click", async () => {
    const text = document.getElementById("reportText").value;
    if (navigator.share) {
      try { await navigator.share({ title: "GoodNews", text }); } catch {}
    } else {
      window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank");
    }
  });

  // Paramètres
  const openSettings = () => {
    document.getElementById("setFirstName").value = state.firstName;
    document.getElementById("setLangSelect").value = state.lang;
    document.getElementById("setStatus").value = normalizeStatus(state.status);
    document.getElementById("setGoal").value = state.goalHours;
    openModal("modalSettings");
  };
  document.getElementById("btnSettings").addEventListener("click", openSettings);
  document.getElementById("statusSubtitle").addEventListener("click", openSettings);
  document.getElementById("formSettings").addEventListener("submit", async (e) => {
    e.preventDefault();
    state.firstName = document.getElementById("setFirstName").value.trim() || "Timothée";
    state.status = normalizeStatus(document.getElementById("setStatus").value);
    state.goalHours = Math.max(0, parseInt(document.getElementById("setGoal").value || "0", 10) || 0);
    const newLang = document.getElementById("setLangSelect").value;
    saveState();
    if (newLang && newLang !== state.lang) await loadLocale(newLang, false);
    renderAvatar(); renderHome(); closeModals();
    showToast(t("toastSettingsSaved"));
  });

  // Photo de profil (avec gestion d'erreur + revokeObjectURL)
  document.getElementById("avatarTrigger").addEventListener("click", () => document.getElementById("avatarInput").click());
  document.getElementById("avatarInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const size = 256, cv = document.createElement("canvas");
        cv.width = size; cv.height = size;
        const min = Math.min(img.naturalWidth, img.naturalHeight);
        cv.getContext("2d").drawImage(img, (img.naturalWidth - min) / 2, (img.naturalHeight - min) / 2, min, min, 0, 0, size, size);
        localStorage.setItem(AVATAR_KEY, cv.toDataURL("image/jpeg", 0.82));
        renderAvatar();
        showToast(t("toastAvatarUpdated"));
      } catch {
        showToast(t("toastAvatarError"));
      } finally {
        URL.revokeObjectURL(url);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      showToast(t("toastAvatarError"));
    };
    img.src = url;
  });
  document.getElementById("btnRemoveAvatar").addEventListener("click", () => {
    localStorage.removeItem(AVATAR_KEY); renderAvatar(); closeModals(); showToast(t("toastAvatarRemoved"));
  });

  /* === EXPORT / IMPORT JSON (compatible v15 + v2/v3) === */
  document.getElementById("btnExportJson").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `goodnews-backup-${localDateIso()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  document.getElementById("btnImportJson").addEventListener("click", () => document.getElementById("importJsonInput").click());
  document.getElementById("importJsonInput").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const raw = JSON.parse(await file.text());

      if (raw && raw.state && Array.isArray(raw.state.entries)) {
        const old = raw.state;
        const months = {};
        old.entries.forEach((en) => {
          const mk = en.month || (en.date ? en.date.slice(0, 7) : ymKey());
          if (!months[mk]) months[mk] = { creditsMin: 0, studies: 0, entries: [] };
          if (en.category === "study" && Number(en.count) > 0) {
            months[mk].studies += Number(en.count);
          }
          if (Number(en.minutes) > 0) {
            months[mk].entries.push({
              id: String(en.id || Date.now() + Math.random()),
              type: en.category === "credit" ? "credit" : "ministry",
              minutes: Number(en.minutes || 0),
              date: en.date || localDateIso(),
              note: en.note || ""
            });
          }
        });

        const agenda = (old.agenda || []).map((a) => ({
          id: String(a.id || Date.now() + Math.random()),
          date: a.date || "",
          time: a.time || "09:30",
          title: a.who || a.note || t("defaultOutingTitle"),
          address: a.place || "",
          type: a.type === "study" ? "study" : "preaching",
          lat: typeof a.lat === "number" ? a.lat : undefined,
          lon: typeof a.lng === "number" ? a.lng : (typeof a.lon === "number" ? a.lon : undefined)
        }));

        const contacts = (old.contacts || []).map((c) => ({
          id: String(c.id || Date.now() + Math.random()),
          name: c.name || c.who || t("defaultContactName"),
          type: c.type === "study" || c.type === "etude" ? "etude" : "revoir",
          address: c.address || c.place || "",
          note: c.note || "",
          lat: typeof c.lat === "number" ? c.lat : undefined,
          lon: typeof c.lng === "number" ? c.lng : (typeof c.lon === "number" ? c.lon : undefined)
        }));

        const doors = (old.doorNotes || []).map((d) =>
          typeof d === "string"
            ? { id: "d_" + Math.random().toString(36).slice(2), addr: d, status: "absent" }
            : { id: String(d.id || "d_" + Math.random().toString(36).slice(2)), addr: d.addr || d.address || d.note || "", status: d.status || "absent" }
        ).filter((d) => d.addr);

        state = {
          ...defaultState,
          lang: old.lang || "fr",
          theme: old.dark === false ? "light" : "dark",
          firstName: old.name || "Timothée",
          status: normalizeStatus(old.status),
          goalHours: old.goalMinutes ? Math.round(old.goalMinutes / 60) : 15,
          activeMonth: old.monthKey || ymKey(),
          months, agenda, contacts, doors
        };

        if (Array.isArray(old.territoryDocs) && old.territoryDocs.length) {
          const importedPlans = old.territoryDocs.filter((d) => d && d.data).map((d) => ({
            id: String(d.id || "p_" + Date.now() + Math.random()),
            name: d.name || t("defaultPlanName"),
            dataUrl: d.data,
            territoryId: String(d.id || "p_" + Date.now())
          }));
          savePlansList(importedPlans, true);
        }
      } else if (raw && typeof raw === "object") {
        state = {
          ...defaultState,
          ...raw,
          status: normalizeStatus(raw.status),
          months: raw.months && typeof raw.months === "object" ? raw.months : {},
          agenda: Array.isArray(raw.agenda) ? raw.agenda : [],
          contacts: Array.isArray(raw.contacts) ? raw.contacts : [],
          doors: Array.isArray(raw.doors) ? raw.doors : [],
          timer: { ...defaultState.timer, ...(raw.timer || {}) }
        };
      } else {
        throw new Error("Invalid");
      }

      saveState();
      applyTheme();
      await loadLocale(state.lang, false);
      renderMapPins();
      closeModals();
      showToast(t("toastBackupRestored"));
    } catch {
      showToast(t("toastInvalidJson"));
    }
  });

  /* === LOCALISATION DEPUIS UNE LISTE (AGENDA / CONTACTS) === */
  async function locateItemOnMap(item, listRef, rerender) {
    if (typeof item.lat === "number" && typeof item.lon === "number") {
      switchTab("territories");
      switchTerritoryMode("map");
      setTimeout(() => {
        initMap();
        if (map) map.setView([item.lat, item.lon], 17);
      }, 180);
      return;
    }
    if (!item.address) return showToast(t("toastAddressNotFound"));
    showToast(t("toastSearching"));
    const coords = await geocodeAddress(item.address);
    if (!listRef().some((x) => String(x.id) === String(item.id))) return;
    if (!coords) return showToast(t("toastAddressNotFound"));
    item.lat = coords.lat;
    item.lon = coords.lon;
    saveState();
    rerender();
    switchTab("territories");
    setTimeout(() => {
      initMap();
      if (map) map.setView([item.lat, item.lon], 17);
    }, 150);
  }

  /* === AGENDA === */
  function renderAgenda() {
    const list = document.getElementById("agendaList");
    const items = [...state.agenda].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    if (!items.length) { list.innerHTML = `<p class="empty-msg">${escapeHtml(t("noOutings"))}</p>`; return; }
    list.innerHTML = items.map((a) => `
      <div class="list-item">
        <div class="list-item-main">
          <strong>${a.type === "study" ? "📖 " : "📅 "}${escapeHtml(a.title)}</strong>
          <small>${escapeHtml(a.date)} • 🕒 ${escapeHtml(a.time)}</small>
          ${a.address ? `<small>📍 ${escapeHtml(a.address)}${typeof a.lat === "number" ? " ✓" : ""}</small>` : ""}
        </div>
        <div class="item-actions">
          ${a.address ? `<button type="button" class="mini-btn" data-loc-ag="${escapeHtml(a.id)}" title="${escapeHtml(t("locateOnMapTitle"))}">📍</button>` : ""}
          <button type="button" class="mini-btn" data-del-ag="${escapeHtml(a.id)}">🗑</button>
        </div>
      </div>
    `).join("");
    list.querySelectorAll("[data-del-ag]").forEach((b) => {
      b.addEventListener("click", () => {
        state.agenda = state.agenda.filter((x) => String(x.id) !== b.dataset.delAg);
        saveState(); renderAgenda(); renderHome(); renderMapPins();
      });
    });
    list.querySelectorAll("[data-loc-ag]").forEach((b) => {
      b.addEventListener("click", () => {
        const item = state.agenda.find((x) => String(x.id) === b.dataset.locAg);
        if (item) locateItemOnMap(item, () => state.agenda, renderAgenda);
      });
    });
  }

  document.getElementById("formAgenda").addEventListener("submit", async (e) => {
    e.preventDefault();
    const item = {
      id: "ag_" + Date.now(),
      date: document.getElementById("agDate").value,
      time: document.getElementById("agTime").value || "09:30",
      title: document.getElementById("agTitle").value.trim(),
      type: document.getElementById("agType").value,
      address: document.getElementById("agAddress").value.trim()
    };
    state.agenda.push(item);
    document.getElementById("agTitle").value = "";
    document.getElementById("agAddress").value = "";
    saveState(); renderAgenda(); renderHome(); showToast(t("toastOutingAdded"));

    if (item.address) {
      const coords = await geocodeAddress(item.address);
      if (!state.agenda.some((x) => x.id === item.id)) return;
      if (coords) {
        item.lat = coords.lat; item.lon = coords.lon;
        saveState(); renderAgenda(); renderMapPins();
        showToast(t("toastOutingPinned"));
      } else {
        showToast(t("toastAddressNotFound"));
      }
    }
  });

  /* === CONTACTS (À REVOIR / ÉTUDES) === */
  function renderContacts() {
    const q = (document.getElementById("ctSearch").value || "").toLowerCase();
    const list = document.getElementById("contactsList");
    const items = state.contacts.filter((c) =>
      ((c.name || "") + " " + (c.address || "") + " " + (c.note || "")).toLowerCase().includes(q)
    );
    if (!items.length) { list.innerHTML = `<p class="empty-msg">${escapeHtml(t("noContacts"))}</p>`; return; }
    list.innerHTML = items.map((c) => `
      <div class="list-item">
        <div class="list-item-main">
          <strong>${escapeHtml(c.name)} <span class="badge">${c.type === "etude" ? "📖 " + escapeHtml(t("ctTypeEtude")) : escapeHtml(t("ctTypeRevoir"))}</span></strong>
          ${c.address ? `<small>📍 ${escapeHtml(c.address)}${typeof c.lat === "number" ? " ✓" : ""}</small>` : ""}
          ${c.note ? `<small>${escapeHtml(c.note)}</small>` : ""}
        </div>
        <div class="item-actions">
          ${c.address ? `<button type="button" class="mini-btn" data-loc-ct="${escapeHtml(c.id)}" title="${escapeHtml(t("locateOnMapTitle"))}">📍</button>` : ""}
          <button type="button" class="mini-btn" data-del-ct="${escapeHtml(c.id)}">🗑</button>
        </div>
      </div>
    `).join("");
    list.querySelectorAll("[data-del-ct]").forEach((b) => {
      b.addEventListener("click", () => {
        state.contacts = state.contacts.filter((x) => String(x.id) !== b.dataset.delCt);
        saveState(); renderContacts(); renderMapPins();
      });
    });
    list.querySelectorAll("[data-loc-ct]").forEach((b) => {
      b.addEventListener("click", () => {
        const item = state.contacts.find((x) => String(x.id) === b.dataset.locCt);
        if (item) locateItemOnMap(item, () => state.contacts, renderContacts);
      });
    });
  }

  document.getElementById("formContact").addEventListener("submit", async (e) => {
    e.preventDefault();
    const item = {
      id: "ct_" + Date.now(),
      name: document.getElementById("ctName").value.trim(),
      type: document.getElementById("ctType").value,
      address: document.getElementById("ctAddress").value.trim(),
      note: document.getElementById("ctNote").value.trim()
    };
    state.contacts.unshift(item);
    e.target.reset();
    saveState(); renderContacts(); showToast(t("toastContactSaved"));

    if (item.address) {
      const coords = await geocodeAddress(item.address);
      if (!state.contacts.some((x) => x.id === item.id)) return;
      if (coords) {
        item.lat = coords.lat; item.lon = coords.lon;
        saveState(); renderContacts(); renderMapPins();
        showToast(t("toastAddressPinned"));
      } else {
        showToast(t("toastAddressNotFound"));
      }
    }
  });
  document.getElementById("ctSearch").addEventListener("input", renderContacts);

  /* === TERRITOIRES : MULTI-TERRITOIRES (PDF / PHOTO) & PORTES === */
  let savedPlans = (() => { try { return JSON.parse(localStorage.getItem(PLANS_KEY) || "[]"); } catch { return []; } })();
  savedPlans = savedPlans.map((p, i) => ({ ...p, territoryId: p.territoryId || String(p.id || ("t_" + i)) }));
  let activePlan = savedPlans[0] || null;
  let doorFilter = "all";
  let planZoom = 1, planRot = 0;

  function savePlansList(nextList, replaceActive = false) {
    try {
      localStorage.setItem(PLANS_KEY, JSON.stringify(nextList));
      savedPlans = nextList;
      if (replaceActive) activePlan = savedPlans[0] || null;
      return true;
    } catch {
      showToast(t("toastStorageFull"));
      return false;
    }
  }

  function populateTerritoryFilter() {
    const sel = document.getElementById("doorTerritoryFilter");
    if (!sel) return;
    const opts = [`<option value="all">${escapeHtml(t("territoryAll"))}</option>`];
    savedPlans.forEach((p) => {
      const tid = p.territoryId || p.id;
      opts.push(`<option value="${escapeHtml(tid)}">${escapeHtml(p.name || t("defaultPlanName"))}</option>`);
    });
    sel.innerHTML = opts.join("");
    if (doorFilter !== "all" && !savedPlans.some((p) => (p.territoryId || p.id) === doorFilter)) {
      doorFilter = "all";
    }
    sel.value = doorFilter;
  }

  function renderPlans() {
    populateTerritoryFilter();
    const tb = document.getElementById("planToolbar");
    const box = document.getElementById("planPreviewBox");
    const img = document.getElementById("planPreviewImg");
    const list = document.getElementById("savedPlansList");
    if (activePlan && activePlan.dataUrl) {
      tb.hidden = false; box.hidden = false;
      img.src = activePlan.dataUrl;
      const baseW = Math.max(200, box.clientWidth - 18);
      img.style.width = `${Math.round(baseW * planZoom)}px`;
      img.style.transform = `rotate(${planRot}deg)`;
      img.style.margin = planRot % 180 !== 0 ? "40px auto" : "0 auto";
    } else {
      tb.hidden = true; box.hidden = true;
    }
    list.innerHTML = savedPlans.map((p) => {
      const isAct = activePlan && String(activePlan.id) === String(p.id);
      const statusTxt = p.dataUrl
        ? (isAct ? t("planDisplayed") : t("planTapEye"))
        : t("territoryFileHint");
      return `
      <div class="list-item">
        <div class="list-item-main">
          <strong style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${p.dataUrl ? "📄" : "🗂"} ${escapeHtml(p.name)}${isAct ? " • ★" : ""}</strong>
          <small>${escapeHtml(statusTxt)}</small>
        </div>
        <div class="item-actions">
          ${p.dataUrl ? `<button type="button" class="mini-btn" data-view-plan="${escapeHtml(p.id)}">👁</button>` : `<button type="button" class="mini-btn" data-select-terr="${escapeHtml(p.id)}">★</button>`}
          <button type="button" class="mini-btn" data-rename-plan="${escapeHtml(p.id)}" title="${escapeHtml(t("territoryRenameTitle"))}">✏️</button>
          <button type="button" class="mini-btn" data-del-plan="${escapeHtml(p.id)}">🗑</button>
        </div>
      </div>`;
    }).join("");

    list.querySelectorAll("[data-view-plan]").forEach((b) => b.addEventListener("click", () => {
      activePlan = savedPlans.find((x) => String(x.id) === b.dataset.viewPlan) || null;
      doorFilter = activePlan ? (activePlan.territoryId || activePlan.id) : "all";
      planZoom = 1; planRot = 0; renderPlans(); renderDoors();
    }));
    list.querySelectorAll("[data-select-terr]").forEach((b) => b.addEventListener("click", () => {
      activePlan = savedPlans.find((x) => String(x.id) === b.dataset.selectTerr) || null;
      doorFilter = activePlan ? (activePlan.territoryId || activePlan.id) : "all";
      renderPlans(); renderDoors();
    }));
    list.querySelectorAll("[data-rename-plan]").forEach((b) => b.addEventListener("click", () => {
      const target = savedPlans.find((x) => String(x.id) === b.dataset.renamePlan);
      if (!target) return;
      const nextName = prompt(t("territoryRenamePrompt"), target.name);
      if (nextName === null) return;
      const trimmed = nextName.trim();
      if (!trimmed) return;
      const nextList = savedPlans.map((x) => String(x.id) === String(target.id) ? { ...x, name: trimmed } : x);
      if (savePlansList(nextList)) {
        if (activePlan && String(activePlan.id) === String(target.id)) activePlan = { ...activePlan, name: trimmed };
        renderPlans();
        showToast(t("toastTerritoryRenamed"));
      }
    }));
    list.querySelectorAll("[data-del-plan]").forEach((b) => b.addEventListener("click", () => {
      if (!confirm(t("confirmDeleteTerritory"))) return;
      const next = savedPlans.filter((x) => String(x.id) !== b.dataset.delPlan);
      if (savePlansList(next)) {
        if (activePlan && String(activePlan.id) === b.dataset.delPlan) activePlan = savedPlans[0] || null;
        renderPlans(); renderDoors();
      }
    }));
  }

  document.getElementById("formAddTerritory")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const inp = document.getElementById("territoryNameInput");
    const name = (inp?.value || "").trim() || `${t("defaultPlanName")} ${savedPlans.length + 1}`;
    const tid = "t_" + Date.now();
    const terr = { id: tid, territoryId: tid, name, dataUrl: null };
    const next = [terr, ...savedPlans];
    if (savePlansList(next)) {
      activePlan = terr;
      doorFilter = tid;
      if (inp) inp.value = "";
      renderPlans(); renderDoors();
      showToast(t("toastTerritorySaved"));
    }
  });

  function ensurePdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    return new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
      s.onload = () => {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
        res(window.pdfjsLib);
      };
      s.onerror = () => rej(new Error("pdf_unavailable"));
      document.head.appendChild(s);
    });
  }

  document.getElementById("btnImportPlan").addEventListener("click", () => document.getElementById("planFileInput").click());
  document.getElementById("planFileInput").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    showToast(t("toastPlanLoading"));
    let objUrl = null;
    try {
      const cv = document.createElement("canvas");
      if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
        const pdfjs = await ensurePdfJs();
        const pdf = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
        const page = await pdf.getPage(1);
        const vp = page.getViewport({ scale: 1.5 });
        const ratio = Math.min(1, 1400 / Math.max(vp.width, vp.height));
        const finalVp = page.getViewport({ scale: 1.5 * ratio });
        cv.width = finalVp.width; cv.height = finalVp.height;
        await page.render({ canvasContext: cv.getContext("2d"), viewport: finalVp }).promise;
      } else {
        objUrl = URL.createObjectURL(file);
        const img = await new Promise((res, rej) => {
          const i = new Image();
          i.onload = () => res(i);
          i.onerror = rej;
          i.src = objUrl;
        });
        const ratio = Math.min(1, 1400 / Math.max(img.naturalWidth, img.naturalHeight));
        cv.width = Math.round(img.naturalWidth * ratio);
        cv.height = Math.round(img.naturalHeight * ratio);
        cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
      }
      const nameInp = document.getElementById("territoryNameInput");
      const customName = (nameInp?.value || "").trim();
      const tid = "t_" + Date.now();
      const plan = { id: "p_" + Date.now(), territoryId: tid, name: customName || file.name, dataUrl: cv.toDataURL("image/jpeg", 0.8) };
      const next = [plan, ...savedPlans];
      if (savePlansList(next)) {
        activePlan = plan; doorFilter = tid; planZoom = 1; planRot = 0;
        if (nameInp) nameInp.value = "";
        renderPlans(); renderDoors(); showToast(t("toastPlanDisplayed"));
      }
    } catch (err) {
      showToast(err && err.message === "pdf_unavailable" ? t("toastPdfUnavailable") : t("toastPlanError"));
    } finally {
      if (objUrl) URL.revokeObjectURL(objUrl);
    }
  });

  document.getElementById("btnPlanZoomIn").addEventListener("click", () => { planZoom = Math.min(3, planZoom + 0.25); renderPlans(); });
  document.getElementById("btnPlanZoomOut").addEventListener("click", () => { planZoom = Math.max(0.5, planZoom - 0.25); renderPlans(); });
  document.getElementById("btnPlanRotate").addEventListener("click", () => { planRot = (planRot + 90) % 360; renderPlans(); });

  /* === TERRITOIRES : PORTES === */
  function doorStatusLabel(status) {
    if (status === "revoir") return t("doorRevoir");
    if (status === "fait") return t("doorFait");
    return t("doorAbsent");
  }

  function territoryNameById(tid) {
    if (!tid) return "";
    const hit = savedPlans.find((p) => (p.territoryId || p.id) === tid);
    return hit ? hit.name : "";
  }

  document.getElementById("doorTerritoryFilter")?.addEventListener("change", (e) => {
    doorFilter = e.target.value || "all";
    renderDoors();
  });

  function renderDoors() {
    populateTerritoryFilter();
    const list = document.getElementById("doorsList");
    const items = doorFilter === "all"
      ? state.doors
      : state.doors.filter((d) => (d.territoryId || "") === doorFilter);
    if (!items.length) { list.innerHTML = `<p class="empty-msg">${escapeHtml(t("noDoors"))}</p>`; return; }
    list.innerHTML = items.map((d) => {
      const tLabel = doorFilter === "all" ? territoryNameById(d.territoryId) : "";
      return `
      <div class="list-item">
        <div class="list-item-main">
          <strong>${escapeHtml(d.addr)}</strong>
          ${tLabel ? `<small>🗂 ${escapeHtml(tLabel)}</small>` : ""}
        </div>
        <div class="item-actions">
          <button type="button" class="badge" data-cycle-door="${escapeHtml(d.id)}" style="cursor:pointer;">${escapeHtml(doorStatusLabel(d.status))}</button>
          <button type="button" class="mini-btn" data-del-door="${escapeHtml(d.id)}">🗑</button>
        </div>
      </div>`;
    }).join("");
    list.querySelectorAll("[data-cycle-door]").forEach((b) => b.addEventListener("click", () => {
      const item = state.doors.find((x) => String(x.id) === b.dataset.cycleDoor);
      if (!item) return;
      const order = ["absent", "revoir", "fait"];
      item.status = order[(order.indexOf(item.status) + 1) % order.length];
      saveState(); renderDoors();
    }));
    list.querySelectorAll("[data-del-door]").forEach((b) => b.addEventListener("click", () => {
      state.doors = state.doors.filter((x) => String(x.id) !== b.dataset.delDoor);
      saveState(); renderDoors();
    }));
  }

  document.getElementById("formDoor").addEventListener("submit", (e) => {
    e.preventDefault();
    const addr = document.getElementById("doorInput").value.trim();
    if (!addr) return;
    const tid = doorFilter !== "all" ? doorFilter : (activePlan ? (activePlan.territoryId || activePlan.id) : "");
    state.doors.unshift({ id: "d_" + Date.now(), addr, status: document.getElementById("doorStatus").value, territoryId: tid });
    document.getElementById("doorInput").value = "";
    saveState(); renderDoors();
  });

  /* === CARTE INTERACTIVE (Leaflet + fonds Google Maps Plan / Satellite) === */
  function refreshMapLabels() {
    if (!map || !googlePlanLayer || !googleSatLayer) return;
    if (layerControl) map.removeControl(layerControl);
    const overlays = {};
    overlays[t("mapLayerPlan")] = googlePlanLayer;
    overlays[t("mapLayerSat")] = googleSatLayer;
    layerControl = L.control.layers(overlays, null, { collapsed: false }).addTo(map);
    renderMapPins();
  }

  function initMap() {
    if (typeof L === "undefined") return;
    if (map) {
      setTimeout(() => { map.invalidateSize(); renderMapPins(); }, 150);
      return;
    }
    map = L.map("mapBox").setView([47.7508, 7.3359], 13);
    map.attributionControl.setPrefix(false);

    googlePlanLayer = L.tileLayer("https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}", {
      maxZoom: 20, attribution: "© Google Maps"
    });
    googleSatLayer = L.tileLayer("https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}", {
      maxZoom: 20, attribution: "© Google Maps"
    });
    googlePlanLayer.addTo(map);
    refreshMapLabels();
  }

  function renderMapPins() {
    if (!map || typeof L === "undefined") return;
    if (pinsLayer) pinsLayer.clearLayers();
    else pinsLayer = L.layerGroup().addTo(map);

    const addPin = (lat, lon, color, html) => {
      const gmUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;
      L.circleMarker([lat, lon], {
        radius: 8, fillColor: color, color: "#FFFFFF", weight: 2, fillOpacity: 0.95
      }).bindPopup(`${html}<br><a class="gm-link" href="${gmUrl}" target="_blank" rel="noopener">🧭 ${escapeHtml(t("goToGMaps"))}</a>`).addTo(pinsLayer);
    };

    state.agenda.forEach((a) => {
      if (typeof a.lat === "number" && typeof a.lon === "number") {
        const isStudy = a.type === "study";
        const badge = isStudy ? `📖 ${escapeHtml(t("popupStudy"))}` : `📅 ${escapeHtml(t("popupOuting"))}`;
        addPin(a.lat, a.lon, isStudy ? "#A855F7" : "#22C55E",
          `<strong>${badge} : ${escapeHtml(a.title)}</strong><br>` +
          `${escapeHtml(a.date)} • ${escapeHtml(a.time)}` +
          (a.address ? `<br><small>📍 ${escapeHtml(a.address)}</small>` : "")
        );
      }
    });

    state.contacts.forEach((c) => {
      if (typeof c.lat === "number" && typeof c.lon === "number") {
        const isStudy = c.type === "etude";
        const badge = isStudy ? `📖 ${escapeHtml(t("popupStudy"))}` : `📒 ${escapeHtml(t("popupRevoir"))}`;
        addPin(c.lat, c.lon, isStudy ? "#A855F7" : "#3B82F6",
          `<strong>${badge} : ${escapeHtml(c.name)}</strong>` +
          (c.address ? `<br><small>📍 ${escapeHtml(c.address)}</small>` : "") +
          (c.note ? `<br><small>${escapeHtml(c.note)}</small>` : "")
        );
      }
    });

    const coords = [];
    pinsLayer.eachLayer((l) => { if (l.getLatLng) coords.push(l.getLatLng()); });
    if (coords.length === 1) map.setView(coords[0], 16);
    else if (coords.length > 1) map.fitBounds(coords, { padding: [30, 30], maxZoom: 16 });
  }

  document.getElementById("btnLocateMe").addEventListener("click", () => {
    if (!navigator.geolocation) return showToast(t("toastGpsUnsupported"));
    showToast(t("toastGpsSearching"));
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        initMap();
        const { latitude, longitude, accuracy } = pos.coords;
        map.setView([latitude, longitude], 17);
        if (mapMarker) mapMarker.remove();
        if (accuracyCircle) accuracyCircle.remove();
        accuracyCircle = L.circle([latitude, longitude], {
          radius: Math.max(5, accuracy || 10),
          color: "#DFB054", fillColor: "#DFB054", fillOpacity: 0.12, weight: 1
        }).addTo(map);
        mapMarker = L.marker([latitude, longitude]).addTo(map)
          .bindPopup(`<strong>${escapeHtml(t("youAreHere"))}</strong><br><small>${escapeHtml(t("accuracyLabel"))} : ~${Math.round(accuracy || 0)} m</small>`).openPopup();
      },
      () => showToast(t("toastGpsDenied")),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  });

  document.getElementById("formMapSearch").addEventListener("submit", async (e) => {
    e.preventDefault();
    const q = document.getElementById("mapSearchInput").value.trim();
    if (!q) return;
    showToast(t("toastSearching"));
    const hit = await geocodeAddress(q);
    if (!hit) return showToast(t("toastPlaceNotFound"));
    initMap();
    map.setView([hit.lat, hit.lon], 17);
    if (mapMarker) mapMarker.remove();
    const gmUrl = `https://www.google.com/maps/search/?api=1&query=${hit.lat},${hit.lon}`;
    mapMarker = L.marker([hit.lat, hit.lon]).addTo(map)
      .bindPopup(`<strong>${escapeHtml(hit.label)}</strong><br><a class="gm-link" href="${gmUrl}" target="_blank" rel="noopener">🧭 ${escapeHtml(t("goToGMaps"))}</a>`).openPopup();
  });

  /* === NAVIGATION & BARRE DU HAUT === */
  let territoryMode = "map";
  function switchTerritoryMode(mode) {
    territoryMode = mode === "plan" ? "plan" : "map";
    const isMap = territoryMode === "map";
    const btnMap = document.getElementById("btnModeMap");
    const btnPlan = document.getElementById("btnModePlan");
    const panelMap = document.getElementById("territoryPanelMap");
    const panelPlan = document.getElementById("territoryPanelPlan");
    if (btnMap) { btnMap.classList.toggle("active", isMap); btnMap.setAttribute("aria-selected", String(isMap)); }
    if (btnPlan) { btnPlan.classList.toggle("active", !isMap); btnPlan.setAttribute("aria-selected", String(!isMap)); }
    if (panelMap) panelMap.hidden = !isMap;
    if (panelPlan) panelPlan.hidden = isMap;
    if (isMap) setTimeout(initMap, 120);
    else renderPlans();
  }
  document.getElementById("btnModeMap")?.addEventListener("click", () => switchTerritoryMode("map"));
  document.getElementById("btnModePlan")?.addEventListener("click", () => switchTerritoryMode("plan"));

  function switchTab(tabName) {
    document.querySelectorAll(".tab-pane").forEach((p) => p.classList.toggle("active", p.id === "tab-" + tabName));
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabName));
    if (tabName === "territories") switchTerritoryMode(territoryMode);
  }
  document.querySelectorAll(".nav-btn").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)));
  document.getElementById("cardNextOutings").addEventListener("click", () => switchTab("agenda"));
  document.getElementById("btnBell").addEventListener("click", () => switchTab("agenda"));
  document.getElementById("btnToggleLogAll").addEventListener("click", () => { showAllLogs = !showAllLogs; renderHome(); });

  document.getElementById("btnTheme").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState(); applyTheme();
  });
  document.getElementById("langSelect").addEventListener("change", (e) => {
    loadLocale(e.target.value, true);
  });
  document.getElementById("monthSelect").addEventListener("change", (e) => {
    state.activeMonth = e.target.value;
    saveState(); renderHome();
  });

  function renderAll() {
    renderAvatar(); renderHome(); renderTimer(); renderAgenda(); renderContacts(); renderPlans(); renderDoors();
  }

  // Enregistrement Service Worker (optionnel, seulement http(s)/localhost)
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  // Initialisation
  (async () => {
    document.getElementById("agDate").value = localDateIso();
    populateLangSelectors();
    applyTheme();
    applyI18n();
    renderAll();
    startTick();
    await loadLangIndex();
    if (state.lang && state.lang !== "fr") {
      await loadLocale(state.lang, false);
    }
  })();
    const GOAL_BY_STATUS = { publisher: 0, aux_pioneer: 15, reg_pioneer: 50, spec_pioneer: 100 };
  let obStep = 1;

  function syncOnboardingSelectors() {
    const obLang = document.getElementById("obLangSelect");
    if (obLang) {
      obLang.innerHTML = langList.map((l) =>
        `<option value="${escapeHtml(l.code)}">${escapeHtml(l.name || l.label || l.code.toUpperCase())}</option>`
      ).join("");
      obLang.value = state.lang || "fr";
    }
    const obName = document.getElementById("obNameInput");
    if (obName) obName.value = state.firstName && state.firstName !== "Timothée" ? state.firstName : "";
    const obStatus = document.getElementById("obStatusSelect");
    const obGoal = document.getElementById("obGoalInput");
    if (obStatus) obStatus.value = normalizeStatus(state.status);
    if (obGoal) obGoal.value = Number.isFinite(Number(state.goalHours)) ? state.goalHours : 15;
  }

  function showOnboardingStep(step) {
    obStep = Math.min(3, Math.max(1, step));
    [1, 2, 3].forEach((n) => {
      const el = document.getElementById("obStep" + n);
      if (el) el.hidden = n !== obStep;
    });
    document.querySelectorAll(".ob-dot").forEach((d) => {
      d.classList.toggle("active", Number(d.dataset.obStep) <= obStep);
    });
  }

  function openOnboarding(force = false) {
    const overlay = document.getElementById("onboardingOverlay");
    if (!overlay) return;
    if (!force && state.hasCompletedSetup) { overlay.hidden = true; return; }
    syncOnboardingSelectors();
    showOnboardingStep(1);
    overlay.hidden = false;
  }

  
  const obLangEl = document.getElementById("obLangSelect");
  const obNext1El = document.getElementById("obNext1");
  let obLocalePromise = Promise.resolve(true);

  async function applyOnboardingLang(code, notify = true) {
    const langCode = code || "fr";
    state.lang = langCode;
    saveState();

    if (langCode === "fr") {
      activeDict = FR_FALLBACK;
      applyI18n();
      syncOnboardingSelectors();
      return true;
    }

    const ok = await loadLocale(langCode, notify);
    if (!ok) {
      try {
        const res = await fetch(`/locales/${encodeURIComponent(langCode)}.json`);
        if (res.ok) {
          const dict = await res.json();
          if (dict && typeof dict === "object") {
            localeCache[langCode] = dict;
            activeDict = dict;
            applyI18n();
            syncOnboardingSelectors();
            return true;
          }
        }
      } catch {}
    }

    applyI18n();
    syncOnboardingSelectors();
    return ok;
  }

  obLangEl?.addEventListener("change", (e) => {
    obLocalePromise = applyOnboardingLang(e.target.value, true);
  });

  obNext1El?.addEventListener("click", async () => {
    if (obNext1El.disabled) return;
    obNext1El.disabled = true;
    try {
      await obLocalePromise;
      const selected = obLangEl?.value || state.lang || "fr";
      if (state.lang !== selected || activeDict === FR_FALLBACK && selected !== "fr") {
        await applyOnboardingLang(selected, false);
      } else {
        applyI18n();
      }
      showOnboardingStep(2);
    } finally {
      obNext1El.disabled = false;
    }
  });


  document.getElementById("obBack2")?.addEventListener("click", () => showOnboardingStep(1));
  document.getElementById("obNext2")?.addEventListener("click", () => {
    const val = (document.getElementById("obNameInput")?.value || "").trim();
    if (val) state.firstName = val;
    showOnboardingStep(3);
  });
  document.getElementById("obStatusSelect")?.addEventListener("change", (e) => {
    const st = normalizeStatus(e.target.value);
    const goalInp = document.getElementById("obGoalInput");
    if (goalInp && st in GOAL_BY_STATUS) goalInp.value = GOAL_BY_STATUS[st];
  });
  document.getElementById("obBack3")?.addEventListener("click", () => showOnboardingStep(2));
  document.getElementById("obFinish")?.addEventListener("click", () => {
    const nameVal = (document.getElementById("obNameInput")?.value || "").trim();
    if (nameVal) state.firstName = nameVal;
    state.status = normalizeStatus(document.getElementById("obStatusSelect")?.value || state.status);
    state.goalHours = Math.max(0, Number(document.getElementById("obGoalInput")?.value || 0));
    state.hasCompletedSetup = true;
    saveState();
    renderAll();
    document.getElementById("onboardingOverlay").hidden = true;
  });

  function openSpotlightModal() {
    const body = document.getElementById("spotlightBody");
    if (!body) return;
    const { grandTotalMin } = getMonthTotals();
    const goalMin = (state.goalHours || 0) * 60;
    const upcoming = (state.agenda || []).slice(0, 3);
    const pending = (state.contacts || []).filter((c) => c.type !== "etude" && c.type !== "study").slice(0, 3);
    const parts = [
      `<div class="spotlight-hero"><strong>${escapeHtml(t("spotlightGoal"))}</strong><div>${escapeHtml(fmtHM(grandTotalMin))} / ${escapeHtml(fmtHM(goalMin))}</div></div>`
    ];
    if (upcoming.length) {
      parts.push(`<div class="spotlight-item"><strong>${escapeHtml(t("spotlightAgenda"))}</strong>` +
        upcoming.map((a) => `<div>• ${escapeHtml(a.date || "")} — ${escapeHtml(a.title || "")}</div>`).join("") + `</div>`);
    }
    if (pending.length) {
      parts.push(`<div class="spotlight-item"><strong>${escapeHtml(t("spotlightRevoir"))}</strong>` +
        pending.map((c) => `<div>• ${escapeHtml(c.name || "")}${c.address ? " (" + escapeHtml(c.address) + ")" : ""}</div>`).join("") + `</div>`);
    }
    if (!upcoming.length && !pending.length) {
      parts.push(`<p class="empty-msg">${escapeHtml(t("spotlightEmpty"))}</p>`);
    }
    body.innerHTML = parts.join("");
    openModal("modalSpotlight");
  }

  const bellBtn = document.getElementById("btnBell");
  if (bellBtn) {
    bellBtn.replaceWith(bellBtn.cloneNode(true));
    document.getElementById("btnBell")?.addEventListener("click", openSpotlightModal);
  }

  setTimeout(() => openOnboarding(false), 120);

})();

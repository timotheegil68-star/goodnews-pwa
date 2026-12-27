;(() => {
  const STORAGE_KEY = "goodnews_v2_state";
  const PLANS_KEY = "goodnews_v2_plans";
  const AVATAR_KEY = "goodnews_v2_avatar";
  const LOCALE_CACHE_PREFIX = "goodnews_locale_";

  const SVG = {
    moon: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    sun: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
    play: `<svg class="ico-ctrl ico-fill" viewBox="0 0 24 24" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
    pause: `<svg class="ico-ctrl ico-fill" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>`,
    clock: `<svg class="ico-xs" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>`,
    award: `<svg class="ico-xs" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
    book: `<svg class="ico-xs" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    calendar: `<svg class="ico-xs" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    pin: `<svg class="ico-xs" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    trash: `<svg class="ico-xs" viewBox="0 0 24 24" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`,
    eye: `<svg class="ico-xs" viewBox="0 0 24 24" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
    star: `<svg class="ico-xs" viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    edit: `<svg class="ico-xs" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
    file: `<svg class="ico-xs" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
    folder: `<svg class="ico-xs" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
    cloud: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>`
  };

  const CRF_FALLBACK = {
    _dir: "ltr",
    _locale: "fr-RE",
    hello: "Bonzour",
    themeTitle: "Tèm",
    remindersTitle: "Bann rapèl",
    settingsTitle: "Réglaz",
    langLabel: "Lang",
    monthLabel: "Mwa",
    changePhotoTitle: "Sanz la foto",
    timer: "Krono",
    reset: "Remèt zérot",
    start: "Démare",
    pause: "Poz",
    stop: "Arété",
    timerNote: "Krono",
    ministry: "Prédikasion",
    credits: "Krédi d'èr",
    studies: "Létid",
    daysLeft: "zour i rès",
    perWeek: "/ samenn",
    serviceYear: "Ané d'sèrvis",
    goalWord: "Obzéktif",
    creditsTapTitle: "Tape pou rant bann zèr",
    creditsPrompt: "Konbyen d'èr krédi an tou (èks. 2 sansa 1.5) :",
    creditsInLogHint: "Sanz sansa tir bann krédi dan lo Zournal d'aktivité.",
    addHours: "Azout bann zèr",
    sendReport: "Rapor lo mwa",
    nextOutings: "Proshinn sorti & L'aktivité",
    activityLog: "Zournal d'aktivité & Koréksion",
    seeAll: "War tout ›",
    seeLess: "Réduir",
    noEntries: "Poin d'aktivité anrozistré lo mwa la.",
    navHome: "Lakèy",
    navAgenda: "Azenda",
    navNotes: "Pou r'war",
    navTerritories: "Téritwar",
    status_aux_pioneer: "Pionnié logsilyèr",
    status_reg_pioneer: "Pionnié permanan",
    status_publisher: "Proklamatèr",
    status_spec_pioneer: "Pionnié spésial",
    planOuting: "Planié in sorti",
    date: "Dat",
    time: "L'èr",
    notePlace: "Androi / Dalon / Ti nòt",
    phAgTitle: "Èks. Randé-vou prédikasion...",
    type: "Tip",
    agTypePreaching: "Randé-vou",
    agTypeStudy: "Létid",
    addressMap: "Adrés (pou la kart, si ou vë)",
    phAgAddress: "Èks. 10 ri de la Pé",
    save: "Anrozistré",
    upcomingOutings: "Bann sorti planié",
    noOutings: "Poin d'sorti planié pou l'instan.",
    defaultOutingTitle: "Randé-vou",
    addContact: "Azout in moun pou r'war / létid",
    name: "Nom / Ti non",
    phCtName: "Èks. Marc",
    category: "Katégori",
    ctTypeRevoir: "Pou r'war",
    ctTypeEtude: "Létid",
    address: "Adrés",
    phCtAddress: "Èks. 12 ri bann Flèr",
    topic: "Sizé / Proshinn kestion",
    phCtNote: "Sizé palé, l'èr ou vë...",
    phCtSearch: "Reshers in non, in ri...",
    noContacts: "Poin d'moun anrozistré.",
    defaultContactName: "Moun",
    territoryPlan: "Plan PDF / Foto lo téritwar",
    importPlan: "Anvwa PDF / Foto",
    planDisplayed: "Afishé",
    planTapEye: "Tape si lo zié pou afishé",
    defaultPlanName: "Plan",
    doorTracker: "Swivi bann port / Imèb",
    phDoorInput: "Èks. 14 Ri de la Pé",
    doorAbsent: "Absan",
    doorRevoir: "Pou r'war",
    doorFait: "Fé",
    doorCourrier: "Kourié",
    doorTelephone: "Téléfòn",
    noDoors: "Poin d'port anrozistré.",
    interactiveMap: "Kart intéraktiv",
    myPosition: "Androi mi lé",
    phMapSearch: "Reshers in ri, in vil...",
    go: "Alon",
    legendOuting: "Randé-vou (Azenda)",
    legendRevoir: "Pou r'war",
    legendStudy: "Létid",
    mapLayerPlan: "Plan",
    mapLayerSat: "Satélit",
    mapLayerOsm: "OpenStreetMap",
    goToGMaps: "Alé (Google Maps)",
    youAreHere: "Ou lé t'isi",
    accuracyLabel: "Précizion",
    locateOnMapTitle: "Mèt / war si la kart",
    popupStudy: "Létid",
    popupRevoir: "Pou r'war",
    popupOuting: "Randé-vou",
    hours: "Zèr",
    minutes: "Minis",
    noteOptional: "Ti nòt (si ou vë)",
    phAddNote: "Èks. Port-an-port, prézantwar...",
    monthlyReport: "Rapor lo mwa",
    copy: "Kopié",
    share: "Partazé",
    settings: "Réglaz & Sovgard",
    firstName: "Ti non",
    statusLabel: "Statut",
    monthlyGoal: "Obzéktif lo mwa (bann zèr)",
    exportJson: "Èkspor JSON",
    importJson: "Impor JSON",
    shareBackup: "Anvwa si lo cloud / Partazé",
    backupShareText: "Sovgard GoodNews (JSON)",
    removePhoto: "Tir la foto profil",
    toastEntryDeleted: "Antré la été tiré",
    toastLessThanMin: "Mwé d'inn minit la pasé.",
    toastSavedFmt: "+{val} anrozistré !",
    toastAddedFmt: "+{val} azouté !",
    toastAddedMonthFmt: "+{val} azouté ({month}) !",
    toastMinOneMinute: "Mèt omwin 1 minit.",
    toastReportCopied: "Rapor kopié !",
    toastCopyError: "Inposib kopié.",
    toastSettingsSaved: "Réglaz anrozistré !",
    toastAvatarUpdated: "Foto profil mis à zour !",
    toastAvatarError: "Foto pa bon sansa inposib lir.",
    toastAvatarRemoved: "Foto tiré",
    toastBackupRestored: "Sovgard réstoré !",
    toastBackupAvatarSkipped: "Foto ignoré (memwar plenn sansa fòrma pa bon).",
    toastShareBackupFallback: "Fichié lofet : anvwa si out cloud (Drive, OneDrive...).",
    toastInvalidJson: "Fichié JSON pa bon.",
    toastOutingAdded: "Sorti azouté !",
    toastOutingPinned: "Randé-vou mèt si la kart !",
    toastAddressNotFound: "Adrés pa d'moun si la kart.",
    toastContactSaved: "Moun anrozistré !",
    toastAddressPinned: "Adrés mèt si la kart !",
    toastStorageFull: "Memwar plenn : tir in ansien plan.",
    toastPlanLoading: "Plan lofet...",
    toastPlanDisplayed: "Plan afishé !",
    toastPlanError: "Problèm : fichié inposib lir.",
    toastPdfUnavailable: "Lektèr PDF pa la",
    toastGpsUnsupported: "GPS pa sipòrté.",
    toastGpsSearching: "Reshers GPS...",
    toastGpsDenied: "Pozizion konfié sansa pa la.",
    toastSearching: "Reshers...",
    toastPlaceNotFound: "Androi pa d'moun.",
    toastOsmFallback: "Google Maps pa d'moun : bascul OpenStreetMap.",
    toastLangLoadedFmt: "Lang : {name}",
    toastLangFallback: "Inposib sharzé la lang la.",
    toastInvalidCredits: "Valèr pa bon.",
    territoryModeMap: "Kart",
    territoryModePlan: "Plan téritwar",
    territoryAll: "Tout téritwar",
    territoryNamePh: "Non / Niméro (èks. Téritwar 4)",
    territoryFileHint: "Plan / Foto (si ou vë) — ou pé osi kréé in téritwar san fichié.",
    territoryRenameTitle: "Rénomé",
    territoryRenamePrompt: "Nouvo non lo téritwar :",
    toastTerritorySaved: "Téritwar anrozistré !",
    toastTerritoryRenamed: "Téritwar rénomé !",
    confirmDeleteTerritory: "Tir lo téritwar la ?",
    territoryFinishButton: "Téritwar fini",
    territoryAskNewButton: "Demann inn nouvo",
    territoryDoneDate: "✓ Fini lo {d}",
    territoryRequestMessage: 'Bonzour, moin la fini lo téritwar "{n}" ({d}). Ès ou pé donn a moin inn nouvo siouplé ? Mersi !',
    agendaDoneLabel: "Fé / Marké fini",
    agendaDeleteLabel: "Tiré",
    agendaMoreDatesFmt: "+{n} ot dat",
    agendaDeleteSeriesFmt: "Tir tout la séri ({n})",
    agendaDoneToast: "Randé-vou fini aster !",
    agendaDeleteSeriesConfirmFmt: "Tir tout bann {n} dat la séri la ?",
    onboardingTitle: "Bienvini dan GoodNews",
    onboardingStep1Title: "Kèl lang ou koz ?",
    onboardingStep2Title: "Kossa i lé out ti non ?",
    onboardingStep2Ph: "Out ti non...",
    onboardingStep3Title: "Kossa out statut èk out obzéktif ?",
    onboardingGoalHint: "Obzéktif lo mwa (bann zèr)",
    onboardingNext: "Suivan",
    onboardingBack: "Retour",
    onboardingFinish: "Komanse aster",
    onboardingRelaunch: "Roul ankor l'asistan d'lakèy",
    spotlightTitle: "Bann rapèl",
    spotlightEmpty: "Poin d'rapèl urzan pou l'instan.",
    spotlightAgenda: "Proshinn sorti",
    spotlightRevoir: "Moun pou r'war i rès",
    spotlightGoal: "Progression lo obzéktif",
    confirmResetTimer: "Remèt lo krono à 00:00 ?",
    privacyNote: "Tout out bann doné i rès t'isi si out téléfòn. Pansi fë in Èkspor JSON souvan.",
    backupReminder: "Pansi sovgard out bann doné souvan (Réglaz → Èkspor JSON).",
    spotReplayBtn: "War ankor lo tito Spotlight",
    spotSkip: "Pasé",
    spotNext: "Suivan →",
    spotFinish: "Fini ✓",
    spot1Title: "Krono & Obzéktif",
    spot1Desc: "Démare, mèt poz épi anrozistré out bann zèr prédikasion an un klik.",
    spot2Title: "Bann ti kontwar",
    spot2Desc: "Swiv out krédi d'èr épi out bann létid biblik.",
    spot3Title: "Azout & Rapor",
    spot3Desc: "Azout bann zèr par ou-mèm sansa partaz out rapor lo mwa si WhatsApp.",
    spot4Title: "Navigasion",
    spot4Desc: "Pas fasilman ant Lakèy, Azenda, 'Pou r'war' épi Téritwar.",
    spot5Title: "Réglaz & Sovgard",
    spot5Desc: "Sanz la lang, out obzéktif sansa sovgard out doné an JSON.",
    next_visit_title: "Proshinn vizit / létid",
    next_visit_go: "Alon"
  };

  const DEFAULT_LANG_INDEX = [
    { code: "crf", label: "Kréol Rénioné", name: "Kréol Rénioné", dir: "ltr" },
    { code: "fr", label: "Français", name: "Français", dir: "ltr" },
    { code: "en", label: "English", name: "English", dir: "ltr" },
    { code: "af", label: "Afrikaans", name: "Afrikaans", dir: "ltr" },
    { code: "es", label: "Español", name: "Español", dir: "ltr" },
    { code: "it", label: "Italiano", name: "Italiano", dir: "ltr" },
    { code: "de", label: "Deutsch", name: "Deutsch", dir: "ltr" },
    { code: "pt", label: "Português", name: "Português", dir: "ltr" },
    { code: "nl", label: "Nederlands", name: "Nederlands", dir: "ltr" },
    { code: "pl", label: "Polski", name: "Polski", dir: "ltr" },
    { code: "ro", label: "Română", name: "Română", dir: "ltr" },
    { code: "sq", label: "Shqip", name: "Shqip", dir: "ltr" },
    { code: "rom", label: "Romani", name: "Romani", dir: "ltr" },
    { code: "ru", label: "Русский", name: "Русский", dir: "ltr" },
    { code: "uk", label: "Українська", name: "Українська", dir: "ltr" },
    { code: "tr", label: "Türkçe", name: "Türkçe", dir: "ltr" },
    { code: "ar", label: "العربية", name: "العربية", dir: "rtl" },
    { code: "hi", label: "हिन्दी", name: "हिन्दी", dir: "ltr" },
    { code: "zh", label: "中文 (简体)", name: "中文 (简体)", dir: "ltr" },
    { code: "ja", label: "日本語", name: "日本語", dir: "ltr" },
    { code: "ko", label: "한국어", name: "한국어", dir: "ltr" },
    { code: "sw", label: "Kiswahili", name: "Kiswahili", dir: "ltr" },
    { code: "tl", label: "Tagalog", name: "Tagalog", dir: "ltr" },
    { code: "vi", label: "Tiếng Việt", name: "Tiếng Việt", dir: "ltr" },
    { code: "he", label: "עברית", name: "עברית", dir: "rtl" },
    { code: "el", label: "Ελληνικά", name: "Ελληνικά", dir: "ltr" },
    { code: "ee", label: "Eʋegbe", name: "Eʋegbe", dir: "ltr" },
    { code: "km", label: "ខ្មែរ", name: "ខ្មែរ", dir: "ltr" },
    { code: "lo", label: "ລາວ", name: "ລາວ", dir: "ltr" },
    { code: "sr", label: "Српски", name: "Српски", dir: "ltr" },
    { code: "hr", label: "Hrvatski", name: "Hrvatski", dir: "ltr" }
  ];

  let langList = [...DEFAULT_LANG_INDEX];
  const localeCache = {};
  let activeDict = CRF_FALLBACK;

  function localDateIso(d = new Date()) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  };
  const ymKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;

  const isValidMonthKey = (k) => typeof k === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(k);
  const isValidLangCodeFormat = (c) => typeof c === "string" && /^[a-z]{2,3}(?:-[a-z0-9]+)?$/i.test(c);
  const hasLangCode = (c) => typeof c === "string" && langList.some((l) => l.code === c);
  const isSafeImageDataUrl = (url) =>
    typeof url === "string" && /^data:image\/(?:jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=\s]+$/i.test(url);
  const isValidLatLon = (lat, lon) =>
    typeof lat === "number" && Number.isFinite(lat) && lat >= -90 && lat <= 90 &&
    typeof lon === "number" && Number.isFinite(lon) && lon >= -180 && lon <= 180;

  function parseNonNegNumber(val, fallback) {
    if (val === null || val === undefined || val === "") return fallback;
    const n = Number(val);
    return Number.isFinite(n) && n >= 0 ? n : fallback;
  };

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
  };

  const defaultState = {
    lang: "crf",
    theme: "dark",
    firstName: "",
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

  function sanitizeState(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return structuredClone(defaultState);

    const months = {};
    if (raw.months && typeof raw.months === "object" && !Array.isArray(raw.months)) {
      for (const [k, md] of Object.entries(raw.months)) {
        if (!isValidMonthKey(k) || !md || typeof md !== "object" || Array.isArray(md)) continue;
        months[k] = {
          creditsMin: parseNonNegNumber(md.creditsMin, 0),
          studies: Math.floor(parseNonNegNumber(md.studies, 0)),
          entries: Array.isArray(md.entries)
            ? md.entries
                .filter((en) => en && typeof en === "object" && !Array.isArray(en))
                .map((en) => ({
                  id: String(en.id ?? ("e_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7))),
                  type: en.type === "credit" ? "credit" : "ministry",
                  minutes: Math.round(parseNonNegNumber(en.minutes, 0)),
                  date: typeof en.date === "string" ? en.date : "",
                  note: typeof en.note === "string" ? en.note : ""
                }))
            : []
        };
      }
    }

    const agenda = Array.isArray(raw.agenda)
      ? raw.agenda
          .filter((a) => a && typeof a === "object" && !Array.isArray(a))
          .map((a) => ({
            id: String(a.id ?? ("ag_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7))),
            date: typeof a.date === "string" ? a.date : "",
            time: typeof a.time === "string" ? a.time : "09:30",
            title: typeof a.title === "string" ? a.title : "",
            type: a.type === "study" ? "study" : "preaching",
            address: typeof a.address === "string" ? a.address : "",
            ...(isValidLatLon(a.lat, a.lon) ? { lat: a.lat, lon: a.lon } : {})
          }))
      : [];

    const contacts = Array.isArray(raw.contacts)
      ? raw.contacts
          .filter((c) => c && typeof c === "object" && !Array.isArray(c))
          .map((c) => ({
            id: String(c.id ?? ("ct_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7))),
            name: typeof c.name === "string" ? c.name : "",
            type: c.type === "etude" || c.type === "study" ? "etude" : "revoir",
            address: typeof c.address === "string" ? c.address : "",
            phone: typeof c.phone === "string" ? c.phone : "",
            note: typeof c.note === "string" ? c.note : "",
            ...(isValidLatLon(c.lat, c.lon) ? { lat: c.lat, lon: c.lon } : {})
          }))
      : [];

    const doors = Array.isArray(raw.doors)
      ? raw.doors
          .filter((d) => d && typeof d === "object" && !Array.isArray(d))
          .map((d) => ({
            id: String(d.id ?? ("d_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7))),
            addr: typeof d.addr === "string" ? d.addr : "",
            status: ["absent", "revoir", "fait", "courrier", "telephone"].includes(d.status) ? d.status : "absent",
            territoryId: typeof d.territoryId === "string" ? d.territoryId : ""
          }))
          .filter((d) => d.addr)
      : [];

    const rawTimer = raw.timer && typeof raw.timer === "object" && !Array.isArray(raw.timer) ? raw.timer : {};
    const timer = {
      running: Boolean(rawTimer.running),
      startedAt: typeof rawTimer.startedAt === "number" && Number.isFinite(rawTimer.startedAt) ? rawTimer.startedAt : null,
      elapsedSec: parseNonNegNumber(rawTimer.elapsedSec, 0)
    };

    const lang = raw.lang === "rc" ? "crf" : (isValidLangCodeFormat(raw.lang) ? raw.lang : "crf");
    return {
      lang,
      theme: raw.theme === "light" ? "light" : "dark",
      firstName: typeof raw.firstName === "string" ? raw.firstName : "",
      status: normalizeStatus(raw.status),
      goalHours: parseNonNegNumber(raw.goalHours, 15),
      hasCompletedSetup: Boolean(raw.hasCompletedSetup),
      activeMonth: isValidMonthKey(raw.activeMonth) ? raw.activeMonth : ymKey(),
      months,
      agenda,
      contacts,
      doors,
      timer
    };
  };

  let state = (() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      return sanitizeState(saved);
    } catch {
      return structuredClone(defaultState);
    }
  })();

  let showAllLogs = false;
  let timerInterval = null;
  let map = null, mapMarker = null, accuracyCircle = null, pinsLayer = null;
  let lastSearchHit = null;
  let layerControl = null, googlePlanLayer = null, googleSatLayer = null, osmLayer = null;
  let googleTileErrors = 0, googleTileLoaded = false, osmFallbackDone = false;

  const saveState = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch { showToast(t("toastStorageFull")); }
  };

  const I18N_FALLBACKS = {
    crf: {
      next_visit_title: "Proshinn vizit / létid", next_visit_go: "Alon",
      agendaDoneLabel: "Fé / Marké fini", agendaDeleteLabel: "Tiré",
      agendaMoreDatesFmt: "+{n} ot dat", agendaDeleteSeriesFmt: "Tir tout la séri ({n})",
      agendaDoneToast: "Randé-vou fini aster !", agendaDeleteSeriesConfirmFmt: "Tir tout bann {n} dat la séri la ?",
      agendaPastDateToast: "Dat la fini pasé."
    },
    fr: {
      next_visit_title: "Prochaine visite / étude", next_visit_go: "Y aller",
      agendaDoneLabel: "Marquer comme fait", agendaDeleteLabel: "Supprimer",
      agendaMoreDatesFmt: "+{n} autres dates", agendaDeleteSeriesFmt: "Supprimer toute la série ({n})",
      agendaDoneToast: "Rendez-vous terminé !", agendaDeleteSeriesConfirmFmt: "Supprimer les {n} dates de cette série ?",
      agendaPastDateToast: "Cette date est déjà passée."
    },
    en: {
      next_visit_title: "Next visit / study", next_visit_go: "Go",
      agendaDoneLabel: "Mark done", agendaDeleteLabel: "Delete",
      agendaMoreDatesFmt: "+{n} more dates", agendaDeleteSeriesFmt: "Delete entire series ({n})",
      agendaDoneToast: "Appointment completed!", agendaDeleteSeriesConfirmFmt: "Delete all {n} dates in this series?",
      agendaPastDateToast: "This date has already passed."
    },
    af: {
      next_visit_title: "Volgende herbesoek / studie", next_visit_go: "Gaan",
      agendaDoneLabel: "Merk as voltooi", agendaDeleteLabel: "Skrap",
      agendaMoreDatesFmt: "+{n} ander datums", agendaDeleteSeriesFmt: "Skrap hele reeks ({n})",
      agendaDoneToast: "Afspraak voltooi!", agendaDeleteSeriesConfirmFmt: "Skrap al {n} datums in hierdie reeks?",
      agendaPastDateToast: "Hierdie datum het reeds verbygegaan."
    },
    es: {
      next_visit_title: "Próxima visita / estudio", next_visit_go: "Ir",
      agendaDoneLabel: "Marcar como hecho", agendaDeleteLabel: "Eliminar",
      agendaMoreDatesFmt: "+{n} fechas más", agendaDeleteSeriesFmt: "Eliminar toda la serie ({n})",
      agendaDoneToast: "¡Cita completada!", agendaDeleteSeriesConfirmFmt: "¿Eliminar las {n} fechas de esta serie?",
      agendaPastDateToast: "Esta fecha ya pasó."
    },
    it: {
      next_visit_title: "Prossima visita / studio", next_visit_go: "Vai",
      agendaDoneLabel: "Segna come fatto", agendaDeleteLabel: "Elimina",
      agendaMoreDatesFmt: "+{n} altre date", agendaDeleteSeriesFmt: "Elimina tutta la serie ({n})",
      agendaDoneToast: "Appuntamento completato!", agendaDeleteSeriesConfirmFmt: "Eliminare tutte le {n} date di questa serie?",
      agendaPastDateToast: "Questa data è già passata."
    },
    de: {
      next_visit_title: "Nächster Besuch / Studium", next_visit_go: "Los",
      agendaDoneLabel: "Als erledigt markieren", agendaDeleteLabel: "Löschen",
      agendaMoreDatesFmt: "+{n} weitere Termine", agendaDeleteSeriesFmt: "Ganze Serie löschen ({n})",
      agendaDoneToast: "Termin erledigt!", agendaDeleteSeriesConfirmFmt: "Alle {n} Termine dieser Serie löschen?",
      agendaPastDateToast: "Dieses Datum liegt in der Vergangenheit."
    },
    pt: {
      next_visit_title: "Próxima visita / estudo", next_visit_go: "Ir",
      agendaDoneLabel: "Marcar como concluído", agendaDeleteLabel: "Excluir",
      agendaMoreDatesFmt: "+{n} outras datas", agendaDeleteSeriesFmt: "Excluir toda a série ({n})",
      agendaDoneToast: "Compromisso concluído!", agendaDeleteSeriesConfirmFmt: "Excluir todas as {n} datas desta série?",
      agendaPastDateToast: "Esta data já passou."
    },
    nl: {
      next_visit_title: "Volgend bezoek / studie", next_visit_go: "Gaan",
      agendaDoneLabel: "Markeer als voltooid", agendaDeleteLabel: "Verwijderen",
      agendaMoreDatesFmt: "+{n} andere datums", agendaDeleteSeriesFmt: "Hele reeks verwijderen ({n})",
      agendaDoneToast: "Afspraak voltooid!", agendaDeleteSeriesConfirmFmt: "Alle {n} datums van deze reeks verwijderen?",
      agendaPastDateToast: "Deze datum is al voorbij."
    },
    pl: {
      next_visit_title: "Następna wizyta / studium", next_visit_go: "Jedź",
      agendaDoneLabel: "Oznacz jako gotowe", agendaDeleteLabel: "Usuń",
      agendaMoreDatesFmt: "+{n} kolejnych dat", agendaDeleteSeriesFmt: "Usuń całą serię ({n})",
      agendaDoneToast: "Spotkanie zakończone!", agendaDeleteSeriesConfirmFmt: "Usunąć wszystkie {n} daty z tej serii?",
      agendaPastDateToast: "Ta data już minęła."
    },
    ro: {
      next_visit_title: "Următoarea vizită / studiu", next_visit_go: "Mergi",
      agendaDoneLabel: "Marchează ca finalizat", agendaDeleteLabel: "Șterge",
      agendaMoreDatesFmt: "+{n} alte date", agendaDeleteSeriesFmt: "Șterge toată seria ({n})",
      agendaDoneToast: "Programare finalizată!", agendaDeleteSeriesConfirmFmt: "Ștergi toate cele {n} date din această serie?",
      agendaPastDateToast: "Această dată a trecut deja."
    },
    sq: {
      next_visit_title: "Vizita / studimi i radhës", next_visit_go: "Shko",
      agendaDoneLabel: "Shëno si të kryer", agendaDeleteLabel: "Fshi",
      agendaMoreDatesFmt: "+{n} data të tjera", agendaDeleteSeriesFmt: "Fshi gjithë serinë ({n})",
      agendaDoneToast: "Takimi përfundoi!", agendaDeleteSeriesConfirmFmt: "Të fshihen të gjitha {n} datat e kësaj serie?",
      agendaPastDateToast: "Kjo datë ka kaluar."
    },
    rom: {
      next_visit_title: "Avutni vizita / studium", next_visit_go: "Dža",
      agendaDoneLabel: "Kerdo", agendaDeleteLabel: "Chos",
      agendaMoreDatesFmt: "+{n} aver divesa", agendaDeleteSeriesFmt: "Chos sa e serija ({n})",
      agendaDoneToast: "Agorisardo!", agendaDeleteSeriesConfirmFmt: "Te chosel pes sa le {n} divesa?",
      agendaPastDateToast: "O dives nakhljas."
    },
    ru: {
      next_visit_title: "Следующее посещение / изучение", next_visit_go: "Маршрут",
      agendaDoneLabel: "Отметить выполненным", agendaDeleteLabel: "Удалить",
      agendaMoreDatesFmt: "Ещё дат: +{n}", agendaDeleteSeriesFmt: "Удалить всю серию ({n})",
      agendaDoneToast: "Встреча завершена!", agendaDeleteSeriesConfirmFmt: "Удалить все даты ({n}) этой серии?",
      agendaPastDateToast: "Эта дата уже прошла."
    },
    uk: {
      next_visit_title: "Наступні відвідини / вивчення", next_visit_go: "Маршрут",
      agendaDoneLabel: "Позначити виконаним", agendaDeleteLabel: "Видалити",
      agendaMoreDatesFmt: "Ще дат: +{n}", agendaDeleteSeriesFmt: "Видалити всю серію ({n})",
      agendaDoneToast: "Зустріч завершено!", agendaDeleteSeriesConfirmFmt: "Видалити всі дати ({n}) цієї серії?",
      agendaPastDateToast: "Ця дата вже минула."
    },
    tr: {
      next_visit_title: "Sonraki ziyaret / tetkik", next_visit_go: "Git",
      agendaDoneLabel: "Tamamlandı işaretle", agendaDeleteLabel: "Sil",
      agendaMoreDatesFmt: "+{n} tarih daha", agendaDeleteSeriesFmt: "Tüm seriyi sil ({n})",
      agendaDoneToast: "Randevu tamamlandı!", agendaDeleteSeriesConfirmFmt: "Bu serideki {n} tarihin tümü silinsin mi?",
      agendaPastDateToast: "Bu tarih zaten geçti."
    },
    ar: {
      next_visit_title: "الزيارة / الدرس القادم", next_visit_go: "انطلاق",
      agendaDoneLabel: "تحديد كمكتمل", agendaDeleteLabel: "حذف",
      agendaMoreDatesFmt: "+{n} مواعيد أخرى", agendaDeleteSeriesFmt: "حذف السلسلة بالكامل ({n})",
      agendaDoneToast: "تم الموعد!", agendaDeleteSeriesConfirmFmt: "هل تريد حذف جميع المواعيد ({n}) في هذه السلسلة؟",
      agendaPastDateToast: "هذا التاريخ قد مضى."
    },
    hi: {
      next_visit_title: "अगली भेंट / अध्ययन", next_visit_go: "चलें",
      agendaDoneLabel: "पूर्ण चिह्नित करें", agendaDeleteLabel: "हटाएँ",
      agendaMoreDatesFmt: "+{n} और तारीखें", agendaDeleteSeriesFmt: "पूरी श्रृंखला हटाएँ ({n})",
      agendaDoneToast: "भेंट पूरी हुई!", agendaDeleteSeriesConfirmFmt: "इस श्रृंखला की सभी {n} तारीखें हटाएँ?",
      agendaPastDateToast: "यह तारीख बीत चुकी है।"
    },
    zh: {
      next_visit_title: "下次续访 / 圣经课程", next_visit_go: "前往",
      agendaDoneLabel: "标记为已完成", agendaDeleteLabel: "删除",
      agendaMoreDatesFmt: "另有 {n} 个日期", agendaDeleteSeriesFmt: "删除整个系列 ({n})",
      agendaDoneToast: "预约已完成！", agendaDeleteSeriesConfirmFmt: "确定删除此系列的全部 {n} 个日期吗？",
      agendaPastDateToast: "该日期已过。"
    },
    ja: {
      next_visit_title: "次の訪問 / 研究", next_visit_go: "行く",
      agendaDoneLabel: "完了にする", agendaDeleteLabel: "削除",
      agendaMoreDatesFmt: "他 +{n} 件の日程", agendaDeleteSeriesFmt: "シリーズをすべて削除 ({n})",
      agendaDoneToast: "予定が完了しました！", agendaDeleteSeriesConfirmFmt: "このシリーズの全 {n} 件を削除しますか？",
      agendaPastDateToast: "この日付はすでに過ぎています。"
    },
    ko: {
      next_visit_title: "다음 방문 / 연구", next_visit_go: "가기",
      agendaDoneLabel: "완료로 표시", agendaDeleteLabel: "삭제",
      agendaMoreDatesFmt: "+{n}개의 다른 날짜", agendaDeleteSeriesFmt: "전체 시리즈 삭제 ({n})",
      agendaDoneToast: "일정이 완료되었습니다!", agendaDeleteSeriesConfirmFmt: "이 시리즈의 날짜 {n}개를 모두 삭제하시겠습니까?",
      agendaPastDateToast: "이미 지난 날짜입니다."
    },
    sw: {
      next_visit_title: "Ziara / funzo lijalo", next_visit_go: "Nenda",
      agendaDoneLabel: "Weka alama imekamilika", agendaDeleteLabel: "Futa",
      agendaMoreDatesFmt: "+tarehe {n} zaidi", agendaDeleteSeriesFmt: "Futa mfululizo wote ({n})",
      agendaDoneToast: "Miadi imekamilika!", agendaDeleteSeriesConfirmFmt: "Futa tarehe zote {n} za mfululizo huu?",
      agendaPastDateToast: "Tarehe hii imeshapita."
    },
    tl: {
      next_visit_title: "Susunod na dalaw / pag-aaral", next_visit_go: "Pumunta",
      agendaDoneLabel: "Markahang tapos na", agendaDeleteLabel: "Burahin",
      agendaMoreDatesFmt: "+{n} pang petsa", agendaDeleteSeriesFmt: "Burahin ang buong serye ({n})",
      agendaDoneToast: "Tapos na ang tipanan!", agendaDeleteSeriesConfirmFmt: "Burahin ang lahat ng {n} petsa sa seryeng ito?",
      agendaPastDateToast: "Lumipas na ang petsang ito."
    },
    vi: {
      next_visit_title: "Lần viếng thăm / học tiếp theo", next_visit_go: "Đi",
      agendaDoneLabel: "Đánh dấu hoàn thành", agendaDeleteLabel: "Xóa",
      agendaMoreDatesFmt: "+{n} ngày khác", agendaDeleteSeriesFmt: "Xóa toàn bộ chuỗi ({n})",
      agendaDoneToast: "Đã hoàn thành lịch hẹn!", agendaDeleteSeriesConfirmFmt: "Xóa tất cả {n} ngày trong chuỗi này?",
      agendaPastDateToast: "Ngày này đã qua."
    },
    he: {
      next_visit_title: "הביקור / השיעור הבא", next_visit_go: "צא",
      agendaDoneLabel: "סמן כבוצע", agendaDeleteLabel: "מחק",
      agendaMoreDatesFmt: "+{n} תאריכים נוספים", agendaDeleteSeriesFmt: "מחק את כל הסדרה ({n})",
      agendaDoneToast: "הפגישה הושלמה!", agendaDeleteSeriesConfirmFmt: "למחוק את כל {n} התאריכים בסדרה זו?",
      agendaPastDateToast: "תאריך זה כבר עבר."
    },
    el: {
      next_visit_title: "Επόμενη επίσκεψη / μελέτη", next_visit_go: "Μετάβαση",
      agendaDoneLabel: "Σήμανση ως ολοκληρωμένο", agendaDeleteLabel: "Διαγραφή",
      agendaMoreDatesFmt: "+{n} ακόμη ημερομηνίες", agendaDeleteSeriesFmt: "Διαγραφή όλης της σειράς ({n})",
      agendaDoneToast: "Το ραντεβού ολοκληρώθηκε!", agendaDeleteSeriesConfirmFmt: "Διαγραφή και των {n} ημερομηνιών αυτής της σειράς;",
      agendaPastDateToast: "Αυτή η ημερομηνία έχει ήδη περάσει."
    },
    ee: {
      next_visit_title: "Tɔtrɔyi / nusɔsrɔ̃ si gbɔna", next_visit_go: "Yi",
      agendaDoneLabel: "De dzesi be wowɔe", agendaDeleteLabel: "Tutui",
      agendaMoreDatesFmt: "+ŋkeke {n} bubuwo", agendaDeleteSeriesFmt: "Tutu ɖoɖoa katã ({n})",
      agendaDoneToast: "Ðoɖoa wu enu!", agendaDeleteSeriesConfirmFmt: "Èdi be yeatutu ŋkeke {n} siawo katãa?",
      agendaPastDateToast: "Ŋkeke sia va yi xoxo."
    },
    km: {
      next_visit_title: "ការត្រឡប់ទៅជួប / សិក្សាបន្ទាប់", next_visit_go: "ទៅ",
      agendaDoneLabel: "គូសចំណាំថារួចរាល់", agendaDeleteLabel: "លុប",
      agendaMoreDatesFmt: "+{n} កាលបរិច្ឆេទទៀត", agendaDeleteSeriesFmt: "លុបស៊េរីទាំងមូល ({n})",
      agendaDoneToast: "ការណាត់ជួបបានបញ្ចប់!", agendaDeleteSeriesConfirmFmt: "លុបកាលបរិច្ឆេទទាំង {n} ក្នុងស៊េរីនេះឬ?",
      agendaPastDateToast: "កាលបរិច្ឆេទនេះបានកន្លងផុតហើយ។"
    },
    lo: {
      next_visit_title: "ການກັບໄປຢາມ / ສຶກສາຄັ້ງຕໍ່ໄປ", next_visit_go: "ໄປ",
      agendaDoneLabel: "ໝາຍວ່າສຳເລັດແລ້ວ", agendaDeleteLabel: "ລຶບ",
      agendaMoreDatesFmt: "+{n} ວັນທີອື່ນ", agendaDeleteSeriesFmt: "ລຶບທັງຊຸດ ({n})",
      agendaDoneToast: "ນັດໝາຍສຳເລັດແລ້ວ!", agendaDeleteSeriesConfirmFmt: "ລຶບທັງ {n} ວັນທີໃນຊຸດນີ້ບໍ?",
      agendaPastDateToast: "ວັນທີນີ້ຜ່ານໄປແລ້ວ."
    },
    sr: {
      next_visit_title: "Следећа посета / курс", next_visit_go: "Крени",
      agendaDoneLabel: "Означи као завршено", agendaDeleteLabel: "Избриши",
      agendaMoreDatesFmt: "+{n} других датума", agendaDeleteSeriesFmt: "Избриши целу серију ({n})",
      agendaDoneToast: "Договор је завршен!", agendaDeleteSeriesConfirmFmt: "Избрисати свих {n} датума у овој серији?",
      agendaPastDateToast: "Овај датум је већ прошао."
    },
    hr: {
      next_visit_title: "Sljedeći posjet / tečaj", next_visit_go: "Kreni",
      agendaDoneLabel: "Označi kao završeno", agendaDeleteLabel: "Izbriši",
      agendaMoreDatesFmt: "+{n} drugih datuma", agendaDeleteSeriesFmt: "Izbriši cijelu seriju ({n})",
      agendaDoneToast: "Dogovor je završen!", agendaDeleteSeriesConfirmFmt: "Izbrisati svih {n} datuma u ovoj seriji?",
      agendaPastDateToast: "Ovaj je datum već prošao."
    }
  };

  function t(key, vars) {
    const langFb = I18N_FALLBACKS[state.lang] || I18N_FALLBACKS.fr;
    let str = (activeDict && activeDict[key] !== undefined)
      ? activeDict[key]
      : (langFb && langFb[key] !== undefined
          ? langFb[key]
          : (CRF_FALLBACK[key] !== undefined ? CRF_FALLBACK[key] : key));
    if (vars && typeof str === "string") {
      for (const [k, v] of Object.entries(vars)) {
        str = str.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
      }
    }
    return str;
  };

  function escapeHtml(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  };

  function getMonthData(key = state.activeMonth) {
    if (!state.months[key]) state.months[key] = { creditsMin: 0, studies: 0, entries: [] };
    if (!Array.isArray(state.months[key].entries)) state.months[key].entries = [];
    return state.months[key];
  };

  function fmtHM(totalMin) {
    const m = Math.max(0, Math.round(totalMin));
    return `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")}`;
  };

  function fmtClock(sec) {
    const s = Math.max(0, Math.floor(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    return h > 0
      ? `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`
      : `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  };

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 2700);
  };

  function populateLangSelectors() {
    const topSel = document.getElementById("langSelect");
    const setSel = document.getElementById("setLangSelect");
    const html = langList.map((l) =>
      `<option value="${escapeHtml(l.code)}">${escapeHtml(l.name || l.label || l.code.toUpperCase())}</option>`
    ).join("");
    if (topSel) topSel.innerHTML = html;
    if (setSel) setSel.innerHTML = html;
  };

  async function loadLangIndex() {
    try {
      const res = await fetch("./locales/index.json");
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          const valid = data.filter((l) => l && typeof l === "object" && isValidLangCodeFormat(l.code));
          if (valid.length) {
            langList = valid;
            populateLangSelectors();
          }
        }
      }
    } catch {}
  };

  function detectInitialLang() {
    const nav = (navigator.language || "fr").toLowerCase();
    if (nav.startsWith("fr")) return "fr";
    if (nav.startsWith("en")) return "en";
    const base = nav.split("-")[0];
    return hasLangCode(base) ? base : "fr";
  };

  async function loadLocale(code, notify = false) {
    if (!hasLangCode(code)) {
      if (notify) showToast(t("toastLangFallback"));
      return false;
    }

    let dict = localeCache[code];
    if (!dict) {
      try {
        const res = await fetch(`./locales/${encodeURIComponent(code)}.json`);
        if (res.ok) {
          const parsed = await res.json();
          if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
            dict = parsed;
            localeCache[code] = dict;
            try { localStorage.setItem(LOCALE_CACHE_PREFIX + code, JSON.stringify(dict)); } catch {}
          }
        }
      } catch {}
    }

    if (!dict) {
      try {
        const cached = JSON.parse(localStorage.getItem(LOCALE_CACHE_PREFIX + code) || "null");
        if (cached && typeof cached === "object" && !Array.isArray(cached)) {
          dict = cached;
          localeCache[code] = cached;
        }
      } catch {}
    }

    if (!dict && code === "crf") {
      dict = CRF_FALLBACK;
      localeCache.crf = CRF_FALLBACK;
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
  };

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

    if (hasLangCode(state.lang)) {
      const topSel = document.getElementById("langSelect");
      const setSel = document.getElementById("setLangSelect");
      if (topSel) topSel.value = state.lang;
      if (setSel) setSel.value = state.lang;
    }
    populateMonths();
  };

  async function geocodeAddress(address) {
    if (!address || !address.trim()) return null;
    const q = encodeURIComponent(address.trim());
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
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${q}`);
      if (res.ok) {
        const [hit] = await res.json();
        if (hit) return { lat: parseFloat(hit.lat), lon: parseFloat(hit.lon), label: hit.display_name || address.trim() };
      }
    } catch {}
    return null;
  };

  function monthLabel(ym) {
    const [y, m] = ym.split("-").map(Number);
    if (Array.isArray(activeDict.months) && activeDict.months[m - 1]) {
      return `${activeDict.months[m - 1]} ${y}`;
    }

    const d = new Date(y, m - 1, 1);
    const locale = activeDict._locale || (state.lang === "rom" ? "fr-FR" : state.lang);
    try {
      const lbl = d.toLocaleDateString(locale, { month: "long", year: "numeric" });
      return lbl.charAt(0).toUpperCase() + lbl.slice(1);
    } catch {
      return ym;
    }
  };

  function populateMonths() {
    const sel = document.getElementById("monthSelect");
    if (!sel) return;
    const today = new Date();
    const keys = new Set();
    for (let i = -8; i <= 2; i++) keys.add(ymKey(new Date(today.getFullYear(), today.getMonth() + i, 1)));
    Object.keys(state.months).forEach((k) => { if (isValidMonthKey(k)) keys.add(k); });
    if (isValidMonthKey(state.activeMonth)) keys.add(state.activeMonth);

    const sorted = [...keys].sort().reverse();
    sel.innerHTML = sorted.map((val) =>
      `<option value="${val}"${val === state.activeMonth ? " selected" : ""}>${escapeHtml(monthLabel(val))}</option>`
    ).join("");
  };

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btnTheme = document.getElementById("btnTheme");
    if (btnTheme) {
      btnTheme.dataset.themeIcon = state.theme;
      btnTheme.innerHTML = state.theme === "dark" ? SVG.moon : SVG.sun;
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", state.theme === "dark" ? "#08120C" : "#F4F6F1");
  };

  function renderAvatar() {
    const dataUrl = localStorage.getItem(AVATAR_KEY);
    const img = document.getElementById("avatarImg");
    const fb = document.getElementById("avatarFallback");
    if (!img || !fb) return;
    if (isSafeImageDataUrl(dataUrl)) {
      img.src = dataUrl; img.hidden = false; fb.hidden = true;
    } else if ((state.firstName || "").trim()) {
      img.hidden = true; fb.hidden = false;
      fb.textContent = state.firstName.trim().charAt(0).toUpperCase();
    } else {
      img.src = "./icon-192.png"; img.hidden = false; fb.hidden = true;
    }
  };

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
  };

  function getMonthTotals(md = getMonthData()) {
    const ministryMin = (md.entries || []).filter((e) => e.type !== "credit").reduce((s, e) => s + (Number(e.minutes) || 0), 0);
    const entryCredits = (md.entries || []).filter((e) => e.type === "credit").reduce((s, e) => s + (Number(e.minutes) || 0), 0);
    const manualCredits = Number(md.creditsMin) || 0;
    const totalCreditsMin = manualCredits + entryCredits;
    return { ministryMin, entryCredits, manualCredits, totalCreditsMin, grandTotalMin: ministryMin + totalCreditsMin };
  };

  function renderHome() {
    const today = new Date();
    const md = getMonthData();
    const { ministryMin, totalCreditsMin, grandTotalMin } = getMonthTotals(md);

    const fn = (state.firstName || "").trim();
    document.getElementById("greetingText").textContent = fn ? `${t("hello")}, ${fn} 👋` : `${t("hello")} 👋`;

    const statusText = t("status_" + normalizeStatus(state.status));
    const goalTxt = state.goalHours > 0 ? ` • ${t("goalWord")} ${state.goalHours} h` : "";
    document.getElementById("statusSubtitle").textContent = `${statusText}${goalTxt}`;

    const goalMin = (state.goalHours || 0) * 60;
    const pct = goalMin > 0 ? Math.min(1, grandTotalMin / goalMin) : 0;
    const circ = 2 * Math.PI * 98;
    document.getElementById("ringProgress").style.strokeDashoffset = circ * (1 - pct);
    document.getElementById("ringGoalText").innerHTML = goalMin > 0
      ? `${SVG.clock}<span>${escapeHtml(fmtHM(grandTotalMin))} / ${escapeHtml(fmtHM(goalMin))}</span>`
      : `${SVG.clock}<span>${escapeHtml(fmtHM(grandTotalMin))}</span>`;

    document.getElementById("statMinistry").textContent = fmtHM(ministryMin);
    document.getElementById("statCredits").textContent = fmtHM(totalCreditsMin);
    document.getElementById("statStudies").textContent = String(md.studies || 0);

    const [y, m] = state.activeMonth.split("-").map(Number);
    const lastDay = new Date(y, m, 0).getDate();
    const isCurrentMonth = y === today.getFullYear() && m === today.getMonth() + 1;
    const daysLeft = isCurrentMonth
      ? Math.max(0, lastDay - today.getDate())
      : (new Date(y, m - 1, 1) > today ? lastDay : 0);
    document.getElementById("daysLeftText").innerHTML = `${SVG.calendar}<span>${daysLeft} ${escapeHtml(t("daysLeft"))}</span>`;

    const remainingMin = Math.max(0, goalMin - grandTotalMin);
    const paceText = goalMin > 0
      ? `≈ ${fmtHM(daysLeft > 0 ? remainingMin / Math.max(1 / 7, daysLeft / 7) : remainingMin)} ${t("perWeek")}`
      : "—";
    document.getElementById("weeklyPaceText").textContent = paceText;

    const sy = calcServiceYearTotal();
    document.getElementById("serviceYearLabel").textContent = sy.label;
    document.getElementById("serviceYearTotal").textContent = fmtHM(sy.total);

    prunePastAgenda();
    const todayIso = localDateIso(today);
    const nextAg = state.agenda
      .filter((a) => (a.date || "") >= todayIso)
      .sort((a, b) => ((a.date || "") + (a.time || "")).localeCompare((b.date || "") + (b.time || "")))[0];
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
            <strong>${e.type === "credit" ? SVG.award : SVG.clock}<span>${escapeHtml(e.type === "credit" ? t("credits") : t("ministry"))} — ${escapeHtml(fmtHM(e.minutes))}</span></strong>
            <small>${escapeHtml(e.date)}${e.note ? " • " + escapeHtml(e.note) : ""}</small>
          </div>
          <button type="button" class="mini-btn" data-del-entry="${escapeHtml(e.id)}" aria-label="Supprimer">${SVG.trash}</button>
        </div>
      `).join("");
      list.querySelectorAll("[data-del-entry]").forEach((btn) => {
        btn.addEventListener("click", () => {
          md.entries = md.entries.filter((x) => String(x.id) !== btn.dataset.delEntry);
          saveState(); renderHome(); showToast(t("toastEntryDeleted"));
        });
      });
    }
  };

  function getElapsedSec() {
    const tm = state.timer;
    return tm.running && tm.startedAt
      ? tm.elapsedSec + Math.max(0, Math.floor((Date.now() - tm.startedAt) / 1000))
      : tm.elapsedSec;
  };

  function renderTimer() {
    document.getElementById("timerDisplay").textContent = fmtClock(getElapsedSec());
    const dot = document.getElementById("timerDot");
    const btn = document.getElementById("btnTimerToggle");
    const lbl = document.getElementById("lblTimerToggle");
    if (state.timer.running) {
      dot.classList.add("running");
      btn.innerHTML = SVG.pause;
      btn.setAttribute("aria-label", t("pause"));
      lbl.textContent = t("pause");
    } else {
      dot.classList.remove("running");
      btn.innerHTML = SVG.play;
      btn.setAttribute("aria-label", t("start"));
      lbl.textContent = t("start");
    }
  };

  function startTick() {
    clearInterval(timerInterval);
    if (state.timer.running) timerInterval = setInterval(renderTimer, 500);
  };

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
    if (getElapsedSec() === 0) return;
    if (!confirm(t("confirmResetTimer"))) return;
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
    if (isNaN(num) || num < 0) return showToast(t("toastInvalidCredits"));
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

  document.getElementById("btnOpenReport").addEventListener("click", () => {
    const md = getMonthData();
    const { ministryMin, totalCreditsMin } = getMonthTotals(md);
    const monthLbl = document.getElementById("monthSelect").selectedOptions[0]?.textContent || monthLabel(state.activeMonth);

    const lines = [`📋 ${t("monthlyReport")} — ${monthLbl}`];
    if (state.firstName && state.firstName.trim()) lines.push(`👤 ${state.firstName.trim()}`);
    lines.push(`🕒 ${t("ministry")} : ${fmtHM(ministryMin)}`);
    if (totalCreditsMin > 0) lines.push(`🏅 ${t("credits")} : ${fmtHM(totalCreditsMin)}`);
    lines.push(`📖 ${t("studies")} : ${md.studies || 0}`);

    document.getElementById("reportText").value = lines.join("\n");
    openModal("modalReport");
  });

  document.getElementById("btnCopyReport").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(document.getElementById("reportText").value);
      showToast(t("toastReportCopied"));
    } catch { showToast(t("toastCopyError")); }
  });
  document.getElementById("btnShareReport").addEventListener("click", async () => {
    const text = document.getElementById("reportText").value;
    if (navigator.share) {
      try { await navigator.share({ title: "GoodNews", text }); } catch {}
    } else {
      window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener,noreferrer");
    }
  });

  const openSettings = () => {
    document.getElementById("setFirstName").value = state.firstName;
    if (hasLangCode(state.lang)) document.getElementById("setLangSelect").value = state.lang;
    document.getElementById("setStatus").value = normalizeStatus(state.status);
    document.getElementById("setGoal").value = state.goalHours;
    openModal("modalSettings");
  };
  document.getElementById("btnSettings").addEventListener("click", openSettings);
  document.getElementById("statusSubtitle").addEventListener("click", openSettings);
  document.getElementById("formSettings").addEventListener("submit", async (e) => {
    e.preventDefault();
    state.firstName = document.getElementById("setFirstName").value.trim() || "";
    state.status = normalizeStatus(document.getElementById("setStatus").value);
    state.goalHours = Math.max(0, parseInt(document.getElementById("setGoal").value || "0", 10) || 0);
    const newLang = document.getElementById("setLangSelect").value;
    saveState();
    if (newLang && newLang !== state.lang) await loadLocale(newLang, false);
    renderAvatar(); renderHome(); closeModals();
    showToast(t("toastSettingsSaved"));
  });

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
      } catch { showToast(t("toastAvatarError")); }
      finally { URL.revokeObjectURL(url); }
    };
    img.onerror = () => { URL.revokeObjectURL(url); showToast(t("toastAvatarError")); };
    img.src = url;
  });
  document.getElementById("btnRemoveAvatar").addEventListener("click", () => {
    localStorage.removeItem(AVATAR_KEY); renderAvatar(); closeModals(); showToast(t("toastAvatarRemoved"));
  });

  let savedPlans = (() => { try { return JSON.parse(localStorage.getItem(PLANS_KEY) || "[]"); } catch { return []; } })();
  savedPlans = (Array.isArray(savedPlans) ? savedPlans : [])
    .filter((p) => p && typeof p === "object" && !Array.isArray(p))
    .map((p, i) => ({
      ...p,
      dataUrl: isSafeImageDataUrl(p.dataUrl) ? p.dataUrl : null,
      territoryId: p.territoryId || String(p.id || ("t_" + i))
    }));
  let activePlan = savedPlans[0] || null;
  let doorFilter = "all";
  let planZoom = 1, planRot = 0;

  function savePlansList(nextList, replaceActive = false) {
    try {
      localStorage.setItem(PLANS_KEY, JSON.stringify(nextList));
      savedPlans = nextList;
      if (replaceActive) activePlan = savedPlans[0] || null;
      return true;
    } catch { showToast(t("toastStorageFull")); return false; }
  };

  function buildBackupPayload() {
    const rawAvatar = localStorage.getItem(AVATAR_KEY);
    const avatar = isSafeImageDataUrl(rawAvatar) ? rawAvatar : null;
    const plans = savedPlans.map((p) => ({
      id: String(p.id || ""),
      territoryId: String(p.territoryId || p.id || ""),
      name: typeof p.name === "string" ? p.name : t("defaultPlanName"),
      dataUrl: isSafeImageDataUrl(p.dataUrl) ? p.dataUrl : null,
      done: Boolean(p.done),
      doneDate: typeof p.doneDate === "string" ? p.doneDate : ""
    }));
    return { format: "goodnews-backup", version: 4, exportedAt: new Date().toISOString(), state, avatar, plans };
  };

  function buildBackupFile() {
    const json = JSON.stringify(buildBackupPayload(), null, 2);
    return { filename: `goodnews-backup-${localDateIso()}.json`, blob: new Blob([json], { type: "application/json" }) };
  };

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  document.getElementById("btnExportJson").addEventListener("click", () => {
    const { blob, filename } = buildBackupFile();
    downloadBlob(blob, filename);
  });

  document.getElementById("btnShareBackup")?.addEventListener("click", async () => {
    const { blob, filename } = buildBackupFile();
    try {
      if (typeof File === "function" && navigator.share && navigator.canShare) {
        const file = new File([blob], filename, { type: "application/json" });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: "GoodNews", text: t("backupShareText") });
          return;
        }
      }
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
    downloadBlob(blob, filename);
    showToast(t("toastShareBackupFallback"));
  });

  document.getElementById("btnImportJson").addEventListener("click", () => document.getElementById("importJsonInput").click());
  document.getElementById("importJsonInput").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const raw = JSON.parse(await file.text());
      let restoredOk = true;
      if (raw && typeof raw === "object" && !Array.isArray(raw) && raw.format === "goodnews-backup" && raw.state) {
        state = sanitizeState(raw.state);
        if (raw.avatar && isSafeImageDataUrl(raw.avatar)) {
          try { localStorage.setItem(AVATAR_KEY, raw.avatar); } catch { restoredOk = false; }
        }
        if (Array.isArray(raw.plans)) {
          const importedPlans = raw.plans.filter((p) => p && typeof p === "object").map((p, i) => {
            const pid = String(p.id ?? ("p_" + Date.now() + "_" + i));
            return {
              id: pid,
              territoryId: String(p.territoryId || pid),
              name: typeof p.name === "string" && p.name.trim() ? p.name.trim() : t("defaultPlanName"),
              dataUrl: isSafeImageDataUrl(p.dataUrl) ? p.dataUrl : null,
              done: Boolean(p.done),
              doneDate: typeof p.doneDate === "string" ? p.doneDate : ""
            };
          });
          if (importedPlans.length && !savePlansList(importedPlans, true)) restoredOk = false;
        }
      } else if (raw && typeof raw === "object" && !Array.isArray(raw)) {
        state = sanitizeState(raw);
      } else {
        throw new Error("Invalid");
      }
      saveState(); applyTheme(); await loadLocale(state.lang, false); renderMapPins(); closeModals();
      showToast(restoredOk ? t("toastBackupRestored") : t("toastStorageFull"));
    } catch { showToast(t("toastInvalidJson")); }
  });

  async function locateItemOnMap(item, listRef, rerender) {
    if (isValidLatLon(item.lat, item.lon)) {
      switchTab("territories"); switchTerritoryMode("map");
      setTimeout(() => { initMap(false); if (map) map.setView([item.lat, item.lon], 17); }, 180);
      return;
    }
    if (!item.address) return showToast(t("toastAddressNotFound"));
    showToast(t("toastSearching"));
    const coords = await geocodeAddress(item.address);
    if (!listRef().some((x) => String(x.id) === String(item.id))) return;
    if (!coords) return showToast(t("toastAddressNotFound"));
    item.lat = coords.lat; item.lon = coords.lon;
    saveState(); rerender();
    switchTab("territories"); switchTerritoryMode("map");
    setTimeout(() => { initMap(false); if (map) map.setView([item.lat, item.lon], 17); }, 180);
  };

  const AG_CHECK_SVG = `<svg class="ico-xs" viewBox="0 0 24 24" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
  const AG_REPEAT_SVG = `<svg class="ico-xs" viewBox="0 0 24 24" aria-hidden="true"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>`;

  function fmtAgendaDate(iso, compact = false) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || "")) return iso || "";
    const [y, m, d] = iso.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    if (Array.isArray(activeDict.months) && activeDict.months[m - 1]) {
      const mName = String(activeDict.months[m - 1]);
      const isLatin = /^[A-Za-zÀ-ÖØ-öø-ÿĀ-žƁ-ɏ\s.-]+$/.test(mName);
      const mShort = (isLatin && mName.length > 5) ? mName.slice(0, 4) + "." : mName;
      const dd = String(d).padStart(2, "0");
      return compact ? `${dd} ${mShort}` : `${dd} ${mName} ${y}`;
    }
    const locale = activeDict._locale || (state.lang === "rom" ? "fr-FR" : state.lang);
    const opts = compact
      ? { weekday: "short", day: "numeric", month: "short" }
      : { weekday: "short", day: "2-digit", month: "short", year: "numeric" };
    try { return dt.toLocaleDateString(locale, opts); }
    catch { return iso; }
  };

  function parseAgendaTitle(rawTitle) {
    const raw = String(rawTitle || "");
    const isRepeat = /^🔁\uFE0F?\s*/.test(raw);
    return { isRepeat, clean: (isRepeat ? raw.replace(/^🔁\uFE0F?\s*/, "") : raw).trim() };
  };

  function prunePastAgenda() {
    const now = new Date();
    const todayIso = localDateIso(now);
    const nowHm = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
    const before = state.agenda.length;
    state.agenda = state.agenda.filter((a) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(a.date || "")) return true;
      if (a.date > todayIso) return true;
      if (a.date < todayIso) return false;
      if (!/^\d{2}:\d{2}$/.test(a.time || "")) return true;
      return a.time >= nowHm;
    });
    if (state.agenda.length !== before) saveState();
  };

  function buildNavigationUrl(item) {
    if (typeof isValidLatLon === "function" && isValidLatLon(item.lat, item.lon)) {
      return `https://www.google.com/maps/dir/?api=1&destination=${item.lat},${item.lon}`;
    }
    const clean = (item.address || "").trim();
    if (!clean) return "#";
    if (/^https?:\/\//i.test(clean)) return clean;
    return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(clean);
  };

  function renderNextVisitWidget() {
    const card = document.getElementById("next-visit-card");
    if (!card) return;

    const now = new Date();
    const todayIso = localDateIso(now);
    const nowHm = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");

    const upcoming = (state.agenda || [])
      .filter((a) => {
        const hasLoc = (a.address || "").trim() || isValidLatLon(a.lat, a.lon);
        if (!a.date || !hasLoc || a.done) return false;
        if (a.date > todayIso) return true;
        if (a.date === todayIso) return !a.time || a.time >= nowHm;
        return false;
      })
      .sort((a, b) => ((a.date || "") + (a.time || "")).localeCompare((b.date || "") + (b.time || "")));

    if (!upcoming.length) {
      card.hidden = true;
      return;
    }

    const next = upcoming[0];
    const parsed = parseAgendaTitle(next.title || "");
    const cleanTitle = parsed && parsed.clean ? parsed.clean : (next.title || "").trim();

    const dayStr = fmtAgendaDate(next.date, true);
    const timeStr = next.time ? ` • ${next.time}` : "";
    const titleStr = cleanTitle ? ` — ${cleanTitle}` : "";

    const titleSpan = card.querySelector('[data-i18n="next_visit_title"]');
    if (titleSpan) {
      titleSpan.textContent = t("next_visit_title");
    }
    const goSpan = card.querySelector('[data-i18n="next_visit_go"]');
    if (goSpan) {
      goSpan.textContent = t("next_visit_go");
    }

    const metaEl = document.getElementById("next-visit-meta");
    const addrEl = document.getElementById("next-visit-address");
    const btnEl = document.getElementById("next-visit-btn");

    if (metaEl) metaEl.textContent = `${dayStr}${timeStr}${titleStr}`;
    if (addrEl) addrEl.textContent = (next.address || "").trim();
    if (btnEl) btnEl.href = buildNavigationUrl(next);

    card.hidden = false;
  };

  function renderAgenda() {
    const list = document.getElementById("agendaList");
    prunePastAgenda();
    renderNextVisitWidget();
    const sorted = [...state.agenda].sort((a, b) => ((a.date || "") + (a.time || "")).localeCompare((b.date || "") + (b.time || "")));
    if (!sorted.length) { list.innerHTML = `<p class="empty-msg">${escapeHtml(t("noOutings"))}</p>`; return; }

    const groups = [];
    const byKey = new Map();
    for (const a of sorted) {
      const { clean } = parseAgendaTitle(a.title);
      const key = `${a.type || "preaching"}|${clean.toLowerCase()}|${a.time || ""}|${(a.address || "").trim().toLowerCase()}`;
      if (byKey.has(key)) byKey.get(key).rest.push(a);
      else { const grp = { key, next: a, rest: [] }; byKey.set(key, grp); groups.push(grp); }
    }

    const doneLabel = t("agendaDoneLabel");
    const delLabel = t("agendaDeleteLabel");

    list.innerHTML = groups.map((grp, idx) => {
      const a = grp.next;
      const { isRepeat, clean } = parseAgendaTitle(a.title);
      const totalInSeries = 1 + grp.rest.length;
      const extraHtml = grp.rest.length ? `
        <details style="margin-top:6px;">
          <summary style="cursor:pointer; font-size:0.78rem; font-weight:600; color:var(--muted);">${escapeHtml(t("agendaMoreDatesFmt", { n: grp.rest.length }))}</summary>
          <div style="margin-top:4px; padding-inline-start:10px; border-inline-start:2px solid var(--border);">
            ${grp.rest.map((r) => `
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:4px 0; font-size:0.8rem; color:var(--muted);">
                <span>${escapeHtml(fmtAgendaDate(r.date))} • ${escapeHtml(r.time || "")}</span>
                <button type="button" class="mini-btn" style="min-height:26px; min-width:26px; padding:4px;" data-del-ag="${escapeHtml(r.id)}" aria-label="${escapeHtml(delLabel)}">${SVG.trash}</button>
              </div>
            `).join("")}
            <button type="button" class="mini-btn" style="margin-top:4px; font-size:0.75rem; color:var(--danger);" data-del-series="${idx}">${escapeHtml(t("agendaDeleteSeriesFmt", { n: totalInSeries }))}</button>
          </div>
        </details>` : "";

      return `
      <div class="list-item" style="align-items:flex-start;">
        <div class="list-item-main">
          <strong>${a.type === "study" ? SVG.book : SVG.calendar}${isRepeat || grp.rest.length ? AG_REPEAT_SVG : ""}<span>${escapeHtml(clean)}</span></strong>
          <small>${escapeHtml(fmtAgendaDate(a.date))} • ${SVG.clock}<span>${escapeHtml(a.time || "")}</span></small>
          ${a.address ? `<small>${SVG.pin}<span>${escapeHtml(a.address)}${isValidLatLon(a.lat, a.lon) ? " ✓" : ""}</span></small>` : ""}
          ${extraHtml}
        </div>
        <div class="item-actions">
          <button type="button" class="mini-btn" style="background:var(--green); color:#F2F7F4; border-color:transparent;" data-done-ag="${escapeHtml(a.id)}" title="${escapeHtml(doneLabel)}" aria-label="${escapeHtml(doneLabel)}">${AG_CHECK_SVG}</button>
          ${a.address ? `<button type="button" class="mini-btn" data-loc-ag="${escapeHtml(a.id)}" title="${escapeHtml(t("locateOnMapTitle"))}" aria-label="${escapeHtml(t("locateOnMapTitle"))}">${SVG.pin}</button>` : ""}
          <button type="button" class="mini-btn" data-ics-ag="${escapeHtml(a.id)}" title="Agenda" aria-label="Agenda">📅</button>
          <button type="button" class="mini-btn" data-del-ag="${escapeHtml(a.id)}" title="${escapeHtml(delLabel)}" aria-label="${escapeHtml(delLabel)}">${SVG.trash}</button>
        </div>
      </div>`;
    }).join("");

    list.querySelectorAll("[data-done-ag]").forEach((b) => b.addEventListener("click", () => {
      state.agenda = state.agenda.filter((x) => String(x.id) !== b.dataset.doneAg);
      saveState(); renderAgenda(); renderHome(); renderMapPins();
      showToast(t("agendaDoneToast"));
    }));
    list.querySelectorAll("[data-del-ag]").forEach((b) => b.addEventListener("click", () => {
      state.agenda = state.agenda.filter((x) => String(x.id) !== b.dataset.delAg);
      saveState(); renderAgenda(); renderHome(); renderMapPins();
    }));
    list.querySelectorAll("[data-ics-ag]").forEach((b) => b.addEventListener("click", () => {
      const item = state.agenda.find((x) => String(x.id) === b.dataset.icsAg);
      if (!item) return;
      const start = new Date(`${item.date}T${item.time || "09:00"}:00`);
      const end = new Date(start.getTime() + 60 * 60 * 1000);
      const fmt = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
      const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//GoodNews//CRF", "BEGIN:VEVENT", `DTSTART:${fmt(start)}`, `DTEND:${fmt(end)}`, `SUMMARY:${(item.title || "Sortie").replace(/\n/g, " ")}`, `LOCATION:${(item.address || "").replace(/\n/g, " ")}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
      downloadBlob(new Blob([ics], { type: "text/calendar;charset=utf-8" }), `sortie-${item.date || "goodnews"}.ics`);
    }));
    list.querySelectorAll("[data-del-series]").forEach((b) => b.addEventListener("click", () => {
      const grp = groups[Number(b.dataset.delSeries)];
      if (!grp) return;
      if (!confirm(t("agendaDeleteSeriesConfirmFmt", { n: 1 + grp.rest.length }))) return;
      const ids = new Set([grp.next, ...grp.rest].map((x) => String(x.id)));
      state.agenda = state.agenda.filter((x) => !ids.has(String(x.id)));
      saveState(); renderAgenda(); renderHome(); renderMapPins();
    }));
    list.querySelectorAll("[data-loc-ag]").forEach((b) => b.addEventListener("click", () => {
      const item = state.agenda.find((x) => String(x.id) === b.dataset.locAg);
      if (item) locateItemOnMap(item, () => state.agenda, renderAgenda);
    }));
  };

  document.getElementById("formAgenda").addEventListener("submit", async (e) => {
    e.preventDefault();
    const dateVal = document.getElementById("agDate").value;
    if (dateVal && /^\d{4}-\d{2}-\d{2}$/.test(dateVal) && dateVal < localDateIso()) {
      showToast(t("agendaPastDateToast"));
      return;
    }
    const item = {
      id: "ag_" + Date.now(), date: dateVal, time: document.getElementById("agTime").value || "09:30",
      title: document.getElementById("agTitle").value.trim(), type: document.getElementById("agType").value,
      address: document.getElementById("agAddress").value.trim()
    };
    state.agenda.push(item);
    document.getElementById("agTitle").value = ""; document.getElementById("agAddress").value = "";
    saveState(); renderAgenda(); renderHome(); showToast(t("toastOutingAdded"));

    if (item.address) {
      const coords = await geocodeAddress(item.address);
      if (!state.agenda.some((x) => x.id === item.id)) return;
      if (coords) { item.lat = coords.lat; item.lon = coords.lon; saveState(); renderAgenda(); renderMapPins(); showToast(t("toastOutingPinned")); }
      else showToast(t("toastAddressNotFound"));
    }
  });

  function renderContacts() {
    const q = (document.getElementById("ctSearch").value || "").toLowerCase();
    const list = document.getElementById("contactsList");
    const items = state.contacts.filter((c) => ((c.name || "") + " " + (c.address || "") + " " + (c.note || "")).toLowerCase().includes(q));
    if (!items.length) { list.innerHTML = `<p class="empty-msg">${escapeHtml(t("noContacts"))}</p>`; return; }
    list.innerHTML = items.map((c) => `
      <div class="list-item">
        <div class="list-item-main">
          <strong><span>${escapeHtml(c.name)}</span> <span class="badge">${c.type === "etude" ? `${SVG.book}<span>${escapeHtml(t("ctTypeEtude"))}</span>` : escapeHtml(t("ctTypeRevoir"))}</span></strong>
          ${c.address ? `<small>${SVG.pin}<span>${escapeHtml(c.address)}${isValidLatLon(c.lat, c.lon) ? " ✓" : ""}</span></small>` : ""}
          ${c.note ? `<small>${escapeHtml(c.note)}</small>` : ""}
        </div>
        <div class="item-actions">
          ${c.phone ? `<a href="tel:${escapeHtml(c.phone.replace(/[^\d+]/g, ""))}" class="mini-btn" style="text-decoration:none;" aria-label="Appeler">📞</a>` : ""}
          ${c.address ? `<button type="button" class="mini-btn" data-loc-ct="${escapeHtml(c.id)}" title="${escapeHtml(t("locateOnMapTitle"))}" aria-label="${escapeHtml(t("locateOnMapTitle"))}">${SVG.pin}</button>` : ""}
          <button type="button" class="mini-btn" data-edit-ct="${escapeHtml(c.id)}" aria-label="Modifier">✏️</button>
          <button type="button" class="mini-btn" data-del-ct="${escapeHtml(c.id)}" aria-label="Supprimer">${SVG.trash}</button>
        </div>
      </div>
    `).join("");
    list.querySelectorAll("[data-del-ct]").forEach((b) => b.addEventListener("click", () => {
      state.contacts = state.contacts.filter((x) => String(x.id) !== b.dataset.delCt);
      saveState(); renderContacts(); renderMapPins();
    }));
    list.querySelectorAll("[data-loc-ct]").forEach((b) => b.addEventListener("click", () => {
      const item = state.contacts.find((x) => String(x.id) === b.dataset.locCt);
      if (item) locateItemOnMap(item, () => state.contacts, renderContacts);
    }));
    list.querySelectorAll("[data-edit-ct]").forEach((b) => b.addEventListener("click", () => {
      const c = state.contacts.find((x) => String(x.id) === b.dataset.editCt);
      if (!c) return;
      document.getElementById("ctName").value = c.name || "";
      document.getElementById("ctType").value = c.type || "revoir";
      document.getElementById("ctAddress").value = c.address || "";
      const p = document.getElementById("ctPhone"); if (p) p.value = c.phone || "";
      document.getElementById("ctNote").value = c.note || "";
      const f = document.getElementById("formContact");
      f.dataset.editId = c.id;
      f.scrollIntoView({ behavior: "smooth" });
    }));
  };

  document.getElementById("formContact").addEventListener("submit", async (e) => {
    e.preventDefault();
    const item = {
      id: "ct_" + Date.now(), name: document.getElementById("ctName").value.trim(),
      type: document.getElementById("ctType").value, address: document.getElementById("ctAddress").value.trim(),
      phone: (document.getElementById("ctPhone")?.value || "").trim(),
      note: document.getElementById("ctNote").value.trim()
    };
    const editId = e.target.dataset.editId;
    if (editId) {
      state.contacts = state.contacts.filter((x) => String(x.id) !== editId);
      delete e.target.dataset.editId;
    }

    state.contacts.unshift(item); e.target.reset();
    saveState(); renderContacts(); showToast(t("toastContactSaved"));
    if (item.address) {
      const coords = await geocodeAddress(item.address);
      if (!state.contacts.some((x) => x.id === item.id)) return;
      if (coords) { item.lat = coords.lat; item.lon = coords.lon; saveState(); renderContacts(); renderMapPins(); showToast(t("toastAddressPinned")); }
      else showToast(t("toastAddressNotFound"));
    }
  });
  document.getElementById("ctSearch").addEventListener("input", renderContacts);

  const TERR_I18N = {
    crf: { fin: t("territoryFinishButton"), ask: t("territoryAskNewButton"), done: t("territoryDoneDate"), msg: t("territoryRequestMessage") },
    fr: { fin: "Territoire fini", ask: "Demander un nouveau", done: "✓ Terminé le {d}", msg: 'Bonjour, j\'ai terminé le territoire "{n}" ({d}). Est-ce que je pourrais en avoir un nouveau s\'il te plaît ? Merci !' },
    en: { fin: "Territory finished", ask: "Request new", done: "✓ Finished on {d}", msg: 'Hello, I finished territory "{n}" ({d}). Could I please get a new territory? Thank you!' },
    es: { fin: "Territorio terminado", ask: "Pedir uno nuevo", done: "✓ Terminado el {d}", msg: 'Hola, terminé el territorio "{n}" ({d}). ¿Podría tener uno nuevo, por favor? ¡Gracias!' },
    it: { fin: "Territorio completato", ask: "Chiedine uno nuovo", done: "✓ Completato il {d}", msg: 'Ciao, ho completato il territorio "{n}" ({d}). Potrei averne uno nuovo, per favore? Grazie!' },
    de: { fin: "Gebiet fertig", ask: "Neues anfragen", done: "✓ Beendet am {d}", msg: 'Hallo, ich habe das Gebiet "{n}" ({d}) abgeschlossen. Könnte ich bitte ein neues bekommen? Danke!' },
    pt: { fin: "Território concluído", ask: "Pedir um novo", done: "✓ Concluído em {d}", msg: 'Olá, concluí o território "{n}" ({d}). Poderia receber um novo, por favor? Obrigado!' }
  };

  function terrText(key, vars = {}) {
    const keyMap = {
      fin: "territoryFinishButton",
      ask: "territoryAskNewButton",
      done: "territoryDoneDate",
      msg: "territoryRequestMessage"
    };
    const dictKey = keyMap[key];
    let s = "";
    if (dictKey && activeDict && typeof activeDict[dictKey] === "string" && activeDict[dictKey]) {
      s = activeDict[dictKey];
    } else if (state.lang === "crf" && dictKey) {
      s = t(dictKey);
    } else {
      const pack = TERR_I18N[state.lang] || TERR_I18N.fr;
      s = pack[key] || TERR_I18N.fr[key] || "";
    }
    for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
    return s;
  };

  function shareNewTerritoryRequest(terrName, doneDate) {
    const text = terrText("msg", { n: terrName, d: doneDate ? fmtAgendaDate(doneDate) : fmtAgendaDate(localDateIso()) });
    if (navigator.share) navigator.share({ title: "GoodNews", text }).catch(() => {});
    else window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener,noreferrer");
  };

  function populateTerritoryFilter() {
    const sel = document.getElementById("doorTerritoryFilter");
    if (!sel) return;
    const opts = [`<option value="all">${escapeHtml(t("territoryAll"))}</option>`];
    savedPlans.forEach((p) => {
      const tid = p.territoryId || p.id;
      opts.push(`<option value="${escapeHtml(tid)}">${escapeHtml(p.name || t("defaultPlanName"))}</option>`);
    });
    sel.innerHTML = opts.join("");
    if (doorFilter !== "all" && !savedPlans.some((p) => (p.territoryId || p.id) === doorFilter)) doorFilter = "all";
    sel.value = doorFilter;
  };

  function renderPlans() {
    populateTerritoryFilter();
    const tb = document.getElementById("planToolbar"), box = document.getElementById("planPreviewBox");
    const img = document.getElementById("planPreviewImg"), list = document.getElementById("savedPlansList");
    if (activePlan && isSafeImageDataUrl(activePlan.dataUrl)) {
      tb.hidden = false; box.hidden = false; img.src = activePlan.dataUrl;
      const baseW = Math.max(200, box.clientWidth - 18);
      img.style.width = `${Math.round(baseW * planZoom)}px`;
      img.style.transform = `rotate(${planRot}deg)`;
      img.style.margin = planRot % 180 !== 0 ? "40px auto" : "0 auto";
    } else { tb.hidden = true; box.hidden = true; }

    const doneBtnTxt = terrText("fin"), askNewTxt = terrText("ask");
    list.innerHTML = savedPlans.map((p) => {
      const hasImg = isSafeImageDataUrl(p.dataUrl);
      const isAct = activePlan && String(activePlan.id) === String(p.id);
      const statusTxt = p.done ? terrText("done", { d: fmtAgendaDate(p.doneDate) }) : (hasImg ? (isAct ? t("planDisplayed") : t("planTapEye")) : t("territoryFileHint"));
      return `
      <div class="list-item" style="flex-direction:column; align-items:stretch; gap:8px;">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
          <div class="list-item-main">
            <strong>${hasImg ? SVG.file : SVG.folder}<span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(p.name)}${isAct ? " • ★" : ""}</span></strong>
            <small>${escapeHtml(statusTxt)}</small>
          </div>
          <div class="item-actions">
            ${hasImg ? `<button type="button" class="mini-btn" data-view-plan="${escapeHtml(p.id)}" aria-label="${escapeHtml(t("planDisplayed"))}">${SVG.eye}</button>` : `<button type="button" class="mini-btn" data-select-terr="${escapeHtml(p.id)}" aria-label="${escapeHtml(t("defaultPlanName"))}">${SVG.star}</button>`}
            <button type="button" class="mini-btn" data-rename-plan="${escapeHtml(p.id)}" title="${escapeHtml(t("territoryRenameTitle"))}" aria-label="${escapeHtml(t("territoryRenameTitle"))}">${SVG.edit}</button>
            <button type="button" class="mini-btn" data-del-plan="${escapeHtml(p.id)}" aria-label="Supprimer">${SVG.trash}</button>
          </div>
        </div>
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn ${p.done ? "btn-soft" : "btn-green"}" style="flex:1; padding:8px 10px; font-size:0.82rem;" data-finish-plan="${escapeHtml(p.id)}">${p.done ? "✓ " + escapeHtml(doneBtnTxt) : escapeHtml(doneBtnTxt)}</button>
          <button type="button" class="btn btn-gold" style="flex:1; padding:8px 10px; font-size:0.82rem;" data-ask-plan="${escapeHtml(p.id)}">${escapeHtml(askNewTxt)}</button>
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
    list.querySelectorAll("[data-finish-plan]").forEach((b) => b.addEventListener("click", () => {
      const target = savedPlans.find((x) => String(x.id) === b.dataset.finishPlan);
      if (!target) return;
      const nowDone = !target.done, doneDate = nowDone ? localDateIso() : "";
      const nextList = savedPlans.map((x) => String(x.id) === String(target.id) ? { ...x, done: nowDone, doneDate } : x);
      if (savePlansList(nextList)) {
        if (activePlan && String(activePlan.id) === String(target.id)) activePlan = { ...activePlan, done: nowDone, doneDate };
        renderPlans(); if (nowDone) shareNewTerritoryRequest(target.name, doneDate);
      }
    }));
    list.querySelectorAll("[data-ask-plan]").forEach((b) => b.addEventListener("click", () => {
      const target = savedPlans.find((x) => String(x.id) === b.dataset.askPlan);
      if (target) shareNewTerritoryRequest(target.name, target.doneDate || localDateIso());
    }));
    list.querySelectorAll("[data-rename-plan]").forEach((b) => b.addEventListener("click", () => {
      const target = savedPlans.find((x) => String(x.id) === b.dataset.renamePlan);
      if (!target) return;
      const nextName = prompt(t("territoryRenamePrompt"), target.name);
      if (nextName === null || !nextName.trim()) return;
      const trimmed = nextName.trim();
      const nextList = savedPlans.map((x) => String(x.id) === String(target.id) ? { ...x, name: trimmed } : x);
      if (savePlansList(nextList)) {
        if (activePlan && String(activePlan.id) === String(target.id)) activePlan = { ...activePlan, name: trimmed };
        renderPlans(); showToast(t("toastTerritoryRenamed"));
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
  };

  document.getElementById("formAddTerritory")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const inp = document.getElementById("territoryNameInput");
    const name = (inp?.value || "").trim() || `${t("defaultPlanName")} ${savedPlans.length + 1}`;
    const tid = "t_" + Date.now();
    const terr = { id: tid, territoryId: tid, name, dataUrl: null };
    if (savePlansList([terr, ...savedPlans])) {
      activePlan = terr; doorFilter = tid; if (inp) inp.value = "";
      renderPlans(); renderDoors(); showToast(t("toastTerritorySaved"));
    }
  });

  const USE_LOCAL_PDFJS = false;
  function ensurePdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    return new Promise((res, rej) => {
      const s = document.createElement("script");
      const base = USE_LOCAL_PDFJS ? "./vendor" : "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174";
      s.src = `${base}/pdf.min.js`;
      s.onload = () => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = `${base}/pdf.worker.min.js`; res(window.pdfjsLib); };
      s.onerror = () => rej(new Error("pdf_unavailable"));
      document.head.appendChild(s);
    });
  };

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
        const pdf = await pdfjs.getDocument({ data: await file.arrayBuffer(), isEvalSupported: false }).promise;
        const page = await pdf.getPage(1);
        const vp = page.getViewport({ scale: 1.5 });
        const ratio = Math.min(1, 1400 / Math.max(vp.width, vp.height));
        const finalVp = page.getViewport({ scale: 1.5 * ratio });
        cv.width = finalVp.width; cv.height = finalVp.height;
        await page.render({ canvasContext: cv.getContext("2d"), viewport: finalVp }).promise;
      } else {
        objUrl = URL.createObjectURL(file);
        const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = objUrl; });
        const ratio = Math.min(1, 1400 / Math.max(img.naturalWidth, img.naturalHeight));
        cv.width = Math.round(img.naturalWidth * ratio); cv.height = Math.round(img.naturalHeight * ratio);
        cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
      }
      const nameInp = document.getElementById("territoryNameInput");
      const customName = (nameInp?.value || "").trim(), tid = "t_" + Date.now();
      const plan = { id: "p_" + Date.now(), territoryId: tid, name: customName || file.name, dataUrl: cv.toDataURL("image/jpeg", 0.8) };
      if (savePlansList([plan, ...savedPlans])) {
        activePlan = plan; doorFilter = tid; planZoom = 1; planRot = 0; if (nameInp) nameInp.value = "";
        renderPlans(); renderDoors(); showToast(t("toastPlanDisplayed"));
      }
    } catch (err) {
      showToast(err && err.message === "pdf_unavailable" ? t("toastPdfUnavailable") : t("toastPlanError"));
    } finally { if (objUrl) URL.revokeObjectURL(objUrl); }
  });

  document.getElementById("btnPlanZoomIn").addEventListener("click", () => { planZoom = Math.min(3, planZoom + 0.25); renderPlans(); });
  document.getElementById("btnPlanZoomOut").addEventListener("click", () => { planZoom = Math.max(0.5, planZoom - 0.25); renderPlans(); });
  document.getElementById("btnPlanRotate").addEventListener("click", () => { planRot = (planRot + 90) % 360; renderPlans(); });

  function doorStatusLabel(status) {
    return status === "revoir" ? t("doorRevoir")
      : status === "fait" ? t("doorFait")
      : status === "courrier" ? t("doorCourrier")
      : status === "telephone" ? t("doorTelephone")
      : t("doorAbsent");
  };

  function territoryNameById(tid) {
    if (!tid) return "";
    const hit = savedPlans.find((p) => (p.territoryId || p.id) === tid);
    return hit ? hit.name : "";
  };

  function parseDoorAddr(raw) {
    const str = String(raw || "");
    const match = str.match(/https?:\/\/[^\s<]+/i);
    if (!match) return { text: str, url: "" };
    return { text: str.replace(match[0], "").replace(/\s{2,}/g, " ").trim(), url: match[0] };
  };

  document.getElementById("doorTerritoryFilter")?.addEventListener("change", (e) => { doorFilter = e.target.value || "all"; renderDoors(); });

  function renderDoors() {
    populateTerritoryFilter();
    const list = document.getElementById("doorsList");
    const items = doorFilter === "all" ? state.doors : state.doors.filter((d) => (d.territoryId || "") === doorFilter);
    if (!items.length) { list.innerHTML = `<p class="empty-msg">${escapeHtml(t("noDoors"))}</p>`; return; }
    list.innerHTML = items.map((d) => {
      const tLabel = doorFilter === "all" ? territoryNameById(d.territoryId) : "";
      const { text: doorText, url: doorUrl } = parseDoorAddr(d.addr);
      let linkLabel = "Lien";
      if (doorUrl) {
        try { linkLabel = new URL(doorUrl).hostname.replace(/^www\./, ""); } catch {}
      }
      const linkHtml = doorUrl
        ? `<a href="${escapeHtml(doorUrl)}" target="_blank" rel="noopener noreferrer" class="mini-btn" style="display:inline-flex; margin-top:4px; text-decoration:none; font-size:0.78rem; padding:4px 10px; min-height:26px;">🔗 ${escapeHtml(linkLabel)} ↗</a>`
        : "";

      return `
      <div class="list-item">
        <div class="list-item-main">
          ${doorText ? `<strong>${escapeHtml(doorText)}</strong>` : `<strong>${linkHtml}</strong>`}
          ${doorText && doorUrl ? `<small>${linkHtml}</small>` : ""}
          ${tLabel ? `<small>${SVG.folder}<span>${escapeHtml(tLabel)}</span></small>` : ""}
        </div>
        <div class="item-actions">
          <button type="button" class="badge" data-cycle-door="${escapeHtml(d.id)}" style="cursor:pointer;">${escapeHtml(doorStatusLabel(d.status))}</button>
          <button type="button" class="mini-btn" data-edit-door="${escapeHtml(d.id)}" aria-label="Modifier">✏️</button>
          <button type="button" class="mini-btn" data-del-door="${escapeHtml(d.id)}" aria-label="Supprimer">${SVG.trash}</button>
        </div>
      </div>`;
    }).join("");
    list.querySelectorAll("[data-cycle-door]").forEach((b) => b.addEventListener("click", () => {
      const item = state.doors.find((x) => String(x.id) === b.dataset.cycleDoor);
      if (!item) return;
      const order = ["absent", "revoir", "fait", "courrier", "telephone"];
      item.status = order[(order.indexOf(item.status) + 1) % order.length];
      saveState(); renderDoors();
    }));
    list.querySelectorAll("[data-del-door]").forEach((b) => b.addEventListener("click", () => {
      state.doors = state.doors.filter((x) => String(x.id) !== b.dataset.delDoor);
      saveState(); renderDoors();
    }));
    list.querySelectorAll("[data-edit-door]").forEach((b) => b.addEventListener("click", () => {
      const d = state.doors.find((x) => String(x.id) === b.dataset.editDoor);
      if (!d) return;
      const next = prompt("Modifier :", d.addr);
      if (next === null || !next.trim()) return;
      d.addr = next.trim();
      saveState();
      renderDoors();
    }));
  };

  document.getElementById("formDoor").addEventListener("submit", (e) => {
    e.preventDefault();
    const addr = document.getElementById("doorInput").value.trim();
    if (!addr) return;
    const tid = doorFilter !== "all" ? doorFilter : (activePlan ? (activePlan.territoryId || activePlan.id) : "");
    state.doors.unshift({ id: "d_" + Date.now(), addr, status: document.getElementById("doorStatus").value, territoryId: tid });
    document.getElementById("doorInput").value = "";
    saveState(); renderDoors();
  });

  function refreshMapLabels(fitPins = false) {
    if (!map || !googlePlanLayer || !googleSatLayer || !osmLayer) return;
    if (layerControl) map.removeControl(layerControl);
    const baseLayers = { [t("mapLayerPlan")]: googlePlanLayer, [t("mapLayerSat")]: googleSatLayer, [t("mapLayerOsm")]: osmLayer };
    layerControl = L.control.layers(baseLayers, null, { collapsed: false }).addTo(map);
    renderMapPins(fitPins);
    if (mapMarker && lastSearchHit) {
      const gmUrl = `https://www.google.com/maps/search/?api=1&query=${lastSearchHit.lat},${lastSearchHit.lon}`;
      mapMarker.setPopupContent(`<strong>${escapeHtml(lastSearchHit.label)}</strong><br><a class="gm-link" href="${gmUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("goToGMaps"))}</a>`);
    }
  };

  function initMap(fitPins = true) {
    if (typeof L === "undefined") return;
    if (map) { setTimeout(() => { map.invalidateSize(); renderMapPins(false); }, 150); return; }
    map = L.map("mapBox").setView([20, 0], 2);
    map.attributionControl.setPrefix(false);
    googlePlanLayer = L.tileLayer("https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}", { maxZoom: 20, attribution: "© Google Maps" });
    googleSatLayer = L.tileLayer("https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}", { maxZoom: 20, attribution: "© Google Maps" });
    osmLayer = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" });
    googlePlanLayer.on("tileload", () => { googleTileLoaded = true; });
    googlePlanLayer.on("tileerror", () => {
      if (!navigator.onLine || googleTileLoaded || osmFallbackDone) return;
      googleTileErrors += 1;
      if (googleTileErrors >= 4 && map && map.hasLayer(googlePlanLayer)) {
        osmFallbackDone = true; map.removeLayer(googlePlanLayer); osmLayer.addTo(map); showToast(t("toastOsmFallback"));
      }
    });
    googlePlanLayer.addTo(map);
    refreshMapLabels(fitPins);
  };

  function renderMapPins(fitPins = false) {
    if (!map || typeof L === "undefined") return;
    if (pinsLayer) pinsLayer.clearLayers();
    else pinsLayer = L.layerGroup().addTo(map);
    const addPin = (lat, lon, color, html) => {
      const gmUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;
      L.circleMarker([lat, lon], { radius: 8, fillColor: color, color: "#FFFFFF", weight: 2, fillOpacity: 0.95 })
        .bindPopup(`${html}<br><a class="gm-link" href="${gmUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("goToGMaps"))}</a>`).addTo(pinsLayer);
    };
    state.agenda.forEach((a) => {
      if (isValidLatLon(a.lat, a.lon)) {
        const isStudy = a.type === "study";
        addPin(a.lat, a.lon, isStudy ? "#A855F7" : "#22C55E", `<strong>${escapeHtml(isStudy ? t("popupStudy") : t("popupOuting"))} : ${escapeHtml(a.title)}</strong><br>${escapeHtml(a.date)} • ${escapeHtml(a.time)}${a.address ? `<br><small>${escapeHtml(a.address)}</small>` : ""}`);
      }
    });
    state.contacts.forEach((c) => {
      if (isValidLatLon(c.lat, c.lon)) {
        const isStudy = c.type === "etude";
        addPin(c.lat, c.lon, isStudy ? "#A855F7" : "#3B82F6", `<strong>${escapeHtml(isStudy ? t("popupStudy") : t("popupRevoir"))} : ${escapeHtml(c.name)}</strong>${c.address ? `<br><small>${escapeHtml(c.address)}</small>` : ""}${c.note ? `<br><small>${escapeHtml(c.note)}</small>` : ""}`);
      }
    });
    if (fitPins) {
      const coords = [];
      pinsLayer.eachLayer((l) => { if (l.getLatLng) coords.push(l.getLatLng()); });
      if (coords.length === 1) map.setView(coords[0], 16);
      else if (coords.length > 1) map.fitBounds(coords, { padding: [30, 30], maxZoom: 16 });
    }
  };

  document.getElementById("btnLocateMe").addEventListener("click", () => {
    if (!navigator.geolocation) return showToast(t("toastGpsUnsupported"));
    showToast(t("toastGpsSearching"));
    navigator.geolocation.getCurrentPosition((pos) => {
      initMap(false);
      const { latitude, longitude, accuracy } = pos.coords;
      map.setView([latitude, longitude], 17);
      if (mapMarker) mapMarker.remove();
      if (accuracyCircle) accuracyCircle.remove();
      lastSearchHit = null;
      accuracyCircle = L.circle([latitude, longitude], { radius: Math.max(5, accuracy || 10), color: "#DFB054", fillColor: "#DFB054", fillOpacity: 0.12, weight: 1 }).addTo(map);
      mapMarker = L.marker([latitude, longitude]).addTo(map).bindPopup(`<strong>${escapeHtml(t("youAreHere"))}</strong><br><small>${escapeHtml(t("accuracyLabel"))} : ~${Math.round(accuracy || 0)} m</small>`).openPopup();
    }, () => showToast(t("toastGpsDenied")), { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 });
  });

  document.getElementById("formMapSearch").addEventListener("submit", async (e) => {
    e.preventDefault();
    const q = document.getElementById("mapSearchInput").value.trim();
    if (!q) return;
    showToast(t("toastSearching"));
    const hit = await geocodeAddress(q);
    if (!hit || !isValidLatLon(hit.lat, hit.lon)) return showToast(t("toastPlaceNotFound"));
    initMap(false); map.setView([hit.lat, hit.lon], 17);
    if (mapMarker) mapMarker.remove();
    const gmUrl = `https://www.google.com/maps/search/?api=1&query=${hit.lat},${hit.lon}`;
    lastSearchHit = hit;
    mapMarker = L.marker([hit.lat, hit.lon]).addTo(map).bindPopup(`<strong>${escapeHtml(hit.label)}</strong><br><a class="gm-link" href="${gmUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("goToGMaps"))}</a>`).openPopup();
  });

  let territoryMode = "map";
  function switchTerritoryMode(mode) {
    territoryMode = mode === "plan" ? "plan" : "map";
    const isMap = territoryMode === "map";
    const btnMap = document.getElementById("btnModeMap"), btnPlan = document.getElementById("btnModePlan");
    const panelMap = document.getElementById("territoryPanelMap"), panelPlan = document.getElementById("territoryPanelPlan");
    if (btnMap) { btnMap.classList.toggle("active", isMap); btnMap.setAttribute("aria-selected", String(isMap)); }
    if (btnPlan) { btnPlan.classList.toggle("active", !isMap); btnPlan.setAttribute("aria-selected", String(!isMap)); }
    if (panelMap) panelMap.hidden = !isMap;
    if (panelPlan) panelPlan.hidden = isMap;
    if (isMap) setTimeout(initMap, 120); else renderPlans();
  };
  document.getElementById("btnModeMap")?.addEventListener("click", () => switchTerritoryMode("map"));
  document.getElementById("btnModePlan")?.addEventListener("click", () => switchTerritoryMode("plan"));

  function switchTab(tabName) {
    document.querySelectorAll(".tab-pane").forEach((p) => p.classList.toggle("active", p.id === "tab-" + tabName));
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabName));
    if (tabName === "territories") switchTerritoryMode(territoryMode);
  };
  document.querySelectorAll(".nav-btn").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)));
  document.getElementById("cardNextOutings").addEventListener("click", () => switchTab("agenda"));
  document.getElementById("btnToggleLogAll").addEventListener("click", () => { showAllLogs = !showAllLogs; renderHome(); });

  document.getElementById("btnTheme").addEventListener("click", () => { state.theme = state.theme === "dark" ? "light" : "dark"; saveState(); applyTheme(); });
  document.getElementById("langSelect").addEventListener("change", (e) => loadLocale(e.target.value, true));
  document.getElementById("monthSelect").addEventListener("change", (e) => { state.activeMonth = e.target.value; saveState(); renderHome(); });

  function renderAll() {
    renderAvatar();
    renderHome();
    renderTimer();
    renderAgenda();
    renderContacts();
    renderPlans();
    renderDoors();
    renderNextVisitWidget();
  };

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    navigator.serviceWorker.register("./sw.js").then((reg) => {
      const showUpdate = () => {
        if (document.getElementById("pwaUpdateBanner")) return;
        const bar = document.createElement("div");
        bar.id = "pwaUpdateBanner";
        bar.style.cssText = "position:fixed;bottom:76px;left:50%;transform:translateX(-50%);z-index:9999;background:#1e293b;color:#fff;padding:10px 14px;border-radius:12px;box-shadow:0 6px 20px rgba(0,0,0,0.35);display:flex;align-items:center;gap:10px;font-size:0.88rem;";
        bar.innerHTML = `<span>Nouvelle version disponible</span><button type="button" style="background:#22c55e;color:#fff;border:none;border-radius:8px;padding:6px 12px;font-weight:600;cursor:pointer;">Actualiser</button>`;
        bar.querySelector("button").onclick = () => location.reload();
        document.body.appendChild(bar);
      };
      reg.addEventListener("updatefound", () => {
        const nw = reg.installing;
        if (!nw) return;
        nw.addEventListener("statechange", () => {
          if (nw.state === "installed" && navigator.serviceWorker.controller) showUpdate();
        });
      });
    }).catch(() => {});
  };

  ;(async () => {
    const agDateEl = document.getElementById("agDate");
    if (agDateEl) agDateEl.value = localDateIso();
    populateLangSelectors(); applyTheme(); applyI18n(); renderAll(); startTick();
    await loadLangIndex();
    const hasSavedState = Boolean(localStorage.getItem(STORAGE_KEY));
    const targetLang = hasSavedState ? (state.lang || "fr") : detectInitialLang();
    await loadLocale(targetLang, false);
  })();

  const GOAL_BY_STATUS = { publisher: 0, aux_pioneer: 15, reg_pioneer: 50, spec_pioneer: 100 };
  let obStep = 1;

  function syncOnboardingSelectors() {
    const obLang = document.getElementById("obLangSelect");
    if (obLang) {
      obLang.innerHTML = langList.map((l) => `<option value="${escapeHtml(l.code)}">${escapeHtml(l.name || l.label || l.code.toUpperCase())}</option>`).join("");
      obLang.value = hasLangCode(state.lang) ? state.lang : "fr";
    }
    const obName = document.getElementById("obNameInput");
    if (obName) obName.value = state.firstName || "";
    const obStatus = document.getElementById("obStatusSelect");
    const obGoal = document.getElementById("obGoalInput");
    if (obStatus) obStatus.value = normalizeStatus(state.status);
    if (obGoal) obGoal.value = Number.isFinite(Number(state.goalHours)) ? state.goalHours : 15;
  };

  function showOnboardingStep(step) {
    obStep = Math.min(3, Math.max(1, step));
    [1, 2, 3].forEach((n) => { const el = document.getElementById("obStep" + n); if (el) el.hidden = n !== obStep; });
    document.querySelectorAll(".ob-dot").forEach((d) => d.classList.toggle("active", Number(d.dataset.obStep) <= obStep));
  };

  function openOnboarding(force = false) {
    const overlay = document.getElementById("onboardingOverlay");
    if (!overlay) return;
    if (!force && state.hasCompletedSetup) { overlay.hidden = true; return; }
    syncOnboardingSelectors(); showOnboardingStep(1); overlay.hidden = false;
  };

  const obLangEl = document.getElementById("obLangSelect"), obNext1El = document.getElementById("obNext1");
  let obLocalePromise = Promise.resolve(true);

  async function applyOnboardingLang(code, notify = true) {
    const langCode = hasLangCode(code) ? code : "fr";
    const ok = await loadLocale(langCode, notify);
    applyI18n();
    syncOnboardingSelectors();
    if (!ok) {
      showToast(t("toastLangFallback"));
    }
    return ok;
  };

  obLangEl?.addEventListener("change", (e) => { obLocalePromise = applyOnboardingLang(e.target.value, true); });
  obNext1El?.addEventListener("click", async () => {
    if (obNext1El.disabled) return;
    obNext1El.disabled = true;
    try {
      await obLocalePromise;
      const selected = obLangEl?.value || state.lang || "fr";
      if (state.lang !== selected) await applyOnboardingLang(selected, false);
      else applyI18n();
      showOnboardingStep(2);
    } finally { obNext1El.disabled = false; }
  });

  document.getElementById("obBack2")?.addEventListener("click", () => showOnboardingStep(1));
  document.getElementById("obNext2")?.addEventListener("click", () => {
    const val = (document.getElementById("obNameInput")?.value || "").trim();
    if (val) state.firstName = val;
    showOnboardingStep(3);
  });
  document.getElementById("obStatusSelect")?.addEventListener("change", (e) => {
    const st = normalizeStatus(e.target.value), goalInp = document.getElementById("obGoalInput");
    if (goalInp && st in GOAL_BY_STATUS) goalInp.value = GOAL_BY_STATUS[st];
  });
  document.getElementById("obBack3")?.addEventListener("click", () => showOnboardingStep(2));
  document.getElementById("obFinish")?.addEventListener("click", () => {
    const nameVal = (document.getElementById("obNameInput")?.value || "").trim();
    if (nameVal) state.firstName = nameVal;
    state.status = normalizeStatus(document.getElementById("obStatusSelect")?.value || state.status);
    state.goalHours = Math.max(0, Number(document.getElementById("obGoalInput")?.value || 0));
    state.hasCompletedSetup = true;
    saveState(); renderAll(); document.getElementById("onboardingOverlay").hidden = true;
  });

  function openSpotlightModal() {
    const body = document.getElementById("spotlightBody");
    if (!body) return;
    const { grandTotalMin } = getMonthTotals(), goalMin = (state.goalHours || 0) * 60, todayIso = localDateIso();
    const upcoming = (state.agenda || []).filter((a) => (a.date || "") >= todayIso).sort((a, b) => ((a.date || "") + (a.time || "")).localeCompare((b.date || "") + (b.time || ""))).slice(0, 3);
    const pending = (state.contacts || []).filter((c) => c.type !== "etude" && c.type !== "study").slice(0, 3);
    const parts = [`<div class="spotlight-hero"><strong>${escapeHtml(t("spotlightGoal"))}</strong><div>${escapeHtml(fmtHM(grandTotalMin))} / ${escapeHtml(fmtHM(goalMin))}</div></div>`];
    if (upcoming.length) parts.push(`<div class="spotlight-item"><strong>${escapeHtml(t("spotlightAgenda"))}</strong>` + upcoming.map((a) => `<div>• ${escapeHtml(a.date || "")}${a.time ? " " + escapeHtml(a.time) : ""} — ${escapeHtml(a.title || "")}</div>`).join("") + `</div>`);
    if (pending.length) parts.push(`<div class="spotlight-item"><strong>${escapeHtml(t("spotlightRevoir"))}</strong>` + pending.map((c) => `<div>• ${escapeHtml(c.name || "")}${c.address ? " (" + escapeHtml(c.address) + ")" : ""}</div>`).join("") + `</div>`);
    if (!upcoming.length && !pending.length) parts.push(`<p class="empty-msg">${escapeHtml(t("spotlightEmpty"))}</p>`);
    body.innerHTML = parts.join(""); openModal("modalSpotlight");
  };

  document.getElementById("btnBell")?.addEventListener("click", openSpotlightModal);
  setTimeout(() => openOnboarding(false), 120);

  const SPOT_STEPS = [
    { sel: ".cockpit", titleKey: "spot1Title", descKey: "spot1Desc" },
    { sel: ".stats-grid", titleKey: "spot2Title", descKey: "spot2Desc" },
    { sel: ".dual-actions", titleKey: "spot3Title", descKey: "spot3Desc" },
    { sel: ".bottom-nav", titleKey: "spot4Title", descKey: "spot4Desc" },
    { sel: "#btnSettings", titleKey: "spot5Title", descKey: "spot5Desc" }
  ];
  let spotIdx = 0;

  function renderSpotStep() {
    const overlay = document.getElementById("spotOverlay"), ring = document.getElementById("spotRing"), card = document.getElementById("spotCard");
    const step = SPOT_STEPS[spotIdx], el = document.querySelector(step.sel);
    if (!el) { closeSpotlight(); return; }
    overlay.hidden = false;
    document.getElementById("spotStep").textContent = `${spotIdx + 1} / ${SPOT_STEPS.length}`;
    document.getElementById("spotTitle").textContent = t(step.titleKey);
    document.getElementById("spotDesc").textContent = t(step.descKey);
    document.getElementById("spotNext").textContent = spotIdx === SPOT_STEPS.length - 1 ? t("spotFinish") : t("spotNext");
    el.scrollIntoView({ behavior: "instant", block: "center" });
    requestAnimationFrame(() => {
      const r = el.getBoundingClientRect(), pad = 6;
      ring.style.top = (r.top - pad) + "px"; ring.style.left = (r.left - pad) + "px";
      ring.style.width = (r.width + pad * 2) + "px"; ring.style.height = (r.height + pad * 2) + "px";
      const cardH = card.offsetHeight || 165, cardW = card.offsetWidth || 320;
      const spaceBelow = window.innerHeight - r.bottom;
      let top = spaceBelow > cardH + 20 ? r.bottom + 14 : r.top - cardH - 14;
      top = Math.max(14, Math.min(window.innerHeight - cardH - 14, top));
      const left = Math.max(14, Math.min(window.innerWidth - cardW - 14, r.left + r.width / 2 - cardW / 2));
      card.style.top = top + "px"; card.style.left = left + "px";
    });
  };

  function startSpotlight() {
    document.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.remove("open"));
    document.querySelector('.nav-btn[data-tab="home"]')?.click();
    spotIdx = 0; renderSpotStep();
  };
  function closeSpotlight() { document.getElementById("spotOverlay").hidden = true; localStorage.setItem("goodnews_tutorial_done", "1"); };
  document.getElementById("spotSkip")?.addEventListener("click", closeSpotlight);
  document.getElementById("spotNext")?.addEventListener("click", () => { if (spotIdx < SPOT_STEPS.length - 1) { spotIdx++; renderSpotStep(); } else closeSpotlight(); });
  document.getElementById("btnStartTutorial")?.addEventListener("click", startSpotlight);

  window.quickAddMinutes = function(minsToAdd) {
    const hInput = document.getElementById("addH"), mInput = document.getElementById("addM");
    if (!hInput || !mInput) return;
    const total = Math.min(100 * 60 + 59, Math.max(0, (parseInt(hInput.value || 0, 10) * 60) + parseInt(mInput.value || 0, 10) + (parseInt(minsToAdd, 10) || 0)));
    hInput.value = String(Math.floor(total / 60));
    mInput.value = String(total % 60);
  };

  ;(() => {
    var gnInstallPromptEvt = null;
    const INSTALL_DISMISSED_KEY = "goodnews_install_dismissed";

    function isStandaloneApp() {
      return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
    };

    function trInstall(key, fallback) {
      if (typeof t === "function") {
        const val = t(key);
        if (val && val !== key) return val;
      }
      return fallback;
    };

    function showInstallBanner(mode) {
      if (
        isStandaloneApp() ||
        localStorage.getItem(INSTALL_DISMISSED_KEY) === "1" ||
        document.getElementById("pwaInstallBanner")
      ) {
        return;
      }

      const bar = document.createElement("div");
      bar.id = "pwaInstallBanner";
      bar.style.cssText = "position:fixed;bottom:76px;left:50%;transform:translateX(-50%);z-index:9998;max-width:92vw;background:#102318;color:#F2F7F4;border:1px solid rgba(223,176,84,0.45);padding:10px 14px;border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,0.4);display:flex;align-items:center;gap:10px;font-size:0.86rem;";

      const msg = mode === "prompt"
        ? trInstall("installBannerPrompt", "Installer GoodNews sur l'écran d'accueil")
        : trInstall("installBannerIos", "Sur iPhone/Safari : Partager → Sur l'écran d'accueil");
      const ctaLabel = trInstall("installBannerCta", "Installer");

      bar.innerHTML = `
        <span>${msg}</span>
        ${mode === "prompt" ? `<button type="button" id="btnPwaInstall" style="background:#DFB054;color:#08120C;border:none;border-radius:9px;padding:6px 11px;font-weight:700;cursor:pointer;">${ctaLabel}</button>` : ""}
        <button type="button" id="btnPwaDismiss" aria-label="Fermer" style="background:transparent;color:#cbd5e1;border:none;font-size:1rem;cursor:pointer;padding:2px 6px;">✕</button>
      `;

      document.body.appendChild(bar);

      bar.querySelector("#btnPwaDismiss")?.addEventListener("click", () => {
        try { localStorage.setItem(INSTALL_DISMISSED_KEY, "1"); } catch {}
        bar.remove();
      });

      bar.querySelector("#btnPwaInstall")?.addEventListener("click", async () => {
        if (!gnInstallPromptEvt) return;
        gnInstallPromptEvt.prompt();
        await gnInstallPromptEvt.userChoice.catch(() => {});
        gnInstallPromptEvt = null;
        bar.remove();
      });
    };

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      gnInstallPromptEvt = e;
      showInstallBanner("prompt");
    });

    window.addEventListener("appinstalled", () => {
      gnInstallPromptEvt = null;
      document.getElementById("pwaInstallBanner")?.remove();
    });

    const isIosSafari = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
    if (isIosSafari && !isStandaloneApp()) {
      setTimeout(() => showInstallBanner("ios"), 1200);
    }
  })();

})();

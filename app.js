;(() => {
  const STORAGE_KEY = "goodnews_v2_state";
  const PLANS_KEY = "goodnews_v2_plans";
  const AVATAR_KEY = "goodnews_v2_avatar";
  const LOCALE_CACHE_PREFIX = "goodnews_locale_";
  const LAST_BACKUP_KEY = "goodnews_v2_last_backup";
  const BACKUP_NUDGE_DISMISSED_KEY = "goodnews_v2_backup_nudge_dismissed";
  const DEV_MODE_KEY = "gn_dev";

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
    phone: `<svg class="ico-xs" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    help: `<svg class="ico-xs" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    sms: `<svg class="ico-xs" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
    whatsapp: `<svg class="ico-xs" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
    ext: `<svg class="ico-xs" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`
  };

  const CRF_FALLBACK = {
    _dir: "ltr",
    _locale: "fr-RE",
    hello: "Bonzour",
    themeTitle: "Tèm",
    themeDarkOled: "Somb OLED",
    themeLight: "Klèr",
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
    pocketModeBtn: "Mod Posh OLED",
    pocketUnlockHint: "Mod Posh aktif • Touche 2 fwa pou rouvèr",
    participatedLabel: "Mwin la partisipé lo mwa la",
    participatedReport: "Partisipasion",
    yesWord: "Wi",
    noWord: "Non",
    restShort: "Rès",
    goalReached: "Obzéktif atin !",
    ministry: "Prédikasion",
    credits: "Krédi d'èr",
    studies: "Létid",
    daysLeft: "zour i rès",
    perWeek: "/ samenn",
    serviceYear: "Ané d'sèrvis",
    retroTotal: "Total",
    retroAvg: "Mwayèn/mwa",
    retroBest: "Méyèr mwa",
    goalWord: "Obzéktif",
    creditsTapTitle: "Tape pou rant bann zèr",
    creditsPrompt: "Konbyen d'èr krédi an tou (èks. 2 sansa 1.5) :",
    creditsInLogHint: "Sanz sansa tir bann krédi dan lo Zournal d'aktivité.",
    ministryInLogHint: "Sanz sansa tir bann zèr dan lo Zournal d'aktivité anba.",
    addHours: "Azout bann zèr",
    sendReport: "Rapor lo mwa",
    nextOutings: "Proshinn sorti & L'aktivité",
    activityLog: "Zournal d'aktivité & Koréksion",
    seeAll: "War tout ›",
    seeLess: "Réduir",
    noEntries: "Poin d'aktivité anrozistré lo mwa la.",
    navHome: "Lakèy",
    navAgenda: "Azenda",
    navNotes: "Vizit/Létid",
    navVisitsStudies: "Vizit/Létid",
    visitsPageTitle: "Vizit & Létid",
    addShort: "Azouté",
    filterAll: "Tout",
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
    upcomingOutings: "Azenda prédikasion",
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
    legendOuting: "Randé-vou",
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
    monthlyGoal: "Obzéktif (h)",
    exportJson: "Èkspor JSON",
    importJson: "Impor JSON",
    shareBackup: "Anvwa si lo cloud / Partazé",
    backupShareText: "Sovgard GoodNews (JSON)",
    removePhoto: "Tir la foto profil",
    contactTitle: "In kestion, in bèg sansa in lidé ?",
    contactPlaceholder: "Ékri in mésaz...",
    disclaimerNote: "Zouti pèrsonèl indépanndan é gratwi, pa afilié èk jw.org ni JW Library.",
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
    agendaPastDateToast: "Dat la fini pasé.",
    onboardingTitle: "Bienvini dan GoodNews",
    onboardingStep1Title: "Kèl lang ou koz ?",
    onboardingStep2Title: "Kossa i lé out ti non ?",
    onboardingStep2Ph: "Out ti non...",
    onboardingStep3Title: "Kossa out statut èk out obzéktif ?",
    onboardingGoalHint: "Obzéktif lo mwa (bann zèr)",
    onboardingNext: "Suivan",
    onboardingBack: "Retour",
    onboardingFinish: "Komanse aster",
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
    spot2Desc: "Azout bann zèr, krédi d'èr épi létid biblik dirèk èk − / +.",
    spot3Title: "Rapor lo mwa",
    spot3Desc: "Kopié sansa partaz out rapor lo mwa an in klik.",
    spot4Title: "Navigasion",
    spot4Desc: "Pas fasilman ant Lakèy, Azenda, Vizit/Létid épi Téritwar.",
    spot5Title: "Réglaz & Sovgard",
    spot5Desc: "Sanz la lang, lo tèm OLED, out obzéktif sansa sovgard an JSON.",
    next_visit_title: "Proshinn vizit / létid",
    next_visit_go: "Alon",
    installBannerPrompt: "Instal GoodNews si out lékran lakèy",
    installBannerIos: "Si iPhone/Safari : Partazé → Si lékran lakèy",
    installBannerCta: "Instalé",
    updateBannerMsg: "Nouvo vèrsion disponib",
    updateBannerBtn: "Mèt à zour",
    privacyPolicyLink: "Politik konfidansialité",
    openJwOrgTitle: "Rouvr si jw.org",
    smsLabel: "SMS",
    whatsappLabel: "WhatsApp"
  };

  // Étiquettes courtes calibrées pour l'onglet Visites/Études dans les 34 langues
  const NAV_VISITS_BY_LANG = {
    crf: "Vizit/Létid",
    fr: "Visites/Études",
    en: "Visits/Studies",
    af: "Besoeke/Studies",
    es: "Visitas/Cursos",
    it: "Visite/Studi",
    de: "Besuche/Studien",
    pt: "Visitas/Estudos",
    nl: "Bezoeken/Studies",
    pl: "Odwiedziny/Studia",
    ro: "Vizite/Studii",
    sq: "Vizita/Studime",
    rom: "Vizite/Studia",
    ru: "Посещ./Изуч.",
    uk: "Відвід./Вивч.",
    tr: "Ziyaret/Tetkik",
    ar: "زيارات/دروس",
    hi: "भेंट/अध्ययन",
    zh: "续访/课程",
    ja: "再訪問/研究",
    ko: "재방문/연구",
    sw: "Ziara/Mafunzo",
    tl: "Dalaw/Aral",
    vi: "Thăm/Học",
    he: "ביקורים/שיעורים",
    el: "Επισκ./Μελέτες",
    ee: "Tɔtrɔyi/Nusɔsrɔ̃",
    km: "ជួប/សិក្សា",
    lo: "ຢາມ/ສຶກສາ",
    sr: "Посете/Курсеви",
    hr: "Posjeti/Tečajevi",
    ta: "சந்திப்பு/படிப்பு",
    si: "බැලීම්/පාඩම්",
    ms: "Kunjungan/Belajar"
  };

  // Nouvelles clés V2 avec fallback multilingue propre
    const V2_EXTRA_I18N = {
    crf: {
      themeDarkOled: "Somb OLED", themeLight: "Klèr",
      pocketModeBtn: "Mod Posh OLED", pocketUnlockHint: "Mod Posh aktif • Touche 2 fwa pou rouvèr",
      participatedLabel: "Mwin la partisipé lo mwa la", participatedReport: "Partisipasion",
      yesWord: "Wi", noWord: "Non", restShort: "Rès", goalReached: "Obzéktif atin !",
      retroTotal: "Total", retroAvg: "Mwayèn/mwa", retroBest: "Méyèr",
      visitsPageTitle: "Vizit & Létid", addShort: "Azouté", filterAll: "Tout",
      contactTitle: "In kestion, in bèg sansa in lidé ?", contactPlaceholder: "Ékri in mésaz...",
      disclaimerNote: "Zouti pèrsonèl indépanndan é gratwi. Pa afilié èk jw.org ni JW Library.",
      ministryInLogHint: "Sanz sansa tir bann zèr dan lo Zournal d'aktivité anba.",
      scriptureShared: "Vèrsé / Piblikasion partazé",
      phCtScripture: "Èks. Révélasion 21:4 — vidéo Poukosa étidié la Bib ?",
      nextQuestion: "Kestion pou la proshinn fwa",
      phCtQuestion: "Èks. Kossa lo Rwayom Bondié va fë ?",
      totalHoursReport: "Total",
      recommendAppBtn: "Rekomann GoodNews in dalon",
      recommendAppMsg: "Bonzour ! Mi ansèrv GoodNews pou swiv mon bann zèr, vizit épi téritwar. Gratwi, san kont é tout i rès si out téléfòn : https://good-news.dev",
      backupNever: "Poin d'sovgard èksporté pou l'instan",
      backupLastFmt: "Dèrnièr sovgard : {date}",
      backupBannerText: "Pansi sovgard out bann vizit èk out bann zèr (1 klik).",
      backupBannerBtn: "Sovgardé",
      toastBackupDone: "Sovgard kréé !",
      toastDevModeOn: "Mod Kréatèr aktif : téléfòn tiré dan bann stat Cloudflare",
      toastDevModeOff: "Mod Kréatèr étein : stat Cloudflare normal",
      scheduleVisitTitle: "Planié dan l'azenda",
      openAgendaBtn: "Azenda",
      editLabel: "Sanzé"
    },
    fr: {
      themeDarkOled: "Sombre OLED", themeLight: "Clair",
      pocketModeBtn: "Mode Poche OLED", pocketUnlockHint: "Mode Poche actif • Touchez 2 fois pour déverrouiller",
      participatedLabel: "J'ai participé au ministère ce mois-ci", participatedReport: "Participation",
      yesWord: "Oui", noWord: "Non", restShort: "Reste", goalReached: "Objectif atteint !",
      retroTotal: "Total", retroAvg: "Moy./mois", retroBest: "Meilleur",
      visitsPageTitle: "Visites & Études", addShort: "Ajouter", filterAll: "Tout",
      contactTitle: "Une question, un bug ou une suggestion ?", contactPlaceholder: "Écrire un message...",
      disclaimerNote: "Outil personnel indépendant et gratuit. Non affilié à jw.org ou JW Library.",
      ministryInLogHint: "Modifiez ou supprimez les entrées dans le Journal d'activité ci-dessous.",
      scriptureShared: "Verset / Publication partagé(e)",
      phCtScripture: "Ex. Révélation 21:4 — vidéo Pourquoi étudier la Bible ?",
      nextQuestion: "Question pour la prochaine fois",
      phCtQuestion: "Ex. Que fera le Royaume de Dieu ?",
      totalHoursReport: "Total",
      recommendAppBtn: "Recommander GoodNews à un(e) ami(e)",
      recommendAppMsg: "Salut ! J'utilise GoodNews pour suivre mes heures, visites et territoires. C'est gratuit, sans compte et tout reste sur le téléphone : https://good-news.dev",
      backupNever: "Aucune sauvegarde exportée pour le moment",
      backupLastFmt: "Dernière sauvegarde : {date}",
      backupBannerText: "Pensez à sauvegarder vos visites et vos heures (1 clic).",
      backupBannerBtn: "Sauvegarder",
      toastBackupDone: "Sauvegarde créée !",
      toastDevModeOn: "Mode Créateur activé : téléphone exclu des stats Cloudflare",
      toastDevModeOff: "Mode Créateur désactivé : stats Cloudflare normales",
      scheduleVisitTitle: "Planifier dans l'agenda",
      openAgendaBtn: "Agenda",
      editLabel: "Modifier",
      installBannerPrompt: "Installer GoodNews sur l'écran d'accueil",
      installBannerIos: "Sur iPhone/Safari : Partager → Sur l'écran d'accueil",
      installBannerCta: "Installer",
      updateBannerMsg: "Nouvelle version disponible",
      updateBannerBtn: "Actualiser",
      privacyPolicyLink: "Politique de confidentialité",
      openJwOrgTitle: "Ouvrir sur jw.org",
      smsLabel: "SMS",
      whatsappLabel: "WhatsApp"
    },
    en: {
      themeDarkOled: "OLED Dark", themeLight: "Light",
      pocketModeBtn: "OLED Pocket Mode", pocketUnlockHint: "Pocket Mode active • Double-tap to unlock",
      participatedLabel: "I shared in the ministry this month", participatedReport: "Shared in ministry",
      yesWord: "Yes", noWord: "No", restShort: "Left", goalReached: "Goal reached!",
      retroTotal: "Total", retroAvg: "Avg/mo", retroBest: "Best",
      visitsPageTitle: "Return Visits & Studies", addShort: "Add", filterAll: "All",
      contactTitle: "A question, bug, or suggestion?", contactPlaceholder: "Write a message...",
      disclaimerNote: "Free independent personal tool. Not affiliated with jw.org or JW Library.",
      ministryInLogHint: "Edit or delete entries in the Activity Log below.",
      scriptureShared: "Scripture / Publication shared",
      phCtScripture: "E.g. Revelation 21:4 — Why Study the Bible? video",
      nextQuestion: "Question for next time",
      phCtQuestion: "E.g. What will God's Kingdom accomplish?",
      totalHoursReport: "Total",
      recommendAppBtn: "Recommend GoodNews to a friend",
      recommendAppMsg: "Hi! I use GoodNews to track my ministry hours, return visits, and territories. Free, no account, and everything stays on your phone: https://good-news.dev",
      backupNever: "No backup exported yet",
      backupLastFmt: "Last backup: {date}",
      backupBannerText: "Remember to back up your visits and hours (1 tap).",
      backupBannerBtn: "Back up",
      toastBackupDone: "Backup created!",
      toastDevModeOn: "Creator Mode ON: this device is excluded from Cloudflare stats",
      toastDevModeOff: "Creator Mode OFF: normal Cloudflare stats",
      scheduleVisitTitle: "Schedule in agenda",
      openAgendaBtn: "Schedule",
      editLabel: "Edit",
      installBannerPrompt: "Install GoodNews on your home screen",
      installBannerIos: "On iPhone/Safari: Share → Add to Home Screen",
      installBannerCta: "Install",
      updateBannerMsg: "New version available",
      updateBannerBtn: "Refresh",
      privacyPolicyLink: "Privacy Policy",
      openJwOrgTitle: "Open on jw.org",
      smsLabel: "SMS",
      whatsappLabel: "WhatsApp"
    },
    af: {
      themeDarkOled: "OLED Donker", themeLight: "Lig",
      pocketModeBtn: "OLED Sakmodus", pocketUnlockHint: "Sakmodus aktief • Dubbeltik om te ontsluit",
      participatedLabel: "Ek het hierdie maand aan die bediening deelgeneem", participatedReport: "Deelname",
      yesWord: "Ja", noWord: "Nee", restShort: "Oor", goalReached: "Doelwit bereik!",
      retroTotal: "Totaal", retroAvg: "Gem./mnd", retroBest: "Beste",
      visitsPageTitle: "Herbesoeke & Studies", addShort: "Voeg by", filterAll: "Alles",
      contactTitle: "'n Vraag, fout of voorstel?", contactPlaceholder: "Skryf 'n boodskap...",
      disclaimerNote: "Gratis onafhanklike persoonlike hulpmiddel. Nie geaffilieer met jw.org of JW Library nie.",
      ministryInLogHint: "Wysig of skrap inskrywings in die Aktiwiteitslogboek hieronder.",
      scriptureShared: "Teks / Publikasie gedeel",
      phCtScripture: "Bv. Openbaring 21:4 — Waarom die Bybel studeer?-video",
      nextQuestion: "Vraag vir volgende keer",
      phCtQuestion: "Bv. Wat sal God se Koninkryk doen?",
      totalHoursReport: "Totaal",
      recommendAppBtn: "Beveel GoodNews by 'n vriend aan",
      recommendAppMsg: "Hallo! Ek gebruik GoodNews om my bedieningsure, herbesoeke en gebiede by te hou. Gratis, geen rekening nodig nie en alles bly op jou foon: https://good-news.dev",
      backupNever: "Nog geen rugsteun uitgevoer nie",
      backupLastFmt: "Laaste rugsteun: {date}",
      backupBannerText: "Onthou om jou besoeke en ure te rugsteun (1 tik).",
      backupBannerBtn: "Rugsteun",
      toastBackupDone: "Rugsteun geskep!",
      toastDevModeOn: "Skeppermodus AAN: toestel uitgesluit van Cloudflare-statistieke",
      toastDevModeOff: "Skeppermodus AF: normale Cloudflare-statistieke",
      scheduleVisitTitle: "Beplan in agenda",
      openAgendaBtn: "Agenda",
      editLabel: "Wysig"
    },
    es: {
      themeDarkOled: "Oscuro OLED", themeLight: "Claro",
      pocketModeBtn: "Modo Bolsillo OLED", pocketUnlockHint: "Modo Bolsillo activo • Toca 2 veces para desbloquear",
      participatedLabel: "Participé en el ministerio este mes", participatedReport: "Participación",
      yesWord: "Sí", noWord: "No", restShort: "Faltan", goalReached: "¡Meta alcanzada!",
      retroTotal: "Total", retroAvg: "Prom./mes", retroBest: "Mejor",
      visitsPageTitle: "Revisitas y Cursos", addShort: "Añadir", filterAll: "Todo",
      contactTitle: "¿Alguna pregunta, error o sugerencia?", contactPlaceholder: "Escribe un mensaje...",
      disclaimerNote: "Herramienta personal gratuita e independiente. No afiliada a jw.org ni JW Library.",
      ministryInLogHint: "Edita o elimina entradas en el Registro de actividad abajo.",
      scriptureShared: "Texto / Publicación compartida",
      phCtScripture: "Ej. Apocalipsis 21:4 — video ¿Por qué estudiar la Biblia?",
      nextQuestion: "Pregunta para la próxima vez",
      phCtQuestion: "Ej. ¿Qué logrará el Reino de Dios?",
      totalHoursReport: "Total",
      recommendAppBtn: "Recomendar GoodNews a un(a) amigo(a)",
      recommendAppMsg: "¡Hola! Uso GoodNews para anotar mis horas, revisitas y territorios. Es gratis, sin cuenta y todo se guarda en el teléfono: https://good-news.dev",
      backupNever: "Aún no se ha exportado ninguna copia",
      backupLastFmt: "Última copia: {date}",
      backupBannerText: "Recuerda guardar una copia de tus visitas y horas (1 toque).",
      backupBannerBtn: "Guardar copia",
      toastBackupDone: "¡Copia de seguridad creada!",
      toastDevModeOn: "Modo Creador activado: dispositivo excluido de Cloudflare",
      toastDevModeOff: "Modo Creador desactivado: estadísticas normales",
      scheduleVisitTitle: "Programar en la agenda",
      openAgendaBtn: "Agenda",
      editLabel: "Editar"
    },
    it: {
      themeDarkOled: "Scuro OLED", themeLight: "Chiaro",
      pocketModeBtn: "Modalità Tasca OLED", pocketUnlockHint: "Modalità Tasca attiva • Tocca 2 volte per sbloccare",
      participatedLabel: "Ho partecipato al ministero questo mese", participatedReport: "Partecipazione",
      yesWord: "Sì", noWord: "No", restShort: "Mancano", goalReached: "Obiettivo raggiunto!",
      retroTotal: "Totale", retroAvg: "Media/mese", retroBest: "Migliore",
      visitsPageTitle: "Visite ulteriori e Studi", addShort: "Aggiungi", filterAll: "Tutto",
      contactTitle: "Domande, bug o suggerimenti?", contactPlaceholder: "Scrivi un messaggio...",
      disclaimerNote: "Strumento personale gratuito e indipendente. Non affiliato a jw.org o JW Library.",
      ministryInLogHint: "Elimina le voci nel Registro attività qui sotto.",
      scriptureShared: "Versetto / Pubblicazione condivisa",
      phCtScripture: "Es. Rivelazione 21:4 — video Perché studiare la Bibbia?",
      nextQuestion: "Domanda per la prossima volta",
      phCtQuestion: "Es. Cosa realizzerà il Regno di Dio?",
      totalHoursReport: "Totale",
      recommendAppBtn: "Consiglia GoodNews a un amico",
      recommendAppMsg: "Ciao! Uso GoodNews per segnare ore, visite ulteriori e territori. È gratis, senza account e tutto resta sul telefono: https://good-news.dev",
      backupNever: "Nessun backup esportato finora",
      backupLastFmt: "Ultimo backup: {date}",
      backupBannerText: "Ricordati di fare un backup di visite e ore (1 tocco).",
      backupBannerBtn: "Backup",
      toastBackupDone: "Backup creato!",
      toastDevModeOn: "Modalità Creatore attiva: dispositivo escluso da Cloudflare",
      toastDevModeOff: "Modalità Creatore disattivata: statistiche normali",
      scheduleVisitTitle: "Pianifica in agenda",
      openAgendaBtn: "Agenda",
      editLabel: "Modifica"
    },
    de: {
      themeDarkOled: "OLED Dunkel", themeLight: "Hell",
      pocketModeBtn: "OLED-Taschenmodus", pocketUnlockHint: "Taschenmodus aktiv • Zum Entsperren doppelt tippen",
      participatedLabel: "Diesen Monat am Dienst teilgenommen", participatedReport: "Teilnahme",
      yesWord: "Ja", noWord: "Nein", restShort: "Noch", goalReached: "Ziel erreicht!",
      retroTotal: "Gesamt", retroAvg: "Ø/Monat", retroBest: "Bester",
      visitsPageTitle: "Rückbesuche & Studien", addShort: "Neu", filterAll: "Alle",
      contactTitle: "Frage, Fehler oder Vorschlag?", contactPlaceholder: "Nachricht schreiben...",
      disclaimerNote: "Kostenloses, unabhängiges persönliches Tool. Nicht mit jw.org oder JW Library verbunden.",
      ministryInLogHint: "Einträge unten im Aktivitätsprotokoll bearbeiten oder löschen.",
      scriptureShared: "Bibeltext / Publikation besprochen",
      phCtScripture: "Z. B. Offenbarung 21:4 — Video Warum die Bibel studieren?",
      nextQuestion: "Frage für das nächste Mal",
      phCtQuestion: "Z. B. Was wird Gottes Königreich bewirken?",
      totalHoursReport: "Gesamt",
      recommendAppBtn: "GoodNews weiterempfehlen",
      recommendAppMsg: "Hallo! Ich nutze GoodNews für meine Dienststunden, Rückbesuche und Gebiete. Kostenlos, ohne Konto und alles bleibt auf dem Handy: https://good-news.dev",
      backupNever: "Noch kein Backup exportiert",
      backupLastFmt: "Letztes Backup: {date}",
      backupBannerText: "Denk daran, deine Besuche und Stunden zu sichern (1 Tipp).",
      backupBannerBtn: "Sichern",
      toastBackupDone: "Backup erstellt!",
      toastDevModeOn: "Erstellermodus AN: Gerät von Cloudflare-Statistiken ausgeschlossen",
      toastDevModeOff: "Erstellermodus AUS: normale Statistiken",
      scheduleVisitTitle: "Im Terminplan eintragen",
      openAgendaBtn: "Planen",
      editLabel: "Bearbeiten"
    },
    pt: {
      themeDarkOled: "Escuro OLED", themeLight: "Claro",
      pocketModeBtn: "Modo Bolso OLED", pocketUnlockHint: "Modo Bolso ativo • Toque 2 vezes para desbloquear",
      participatedLabel: "Participei no ministério este mês", participatedReport: "Participação",
      yesWord: "Sim", noWord: "Não", restShort: "Faltam", goalReached: "Alvo atingido!",
      retroTotal: "Total", retroAvg: "Média/mês", retroBest: "Melhor",
      visitsPageTitle: "Revisitas e Estudos", addShort: "Adicionar", filterAll: "Tudo",
      contactTitle: "Dúvida, erro ou sugestão?", contactPlaceholder: "Escreva uma mensagem...",
      disclaimerNote: "Ferramenta pessoal independente e gratuita. Não afiliada a jw.org ou JW Library.",
      ministryInLogHint: "Exclua entradas no Histórico de atividades abaixo.",
      scriptureShared: "Texto / Publicação compartilhada",
      phCtScripture: "Ex. Apocalipse 21:4 — vídeo Por que estudar a Bíblia?",
      nextQuestion: "Pergunta para a próxima vez",
      phCtQuestion: "Ex. O que o Reino de Deus vai realizar?",
      totalHoursReport: "Total",
      recommendAppBtn: "Recomendar o GoodNews a um amigo",
      recommendAppMsg: "Olá! Eu uso o GoodNews para acompanhar minhas horas, revisitas e territórios. É grátis, sem conta e tudo fica no celular: https://good-news.dev",
      backupNever: "Nenhum backup exportado ainda",
      backupLastFmt: "Último backup: {date}",
      backupBannerText: "Lembre-se de fazer backup de suas visitas e horas (1 toque).",
      backupBannerBtn: "Fazer backup",
      toastBackupDone: "Backup criado!",
      toastDevModeOn: "Modo Criador ativado: aparelho excluído do Cloudflare",
      toastDevModeOff: "Modo Criador desativado: estatísticas normais",
      scheduleVisitTitle: "Agendar saída/visita",
      openAgendaBtn: "Agenda",
      editLabel: "Editar"
    },
    nl: {
      themeDarkOled: "OLED Donker", themeLight: "Licht",
      pocketModeBtn: "OLED Zakmodus", pocketUnlockHint: "Zakmodus actief • Dubbeltik om te ontgrendelen",
      participatedLabel: "Ik heb deze maand deelgenomen aan de velddienst", participatedReport: "Deelname",
      yesWord: "Ja", noWord: "Nee", restShort: "Resterend", goalReached: "Doel bereikt!",
      retroTotal: "Totaal", retroAvg: "Gem./mnd", retroBest: "Beste",
      visitsPageTitle: "Nabezoeken & Studies", addShort: "Toevoegen", filterAll: "Alles",
      contactTitle: "Een vraag, fout of suggestie?", contactPlaceholder: "Schrijf een bericht...",
      disclaimerNote: "Gratis onafhankelijke persoonlijke tool. Niet gelieerd aan jw.org of JW Library.",
      ministryInLogHint: "Bewerk of verwijder items in het Activiteitenlogboek hieronder.",
      scriptureShared: "Bijbeltekst / Publicatie gedeeld",
      phCtScripture: "Bijv. Openbaring 21:4 — video Waarom de Bijbel onderzoeken?",
      nextQuestion: "Vraag voor de volgende keer",
      phCtQuestion: "Bijv. Wat zal Gods Koninkrijk tot stand brengen?",
      totalHoursReport: "Totaal",
      recommendAppBtn: "GoodNews aanbevelen aan een vriend",
      recommendAppMsg: "Hoi! Ik gebruik GoodNews om mijn uren, nabezoeken en gebieden bij te houden. Gratis, zonder account en alles blijft op je telefoon: https://good-news.dev",
      backupNever: "Nog geen back-up geëxporteerd",
      backupLastFmt: "Laatste back-up: {date}",
      backupBannerText: "Vergeet niet een back-up te maken van je bezoeken en uren.",
      backupBannerBtn: "Back-up",
      toastBackupDone: "Back-up gemaakt!",
      toastDevModeOn: "Makermodus AAN: apparaat uitgesloten van Cloudflare",
      toastDevModeOff: "Makermodus UIT: normale statistieken",
      scheduleVisitTitle: "Inplannen in agenda",
      openAgendaBtn: "Agenda",
      editLabel: "Bewerken"
    },
    pl: {
      themeDarkOled: "Ciemny OLED", themeLight: "Jasny",
      pocketModeBtn: "Tryb kieszonkowy OLED", pocketUnlockHint: "Tryb kieszonkowy • Stuknij 2 razy, aby odblokować",
      participatedLabel: "Brałem udział w służbie w tym miesiącu", participatedReport: "Udział",
      yesWord: "Tak", noWord: "Nie", restShort: "Pozostało", goalReached: "Cel osiągnięty!",
      retroTotal: "Suma", retroAvg: "Śr./mies.", retroBest: "Najlepszy",
      visitsPageTitle: "Odwiedziny i Studia", addShort: "Dodaj", filterAll: "Wszystkie",
      contactTitle: "Pytanie, błąd lub sugestia?", contactPlaceholder: "Napisz wiadomość...",
      disclaimerNote: "Bezpłatne, niezależne narzędzie osobiste. Niepowiązane z jw.org ani JW Library.",
      ministryInLogHint: "Edytuj lub usuń wpisy w Dzienniku aktywności poniżej.",
      scriptureShared: "Werset / Publikacja",
      phCtScripture: "Np. Objawienie 21:4 — film Dlaczego warto studiować Biblię?",
      nextQuestion: "Pytanie na następny raz",
      phCtQuestion: "Np. Czego dokona Królestwo Boże?",
      totalHoursReport: "Razem",
      recommendAppBtn: "Poleć GoodNews znajomemu",
      recommendAppMsg: "Cześć! Używam GoodNews do zapisywania godzin, odwiedzin i terenów. Darmowa, bez konta, wszystko zostaje w telefonie: https://good-news.dev",
      backupNever: "Nie utworzono jeszcze kopii zapasowej",
      backupLastFmt: "Ostatnia kopia: {date}",
      backupBannerText: "Pamiętaj o kopii zapasowej odwiedzin i godzin (1 dotknięcie).",
      backupBannerBtn: "Utwórz kopię",
      toastBackupDone: "Utworzono kopię zapasową!",
      toastDevModeOn: "Tryb Twórcy WŁ.: urządzenie wykluczone ze statystyk",
      toastDevModeOff: "Tryb Twórcy WYŁ.: normalne statystyki",
      scheduleVisitTitle: "Zaplanuj w terminarzu",
      openAgendaBtn: "Terminarz",
      editLabel: "Edytuj"
    },
    ro: {
      themeDarkOled: "Întunecat OLED", themeLight: "Luminos",
      pocketModeBtn: "Mod Buzunar OLED", pocketUnlockHint: "Mod Buzunar activ • Atinge de 2 ori pentru deblocare",
      participatedLabel: "Am participat la lucrare luna aceasta", participatedReport: "Participare",
      yesWord: "Da", noWord: "Nu", restShort: "Rămas", goalReached: "Obiectiv atins!",
      retroTotal: "Total", retroAvg: "Medie/lună", retroBest: "Maxim",
      visitsPageTitle: "Vizite și Studii", addShort: "Adaugă", filterAll: "Toate",
      contactTitle: "O întrebare, eroare sau sugestie?", contactPlaceholder: "Scrie un mesaj...",
      disclaimerNote: "Instrument personal gratuit și independent. Neafiliat cu jw.org sau JW Library.",
      ministryInLogHint: "Editează sau șterge intrările în Jurnalul de activitate de mai jos.",
      scriptureShared: "Verset / Publicație prezentată",
      phCtScripture: "Ex. Revelația 21:4 — video De ce să studiem Biblia?",
      nextQuestion: "Întrebare pentru data viitoare",
      phCtQuestion: "Ex. Ce va realiza Regatul lui Dumnezeu?",
      totalHoursReport: "Total",
      recommendAppBtn: "Recomandă GoodNews unui prieten",
      recommendAppMsg: "Salut! Folosesc GoodNews pentru ore, vizite și teritorii. Este gratuit, fără cont și totul rămâne pe telefon: https://good-news.dev",
      backupNever: "Nicio copie de rezervă exportată încă",
      backupLastFmt: "Ultima salvare: {date}",
      backupBannerText: "Nu uita să salvezi o copie a vizitelor și orelor tale.",
      backupBannerBtn: "Salvează",
      toastBackupDone: "Copie de rezervă creată!",
      toastDevModeOn: "Mod Creator activat: dispozitiv exclus din Cloudflare",
      toastDevModeOff: "Mod Creator dezactivat: statistici normale",
      scheduleVisitTitle: "Programează în agendă",
      openAgendaBtn: "Agendă",
      editLabel: "Editează"
    },
    sq: {
      themeDarkOled: "Errët OLED", themeLight: "Çelët",
      pocketModeBtn: "Modaliteti i xhepit OLED", pocketUnlockHint: "Modaliteti i xhepit aktiv • Prek 2 herë për ta hapur",
      participatedLabel: "Kam marrë pjesë në shërbim këtë muaj", participatedReport: "Pjesëmarrja",
      yesWord: "Po", noWord: "Jo", restShort: "Mbeten", goalReached: "Synimi u arrit!",
      retroTotal: "Totali", retroAvg: "Mes./muaj", retroBest: "Më i miri",
      visitsPageTitle: "Rivizita & Studime", addShort: "Shto", filterAll: "Të gjitha",
      contactTitle: "Pyetje, gabim apo sugjerim?", contactPlaceholder: "Shkruaj një mesazh...",
      disclaimerNote: "Mjet personal falas dhe i pavarur. Jo i lidhur me jw.org ose JW Library.",
      ministryInLogHint: "Ndrysho ose fshi shënimet në Regjistrin e aktivitetit më poshtë.",
      scriptureShared: "Shkrim / Botim i ndarë",
      phCtScripture: "P.sh. Zbulesa 21:4 — video Pse të studiosh Biblën?",
      nextQuestion: "Pyetja për herën tjetër",
      phCtQuestion: "P.sh. Çfarë do të realizojë Mbretëria e Perëndisë?",
      totalHoursReport: "Totali",
      recommendAppBtn: "Rekomandoji GoodNews një miku",
      recommendAppMsg: "Përshëndetje! Përdor GoodNews për orët, rivizitat dhe territoret. Falas, pa llogari dhe gjithçka mbetet në telefon: https://good-news.dev",
      backupNever: " ende nuk është eksportuar asnjë kopje",
      backupLastFmt: "Kopja e fundit: {date}",
      backupBannerText: "Mos harro të ruash një kopje të vizitave dhe orëve.",
      backupBannerBtn: "Ruaj kopje",
      toastBackupDone: "Kopja rezervë u krijua!",
      toastDevModeOn: "Modaliteti Krijues AKTIV: jashtë statistikave Cloudflare",
      toastDevModeOff: "Modaliteti Krijues JOAKTIV: statistika normale",
      scheduleVisitTitle: "Planifiko në axhendë",
      openAgendaBtn: "Axhenda",
      editLabel: "Ndrysho"
    },
    rom: {
      themeDarkOled: "Kalo OLED", themeLight: "Parno",
      pocketModeBtn: "OLED Posoci Mod", pocketUnlockHint: "Posoci mod • Azba 2 drom te phutres",
      participatedLabel: "Kerdem služba akale čhoneste", participatedReport: "Služba",
      yesWord: "Va", noWord: "Na", restShort: "Ačhilo", goalReached: "Agorisardo!",
      retroTotal: "Sa", retroAvg: "Čhoneste", retroBest: "Maj lačho",
      visitsPageTitle: "Vizite & Studia", addShort: "Tho", filterAll: "Sa",
      contactTitle: "Pučimos vaj ideja?", contactPlaceholder: "Hramon mesažo...",
      disclaimerNote: "Bi-lovengo personalno alato. Naj phanglo karing jw.org vaj JW Library.",
      ministryInLogHint: "Chos le zapisi tele ando žurnalo.",
      scriptureShared: "Verseto / Publikacija",
      phCtScripture: "Misal: Revelacija 21:4",
      nextQuestion: "Pučimos vaš aver data",
      phCtQuestion: "Misal: So ka kerel o Thagarimos le Devlesko?",
      totalHoursReport: "Sa",
      recommendAppBtn: "Sikav GoodNews jekhe amaleske",
      recommendAppMsg: "Lačho dives! Rodav GoodNews vaš mire čàsura, vizite taj teritorije. Bi-lovengo, bi-kontosko: https://good-news.dev",
      backupNever: "Naj inke eksportime kopija",
      backupLastFmt: "Palutni kopija: {date}",
      backupBannerText: "Na bister te arakhes tire vizite taj čàsura.",
      backupBannerBtn: "Arakh",
      toastBackupDone: "Kopija kerdi!",
      toastDevModeOn: "Mod Kreatori AKTIVNO: avri katar Cloudflare",
      toastDevModeOff: "Mod Kreatori BAND: normalno statistika",
      scheduleVisitTitle: "Tho ando kalendari",
      openAgendaBtn: "Kalendari",
      editLabel: "Paruv"
    },
    ru: {
      themeDarkOled: "Тёмная OLED", themeLight: "Светлая",
      pocketModeBtn: "Карманный режим OLED", pocketUnlockHint: "Карманный режим • Коснитесь дважды для разблокировки",
      participatedLabel: "Я участвовал в служении в этом месяце", participatedReport: "Участие",
      yesWord: "Да", noWord: "Нет", restShort: "Осталось", goalReached: "Цель достигнута!",
      retroTotal: "Всего", retroAvg: "Сред./мес", retroBest: "Лучший",
      visitsPageTitle: "Посещения и Изучения", addShort: "Добавить", filterAll: "Все",
      contactTitle: "Вопрос, ошибка или предложение?", contactPlaceholder: "Написать сообщение...",
      disclaimerNote: "Бесплатный независимый личный инструмент. Не связан с jw.org или JW Library.",
      ministryInLogHint: "Измените или удалите записи в Журнале активности ниже.",
      scriptureShared: "Стих / Публикация",
      phCtScripture: "Напр., Откровение 21:4 — видео «Зачем изучать Библию?»",
      nextQuestion: "Вопрос на следующий раз",
      phCtQuestion: "Напр., Что сделает Царство Бога?",
      totalHoursReport: "Итого",
      recommendAppBtn: "Порекомендовать GoodNews другу",
      recommendAppMsg: "Привет! Я использую GoodNews для учёта часов, посещений и участков. Бесплатно, без аккаунта, все данные хранятся на телефоне: https://good-news.dev",
      backupNever: "Резервная копия ещё не создавалась",
      backupLastFmt: "Последняя копия: {date}",
      backupBannerText: "Не забудьте сохранить резервную копию посещений и часов.",
      backupBannerBtn: "Сохранить",
      toastBackupDone: "Резервная копия создана!",
      toastDevModeOn: "Режим создателя ВКЛ.: устройство исключено из статистики",
      toastDevModeOff: "Режим создателя ВЫКЛ.: обычная статистика",
      scheduleVisitTitle: "Запланировать в расписании",
      openAgendaBtn: "Расписание",
      editLabel: "Изменить"
    },
    uk: {
      themeDarkOled: "Темна OLED", themeLight: "Світла",
      pocketModeBtn: "Кишеньковий режим OLED", pocketUnlockHint: "Кишеньковий режим • Торкніться двічі для розблокування",
      participatedLabel: "Я брав участь у служінні цього місяця", participatedReport: "Участь",
      yesWord: "Так", noWord: "Ні", restShort: "Залишилось", goalReached: "Мету досягнуто!",
      retroTotal: "Усього", retroAvg: "Сер./міс", retroBest: "Найкращий",
      visitsPageTitle: "Відвідини та Вивчення", addShort: "Додати", filterAll: "Усі",
      contactTitle: "Запитання, помилка чи пропозиція?", contactPlaceholder: "Написати повідомлення...",
      disclaimerNote: "Безкоштовний незалежний особистий інструмент. Не пов'язаний із jw.org або JW Library.",
      ministryInLogHint: "Змініть або видаліть записи в Журналі активності нижче.",
      scriptureShared: "Вірш / Публікація",
      phCtScripture: "Напр., Об'явлення 21:4 — відео «Навіщо вивчати Біблію?»",
      nextQuestion: "Запитання на наступний раз",
      phCtQuestion: "Напр., Що зробить Боже Царство?",
      totalHoursReport: "Разом",
      recommendAppBtn: "Порекомендувати GoodNews другу",
      recommendAppMsg: "Привіт! Я користуюся GoodNews для обліку годин, відвідин і територій. Безкоштовно, без акаунта, усе зберігається на телефоні: https://good-news.dev",
      backupNever: "Резервну копію ще не створено",
      backupLastFmt: "Остання копія: {date}",
      backupBannerText: "Не забудьте зберегти резервну копію відвідин і годин.",
      backupBannerBtn: "Зберегти",
      toastBackupDone: "Резервну копію створено!",
      toastDevModeOn: "Режим творця УВІМК.: пристрій виключено зі статистики",
      toastDevModeOff: "Режим творця ВИМК.: звичайна статистика",
      scheduleVisitTitle: "Запланувати у графіку",
      openAgendaBtn: "Графік",
      editLabel: "Редагувати"
    },
    tr: {
      themeDarkOled: "Koyu OLED", themeLight: "Açık",
      pocketModeBtn: "OLED Cep Modu", pocketUnlockHint: "Cep Modu aktif • Kilidi açmak için çift dokunun",
      participatedLabel: "Bu ay hizmete katıldım", participatedReport: "Katılım",
      yesWord: "Evet", noWord: "Hayır", restShort: "Kalan", goalReached: "Hedefe ulaşıldı!",
      retroTotal: "Toplam", retroAvg: "Ort./ay", retroBest: "En iyi",
      visitsPageTitle: "Tekrar Ziyaret & Tetkik", addShort: "Ekle", filterAll: "Tümü",
      contactTitle: "Bir soru, hata veya öneri mi var?", contactPlaceholder: "Bir mesaj yazın...",
      disclaimerNote: "Ücretsiz ve bağımsız kişisel araç. jw.org veya JW Library ile bağlantılı değildir.",
      ministryInLogHint: "Aşağıdaki Etkinlik Günlüğünden kayıtları silin veya düzenleyin.",
      scriptureShared: "Paylaşılan Ayet / Yayın",
      phCtScripture: "Örn. Vahiy 21:4 — Kutsal Kitabı Neden İncelemelisiniz? videosu",
      nextQuestion: "Sonraki sefer için soru",
      phCtQuestion: "Örn. Tanrı'nın Krallığı neler yapacak?",
      totalHoursReport: "Toplam",
      recommendAppBtn: "GoodNews'i bir arkadaşına öner",
      recommendAppMsg: "Merhaba! Hizmet saatlerimi, tekrar ziyaretlerimi ve sahalarımı takip etmek için GoodNews kullanıyorum. Ücretsiz, hesapsız ve her şey telefonda kalıyor: https://good-news.dev",
      backupNever: "Henüz yedek dışa aktarılmadı",
      backupLastFmt: "Son yedek: {date}",
      backupBannerText: "Ziyaretlerinizi ve saatlerinizi yedeklemeyi unutmayın (1 dokunuş).",
      backupBannerBtn: "Yedekle",
      toastBackupDone: "Yedek oluşturuldu!",
      toastDevModeOn: "Geliştirici Modu AÇIK: cihaz Cloudflare istatistiklerinden hariç",
      toastDevModeOff: "Geliştirici Modu KAPALI: normal istatistikler",
      scheduleVisitTitle: "Programa ekle",
      openAgendaBtn: "Program",
      editLabel: "Düzenle"
    },
    ar: {
      themeDarkOled: "داكن OLED", themeLight: "فاتح",
      pocketModeBtn: "وضع الجيب OLED", pocketUnlockHint: "وضع الجيب نشط • انقر مرتين لفتح القفل",
      participatedLabel: "شاركت في الخدمة هذا الشهر", participatedReport: "المشاركة",
      yesWord: "نعم", noWord: "لا", restShort: "المتبقي", goalReached: "تم تحقيق الهدف!",
      retroTotal: "المجموع", retroAvg: "المعدل/شهر", retroBest: "الأفضل",
      visitsPageTitle: "الزيارات والدروس", addShort: "إضافة", filterAll: "الكل",
      contactTitle: "سؤال أو خطأ أو اقتراح؟", contactPlaceholder: "اكتب رسالة...",
      disclaimerNote: "أداة شخصية مجانية ومستقلة، غير تابعة لموقع jw.org أو تطبيق JW Library.",
      ministryInLogHint: "عدّل أو احذف الإدخالات في سجل النشاط أدناه.",
      scriptureShared: "الآية / المطبوعة المشتركة",
      phCtScripture: "مثال: رؤيا ٢١:٤ — فيديو لماذا ندرس الكتاب المقدس؟",
      nextQuestion: "سؤال المرة القادمة",
      phCtQuestion: "مثال: ماذا ستنجز مملكة الله؟",
      totalHoursReport: "المجموع",
      recommendAppBtn: "وصِّ بـ GoodNews لصديق",
      recommendAppMsg: "مرحباً! أستخدم تطبيق GoodNews لتسجيل ساعات الخدمة والزيارات والمقاطعات. مجاني، بدون حساب وكل شيء يبقى على هاتفك: https://good-news.dev",
      backupNever: "لم يتم تصدير أي نسخة احتياطية بعد",
      backupLastFmt: "آخر نسخة احتياطية: {date}",
      backupBannerText: "تذكّر حفظ نسخة احتياطية من زياراتك وساعاتك (بضغطة واحدة).",
      backupBannerBtn: "حفظ نسخة",
      toastBackupDone: "تم إنشاء النسخة الاحتياطية!",
      toastDevModeOn: "تم تفعيل وضع المنشئ: الجهاز مستثنى من إحصاءات Cloudflare",
      toastDevModeOff: "تم إيقاف وضع المنشئ: إحصاءات عادية",
      scheduleVisitTitle: "جدولة في المواعيد",
      openAgendaBtn: "المواعيد",
      editLabel: "تعديل"
    },
    hi: {
      themeDarkOled: "डार्क OLED", themeLight: "लाइट",
      pocketModeBtn: "OLED पॉकेट मोड", pocketUnlockHint: "पॉकेट मोड चालू • अनलॉक करने के लिए दो बार टैप करें",
      participatedLabel: "मैंने इस महीने सेवा में भाग लिया", participatedReport: "भागीदारी",
      yesWord: "हाँ", noWord: "नहीं", restShort: "बाकी", goalReached: "लक्ष्य पूरा हुआ!",
      retroTotal: "कुल", retroAvg: "औसत/माह", retroBest: "सर्वश्रेष्ठ",
      visitsPageTitle: "पुनर्भेंट और अध्ययन", addShort: "जोड़ें", filterAll: "सभी",
      contactTitle: "कोई सवाल, बग या सुझाव?", contactPlaceholder: "संदेश लिखें...",
      disclaimerNote: "निःशुल्क और स्वतंत्र व्यक्तिगत टूल। jw.org या JW Library से संबद्ध नहीं है।",
      ministryInLogHint: "नीचे गतिविधि लॉग में प्रविष्टियाँ संपादित या हटाएँ।",
      scriptureShared: "साझा किया गया वचन / प्रकाशन",
      phCtScripture: "उदा. प्रकाशितवाक्य 21:4 — बाइबल का अध्ययन क्यों करें? वीडियो",
      nextQuestion: "अगली बार के लिए सवाल",
      phCtQuestion: "उदा. परमेश्वर का राज्य क्या करेगा?",
      totalHoursReport: "कुल",
      recommendAppBtn: "किसी दोस्त को GoodNews सुझाएँ",
      recommendAppMsg: "नमस्ते! मैं अपने सेवा के घंटे, पुनर्भेंट और इलाके लिखने के लिए GoodNews इस्तेमाल करता हूँ। यह मुफ़्त है, बिना अकाउंट के, और सब कुछ फ़ोन पर ही रहता है: https://good-news.dev",
      backupNever: "अभी तक कोई बैकअप नहीं लिया गया",
      backupLastFmt: "पिछला बैकअप: {date}",
      backupBannerText: "अपनी भेंटों और घंटों का बैकअप लेना न भूलें (1 टैप)।",
      backupBannerBtn: "बैकअप लें",
      toastBackupDone: "बैकअप बन गया!",
      toastDevModeOn: "क्रिएटर मोड चालू: डिवाइस Cloudflare आँकड़ों से बाहर",
      toastDevModeOff: "क्रिएटर मोड बंद: सामान्य आँकड़े",
      scheduleVisitTitle: "शेड्यूल में जोड़ें",
      openAgendaBtn: "शेड्यूल",
      editLabel: "संपादित करें"
    },
    zh: {
      themeDarkOled: "OLED 深色", themeLight: "浅色",
      pocketModeBtn: "OLED 口袋模式", pocketUnlockHint: "口袋模式已开启 • 双击屏幕解锁",
      participatedLabel: "我本月参与了传道工作", participatedReport: "参与传道",
      yesWord: "是", noWord: "否", restShort: "剩余", goalReached: "已达目标！",
      retroTotal: "总计", retroAvg: "月均", retroBest: "最高",
      visitsPageTitle: "续访与圣经课程", addShort: "添加", filterAll: "全部",
      contactTitle: "有问题、错误或建议？", contactPlaceholder: "输入留言...",
      disclaimerNote: "免费独立的个人工具，与 jw.org 或 JW Library 无关。",
      ministryInLogHint: "请在下方活动记录中修改或删除条目。",
      scriptureShared: "分享的经文 / 出版物",
      phCtScripture: "例如：启示录 21:4 —《为什么要学习圣经？》短片",
      nextQuestion: "下次讨论的问题",
      phCtQuestion: "例如：上帝的王国会成就什么事？",
      totalHoursReport: "总计",
      recommendAppBtn: "向朋友推荐 GoodNews",
      recommendAppMsg: "你好！我用 GoodNews 记录传道时间、续访和地区。免费、无需账号，所有数据都保存在手机本地：https://good-news.dev",
      backupNever: "尚未导出任何备份",
      backupLastFmt: "上次备份：{date}",
      backupBannerText: "别忘了备份您的续访记录和时间（一键导出）。",
      backupBannerBtn: "立即备份",
      toastBackupDone: "备份已创建！",
      toastDevModeOn: "开发者模式已开启：本机不计入 Cloudflare 统计",
      toastDevModeOff: "开发者模式已关闭：恢复正常统计",
      scheduleVisitTitle: "添加到日程",
      openAgendaBtn: "日程",
      editLabel: "编辑"
    },
    ja: {
      themeDarkOled: "OLED ダーク", themeLight: "ライト",
      pocketModeBtn: "OLED ポケットモード", pocketUnlockHint: "ポケットモード中 • ダブルタップで解除",
      participatedLabel: "今月、宣教に参加しました", participatedReport: "宣教への参加",
      yesWord: "はい", noWord: "いいえ", restShort: "残り", goalReached: "目標達成！",
      retroTotal: "合計", retroAvg: "月平均", retroBest: "最高",
      visitsPageTitle: "再訪問と聖書研究", addShort: "追加", filterAll: "すべて",
      contactTitle: "質問・不具合・ご提案がありますか？", contactPlaceholder: "メッセージを入力...",
      disclaimerNote: "無料の独立した個人用ツールです。jw.org や JW Library とは提携していません。",
      ministryInLogHint: "下の活動履歴から項目を削除・修正してください。",
      scriptureShared: "紹介した聖句・出版物",
      phCtScripture: "例：啓示 21:4 —「聖書を学ぶべきなのはなぜですか」の動画",
      nextQuestion: "次回の質問",
      phCtQuestion: "例：神の王国は何を行いますか",
      totalHoursReport: "合計",
      recommendAppBtn: "友達に GoodNews をすすめる",
      recommendAppMsg: "こんにちは！奉仕時間や再訪問、区域の記録に GoodNews を使っています。無料・アカウント不要で、データはすべてスマホ内に保存されます: https://good-news.dev",
      backupNever: "まだバックアップがありません",
      backupLastFmt: "前回のバックアップ: {date}",
      backupBannerText: "訪問記録と時間のバックアップをお忘れなく（ワンタップ）。",
      backupBannerBtn: "バックアップ",
      toastBackupDone: "バックアップを作成しました！",
      toastDevModeOn: "作成者モード ON：この端末を統計から除外します",
      toastDevModeOff: "作成者モード OFF：通常の統計",
      scheduleVisitTitle: "予定に追加",
      openAgendaBtn: "予定",
      editLabel: "編集"
    },
    ko: {
      themeDarkOled: "OLED 다크", themeLight: "라이트",
      pocketModeBtn: "OLED 포켓 모드", pocketUnlockHint: "포켓 모드 활성 • 두 번 탭하여 잠금 해제",
      participatedLabel: "이번 달 봉사에 참여했습니다", participatedReport: "봉사 참여",
      yesWord: "예", noWord: "아니요", restShort: "남음", goalReached: "목표 달성!",
      retroTotal: "합계", retroAvg: "월평균", retroBest: "최고",
      visitsPageTitle: "재방문 및 성서 연구", addShort: "추가", filterAll: "전체",
      contactTitle: "질문, 오류 신고 또는 제안이 있으신가요?", contactPlaceholder: "메시지 입력...",
      disclaimerNote: "무료 독립 개인용 도구입니다. jw.org 또는 JW Library와 관련이 없습니다.",
      ministryInLogHint: "아래 활동 기록에서 항목을 삭제하거나 수정하세요.",
      scriptureShared: "나눈 성구 / 출판물",
      phCtScripture: "예: 요한 계시록 21:4 — ‘성경을 왜 알아봐야 합니까?’ 동영상",
      nextQuestion: "다음 방문 질문",
      phCtQuestion: "예: 하느님의 왕국은 무엇을 이룰 것입니까?",
      totalHoursReport: "합계",
      recommendAppBtn: "친구에게 GoodNews 추천하기",
      recommendAppMsg: "안녕하세요! 봉사 시간, 재방문, 구역 관리를 위해 GoodNews를 사용하고 있어요. 무료이고 가입 없이 모든 데이터가 내 폰에만 안전하게 저장됩니다: https://good-news.dev",
      backupNever: "아직 내보낸 백업이 없습니다",
      backupLastFmt: "마지막 백업: {date}",
      backupBannerText: "방문 기록과 봉사 시간을 백업해 두세요 (한 번 탭).",
      backupBannerBtn: "백업하기",
      toastBackupDone: "백업이 생성되었습니다!",
      toastDevModeOn: "제작자 모드 켜짐: 이 기기는 Cloudflare 통계에서 제외됩니다",
      toastDevModeOff: "제작자 모드 꺼짐: 일반 Cloudflare 통계",
      scheduleVisitTitle: "일정에 추가",
      openAgendaBtn: "일정",
      editLabel: "수정"
    },
    sw: {
      themeDarkOled: "Giza OLED", themeLight: "Mwanga",
      pocketModeBtn: "Hali ya Mfukoni OLED", pocketUnlockHint: "Hali ya Mfukoni • Gusa mara 2 kufungua",
      participatedLabel: "Nilishiriki katika huduma mwezi huu", participatedReport: "Ushiriki",
      yesWord: "Ndiyo", noWord: "Hapana", restShort: "Imebaki", goalReached: "Lengo limefikiwa!",
      retroTotal: "Jumla", retroAvg: "Wastani/mwezi", retroBest: "Bora",
      visitsPageTitle: "Ziara za Kurudia & Mafunzo", addShort: "Ongeza", filterAll: "Zote",
      contactTitle: "Swali, hitilafu au pendekezo?", contactPlaceholder: "Andika ujumbe...",
      disclaimerNote: "Chombo binafsi cha bure na huru. Hakihusiani na jw.org au JW Library.",
      ministryInLogHint: "Hariri au futa rekodi kwenye Kumbukumbu ya Shughuli hapa chini.",
      scriptureShared: "Andiko / Chapisho lililoshirikiwa",
      phCtScripture: "Mf. Ufunuo 21:4 — video Kwa Nini Ujifunze Biblia?",
      nextQuestion: "Swali kwa ajili ya wakati ujao",
      phCtQuestion: "Mf. Ufalme wa Mungu utatimiza nini?",
      totalHoursReport: "Jumla",
      recommendAppBtn: "Pendekeza GoodNews kwa rafiki",
      recommendAppMsg: "Habari! Ninatumia GoodNews kufuatilia saa za huduma, ziara za kurudia na maeneo. Ni bure, bila akaunti na kila kitu kinabaki kwenye simu yako: https://good-news.dev",
      backupNever: "Hakuna nakala rudufu iliyohifadhiwa bado",
      backupLastFmt: "Nakala ya mwisho: {date}",
      backupBannerText: "Kumbuka kuhifadhi nakala ya ziara na saa zako.",
      backupBannerBtn: "Hifadhi nakala",
      toastBackupDone: "Nakala rudufu imeundwa!",
      toastDevModeOn: "Hali ya Muundaji IMEWASHWA: kifaa hakitahesabiwa",
      toastDevModeOff: "Hali ya Muundaji IMEZIMWA: takwimu za kawaida",
      scheduleVisitTitle: "Panga kwenye ratiba",
      openAgendaBtn: "Ratiba",
      editLabel: "Hariri"
    },
    tl: {
      themeDarkOled: "OLED Madilim", themeLight: "Maliwanag",
      pocketModeBtn: "OLED Pocket Mode", pocketUnlockHint: "Pocket Mode aktibo • I-double tap para buksan",
      participatedLabel: "Nakibahagi ako sa ministeryo ngayong buwan", participatedReport: "Pakikibahagi",
      yesWord: "Oo", noWord: "Hindi", restShort: "Kulang", goalReached: "Naabot ang tunguhin!",
      retroTotal: "Kabuuan", retroAvg: "Ave./buwan", retroBest: "Pinakamataas",
      visitsPageTitle: "Pagdalaw-Muli at Pag-aaral", addShort: "Idagdag", filterAll: "Lahat",
      contactTitle: "May tanong, bug, o mungkahi?", contactPlaceholder: "Sumulat ng mensahe...",
      disclaimerNote: "Libreng personal at hiwalay na tool. Hindi kaugnay ng jw.org o JW Library.",
      ministryInLogHint: "Baguhin o burahin ang mga entry sa Log ng Aktibidad sa ibaba.",
      scriptureShared: "Teksto / Publikasyong ibinahagi",
      phCtScripture: "Hal. Apocalipsis 21:4 — video na Bakit Magandang Mag-aral ng Bibliya?",
      nextQuestion: "Tanong para sa susunod",
      phCtQuestion: "Hal. Ano ang gagawin ng Kaharian ng Diyos?",
      totalHoursReport: "Kabuuan",
      recommendAppBtn: "Irekumenda ang GoodNews sa kaibigan",
      recommendAppMsg: "Kumusta! Ginagamit ko ang GoodNews para sa aking oras sa ministeryo, pagdalaw-muli, at teritoryo. Libre, walang account, at nasa phone mo lang ang lahat: https://good-news.dev",
      backupNever: "Wala pang na-export na backup",
      backupLastFmt: "Huling backup: {date}",
      backupBannerText: "Tandaang i-backup ang iyong mga dalaw at oras (1 tap).",
      backupBannerBtn: "Mag-backup",
      toastBackupDone: "Nagawa na ang backup!",
      toastDevModeOn: "Mode ng May-gawa BUKAS: hindi kasama sa Cloudflare stats",
      toastDevModeOff: "Mode ng May-gawa SARADO: normal na stats",
      scheduleVisitTitle: "I-iskedyul sa agenda",
      openAgendaBtn: "Iskedyul",
      editLabel: "I-edit"
    },
    vi: {
      themeDarkOled: "Tối OLED", themeLight: "Sáng",
      pocketModeBtn: "Chế độ bỏ túi OLED", pocketUnlockHint: "Đang bật chế độ bỏ túi • Chạm 2 lần để mở khóa",
      participatedLabel: "Tôi đã tham gia thánh chức trong tháng này", participatedReport: "Tham gia",
      yesWord: "Có", noWord: "Không", restShort: "Còn lại", goalReached: "Đã đạt mục tiêu!",
      retroTotal: "Tổng", retroAvg: "TB/tháng", retroBest: "Cao nhất",
      visitsPageTitle: "Viếng thăm lại & Học Kinh Thánh", addShort: "Thêm", filterAll: "Tất cả",
      contactTitle: "Câu hỏi, lỗi hoặc góp ý?", contactPlaceholder: "Viết tin nhắn...",
      disclaimerNote: "Công cụ cá nhân miễn phí và độc lập. Không liên kết với jw.org hay JW Library.",
      ministryInLogHint: "Chỉnh sửa hoặc xóa mục trong Nhật ký hoạt động bên dưới.",
      scriptureShared: "Câu Kinh Thánh / Ấn phẩm đã chia sẻ",
      phCtScripture: "VD: Khải huyền 21:4 — video Tại sao nên tìm hiểu Kinh Thánh?",
      nextQuestion: "Câu hỏi cho lần tới",
      phCtQuestion: "VD: Nước Đức Chúa Trời sẽ thực hiện điều gì?",
      totalHoursReport: "Tổng cộng",
      recommendAppBtn: "Giới thiệu GoodNews cho bạn bè",
      recommendAppMsg: "Chào bạn! Mình dùng GoodNews để ghi giờ thánh chức, viếng thăm lại và khu vực. Miễn phí, không cần tài khoản và mọi dữ liệu nằm trên điện thoại: https://good-news.dev",
      backupNever: "Chưa có bản sao lưu nào",
      backupLastFmt: "Sao lưu lần cuối: {date}",
      backupBannerText: "Hãy nhớ sao lưu các lượt viếng thăm và số giờ của bạn.",
      backupBannerBtn: "Sao lưu",
      toastBackupDone: "Đã tạo bản sao lưu!",
      toastDevModeOn: "Đã bật Chế độ Tác giả: loại trừ khỏi thống kê Cloudflare",
      toastDevModeOff: "Đã tắt Chế độ Tác giả: thống kê bình thường",
      scheduleVisitTitle: "Lên lịch hẹn",
      openAgendaBtn: "Lịch hẹn",
      editLabel: "Sửa"
    },
    he: {
      themeDarkOled: "כהה OLED", themeLight: "בהיר",
      pocketModeBtn: "מצב כיס OLED", pocketUnlockHint: "מצב כיס פעיל • הקש פעמיים לשחרור",
      participatedLabel: "השתתפתי בשירות החודש", participatedReport: "השתתפות",
      yesWord: "כן", noWord: "לא", restShort: "נותר", goalReached: "היעד הושג!",
      retroTotal: "סה״כ", retroAvg: "ממוצע/חודש", retroBest: "שיא",
      visitsPageTitle: "ביקורים חוזרים ושיעורים", addShort: "הוסף", filterAll: "הכול",
      contactTitle: "שאלה, תקלה או הצעה?", contactPlaceholder: "כתוב הודעה...",
      disclaimerNote: "כלי אישי חינמי ועצמאי. אינו קשור אל jw.org או JW Library.",
      ministryInLogHint: "ערוך או מחק רשומות ביומן הפעילות למטה.",
      scriptureShared: "פסוק / פרסום ששותף",
      phCtScripture: "לדוגמה: התגלות כ״א:4 — הסרטון למה כדאי ללמוד את המקרא?",
      nextQuestion: "שאלה לפעם הבאה",
      phCtQuestion: "לדוגמה: מה תגשים מלכות אלוהים?",
      totalHoursReport: "סה״כ",
      recommendAppBtn: "המלץ על GoodNews לחבר",
      recommendAppMsg: "היי! אני משתמש ב-GoodNews למעקב אחר שעות שירות, ביקורים חוזרים ושטחים. חינם, ללא חשבון והכול נשמר בטלפון: https://good-news.dev",
      backupNever: "טרם יוצא גיבוי",
      backupLastFmt: "גיבוי אחרון: {date}",
      backupBannerText: "זכור לגבות את הביקורים והשעות שלך (בלחיצה אחת).",
      backupBannerBtn: "גבה עכשיו",
      toastBackupDone: "הגיבוי נוצר!",
      toastDevModeOn: "מצב יוצר פעיל: המכשיר מוחרג מסטטיסטיקות Cloudflare",
      toastDevModeOff: "מצב יוצר כבוי: סטטיסטיקות רגילות",
      scheduleVisitTitle: "תזמן ביומן",
      openAgendaBtn: "יומן",
      editLabel: "ערוך"
    },
    el: {
      themeDarkOled: "Σκούρο OLED", themeLight: "Φωτεινό",
      pocketModeBtn: "Λειτουργία τσέπης OLED", pocketUnlockHint: "Λειτουργία τσέπης • Πατήστε 2 φορές για ξεκλείδωμα",
      participatedLabel: "Συμμετείχα στη διακονία αυτόν τον μήνα", participatedReport: "Συμμετοχή",
      yesWord: "Ναι", noWord: "Όχι", restShort: "Υπόλοιπο", goalReached: "Ο στόχος επετεύχθη!",
      retroTotal: "Σύνολο", retroAvg: "Μ.Ο./μήνα", retroBest: "Καλύτερος",
      visitsPageTitle: "Επανεπισκέψεις & Μελέτες", addShort: "Προσθήκη", filterAll: "Όλα",
      contactTitle: "Ερώτηση, σφάλμα ή πρόταση;", contactPlaceholder: "Γράψτε ένα μήνυμα...",
      disclaimerNote: "Δωρεάν ανεξάρτητο προσωπικό εργαλείο. Δεν συνδέεται με το jw.org ή το JW Library.",
      ministryInLogHint: "Επεξεργαστείτε ή διαγράψτε εγγραφές στο Ιστορικό δραστηριότητας παρακάτω.",
      scriptureShared: "Εδάφιο / Έντυπο που παρουσιάστηκε",
      phCtScripture: "Π.χ. Αποκάλυψη 21:4 — βίντεο Γιατί να Μελετάτε την Αγία Γραφή;",
      nextQuestion: "Ερώτηση για την επόμενη φορά",
      phCtQuestion: "Π.χ. Τι θα επιτελέσει η Βασιλεία του Θεού;",
      totalHoursReport: "Σύνολο",
      recommendAppBtn: "Προτείνετε το GoodNews σε έναν φίλο",
      recommendAppMsg: "Γεια! Χρησιμοποιώ το GoodNews για τις ώρες διακονίας, τις επανεπισκέψεις και τους τομείς μου. Δωρεάν, χωρίς λογαριασμό και όλα μένουν στο κινητό: https://good-news.dev",
      backupNever: "Δεν έχει εξαχθεί αντίγραφο ασφαλείας ακόμη",
      backupLastFmt: "Τελευταίο αντίγραφο: {date}",
      backupBannerText: "Θυμηθείτε να κρατήσετε αντίγραφο ασφαλείας επισκέψεων και ωρών.",
      backupBannerBtn: "Αντίγραφο",
      toastBackupDone: "Το αντίγραφο ασφαλείας δημιουργήθηκε!",
      toastDevModeOn: "Λειτουργία Δημιουργού ΕΝΕΡΓΗ: εξαίρεση από Cloudflare",
      toastDevModeOff: "Λειτουργία Δημιουργού ΑΝΕΝΕΡΓΗ: κανονικά στατιστικά",
      scheduleVisitTitle: "Προγραμματισμός στην ατζέντα",
      openAgendaBtn: "Ατζέντα",
      editLabel: "Επεξεργασία"
    },
    ee: {
      themeDarkOled: "Viviti OLED", themeLight: "Kekeli",
      pocketModeBtn: "OLED Kotoku Mɔnu", pocketUnlockHint: "Kotoku mɔnu le dɔ wɔm • Ƒoe zi 2 ne nàʋui",
      participatedLabel: "Mekpɔ gome le subɔsubɔdɔa me ɣleti sia", participatedReport: "Gomekpɔkpɔ",
      yesWord: "Ẽ", noWord: "Ao", restShort: "Susɔ", goalReached: "Èɖo taɖodzinua gbɔ!",
      retroTotal: "Ƒuƒoƒo", retroAvg: "Mama/ɣleti", retroBest: "Nyuitɔ",
      visitsPageTitle: "Tɔtrɔyiwo & Nusɔsrɔ̃wo", addShort: "Tsɔ kpee", filterAll: "Katã",
      contactTitle: "Biabia, vodada alo susu aɖe li?", contactPlaceholder: "Ŋlɔ gbedeasi aɖe...",
      disclaimerNote: "Ame ŋutɔ ƒe dɔwɔnu femaxee si le eɖokui si. Do ƒome kple jw.org alo JW Library o.",
      ministryInLogHint: "Trɔ asi le nuŋlɔɖiawo ŋu alo tutu wo le Dɔwɔwɔwo ƒe Nuŋlɔɖi me le ete.",
      scriptureShared: "Kpukpui / Agbalẽ si míedzro",
      phCtScripture: "Kpɔɖeŋu: Nyaɖeɖefia 21:4 — video Nu Ka Ta Nàsrɔ̃ Biblia?",
      nextQuestion: "Biabia na ɣebubuɣi",
      phCtQuestion: "Kpɔɖeŋu: Nu kae Mawu Fiaɖuƒea awɔ?",
      totalHoursReport: "Ƒuƒoƒo",
      recommendAppBtn: "Kafia GoodNews na xɔ̃wò",
      recommendAppMsg: "Ŋdi! Mezãa GoodNews tsɔ ŋlɔa nye gaƒoƒowo, tɔtrɔyiwo kple anyigbamamawo. Femaxee, akɔnta hiã o, eye nu sia nu nɔa wò telefon dzi: https://good-news.dev",
      backupNever: "Womewɔ backup aɖeke haɖe o",
      backupLastFmt: "Backup mamlea: {date}",
      backupBannerText: "Ðo ŋku edzi nàdzra wò tɔtrɔyiwo kple gaƒoƒowo ɖo.",
      backupBannerBtn: "Dzrae ɖo",
      toastBackupDone: "Wodzrae ɖo!",
      toastDevModeOn: "Dɔwɔla ƒe Mɔnu LE DƆ WƆM: telefon mele Cloudflare akɔntabubu me o",
      toastDevModeOff: "Dɔwɔla ƒe Mɔnu TSI: akɔntabubu dzɔdzɔe",
      scheduleVisitTitle: "De ɖoɖowɔɖi me",
      openAgendaBtn: "Ðoɖowɔɖi",
      editLabel: "Trɔ asi le eŋu"
    },
    km: {
      themeDarkOled: "ងងឹត OLED", themeLight: "ភ្លឺ",
      pocketModeBtn: "មុខងារដាក់ក្នុងហោប៉ៅ OLED", pocketUnlockHint: "កំពុងបើកមុខងារហោប៉ៅ • ប៉ះ 2 ដងដើម្បីដោះសោ",
      participatedLabel: "ខ្ញុំបានចូលរួមកិច្ចបម្រើផ្សាយក្នុងខែនេះ", participatedReport: "ការចូលរួម",
      yesWord: "បាទ/ចាស", noWord: "ទេ", restShort: "នៅសល់", goalReached: "សម្រេចគោលដៅ!",
      retroTotal: "សរុប", retroAvg: "មធ្យម/ខែ", retroBest: "ខ្ពស់បំផុត",
      visitsPageTitle: "ការត្រឡប់ទៅជួប និងការសិក្សា", addShort: "បន្ថែម", filterAll: "ទាំងអស់",
      contactTitle: "មានសំណួរ បញ្ហា ឬយោបល់ទេ?", contactPlaceholder: "សរសេរសារ...",
      disclaimerNote: "ឧបករណ៍ផ្ទាល់ខ្លួនឥតគិតថ្លៃ និងឯករាជ្យ។ មិនជាប់ទាក់ទងនឹង jw.org ឬ JW Library ឡើយ។",
      ministryInLogHint: "កែសម្រួល ឬលុបកំណត់ត្រានៅក្នុងកំណត់ហេតុសកម្មភាពខាងក្រោម។",
      scriptureShared: "បទគម្ពីរ / ឯកសារដែលបានចែករំលែក",
      phCtScripture: "ឧ. ការបើកបង្ហាញ ២១:៤ — វីដេអូ ហេតុអ្វីគួររៀនគម្ពីរ?",
      nextQuestion: "សំណួរសម្រាប់លើកក្រោយ",
      phCtQuestion: "ឧ. តើរាជាណាចក្រព្រះនឹងសម្រេចអ្វីខ្លះ?",
      totalHoursReport: "សរុប",
      recommendAppBtn: "ណែនាំ GoodNews ដល់មិត្តភក្តិ",
      recommendAppMsg: "សួស្តី! ខ្ញុំប្រើ GoodNews ដើម្បីកត់ត្រាម៉ោងផ្សាយ ការត្រឡប់ទៅជួប និងតំបន់។ ឥតគិតថ្លៃ មិនបាច់បង្កើតគណនី ហើយទិន្នន័យរក្សាទុកក្នុងទូរស័ព្ទ៖ https://good-news.dev",
      backupNever: "មិនទាន់មានការបម្រុងទុកនៅឡើយទេ",
      backupLastFmt: "ការបម្រុងទុកចុងក្រោយ៖ {date}",
      backupBannerText: "សូមកុំភ្លេចបម្រុងទុកទិន្នន័យទស្សនកិច្ច និងម៉ោងរបស់អ្នក។",
      backupBannerBtn: "បម្រុងទុក",
      toastBackupDone: "បានបង្កើតការបម្រុងទុក!",
      toastDevModeOn: "បានបើកមុខងារអ្នកបង្កើត៖ មិនរាប់បញ្ចូលក្នុងស្ថិតិ Cloudflare",
      toastDevModeOff: "បានបិទមុខងារអ្នកបង្កើត៖ ស្ថិតិធម្មតា",
      scheduleVisitTitle: "ដាក់ក្នុងកាលវិភាគ",
      openAgendaBtn: "កាលវិភាគ",
      editLabel: "កែសម្រួល"
    },
    lo: {
      themeDarkOled: "ມືດ OLED", themeLight: "ແຈ້ງ",
      pocketModeBtn: "ໂໝດໃສ່ຖົງ OLED", pocketUnlockHint: "ໂໝດໃສ່ຖົງເປີດຢູ່ • ແຕະ 2 ເທື່ອເພື່ອປົດລັອກ",
      participatedLabel: "ຂ້ອຍໄດ້ມີສ່ວນຮ່ວມໃນວຽກຮັບໃຊ້ເດືອນນີ້", participatedReport: "ການມີສ່ວນຮ່ວມ",
      yesWord: "ແມ່ນ", noWord: "ບໍ່", restShort: "ເຫຼືອ", goalReached: "ບັນລຸເປົ້າໝາຍແລ້ວ!",
      retroTotal: "ລວມ", retroAvg: "ສະເລ່ຍ/ເດືອນ", retroBest: "ດີທີ່ສຸດ",
      visitsPageTitle: "ການກັບໄປຢາມ ແລະ ການສຶກສາ", addShort: "ເພີ່ມ", filterAll: "ທັງໝົດ",
      contactTitle: "ມີຄຳຖາມ, ຂໍ້ຜິດພາດ ຫຼື ຄຳແນະນຳບໍ?", contactPlaceholder: "ຂຽນຂໍ້ຄວາມ...",
      disclaimerNote: "ເຄື່ອງມືສ່ວນຕົວຟຣີ ແລະ ເປັນອິດສະຫຼະ. ບໍ່ກ່ຽວຂ້ອງກັບ jw.org ຫຼື JW Library.",
      ministryInLogHint: "ແກ້ໄຂ ຫຼື ລຶບລາຍການໃນບັນທຶກກິດຈະກຳດ້ານລຸ່ມ.",
      scriptureShared: "ຂໍ້ຄຳພີ / ສິ່ງພິມທີ່ແບ່ງປັນ",
      phCtScripture: "ຕົວຢ່າງ: ພະນິມິດ 21:4 — ວິດີໂອ ເປັນຫຍັງຈຶ່ງຄວນສຶກສາຄຳພີໄບເບິນ?",
      nextQuestion: "ຄຳຖາມສຳລັບຄັ້ງໜ້າ",
      phCtQuestion: "ຕົວຢ່າງ: ລາຊະອານາຈັກຂອງພະເຈົ້າຈະເຮັດຫຍັງແດ່?",
      totalHoursReport: "ລວມ",
      recommendAppBtn: "ແນະນຳ GoodNews ໃຫ້ໝູ່",
      recommendAppMsg: "ສະບາຍດີ! ຂ້ອຍໃຊ້ GoodNews ເພື່ອບັນທຶກຊົ່ວໂມງ, ການກັບໄປຢາມ ແລະ ເຂດ. ຟຣີ, ບໍ່ຕ້ອງມີບັນຊີ ແລະ ທຸກຢ່າງຢູ່ໃນໂທລະສັບ: https://good-news.dev",
      backupNever: "ຍັງບໍ່ທັນໄດ້ສຳຮອງຂໍ້ມູນເທື່ອ",
      backupLastFmt: "ສຳຮອງຂໍ້ມູນລ່າສຸດ: {date}",
      backupBannerText: "ຢ່າລືມສຳຮອງຂໍ້ມູນການຢ້ຽມຢາມ ແລະ ຊົ່ວໂມງຂອງທ່ານ.",
      backupBannerBtn: "ສຳຮອງຂໍ້ມູນ",
      toastBackupDone: "ສ້າງຂໍ້ມູນສຳຮອງແລ້ວ!",
      toastDevModeOn: "ເປີດໂໝດຜູ້ສ້າງ: ບໍ່ນັບລວມໃນສະຖິຕິ Cloudflare",
      toastDevModeOff: "ປິດໂໝດຜູ້ສ້າງ: ສະຖິຕິປົກກະຕິ",
      scheduleVisitTitle: "ຈັດຕາຕະລາງນັດໝາຍ",
      openAgendaBtn: "ຕາຕະລາງ",
      editLabel: "ແກ້ໄຂ"
    },
    sr: {
      themeDarkOled: "Тамна OLED", themeLight: "Светла",
      pocketModeBtn: "OLED џепни режим", pocketUnlockHint: "Џепни режим активан • Додирните двапут за откључавање",
      participatedLabel: "Учествовао сам у служби овог месеца", participatedReport: "Учешће",
      yesWord: "Да", noWord: "Не", restShort: "Још", goalReached: "Циљ је постигнут!",
      retroTotal: "Укупно", retroAvg: "Просек/мес", retroBest: "Најбољи",
      visitsPageTitle: "Накнадне посете и Курсеви", addShort: "Додај", filterAll: "Све",
      contactTitle: "Питање, грешка или предлог?", contactPlaceholder: "Напишите поруку...",
      disclaimerNote: "Бесплатан и независан лични алат. Није повезан са jw.org нити JW Library.",
      ministryInLogHint: "Измените или обришите уносе у Дневнику активности испод.",
      scriptureShared: "Стих / Публикација",
      phCtScripture: "Нпр. Откривење 21:4 — видео Зашто проучавати Свето писмо?",
      nextQuestion: "Питање за следећи пут",
      phCtQuestion: "Нпр. Шта ће Божје Краљевство остварити?",
      totalHoursReport: "Укупно",
      recommendAppBtn: "Препоручи GoodNews пријатељу",
      recommendAppMsg: "Здраво! Користим GoodNews за праћење сати, накнадних посета и подручја. Бесплатно је, без налога и све остаје на телефону: https://good-news.dev",
      backupNever: "Још није направљена резервна копија",
      backupLastFmt: "Последња копија: {date}",
      backupBannerText: "Не заборавите да сачувате резервну копију посета и сати.",
      backupBannerBtn: "Сачувај копију",
      toastBackupDone: "Резервна копија је направљена!",
      toastDevModeOn: "Режим аутора УКЉ.: уређај искључен из Cloudflare статистике",
      toastDevModeOff: "Режим аутора ИСКЉ.: нормална статистика",
      scheduleVisitTitle: "Закажи у распореду",
      openAgendaBtn: "Распоред",
      editLabel: "Измени"
    },
    hr: {
      themeDarkOled: "Tamna OLED", themeLight: "Svijetla",
      pocketModeBtn: "OLED džepni način", pocketUnlockHint: "Džepni način aktivan • Dodirnite dvaput za otključavanje",
      participatedLabel: "Sudjelovao sam u službi ovog mjeseca", participatedReport: "Sudjelovanje",
      yesWord: "Da", noWord: "Ne", restShort: "Još", goalReached: "Cilj je postignut!",
      retroTotal: "Ukupno", retroAvg: "Prosjek/mj", retroBest: "Najbolji",
      visitsPageTitle: "Ponovni posjeti i Tečajevi", addShort: "Dodaj", filterAll: "Sve",
      contactTitle: "Pitanje, pogreška ili prijedlog?", contactPlaceholder: "Napišite poruku...",
      disclaimerNote: "Besplatan i neovisan osobni alat. Nije povezan s jw.org niti aplikacijom JW Library.",
      ministryInLogHint: "Uredite ili izbrišite unose u Dnevniku aktivnosti ispod.",
      scriptureShared: "Redak / Publikacija",
      phCtScripture: "Npr. Otkrivenje 21:4 — video Zašto proučavati Bibliju?",
      nextQuestion: "Pitanje za sljedeći put",
      phCtQuestion: "Npr. Što će Božje Kraljevstvo ostvariti?",
      totalHoursReport: "Ukupno",
      recommendAppBtn: "Preporuči GoodNews prijatelju",
      recommendAppMsg: "Bok! Koristim GoodNews za vođenje sati, ponovnih posjeta i područja. Besplatno je, bez računa i sve ostaje na mobitelu: https://good-news.dev",
      backupNever: "Još nije izvezena sigurnosna kopija",
      backupLastFmt: "Zadnja kopija: {date}",
      backupBannerText: "Ne zaboravite spremiti sigurnosnu kopiju posjeta i sati.",
      backupBannerBtn: "Spremi kopiju",
      toastBackupDone: "Sigurnosna kopija izrađena!",
      toastDevModeOn: "Način autora UKLJ.: uređaj isključen iz Cloudflare statistike",
      toastDevModeOff: "Način autora ISKLJ.: normalna statistika",
      scheduleVisitTitle: "Zakaži u rasporedu",
      openAgendaBtn: "Raspored",
      editLabel: "Uredi"
    },
    ta: {
      themeDarkOled: "டார்க் OLED", themeLight: "லைட்",
      pocketModeBtn: "OLED பாக்கெட் மோடு", pocketUnlockHint: "பாக்கெட் மோடு செயலில் • திறக்க 2 முறை தட்டவும்",
      participatedLabel: "இந்த மாதம் ஊழியத்தில் பங்குகொண்டேன்", participatedReport: "ஊழியத்தில் பங்கு",
      yesWord: "ஆம்", noWord: "இல்லை", restShort: "மீதம்", goalReached: "இலக்கை அடைந்தாயிற்று!",
      retroTotal: "மொத்தம்", retroAvg: "மாத சராசரி", retroBest: "அதிகபட்சம்",
      visitsPageTitle: "மறுசந்திப்புகள் & படிப்புகள்", addShort: "சேர்", filterAll: "அனைத்தும்",
      contactTitle: "கேள்வி, பிழை அல்லது ஆலோசனையா?", contactPlaceholder: "செய்தியை எழுதவும்...",
      disclaimerNote: "இலவச, சுயாதீன தனிப்பட்ட கருவி. jw.org அல்லது JW Library-உடன் தொடர்புடையதல்ல.",
      ministryInLogHint: "கீழே உள்ள ஊழியப் பதிவேட்டில் பதிவுகளை மாற்றவும் அல்லது நீக்கவும்.",
      scriptureShared: "பகிரப்பட்ட வசனம் / பிரசுரம்",
      phCtScripture: "எ.கா. வெளிப்படுத்துதல் 21:4 — பைபிளை ஏன் படிக்க வேண்டும்? வீடியோ",
      nextQuestion: "அடுத்த முறைக்கான கேள்வி",
      phCtQuestion: "எ.கா. கடவுளுடைய அரசாங்கம் என்ன செய்யும்?",
      totalHoursReport: "மொத்தம்",
      recommendAppBtn: "நண்பருக்கு GoodNews-ஐப் பரிந்துரைக்கவும்",
      recommendAppMsg: "வணக்கம்! என் ஊழிய மணிநேரம், மறுசந்திப்புகள் மற்றும் பிராந்தியங்களைக் குறிக்க GoodNews பயன்படுத்துகிறேன். இலவசம், கணக்குத் தேவையில்லை, அனைத்தும் உங்கள் போனிலேயே பாதுகாப்பாக இருக்கும்: https://good-news.dev",
      backupNever: "இன்னும் காப்புப்பிரதி எடுக்கப்படவில்லை",
      backupLastFmt: "கடைசி காப்புப்பிரதி: {date}",
      backupBannerText: "உங்கள் சந்திப்புகளையும் மணிநேரத்தையும் சேமிக்க மறக்காதீர்கள் (1 தட்டல்).",
      backupBannerBtn: "சேமி",
      toastBackupDone: "காப்புப்பிரதி உருவாக்கப்பட்டது!",
      toastDevModeOn: "உருவாக்குநர் பயன்முறை இயக்கம்: Cloudflare புள்ளிவிவரத்திலிருந்து விலக்கப்பட்டது",
      toastDevModeOff: "உருவாக்குநர் பயன்முறை நிறுத்தம்: சாதாரண புள்ளிவிவரம்",
      scheduleVisitTitle: "திட்டத்தில் சேர்",
      openAgendaBtn: "திட்டம்",
      editLabel: "திருத்து"
    },
    si: {
      themeDarkOled: "අඳුරු OLED", themeLight: "දීප්තිමත්",
      pocketModeBtn: "OLED සාක්කු ප්‍රකාරය", pocketUnlockHint: "සාක්කු ප්‍රකාරය සක්‍රියයි • අගුලු හැරීමට දෙවරක් තට්ටු කරන්න",
      participatedLabel: "මම මේ මාසයේ සේවයේ හවුල් වුණා", participatedReport: "සේවයේ හවුල් වීම",
      yesWord: "ඔව්", noWord: "නැහැ", restShort: "ඉතිරි", goalReached: "ඉලක්කය සම්පූර්ණයි!",
      retroTotal: "එකතුව", retroAvg: "මාසික සාමාන්‍යය", retroBest: "උපරිමය",
      visitsPageTitle: "නැවත බැලීම් සහ බයිබල් පාඩම්", addShort: "එකතු කරන්න", filterAll: "සියල්ල",
      contactTitle: "ප්‍රශ්නයක්, දෝෂයක් හෝ යෝජනාවක් තිබේද?", contactPlaceholder: "පණිවිඩයක් ලියන්න...",
      disclaimerNote: "නොමිලේ ලබා දෙන ස්වාධීන පෞද්ගලික මෙවලමකි. jw.org හෝ JW Library සමඟ අනුබද්ධ නොවේ.",
      ministryInLogHint: "පහත ක්‍රියාකාරකම් සටහනේ ඇතුළත් කිරීම් වෙනස් කරන්න හෝ මකන්න.",
      scriptureShared: "බෙදාගත් බයිබල් පදය / ප්‍රකාශනය",
      phCtScripture: "උදා: එළිදරව් 21:4 — බයිබලය ඉගෙනගන්නේ ඇයි? වීඩියෝව",
      nextQuestion: "ඊළඟ වතාව සඳහා ප්‍රශ්නය",
      phCtQuestion: "උදා: දෙවියන්ගේ රාජ්‍යයෙන් ඉටු කරන්නේ මොනවාද?",
      totalHoursReport: "එකතුව",
      recommendAppBtn: "මිතුරෙකුට GoodNews නිර්දේශ කරන්න",
      recommendAppMsg: "ආයුබෝවන්! මගේ සේවා පැය, නැවත බැලීම් සහ ප්‍රදේශ සටහන් කිරීමට මම GoodNews භාවිතා කරමි. නොමිලේ, ගිණුමක් අවශ්‍ය නැත, සියල්ල ඔබගේ දුරකථනයේම සුරැකේ: https://good-news.dev",
      backupNever: "තවමත් උපස්ථයක් ලබාගෙන නැත",
      backupLastFmt: "අවසන් උපස්ථය: {date}",
      backupBannerText: "ඔබගේ නැවත බැලීම් සහ පැය උපස්ථ කිරීමට මතක තබාගන්න.",
      backupBannerBtn: "උපස්ථ කරන්න",
      toastBackupDone: "උපස්ථය සාදන ලදී!",
      toastDevModeOn: "නිර්මාතෘ ප්‍රකාරය සක්‍රියයි: Cloudflare සංඛ්‍යාලේඛනවලින් බැහැර කෙරේ",
      toastDevModeOff: "නිර්මාතෘ ප්‍රකාරය අක්‍රියයි: සාමාන්‍ය සංඛ්‍යාලේඛන",
      scheduleVisitTitle: "සැලැස්මට එක් කරන්න",
      openAgendaBtn: "සැලැස්ම",
      editLabel: "සංස්කරණය",
      privacyPolicyLink: "රහස්‍යතා ප්‍රතිපත්තිය",
      openJwOrgTitle: "jw.org හි විවෘත කරන්න"
    },
    ms: {
      themeDarkOled: "Gelap OLED", themeLight: "Cerah",
      pocketModeBtn: "Mod Poket OLED", pocketUnlockHint: "Mod Poket aktif • Ketik 2 kali untuk buka kunci",
      participatedLabel: "Saya mengambil bahagian dalam kerja penyebaran bulan ini", participatedReport: "Penyertaan",
      yesWord: "Ya", noWord: "Tidak", restShort: "Baki", goalReached: "Matlamat tercapai!",
      retroTotal: "Jumlah", retroAvg: "Purata/bln", retroBest: "Terbaik",
      visitsPageTitle: "Kunjungan Kembali & Pembelajaran", addShort: "Tambah", filterAll: "Semua",
      contactTitle: "Soalan, pepijat atau cadangan?", contactPlaceholder: "Tulis mesej...",
      disclaimerNote: "Alat peribadi percuma dan bebas. Tidak bergabung dengan jw.org atau JW Library.",
      ministryInLogHint: "Edit atau padam catatan dalam Log Aktiviti di bawah.",
      scriptureShared: "Ayat / Bahan bacaan dikongsi",
      phCtScripture: "Cth. Wahyu 21:4 — video Mengapakah Anda Perlu Belajar Bible?",
      nextQuestion: "Soalan untuk kunjungan seterusnya",
      phCtQuestion: "Cth. Apakah yang akan dilakukan oleh Kerajaan Tuhan?",
      totalHoursReport: "Jumlah",
      recommendAppBtn: "Cadangkan GoodNews kepada rakan",
      recommendAppMsg: "Hai! Saya guna GoodNews untuk mencatat masa penyebaran, kunjungan kembali dan kawasan. Percuma, tanpa akaun dan semuanya kekal di telefon anda: https://good-news.dev",
      backupNever: "Tiada sandaran dieksport lagi",
      backupLastFmt: "Sandaran terakhir: {date}",
      backupBannerText: "Ingat untuk membuat sandaran kunjungan dan masa anda (1 ketikan).",
      backupBannerBtn: "Sandaran",
      toastBackupDone: "Sandaran dicipta!",
      toastDevModeOn: "Mod Pencipta AKTIF: peranti dikecualikan daripada statistik Cloudflare",
      toastDevModeOff: "Mod Pencipta MATI: statistik Cloudflare biasa",
      scheduleVisitTitle: "Jadualkan dalam agenda",
      openAgendaBtn: "Jadual",
      editLabel: "Edit",
      privacyPolicyLink: "Dasar Privasi",
      openJwOrgTitle: "Buka di jw.org"
    }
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
    { code: "ta", label: "தமிழ்", name: "தமிழ்", dir: "ltr" },
    { code: "si", label: "සිංහල", name: "සිංහල", dir: "ltr" },
    { code: "ms", label: "Bahasa Melayu", name: "Bahasa Melayu", dir: "ltr" },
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
  }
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
  }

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
          participated: Boolean(md.participated),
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
            scripture: typeof c.scripture === "string" ? c.scripture : "",
            nextQuestion: typeof c.nextQuestion === "string" ? c.nextQuestion : "",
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

    const lang = raw.lang === "rc" ? "crf" : (isValidLangCodeFormat(raw.lang) ? raw.lang : "fr");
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
  }

  let state = (() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      return sanitizeState(saved);
    } catch {
      return structuredClone(defaultState);
    }
  })();

  const LAST_CAL_MONTH_KEY = "goodnews_v2_last_cal_month";
  ;(() => {
    const currentYm = ymKey();
    try {
      const prevCalYm = localStorage.getItem(LAST_CAL_MONTH_KEY);
      if (prevCalYm !== currentYm) {
        state.activeMonth = currentYm;
        localStorage.setItem(LAST_CAL_MONTH_KEY, currentYm);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      }
    } catch {}
  })();

  let showAllLogs = false;
  let contactFilter = "all";
  const pinFilters = { outing: true, revoir: true, study: true };
  let timerInterval = null;
  let map = null, userGpsMarker = null, searchDestMarker = null, accuracyCircle = null, pinsLayer = null;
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
    },
    ta: {
      next_visit_title: "அடுத்த சந்திப்பு / படிப்பு", next_visit_go: "செல்",
      agendaDoneLabel: "முடிந்ததாகக் குறி", agendaDeleteLabel: "நீக்கு",
      agendaMoreDatesFmt: "+{n} மற்ற தேதிகள்", agendaDeleteSeriesFmt: "முழு தொடரையும் நீக்கு ({n})",
      agendaDoneToast: "சந்திப்பு முடிந்தது!", agendaDeleteSeriesConfirmFmt: "இந்தத் தொடரில் உள்ள {n} தேதிகளையும் நீக்கவா?",
      agendaPastDateToast: "இந்தத் தேதி ஏற்கனவே கடந்துவிட்டது."
    },
    si: {
      next_visit_title: "ඊළඟ නැවත බැලීම / පාඩම", next_visit_go: "යන්න",
      agendaDoneLabel: "අවසන් ලෙස සලකුණු කරන්න", agendaDeleteLabel: "මකන්න",
      agendaMoreDatesFmt: "+තවත් දින {n}ක්", agendaDeleteSeriesFmt: "මුළු මාලාවම මකන්න ({n})",
      agendaDoneToast: "හමුවීම අවසන්!", agendaDeleteSeriesConfirmFmt: "මෙම මාලාවේ දින {n}ම මකන්නද?",
      agendaPastDateToast: "මෙම දිනය දැනටමත් පසු වී ඇත."
    },
    ms: {
      next_visit_title: "Kunjungan / pembelajaran seterusnya", next_visit_go: "Pergi",
      agendaDoneLabel: "Tandakan selesai", agendaDeleteLabel: "Padam",
      agendaMoreDatesFmt: "+{n} tarikh lain", agendaDeleteSeriesFmt: "Padam keseluruhan siri ({n})",
      agendaDoneToast: "Janji temu selesai!", agendaDeleteSeriesConfirmFmt: "Padam kesemua {n} tarikh dalam siri ini?",
      agendaPastDateToast: "Tarikh ini telah berlalu."
    }
  };

  function t(key, vars) {
    if (key === "navVisitsStudies") {
      if (activeDict && activeDict.navVisitsStudies) return activeDict.navVisitsStudies;
      return NAV_VISITS_BY_LANG[state.lang] || activeDict?.navNotes || "Visites/Études";
    }
    const langFb = I18N_FALLBACKS[state.lang] || I18N_FALLBACKS.en || I18N_FALLBACKS.fr;
    const extraFb = V2_EXTRA_I18N[state.lang] || V2_EXTRA_I18N.en || V2_EXTRA_I18N.fr;
    let str = (extraFb && extraFb[key] !== undefined && !(activeDict && activeDict[key] !== undefined))
      ? extraFb[key]
      : ((activeDict && activeDict[key] !== undefined)
          ? activeDict[key]
          : (langFb && langFb[key] !== undefined
              ? langFb[key]
              : (V2_EXTRA_I18N.en[key] !== undefined
                  ? V2_EXTRA_I18N.en[key]
                  : (V2_EXTRA_I18N.fr[key] !== undefined
                      ? V2_EXTRA_I18N.fr[key]
                      : (CRF_FALLBACK[key] !== undefined ? CRF_FALLBACK[key] : key)))));
    if (vars && typeof str === "string") {
      for (const [k, v] of Object.entries(vars)) {
        str = str.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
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
    if (!state.months[key]) state.months[key] = { creditsMin: 0, studies: 0, participated: false, entries: [] };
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
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 2700);
  }

  function populateLangSelectors() {
    const topSel = document.getElementById("langSelect");
    const setSel = document.getElementById("setLangSelect");
    const html = langList.map((l) =>
      `<option value="${escapeHtml(l.code)}">${escapeHtml(l.name || l.label || l.code.toUpperCase())}</option>`
    ).join("");
    if (topSel) topSel.innerHTML = html;
    if (setSel) setSel.innerHTML = html;
  }

  async function loadLangIndex() {
    try {
      const res = await fetch("./locales/index.json");
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          const valid = data.filter((l) => l && typeof l === "object" && isValidLangCodeFormat(l.code));
          if (valid.length) {
            const seen = new Set(valid.map((l) => l.code));
            const merged = [...valid, ...DEFAULT_LANG_INDEX.filter((d) => !seen.has(d.code))];
            langList = merged;
            populateLangSelectors();
          }
        }
      }
    } catch {}
  }

  function detectInitialLang() {
    const nav = (navigator.language || "fr").toLowerCase();
    if (nav.startsWith("fr")) return "fr";
    if (nav.startsWith("en")) return "en";
    const base = nav.split("-")[0];
    return hasLangCode(base) ? base : "fr";
  }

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

    if (hasLangCode(state.lang)) {
      const topSel = document.getElementById("langSelect");
      const setSel = document.getElementById("setLangSelect");
      if (topSel) topSel.value = state.lang;
      if (setSel) setSel.value = state.lang;
    }
    populateMonths();
  }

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
  }

  function monthLabel(ym, shortFmt = false) {
    const [y, m] = ym.split("-").map(Number);
    if (Array.isArray(activeDict.months) && activeDict.months[m - 1]) {
      const mName = String(activeDict.months[m - 1]);
      if (shortFmt && mName.length > 5 && /^[A-Za-zÀ-ÖØ-öø-ÿĀ-žƁ-ɏ]+$/.test(mName)) {
        return `${mName.slice(0, 4)}. ${y}`;
      }
      return `${mName} ${y}`;
    }

    const d = new Date(y, m - 1, 1);
    const locale = activeDict._locale || (state.lang === "rom" ? "fr-FR" : state.lang);
    try {
      const lbl = d.toLocaleDateString(locale, { month: shortFmt ? "short" : "long", year: "numeric" });
      return lbl.charAt(0).toUpperCase() + lbl.slice(1);
    } catch {
      return ym;
    }
  }

  function populateMonths() {
    const sel = document.getElementById("monthSelect");
    if (!sel) return;
    const today = new Date();
    const keys = new Set();
    for (let i = -12; i <= 3; i++) keys.add(ymKey(new Date(today.getFullYear(), today.getMonth() + i, 1)));
    Object.keys(state.months).forEach((k) => { if (isValidMonthKey(k)) keys.add(k); });
    if (isValidMonthKey(state.activeMonth)) keys.add(state.activeMonth);

    const sorted = [...keys].sort().reverse();
    sel.innerHTML = sorted.map((val) =>
      `<option value="${val}"${val === state.activeMonth ? " selected" : ""}>${escapeHtml(monthLabel(val, true))}</option>`
    ).join("");
  }

  function stepActiveMonth(delta) {
    const [y, m] = state.activeMonth.split("-").map(Number);
    const nextDate = new Date(y, (m - 1) + delta, 1);
    state.activeMonth = ymKey(nextDate);
    saveState();
    populateMonths();
    renderHome();
  }

  document.getElementById("btnPrevMonth")?.addEventListener("click", () => stepActiveMonth(-1));
  document.getElementById("btnNextMonth")?.addEventListener("click", () => stepActiveMonth(1));

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btnTheme = document.getElementById("btnTheme");
    if (btnTheme) {
      btnTheme.dataset.themeIcon = state.theme;
      btnTheme.innerHTML = state.theme === "dark" ? SVG.moon : SVG.sun;
    }
    const setThemeSel = document.getElementById("setThemeSelect");
    if (setThemeSel) setThemeSel.value = state.theme;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", state.theme === "dark" ? "#000000" : "#FFFFFF");
  }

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
  }

  function getMonthTotals(md = getMonthData()) {
    const ministryMin = (md.entries || []).filter((e) => e.type !== "credit").reduce((s, e) => s + (Number(e.minutes) || 0), 0);
    const entryCredits = (md.entries || []).filter((e) => e.type === "credit").reduce((s, e) => s + (Number(e.minutes) || 0), 0);
    const manualCredits = Number(md.creditsMin) || 0;
    const totalCreditsMin = manualCredits + entryCredits;
    return { ministryMin, entryCredits, manualCredits, totalCreditsMin, grandTotalMin: ministryMin + totalCreditsMin };
  }

  function hasMeaningfulUserData() {
    if ((state.contacts && state.contacts.length > 0) || (state.doors && state.doors.length > 0) || (state.agenda && state.agenda.length > 0)) {
      return true;
    }
    return Object.values(state.months || {}).some((md) => {
      if (!md) return false;
      return Boolean(md.participated) || (Number(md.studies) > 0) || (Number(md.creditsMin) > 0) || (Array.isArray(md.entries) && md.entries.length > 0);
    });
  }

  function recordBackupDone() {
    const todayIso = localDateIso();
    try {
      localStorage.setItem(LAST_BACKUP_KEY, todayIso);
      localStorage.removeItem(BACKUP_NUDGE_DISMISSED_KEY);
    } catch {}
    renderBackupStatus();
  }

  function renderBackupStatus() {
    const lastIso = localStorage.getItem(LAST_BACKUP_KEY) || "";
    const badge = document.getElementById("lastBackupBadge");
    if (badge) {
      if (lastIso && /^\d{4}-\d{2}-\d{2}$/.test(lastIso)) {
        badge.textContent = "✓ " + t("backupLastFmt", { date: fmtAgendaDate(lastIso) });
        badge.classList.add("ok");
      } else {
        badge.textContent = t("backupNever");
        badge.classList.remove("ok");
      }
    }

    const banner = document.getElementById("backupNudgeBanner");
    if (!banner) return;
    if (!hasMeaningfulUserData()) {
      banner.hidden = true;
      return;
    }
    const dismissedMonth = localStorage.getItem(BACKUP_NUDGE_DISMISSED_KEY) || "";
    if (dismissedMonth === ymKey()) {
      banner.hidden = true;
      return;
    }
    if (!lastIso || !/^\d{4}-\d{2}-\d{2}$/.test(lastIso)) {
      // Affiche un rappel doux en fin de mois (à partir du 28) ou le 1er du mois si aucune sauvegarde n'a jamais été faite
      const dayOfMonth = new Date().getDate();
      banner.hidden = !(dayOfMonth >= 28 || dayOfMonth <= 3);
      return;
    }
    const [ly, lm, ld] = lastIso.split("-").map(Number);
    const diffDays = Math.floor((Date.now() - new Date(ly, lm - 1, ld).getTime()) / 86400000);
    banner.hidden = diffDays < 30;
  }

  function renderRetrospective() {
    const [y, m] = state.activeMonth.split("-").map(Number);
    const syStart = m >= 9 ? y : y - 1;
    const syEnd = syStart + 1;

    const syLabelEl = document.getElementById("serviceYearLabel");
    if (syLabelEl) syLabelEl.textContent = `${t("serviceYear")} (${syStart}-${syEnd})`;

    const shortMonthName = (mIdx1Based, yr) => {
      if (Array.isArray(activeDict.months) && activeDict.months[mIdx1Based - 1]) {
        const mName = String(activeDict.months[mIdx1Based - 1]).trim();
        if (/^[A-Za-zÀ-ÖØ-öø-ÿĀ-žƁ-ɏ]+$/.test(mName) && mName.length > 4) return mName.slice(0, 4) + ".";
        return mName;
      }
      const locale = activeDict._locale || (state.lang === "rom" ? "fr-FR" : state.lang);
      try {
        return new Date(yr, mIdx1Based - 1, 1).toLocaleDateString(locale, { month: "short" });
      } catch {
        return String(mIdx1Based);
      }
    };

    const barLetterForMonth = (mIdx1Based) => {
      if (["zh", "ja", "ko"].includes(state.lang)) return String(mIdx1Based);
      if (Array.isArray(activeDict.months) && activeDict.months[mIdx1Based - 1]) {
        const mName = String(activeDict.months[mIdx1Based - 1]).trim();
        if (mName) return [...mName][0].toUpperCase();
      }
      const locale = activeDict._locale || (state.lang === "rom" ? "fr-FR" : state.lang);
      try {
        const narrow = new Date(2026, mIdx1Based - 1, 1).toLocaleDateString(locale, { month: "narrow" });
        if (narrow) return narrow;
      } catch {}
      return ["S", "O", "N", "D", "J", "F", "M", "A", "M", "J", "J", "A"][(mIdx1Based + 3) % 12];
    };

    const barItems = [];
    let totalMin = 0;
    let activeCount = 0;
    let bestMin = 0;

    for (let i = 0; i < 12; i++) {
      const mNum = ((8 + i) % 12) + 1;
      const yNum = i < 4 ? syStart : syEnd;
      const k = `${yNum}-${String(mNum).padStart(2, "0")}`;
      const md = state.months[k];
      let mTotal = 0;
      if (md) {
        const tots = getMonthTotals(md);
        mTotal = tots.grandTotalMin;
      }
      if (mTotal > 0) activeCount++;
      if (mTotal > bestMin) bestMin = mTotal;
      totalMin += mTotal;
      barItems.push({ key: k, mins: mTotal, letter: barLetterForMonth(mNum) });
    }

    const totalEl = document.getElementById("serviceYearTotal");
    const avgEl = document.getElementById("serviceYearAvg");
    const bestEl = document.getElementById("serviceYearBest");
    if (totalEl) totalEl.textContent = fmtHM(totalMin);
    if (avgEl) avgEl.textContent = fmtHM(activeCount > 0 ? totalMin / activeCount : 0);
    if (bestEl) bestEl.textContent = fmtHM(bestMin);

    const barsBox = document.getElementById("retroBars");
    const inspectEl = document.getElementById("retroMonthInspect");
    if (inspectEl) {
      inspectEl.textContent = `${shortMonthName(9, syStart)} – ${shortMonthName(8, syEnd)}`;
    }
    if (!barsBox) return;

    const maxRef = Math.max(60, bestMin, (state.goalHours || 15) * 60);
    barsBox.innerHTML = "";
    barItems.forEach((b) => {
      const pctH = Math.max(6, Math.round((b.mins / maxRef) * 100));
      const col = document.createElement("div");
      col.className = "retro-bar-col" + (b.key === state.activeMonth ? " active" : "");
      col.innerHTML = `<div class="retro-bar-fill" style="height:${pctH}%"></div><span class="retro-bar-lbl">${b.letter}</span>`;
      col.addEventListener("click", () => {
        if (inspectEl) inspectEl.textContent = `${monthLabel(b.key, true)} : ${fmtHM(b.mins)}`;
      });
      barsBox.appendChild(col);
    });
  }

  function renderHome() {
    const today = new Date();
    const md = getMonthData();
    const { ministryMin, totalCreditsMin, grandTotalMin } = getMonthTotals(md);

    const fn = (state.firstName || "").trim();
    document.getElementById("greetingText").textContent = fn ? `${t("hello")}, ${fn} 👋` : `${t("hello")} 👋`;

    const normStatus = normalizeStatus(state.status);
    const statusText = t("status_" + normStatus);
    const isPublisherNoGoal = normStatus === "publisher" && (!state.goalHours || state.goalHours <= 0);
    const goalTxt = state.goalHours > 0 ? ` • ${t("goalWord")} ${state.goalHours} h` : "";
    document.getElementById("statusSubtitle").textContent = `${statusText}${goalTxt}`;

    // Case participation proclamateur
    const pubRow = document.getElementById("publisherCheckRow");
    const chkPart = document.getElementById("chkParticipated");
    if (pubRow && chkPart) {
      pubRow.hidden = !isPublisherNoGoal;
      chkPart.checked = Boolean(md.participated || grandTotalMin > 0);
    }

    // Chronomètre circulaire : affiche % + reste (évite le doublon d'heures avec la carte Ministère)
    const goalMin = (state.goalHours || 0) * 60;
    const circ = 2 * Math.PI * 98;
    const ringEl = document.getElementById("ringProgress");
    const ringSub = document.getElementById("ringGoalText");

    if (goalMin > 0) {
      const pctRatio = Math.min(1, grandTotalMin / goalMin);
      const pctInt = Math.min(100, Math.round(pctRatio * 100));
      const remMin = Math.max(0, goalMin - grandTotalMin);
      ringEl.style.strokeDashoffset = String(circ * (1 - pctRatio));
      ringSub.textContent = remMin === 0
        ? `100 % • ${t("goalReached")}`
        : `${pctInt} % • ${t("restShort")} ${fmtHM(remMin)}`;
    } else {
      const activePart = Boolean(md.participated || grandTotalMin > 0);
      ringEl.style.strokeDashoffset = activePart ? "0" : String(circ);
      ringSub.textContent = activePart ? `✓ ${t("participatedReport")}` : statusText;
    }

    document.getElementById("statMinistry").textContent = fmtHM(ministryMin);
    document.getElementById("statCredits").textContent = fmtHM(totalCreditsMin);
    document.getElementById("statStudies").textContent = String(md.studies || 0);

    const [y, m] = state.activeMonth.split("-").map(Number);
    const lastDay = new Date(y, m, 0).getDate();
    const isCurrentMonth = y === today.getFullYear() && m === today.getMonth() + 1;
    const daysLeft = isCurrentMonth
      ? Math.max(0, lastDay - today.getDate())
      : (new Date(y, m - 1, 1) > today ? lastDay : 0);
    const rawDaysLbl = t("daysLeft");
    const daysLbl = (daysLeft === 1 && state.lang === "fr") ? "jour restant"
      : (daysLeft === 1 && state.lang === "en") ? "day left"
      : (daysLeft === 1 && state.lang === "es") ? "día restante"
      : (daysLeft === 1 && state.lang === "pt") ? "dia restante"
      : (daysLeft === 1 && state.lang === "it") ? "giorno rimasto"
      : rawDaysLbl;
    document.getElementById("daysLeftText").innerHTML = `${SVG.calendar}<span>${daysLeft} ${escapeHtml(daysLbl)}</span>`;

    const remainingMin = Math.max(0, goalMin - grandTotalMin);
    const paceText = goalMin > 0
      ? (remainingMin === 0
          ? `✓ ${t("goalReached")}`
          : daysLeft <= 1
            ? `≈ ${fmtHM(remainingMin)}`
            : `≈ ${fmtHM(Math.min(remainingMin, remainingMin / (daysLeft / 7)))} ${t("perWeek")}`)
      : "—";
    document.getElementById("weeklyPaceText").textContent = paceText;

    renderRetrospective();
    renderBackupStatus();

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
  }

  document.getElementById("chkParticipated")?.addEventListener("change", (e) => {
    const md = getMonthData();
    md.participated = Boolean(e.target.checked);
    saveState();
    renderHome();
  });

  // Bouton − sur la carte Ministère (-15 min sur la dernière entrée ministère du mois)
  document.getElementById("btnMinistryMinus")?.addEventListener("click", () => {
    const md = getMonthData();
    const minEntries = (md.entries || []).filter((e) => e.type !== "credit");
    if (!minEntries.length) return;
    const last = minEntries[minEntries.length - 1];
    if (last.minutes > 15) {
      last.minutes -= 15;
    } else {
      md.entries = md.entries.filter((x) => String(x.id) !== String(last.id));
    }
    saveState();
    renderHome();
  });

  function getElapsedSec() {
    const tm = state.timer;
    return tm.running && tm.startedAt
      ? tm.elapsedSec + Math.max(0, Math.floor((Date.now() - tm.startedAt) / 1000))
      : tm.elapsedSec;
  }

  function renderTimer() {
    const clockStr = fmtClock(getElapsedSec());
    document.getElementById("timerDisplay").textContent = clockStr;
    const pocketClock = document.getElementById("pocketClock");
    if (pocketClock) pocketClock.textContent = clockStr;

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
    const md = getMonthData(targetMonth);
    md.participated = true;
    md.entries.push({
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

  // MODE POCHE OLED (Double-tap pour sortir)
  let lastPocketTap = 0;
  const pocketOv = document.getElementById("pocketOverlay");
  document.getElementById("btnPocketMode")?.addEventListener("click", () => {
    if (pocketOv) pocketOv.hidden = false;
  });
  pocketOv?.addEventListener("click", () => {
    const nowMs = Date.now();
    if (nowMs - lastPocketTap < 420) {
      pocketOv.hidden = true;
    }
    lastPocketTap = nowMs;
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

  const openModal = (id) => document.getElementById(id)?.classList.add("open");
  const closeModals = () => document.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.remove("open"));
  document.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", closeModals));
  document.querySelectorAll(".modal-backdrop").forEach((bg) => bg.addEventListener("click", (e) => {
    if (e.target === bg) closeModals();
  }));

  document.getElementById("btnOpenAddHours").addEventListener("click", () => {
    document.getElementById("addDate").value = localDateIso();
    openModal("modalAddHours");
  });
  document.getElementById("statMinistry")?.addEventListener("click", () => {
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
    const md = getMonthData(targetMonth);
    md.participated = true;
    md.entries.push({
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

  function openMonthlyReportModal() {
    const md = getMonthData();
    const { ministryMin, totalCreditsMin, grandTotalMin } = getMonthTotals(md);
    const monthLbl = monthLabel(state.activeMonth, false);
    const normStatus = normalizeStatus(state.status);
    const isPubNoGoal = normStatus === "publisher" && (!state.goalHours || state.goalHours <= 0);

    const lines = [`📋 ${t("monthlyReport")} — ${monthLbl}`];
    if (state.firstName && state.firstName.trim()) lines.push(`👤 ${state.firstName.trim()}`);
    if (isPubNoGoal) {
      const part = Boolean(md.participated || grandTotalMin > 0);
      lines.push(`✓ ${t("participatedReport")} : ${part ? t("yesWord") : t("noWord")}`);
      if (ministryMin > 0) lines.push(`🕒 ${t("ministry")} : ${fmtHM(ministryMin)}`);
    } else {
      lines.push(`🕒 ${t("ministry")} : ${fmtHM(ministryMin)}`);
      if (totalCreditsMin > 0) {
        lines.push(`🏅 ${t("credits")} : ${fmtHM(totalCreditsMin)}`);
        lines.push(`⏱️ ${t("totalHoursReport")} : ${fmtHM(grandTotalMin)}`);
      }
    }
    lines.push(`📖 ${t("studies")} : ${md.studies || 0}`);

    document.getElementById("reportText").value = lines.join("\n");
    openModal("modalReport");
  }

  document.getElementById("btnOpenReport").addEventListener("click", openMonthlyReportModal);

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

  document.getElementById("btnRecommendApp")?.addEventListener("click", async () => {
    const text = t("recommendAppMsg");
    if (navigator.share) {
      try { await navigator.share({ title: "GoodNews", text, url: "https://good-news.dev" }); } catch {}
    } else {
      window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener,noreferrer");
    }
  });

  const GOAL_BY_STATUS = { publisher: 0, aux_pioneer: 15, reg_pioneer: 50, spec_pioneer: 100 };

  const openSettings = () => {
    document.getElementById("setFirstName").value = state.firstName;
    if (hasLangCode(state.lang)) document.getElementById("setLangSelect").value = state.lang;
    const setThemeSel = document.getElementById("setThemeSelect");
    if (setThemeSel) setThemeSel.value = state.theme;
    document.getElementById("setStatus").value = normalizeStatus(state.status);
    document.getElementById("setGoal").value = state.goalHours;
    renderBackupStatus();
    openModal("modalSettings");
  };
  document.getElementById("btnSettings").addEventListener("click", openSettings);
  document.getElementById("statusSubtitle").addEventListener("click", openSettings);

  document.getElementById("setStatus")?.addEventListener("change", (e) => {
    const st = normalizeStatus(e.target.value);
    const gEl = document.getElementById("setGoal");
    if (gEl && st in GOAL_BY_STATUS) gEl.value = GOAL_BY_STATUS[st];
  });

  document.getElementById("setThemeSelect")?.addEventListener("change", (e) => {
    state.theme = e.target.value === "light" ? "light" : "dark";
    saveState();
    applyTheme();
  });

  document.getElementById("formSettings").addEventListener("submit", async (e) => {
    e.preventDefault();
    state.firstName = document.getElementById("setFirstName").value.trim() || "";
    state.status = normalizeStatus(document.getElementById("setStatus").value);
    state.goalHours = Math.max(0, parseInt(document.getElementById("setGoal").value || "0", 10) || 0);
    const setThemeSel = document.getElementById("setThemeSelect");
    if (setThemeSel) state.theme = setThemeSel.value === "light" ? "light" : "dark";
    const newLang = document.getElementById("setLangSelect").value;
    saveState();
    applyTheme();
    if (newLang && newLang !== state.lang) await loadLocale(newLang, false);
    renderAvatar(); renderHome(); closeModals();
    showToast(t("toastSettingsSaved"));
  });

  // Contact / Suggestion par e-mail alias du domaine
  document.getElementById("btnSendContact")?.addEventListener("click", () => {
    const msg = (document.getElementById("contactMsgInput")?.value || "").trim();
    const subj = encodeURIComponent("GoodNews App — Message / Suggestion");
    const body = encodeURIComponent(msg || "Bonjour,");
    window.location.href = `mailto:contact@good-news.dev?subject=${subj}&body=${body}`;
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
      territoryId: p.territoryId || String(p.id || ("t_" + i)),
      ...(isValidLatLon(Number(p.lat), Number(p.lon)) ? { lat: Number(p.lat), lon: Number(p.lon), zoom: Number(p.zoom) || 17 } : {})
    }));
  let activePlan = savedPlans[0] || null;
  let doorFilter = "all";
  let planZoom = 1, planRot = 0, planPanX = 0, planPanY = 0, planFitMode = "cover";
  let loadedPlanViewId = null;
  let planViewSaveTimer = null;
  let applyPlanGpuTransform = null;

  function loadPlanViewFromRecord(plan) {
    if (!plan) {
      planZoom = 1; planRot = 0; planPanX = 0; planPanY = 0; planFitMode = "cover";
      loadedPlanViewId = null;
      return;
    }
    loadedPlanViewId = String(plan.id || "");
    planZoom = (typeof plan.viewZoom === "number" && Number.isFinite(plan.viewZoom) && plan.viewZoom >= 0.35 && plan.viewZoom <= 4.5) ? plan.viewZoom : 1;
    planRot = (typeof plan.viewRot === "number" && Number.isFinite(plan.viewRot)) ? (((plan.viewRot % 360) + 360) % 360) : 0;
    planPanX = (typeof plan.viewPanX === "number" && Number.isFinite(plan.viewPanX)) ? plan.viewPanX : 0;
    planPanY = (typeof plan.viewPanY === "number" && Number.isFinite(plan.viewPanY)) ? plan.viewPanY : 0;
    planFitMode = plan.viewFit === "contain" ? "contain" : "cover";
  }

  function schedulePersistPlanView() {
    if (!activePlan) return;
    const targetId = String(activePlan.id || "");
    activePlan.viewZoom = Number(planZoom.toFixed(4));
    activePlan.viewRot = planRot;
    activePlan.viewPanX = Math.round(planPanX);
    activePlan.viewPanY = Math.round(planPanY);
    activePlan.viewFit = planFitMode;
    clearTimeout(planViewSaveTimer);
    planViewSaveTimer = setTimeout(() => {
      const nextList = savedPlans.map((x) =>
        String(x.id) === targetId
          ? {
              ...x,
              viewZoom: Number(planZoom.toFixed(4)),
              viewRot: planRot,
              viewPanX: Math.round(planPanX),
              viewPanY: Math.round(planPanY),
              viewFit: planFitMode
            }
          : x
      );
      savePlansList(nextList);
    }, 220);
  }
  loadPlanViewFromRecord(activePlan);

  function savePlansList(nextList, replaceActive = false) {
    try {
      localStorage.setItem(PLANS_KEY, JSON.stringify(nextList));
      savedPlans = nextList;
      if (replaceActive) activePlan = savedPlans[0] || null;
      return true;
    } catch { showToast(t("toastStorageFull")); return false; }
  }

  function buildBackupPayload() {
    const rawAvatar = localStorage.getItem(AVATAR_KEY);
    const avatar = isSafeImageDataUrl(rawAvatar) ? rawAvatar : null;
    const plans = savedPlans.map((p) => ({
      id: String(p.id || ""),
      territoryId: String(p.territoryId || p.id || ""),
      name: typeof p.name === "string" ? p.name : t("defaultPlanName"),
      dataUrl: isSafeImageDataUrl(p.dataUrl) ? p.dataUrl : null,
      done: Boolean(p.done),
      doneDate: typeof p.doneDate === "string" ? p.doneDate : "",
      ...(typeof p.viewZoom === "number" && Number.isFinite(p.viewZoom) ? { viewZoom: p.viewZoom } : {}),
      ...(typeof p.viewRot === "number" && Number.isFinite(p.viewRot) ? { viewRot: p.viewRot } : {}),
      ...(typeof p.viewPanX === "number" && Number.isFinite(p.viewPanX) ? { viewPanX: p.viewPanX } : {}),
      ...(typeof p.viewPanY === "number" && Number.isFinite(p.viewPanY) ? { viewPanY: p.viewPanY } : {}),
      ...(p.viewFit === "contain" || p.viewFit === "cover" ? { viewFit: p.viewFit } : {}),
      ...(isValidLatLon(Number(p.lat), Number(p.lon)) ? { lat: Number(p.lat), lon: Number(p.lon), zoom: Number(p.zoom) || 17 } : {})
    }));
    return { format: "goodnews-backup", version: 5, exportedAt: new Date().toISOString(), state, avatar, plans };
  }

  function buildBackupFile() {
    const json = JSON.stringify(buildBackupPayload(), null, 2);
    return { filename: `goodnews-backup-${localDateIso()}.json`, blob: new Blob([json], { type: "application/json" }) };
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function triggerQuickOrShareBackup() {
    const { blob, filename } = buildBackupFile();
    try {
      if (typeof File === "function" && navigator.share && navigator.canShare) {
        const file = new File([blob], filename, { type: "application/json" });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: "GoodNews", text: t("backupShareText") });
          recordBackupDone();
          showToast(t("toastBackupDone"));
          return;
        }
      }
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
    downloadBlob(blob, filename);
    recordBackupDone();
    showToast(t("toastShareBackupFallback"));
  }

  document.getElementById("btnExportJson").addEventListener("click", () => {
    const { blob, filename } = buildBackupFile();
    downloadBlob(blob, filename);
    recordBackupDone();
    showToast(t("toastBackupDone"));
  });

  document.getElementById("btnShareBackup")?.addEventListener("click", triggerQuickOrShareBackup);
  document.getElementById("btnQuickBackup")?.addEventListener("click", triggerQuickOrShareBackup);
  document.getElementById("btnDismissBackupNudge")?.addEventListener("click", () => {
    try { localStorage.setItem(BACKUP_NUDGE_DISMISSED_KEY, ymKey()); } catch {}
    const banner = document.getElementById("backupNudgeBanner");
    if (banner) banner.hidden = true;
  });

  // Mode Créateur discret : toucher 5 fois la note de confidentialité dans Paramètres exclut ce téléphone des stats Cloudflare
  ;(() => {
    let devTapCount = 0;
    let devTapTimer = null;
    const triggerEl = document.getElementById("devModeSecretTrigger");
    if (!triggerEl) return;
    const syncDevBadge = () => {
      const isDev = localStorage.getItem(DEV_MODE_KEY) === "1";
      triggerEl.style.color = isDev ? "var(--gold)" : "var(--muted)";
    };
    syncDevBadge();
    triggerEl.addEventListener("click", () => {
      devTapCount += 1;
      clearTimeout(devTapTimer);
      devTapTimer = setTimeout(() => { devTapCount = 0; }, 1600);
      if (devTapCount >= 5) {
        devTapCount = 0;
        const nextVal = localStorage.getItem(DEV_MODE_KEY) === "1" ? "0" : "1";
        try {
          if (nextVal === "1") localStorage.setItem(DEV_MODE_KEY, "1");
          else localStorage.removeItem(DEV_MODE_KEY);
        } catch {}
        syncDevBadge();
        showToast(t(nextVal === "1" ? "toastDevModeOn" : "toastDevModeOff"));
      }
    });
  })();

  document.getElementById("btnImportJson").addEventListener("click", () => document.getElementById("importJsonInput").click());
  document.getElementById("importJsonInput").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > 15 * 1024 * 1024) { showToast(t("toastInvalidJson")); return; }
    try {
      const raw = JSON.parse(await file.text());
      let restoredOk = true;
      if (raw && typeof raw === "object" && !Array.isArray(raw) && raw.format === "goodnews-backup" && raw.state) {
        state = sanitizeState(raw.state);
        if (raw.avatar && isSafeImageDataUrl(raw.avatar)) {
          try { localStorage.setItem(AVATAR_KEY, raw.avatar); } catch { restoredOk = false; }
        } else if (raw.avatar === null) {
          try { localStorage.removeItem(AVATAR_KEY); } catch {}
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
              doneDate: typeof p.doneDate === "string" ? p.doneDate : "",
              ...(typeof p.viewZoom === "number" && Number.isFinite(p.viewZoom) ? { viewZoom: p.viewZoom } : {}),
              ...(typeof p.viewRot === "number" && Number.isFinite(p.viewRot) ? { viewRot: p.viewRot } : {}),
              ...(typeof p.viewPanX === "number" && Number.isFinite(p.viewPanX) ? { viewPanX: p.viewPanX } : {}),
              ...(typeof p.viewPanY === "number" && Number.isFinite(p.viewPanY) ? { viewPanY: p.viewPanY } : {}),
              ...(p.viewFit === "contain" || p.viewFit === "cover" ? { viewFit: p.viewFit } : {}),
              ...(isValidLatLon(Number(p.lat), Number(p.lon)) ? { lat: Number(p.lat), lon: Number(p.lon), zoom: Number(p.zoom) || 17 } : {})
            };
          });
          if (!savePlansList(importedPlans, true)) restoredOk = false;
          doorFilter = "all";
          loadPlanViewFromRecord(activePlan);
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
  }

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
  }

  function parseAgendaTitle(rawTitle) {
    const raw = String(rawTitle || "");
    const isRepeat = /^🔁\uFE0F?\s*/.test(raw);
    return { isRepeat, clean: (isRepeat ? raw.replace(/^🔁\uFE0F?\s*/, "") : raw).trim() };
  }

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
  }

  function buildNavigationUrl(item) {
    if (typeof isValidLatLon === "function" && isValidLatLon(item.lat, item.lon)) {
      return `https://www.google.com/maps/dir/?api=1&destination=${item.lat},${item.lon}`;
    }
    const clean = (item.address || "").trim();
    if (!clean) return "#";
    if (/^https?:\/\//i.test(clean)) return clean;
    return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(clean);
  }

  function renderNextVisitWidget() {
    const card = document.getElementById("next-visit-card");
    if (!card) return;

    const now = new Date();
    const todayIso = localDateIso(now);
    const nowHm = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");

    const upcoming = (state.agenda || [])
      .filter((a) => {
        if (!a.date || a.done) return false;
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
    const hasLoc = Boolean((next.address || "").trim() || isValidLatLon(next.lat, next.lon));
    const parsed = parseAgendaTitle(next.title || "");
    const cleanTitle = parsed && parsed.clean ? parsed.clean : (next.title || "").trim();

    const dayStr = fmtAgendaDate(next.date, true);
    const timeStr = next.time ? ` • ${next.time}` : "";
    const titleStr = cleanTitle ? ` — ${cleanTitle}` : "";

    const titleSpan = card.querySelector('[data-i18n="next_visit_title"]');
    if (titleSpan) titleSpan.textContent = t(next.type === "study" || hasLoc ? "next_visit_title" : "spotlightAgenda");
    const goSpan = card.querySelector('[data-i18n="next_visit_go"]');

    const metaEl = document.getElementById("next-visit-meta");
    const addrEl = document.getElementById("next-visit-address");
    const btnEl = document.getElementById("next-visit-btn");

    if (metaEl) metaEl.textContent = `${dayStr}${timeStr}${titleStr}`;
    if (addrEl) {
      const addrTxt = (next.address || "").trim();
      addrEl.textContent = addrTxt;
      addrEl.hidden = !addrTxt;
    }
    if (btnEl) {
      if (hasLoc) {
        if (goSpan) goSpan.textContent = t("next_visit_go");
        btnEl.href = buildNavigationUrl(next);
        btnEl.target = "_blank";
        btnEl.onclick = null;
      } else {
        if (goSpan) goSpan.textContent = t("openAgendaBtn");
        btnEl.href = "#agenda";
        btnEl.removeAttribute("target");
        btnEl.onclick = (ev) => {
          ev.preventDefault();
          switchTab("agenda");
        };
      }
    }

    card.hidden = false;
  }

  document.getElementById("btnOpenOutingModal")?.addEventListener("click", () => {
    const agDateEl = document.getElementById("agDate");
    const agTimeEl = document.getElementById("agTime");
    const now = new Date();
    const todayIso = localDateIso(now);
    const nowHm = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
    const curTime = (agTimeEl && agTimeEl.value) ? agTimeEl.value : "09:30";
    if (agDateEl) {
      if (!agDateEl.value || agDateEl.value < todayIso || (agDateEl.value === todayIso && curTime < nowHm)) {
        const defaultDate = curTime < nowHm
          ? new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
          : now;
        agDateEl.value = localDateIso(defaultDate);
      }
    }
    openModal("modalOuting");
  });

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
          <button type="button" class="mini-btn" style="background:var(--green); color:#FFFFFF; border-color:transparent;" data-done-ag="${escapeHtml(a.id)}" title="${escapeHtml(doneLabel)}" aria-label="${escapeHtml(doneLabel)}">${AG_CHECK_SVG}</button>
          ${a.address ? `<button type="button" class="mini-btn" data-loc-ag="${escapeHtml(a.id)}" title="${escapeHtml(t("locateOnMapTitle"))}" aria-label="${escapeHtml(t("locateOnMapTitle"))}">${SVG.pin}</button>` : ""}
          <button type="button" class="mini-btn" data-ics-ag="${escapeHtml(a.id)}" title="Agenda" aria-label="Agenda">${SVG.calendar}</button>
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
      if (!item || !/^\d{4}-\d{2}-\d{2}$/.test(item.date || "")) return;
      const hm = /^\d{2}:\d{2}/.test(item.time || "") ? item.time.slice(0, 5) : "09:00";
      const start = new Date(`${item.date}T${hm}:00`);
      if (Number.isNaN(start.getTime())) return;
      const end = new Date(start.getTime() + 60 * 60 * 1000);
      const fmt = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
      const escIcs = (s) => String(s || "").replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/[,;]/g, "\\$&");
      const cleanSummary = parseAgendaTitle(item.title || t("defaultOutingTitle")).clean || t("defaultOutingTitle");
      const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//GoodNews//V2//FR",
        "BEGIN:VEVENT",
        `UID:${item.id}@good-news.dev`,
        `DTSTAMP:${fmt(new Date())}`,
        `DTSTART:${fmt(start)}`,
        `DTEND:${fmt(end)}`,
        `SUMMARY:${escIcs(cleanSummary)}`,
        `LOCATION:${escIcs(item.address || "")}`,
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");
      downloadBlob(new Blob([ics], { type: "text/calendar;charset=utf-8" }), `sortie-${item.date}.ics`);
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
  }

  document.getElementById("formAgenda").addEventListener("submit", async (e) => {
    e.preventDefault();
    const now = new Date();
    const todayIso = localDateIso(now);
    const nowHm = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
    const dateVal = document.getElementById("agDate").value || todayIso;
    const timeVal = document.getElementById("agTime").value || "09:30";
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateVal)) {
      if (dateVal < todayIso || (dateVal === todayIso && /^\d{2}:\d{2}$/.test(timeVal) && timeVal < nowHm)) {
        showToast(t("agendaPastDateToast"));
        return;
      }
    }
    const formEl = e.currentTarget;
    const addrTrim = document.getElementById("agAddress").value.trim();
    const preLat = parseFloat(formEl.dataset.prefillLat || "");
    const preLon = parseFloat(formEl.dataset.prefillLon || "");
    const hasPrefillCoords = addrTrim && addrTrim === (formEl.dataset.prefillAddr || "") && isValidLatLon(preLat, preLon);
    delete formEl.dataset.prefillLat;
    delete formEl.dataset.prefillLon;
    delete formEl.dataset.prefillAddr;

    const item = {
      id: "ag_" + Date.now(), date: dateVal, time: timeVal,
      title: document.getElementById("agTitle").value.trim(), type: document.getElementById("agType").value,
      address: addrTrim,
      ...(hasPrefillCoords ? { lat: preLat, lon: preLon } : {})
    };
    state.agenda.push(item);
    document.getElementById("agTitle").value = ""; document.getElementById("agAddress").value = "";
    saveState(); renderAgenda(); renderHome(); renderMapPins(); closeModals(); showToast(t("toastOutingAdded"));

    if (item.address && !hasPrefillCoords) {
      const coords = await geocodeAddress(item.address);
      if (!state.agenda.some((x) => x.id === item.id)) return;
      if (coords) { item.lat = coords.lat; item.lon = coords.lon; saveState(); renderAgenda(); renderMapPins(); showToast(t("toastOutingPinned")); }
      else showToast(t("toastAddressNotFound"));
    }
  });

  // VISITES / ÉTUDES (Modale + Filtres Tout / À revoir / Étude + Appel direct)
  document.getElementById("btnOpenContactModal")?.addEventListener("click", () => {
    const f = document.getElementById("formContact");
    if (f) { f.reset(); delete f.dataset.editId; }
    openModal("modalContact");
  });

  document.querySelectorAll("[data-ct-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-ct-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      contactFilter = btn.dataset.ctFilter || "all";
      renderContacts();
    });
  });

  const WOL_ROUTE_BY_LANG = {
    crf: "rcf/wol/{m}/r212/lp-rcr",
    fr: "fr/wol/{m}/r30/lp-f",
    en: "en/wol/{m}/r1/lp-e",
    af: "af/wol/{m}/r52/lp-af",
    es: "es/wol/{m}/r4/lp-s",
    it: "it/wol/{m}/r6/lp-i",
    de: "de/wol/{m}/r10/lp-x",
    pt: "pt/wol/{m}/r5/lp-t",
    nl: "nl/wol/{m}/r18/lp-o",
    pl: "pl/wol/{m}/r12/lp-p",
    ro: "ro/wol/{m}/r34/lp-m",
    sq: "sq/wol/{m}/r41/lp-al",
    rom: "fr/wol/{m}/r30/lp-f",
    ru: "ru/wol/{m}/r2/lp-u",
    uk: "uk/wol/{m}/r15/lp-k",
    tr: "tr/wol/{m}/r22/lp-tk",
    ar: "ar/wol/{m}/r39/lp-a",
    hi: "hi/wol/{m}/r108/lp-hi",
    ta: "ta/wol/{m}/r122/lp-tl",
    si: "si/wol/{m}/r125/lp-sn",
    ms: "ms/wol/{m}/r118/lp-ml",
    zh: "cmn-Hans/wol/{m}/r23/lp-chs",
    ja: "ja/wol/{m}/r7/lp-j",
    ko: "ko/wol/{m}/r8/lp-ko",
    sw: "sw/wol/{m}/r13/lp-sw",
    tl: "tl/wol/{m}/r27/lp-tg",
    vi: "vi/wol/{m}/r47/lp-vt",
    he: "he/wol/{m}/r145/lp-q",
    el: "el/wol/{m}/r11/lp-g",
    ee: "ee/wol/{m}/r114/lp-ew",
    km: "km/wol/{m}/r124/lp-cb",
    lo: "lo/wol/{m}/r161/lp-la",
    sr: "sr-Cyrl/wol/{m}/r54/lp-sb",
    hr: "hr/wol/{m}/r19/lp-c"
  };

  function isScriptureQuery(q) {
    const s = String(q || "").trim();
    if (!s) return false;
    // Chapitre:verset (ex. "Matthieu 6:33", "1 Jean 4:8", "Rév. 21:3, 4", chiffres arabes/asiatiques inclus)
    if (/[\d\u0660-\u0669\u06F0-\u06F9]+\s*[:.,：]\s*[\d\u0660-\u0669\u06F0-\u06F9]+/.test(s)) return true;
    // Exclut les mentions de leçons, numéros de revues ou vidéos
    if (/\b(?:leçon|lesson|lección|lezione|lektion|n°|no\.?|vol\.?|vidéo|video|brochure|tract)\b/i.test(s)) return false;
    // Livre + chapitre seul (ex. "Psaume 23", "1 Corinthiens 13"), hors années à 4 chiffres
    if (/^(?:[1-3I]{1,3}\s+)?[^\s\d?:!]{2,22}(?:\s+[^\s\d?:!]{2,22})?\s+\d{1,3}(?:\s*[-–]\s*\d{1,3})?$/.test(s)) return true;
    return false;
  }

  function buildJwOrgUrl(rawText) {
    const txt = String(rawText || "").trim();
    if (!txt) return "";
    const directUrl = txt.match(/https?:\/\/[^\s<]+/i);
    if (directUrl) return directUrl[0];
    const cleanQuery = txt.split(/\s+[—–-]\s+/)[0].trim() || txt;
    const mode = isScriptureQuery(cleanQuery) ? "l" : "s";
    const route = (WOL_ROUTE_BY_LANG[state.lang] || WOL_ROUTE_BY_LANG.en).replace("{m}", mode);
    return `https://wol.jw.org/${route}?q=${encodeURIComponent(cleanQuery)}`;
  }

  function buildQuestionJwOrgUrl(rawQuestion) {
    const txt = String(rawQuestion || "").trim();
    if (!txt) return "";
    const directUrl = txt.match(/https?:\/\/[^\s<]+/i);
    if (directUrl) return directUrl[0];
    const stripped = txt.replace(/[?!.]+$/, "").trim();
    // Si l'utilisateur a noté directement une référence biblique dans le champ Question (ex. "Matthieu 6:33")
    if (/^(?:[1-3I]{1,3}\s+)?[^\d?:!]{2,30}?\s+[\d\u0660-\u0669\u06F0-\u06F9]{1,3}\s*[:.,：]\s*[\d\u0660-\u0669\u06F0-\u06F9]{1,3}(?:\s*[-–,;]\s*[\d\u0660-\u0669\u06F0-\u06F9]{1,3})*$/i.test(stripped)) {
      return buildJwOrgUrl(stripped);
    }
    return "";
  }

  function buildWhatsAppDigits(rawPhone) {
    const cleaned = String(rawPhone || "").replace(/[^\d+]/g, "");
    if (!cleaned) return "";
    if (cleaned.startsWith("+")) return cleaned.slice(1).replace(/\D/g, "");
    if (cleaned.startsWith("00")) return cleaned.slice(2).replace(/\D/g, "");
    const digits = cleaned.replace(/\D/g, "");
    // Conversion intelligente des numéros mobiles locaux français / réunionnais (06/07) si saisis sans indicatif
    if (digits.length === 10 && digits.startsWith("0")) {
      if (digits.startsWith("0692") || digits.startsWith("0693")) return "262" + digits.slice(1);
      if ((state.lang === "fr" || state.lang === "crf") && (digits.startsWith("06") || digits.startsWith("07"))) {
        return "33" + digits.slice(1);
      }
    }
    return digits;
  }

  function renderContacts() {
    const q = (document.getElementById("ctSearch").value || "").toLowerCase();
    const list = document.getElementById("contactsList");
    const items = state.contacts.filter((c) => {
      if (contactFilter !== "all" && c.type !== contactFilter) return false;
      const hay = [c.name, c.address, c.scripture, c.nextQuestion, c.note].map((v) => v || "").join(" ").toLowerCase();
      return hay.includes(q);
    });
    if (!items.length) { list.innerHTML = `<p class="empty-msg">${escapeHtml(t("noContacts"))}</p>`; return; }
    list.innerHTML = items.map((c) => {
      const cleanTel = c.phone ? c.phone.replace(/[^\d+]/g, "") : "";
      const waDigits = c.phone ? buildWhatsAppDigits(c.phone) : "";
      const jwUrl = c.scripture ? buildJwOrgUrl(c.scripture) : "";
      const qJwUrl = c.nextQuestion ? buildQuestionJwOrgUrl(c.nextQuestion) : "";
      return `
      <div class="list-item" style="align-items:flex-start;">
        <div class="list-item-main">
          <strong><span>${escapeHtml(c.name)}</span> <span class="badge">${c.type === "etude" ? `${SVG.book}<span>${escapeHtml(t("ctTypeEtude"))}</span>` : escapeHtml(t("ctTypeRevoir"))}</span></strong>
          ${c.nextQuestion ? (qJwUrl ? `<div><a href="${escapeHtml(qJwUrl)}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="ct-highlight-question" title="${escapeHtml(t("openJwOrgTitle"))}" aria-label="${escapeHtml(t("openJwOrgTitle"))}">${SVG.help}<span>${escapeHtml(c.nextQuestion)}</span>${SVG.ext}</a></div>` : `<div><span class="ct-highlight-question">${SVG.help}<span>${escapeHtml(c.nextQuestion)}</span></span></div>`) : ""}
          ${c.scripture ? `<div><a href="${escapeHtml(jwUrl)}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="ct-highlight-scripture" title="${escapeHtml(t("openJwOrgTitle"))}" aria-label="${escapeHtml(t("openJwOrgTitle"))}">${SVG.book}<span>${escapeHtml(c.scripture)}</span>${SVG.ext}</a></div>` : ""}
          ${c.address ? `<small>${SVG.pin}<span>${escapeHtml(c.address)}${isValidLatLon(c.lat, c.lon) ? " ✓" : ""}</span></small>` : ""}
          ${c.note ? `<small>${escapeHtml(c.note)}</small>` : ""}
        </div>
        <div class="item-actions" style="flex-wrap:wrap; justify-content:flex-end;">
          ${cleanTel ? `<a href="tel:${escapeHtml(cleanTel)}" class="mini-btn" style="text-decoration:none; color:var(--green-bright);" title="${escapeHtml(t("doorTelephone"))}" aria-label="${escapeHtml(t("doorTelephone"))}">${SVG.phone}</a>` : ""}
          ${cleanTel ? `<a href="sms:${escapeHtml(cleanTel)}" class="mini-btn" style="text-decoration:none; color:var(--gold);" title="SMS" aria-label="SMS">${SVG.sms}</a>` : ""}
          ${waDigits.length >= 7 ? `<a href="https://wa.me/${escapeHtml(waDigits)}" target="_blank" rel="noopener noreferrer" class="mini-btn" style="text-decoration:none; color:#25D366;" title="WhatsApp" aria-label="WhatsApp">${SVG.whatsapp}</a>` : ""}
          <button type="button" class="mini-btn" data-sched-ct="${escapeHtml(c.id)}" title="${escapeHtml(t("scheduleVisitTitle"))}" aria-label="${escapeHtml(t("scheduleVisitTitle"))}">${SVG.calendar}</button>
          ${c.address ? `<button type="button" class="mini-btn" data-loc-ct="${escapeHtml(c.id)}" title="${escapeHtml(t("locateOnMapTitle"))}" aria-label="${escapeHtml(t("locateOnMapTitle"))}">${SVG.pin}</button>` : ""}
          <button type="button" class="mini-btn" data-edit-ct="${escapeHtml(c.id)}" title="${escapeHtml(t("editLabel"))}" aria-label="${escapeHtml(t("editLabel"))}">${SVG.edit}</button>
          <button type="button" class="mini-btn" data-del-ct="${escapeHtml(c.id)}" title="${escapeHtml(t("agendaDeleteLabel"))}" aria-label="${escapeHtml(t("agendaDeleteLabel"))}">${SVG.trash}</button>
        </div>
      </div>`;
    }).join("");
    list.querySelectorAll("[data-del-ct]").forEach((b) => b.addEventListener("click", () => {
      state.contacts = state.contacts.filter((x) => String(x.id) !== b.dataset.delCt);
      saveState(); renderContacts(); renderMapPins(); renderBackupStatus();
    }));
    list.querySelectorAll("[data-loc-ct]").forEach((b) => b.addEventListener("click", () => {
      const item = state.contacts.find((x) => String(x.id) === b.dataset.locCt);
      if (item) locateItemOnMap(item, () => state.contacts, renderContacts);
    }));
    list.querySelectorAll("[data-sched-ct]").forEach((b) => b.addEventListener("click", () => {
      const c = state.contacts.find((x) => String(x.id) === b.dataset.schedCt);
      if (!c) return;
      const agDateEl = document.getElementById("agDate");
      const agTimeEl = document.getElementById("agTime");
      const now = new Date();
      const todayIso = localDateIso(now);
      const nowHm = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
      const curTime = (agTimeEl && agTimeEl.value) ? agTimeEl.value : "09:30";
      if (agDateEl) {
        const defaultDate = curTime < nowHm
          ? new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
          : now;
        agDateEl.value = localDateIso(defaultDate);
      }
      const agTitleEl = document.getElementById("agTitle");
      if (agTitleEl) agTitleEl.value = c.name || "";
      const agTypeEl = document.getElementById("agType");
      if (agTypeEl) agTypeEl.value = c.type === "etude" ? "study" : "preaching";
      const agAddrEl = document.getElementById("agAddress");
      if (agAddrEl) agAddrEl.value = c.address || "";
      const formAg = document.getElementById("formAgenda");
      if (formAg) {
        if (isValidLatLon(c.lat, c.lon)) {
          formAg.dataset.prefillLat = String(c.lat);
          formAg.dataset.prefillLon = String(c.lon);
          formAg.dataset.prefillAddr = (c.address || "").trim();
        } else {
          delete formAg.dataset.prefillLat;
          delete formAg.dataset.prefillLon;
          delete formAg.dataset.prefillAddr;
        }
      }
      openModal("modalOuting");
    }));
    list.querySelectorAll("[data-edit-ct]").forEach((b) => b.addEventListener("click", () => {
      const c = state.contacts.find((x) => String(x.id) === b.dataset.editCt);
      if (!c) return;
      document.getElementById("ctName").value = c.name || "";
      document.getElementById("ctType").value = c.type || "revoir";
      document.getElementById("ctAddress").value = c.address || "";
      const p = document.getElementById("ctPhone"); if (p) p.value = c.phone || "";
      const sc = document.getElementById("ctScripture"); if (sc) sc.value = c.scripture || "";
      const nq = document.getElementById("ctNextQuestion"); if (nq) nq.value = c.nextQuestion || "";
      document.getElementById("ctNote").value = c.note || "";
      const f = document.getElementById("formContact");
      f.dataset.editId = c.id;
      openModal("modalContact");
    }));
  }

  document.getElementById("formContact").addEventListener("submit", async (e) => {
    e.preventDefault();
    const editId = e.target.dataset.editId;
    const prevItem = editId ? state.contacts.find((x) => String(x.id) === editId) : null;
    const newAddr = document.getElementById("ctAddress").value.trim();
    const keepCoords = prevItem && prevItem.address === newAddr && isValidLatLon(prevItem.lat, prevItem.lon);
    const item = {
      id: editId || ("ct_" + Date.now()),
      name: document.getElementById("ctName").value.trim(),
      type: document.getElementById("ctType").value,
      address: newAddr,
      phone: (document.getElementById("ctPhone")?.value || "").trim(),
      scripture: (document.getElementById("ctScripture")?.value || "").trim(),
      nextQuestion: (document.getElementById("ctNextQuestion")?.value || "").trim(),
      note: document.getElementById("ctNote").value.trim(),
      ...(keepCoords ? { lat: prevItem.lat, lon: prevItem.lon } : {})
    };
    if (editId) {
      state.contacts = state.contacts.filter((x) => String(x.id) !== editId);
      delete e.target.dataset.editId;
    }

    state.contacts.unshift(item); e.target.reset();
    saveState(); renderContacts(); renderMapPins(); closeModals(); showToast(t("toastContactSaved"));
    if (item.address && !keepCoords) {
      const coords = await geocodeAddress(item.address);
      if (!state.contacts.some((x) => x.id === item.id)) return;
      if (coords) { item.lat = coords.lat; item.lon = coords.lon; saveState(); renderContacts(); renderMapPins(); showToast(t("toastAddressPinned")); }
      else showToast(t("toastAddressNotFound"));
    }
  });
  document.getElementById("ctSearch").addEventListener("input", renderContacts);

    const TERR_I18N = {
    crf: { fin: "Téritwar fini", ask: "Demann inn nouvo", done: "✓ Fini lo {d}", msg: 'Bonzour, moin la fini lo téritwar "{n}" ({d}). Ès ou pé donn a moin inn nouvo siouplé ? Mersi !' },
    fr: { fin: "Territoire fini", ask: "Demander un nouveau", done: "✓ Terminé le {d}", msg: 'Bonjour, j\'ai terminé le territoire "{n}" ({d}). Est-ce que je pourrais en avoir un nouveau s\'il te plaît ? Merci !' },
    en: { fin: "Territory finished", ask: "Request new", done: "✓ Finished on {d}", msg: 'Hello, I finished territory "{n}" ({d}). Could I please get a new territory? Thank you!' },
    af: { fin: "Gebied voltooi", ask: "Vra 'n nuwe", done: "✓ Voltooi op {d}", msg: 'Hallo, ek het gebied "{n}" ({d}) voltooi. Kan ek asseblief \'n nuwe gebied kry? Dankie!' },
    es: { fin: "Territorio terminado", ask: "Pedir uno nuevo", done: "✓ Terminado el {d}", msg: 'Hola, terminé el territorio "{n}" ({d}). ¿Podría tener uno nuevo, por favor? ¡Gracias!' },
    it: { fin: "Territorio completato", ask: "Chiedine uno nuovo", done: "✓ Completato il {d}", msg: 'Ciao, ho completato il territorio "{n}" ({d}). Potrei averne uno nuovo, per favore? Grazie!' },
    de: { fin: "Gebiet fertig", ask: "Neues anfragen", done: "✓ Beendet am {d}", msg: 'Hallo, ich habe das Gebiet "{n}" ({d}) abgeschlossen. Könnte ich bitte ein neues bekommen? Danke!' },
    pt: { fin: "Território concluído", ask: "Pedir um novo", done: "✓ Concluído em {d}", msg: 'Olá, concluí o território "{n}" ({d}). Poderia receber um novo, por favor? Obrigado!' },
    nl: { fin: "Gebied klaar", ask: "Nieuw aanvragen", done: "✓ Voltooid op {d}", msg: 'Hallo, ik heb gebied "{n}" ({d}) afgewerkt. Zou ik een nieuw gebied mogen krijgen? Bedankt!' },
    pl: { fin: "Teren opracowany", ask: "Poproś o nowy", done: "✓ Ukończono {d}", msg: 'Cześć, opracowałem teren „{n}” ({d}). Czy mógłbym prosić o nowy? Dziękuję!' },
    ro: { fin: "Teritoriu terminat", ask: "Cere unul nou", done: "✓ Terminat pe {d}", msg: 'Bună, am terminat teritoriul „{n}” ({d}). Aș putea primi unul nou, te rog? Mulțumesc!' },
    sq: { fin: "Territori përfundoi", ask: "Kërko një të ri", done: "✓ Përfunduar më {d}", msg: 'Përshëndetje, e përfundova territorin "{n}" ({d}). A mund të marr një të ri, të lutem? Faleminderit!' },
    rom: { fin: "Teritorija gata", ask: "Mang nevi", done: "✓ Agorisardo {d}", msg: 'Lačho dives, agorisardem e teritorija "{n}" ({d}). Šaj te dav man jekh nevi? Nais tuke!' },
    ru: { fin: "Участок пройден", ask: "Попросить новый", done: "✓ Завершён {d}", msg: 'Здравствуйте, я закончил участок «{n}» ({d}). Можно попросить новый? Спасибо!' },
    uk: { fin: "Територію пройдено", ask: "Попросити нову", done: "✓ Завершено {d}", msg: 'Вітаю, я закінчив територію «{n}» ({d}). Чи можна отримати нову? Дякую!' },
    tr: { fin: "Saha bitti", ask: "Yeni saha iste", done: "✓ Tamamlandı: {d}", msg: 'Merhaba, "{n}" sahasını ({d}) bitirdim. Rica etsem yeni bir saha alabilir miyim? Teşekkürler!' },
    ar: { fin: "اكتملت المقاطعة", ask: "طلب مقاطعة جديدة", done: "✓ اكتملت في {d}", msg: 'مرحباً، لقد أنهيت المقاطعة "{n}" ({d}). هل يمكنني الحصول على مقاطعة جديدة من فضلك؟ شكراً!' },
    hi: { fin: "इलाका पूरा हुआ", ask: "नया इलाका माँगें", done: "✓ पूरा हुआ: {d}", msg: 'नमस्ते, मैंने इलाका "{n}" ({d}) पूरा कर लिया है। क्या मुझे कृपया एक नया इलाका मिल सकता है? धन्यवाद!' },
    zh: { fin: "地区已完成", ask: "申请新地区", done: "✓ 完成于 {d}", msg: '你好，我已经完成了地区“{n}”（{d}）。请问可以给我发一个新的地区吗？谢谢！' },
    ja: { fin: "区域完了", ask: "新しい区域を依頼", done: "✓ {d} 完了", msg: 'こんにちは。区域「{n}」（{d}）を終えました。新しい区域をお願いできますか？ありがとうございます。' },
    ko: { fin: "구역 완료", ask: "새 구역 요청", done: "✓ {d} 완료", msg: '안녕하세요, "{n}" 구역({d})을 마쳤습니다. 새 구역을 받을 수 있을까요? 감사합니다!' },
    sw: { fin: "Eneo limekamilika", ask: "Omba jipya", done: "✓ Limekamilika {d}", msg: 'Habari, nimemaliza eneo "{n}" ({d}). Naomba nipate eneo jipya tafadhali? Asante!' },
    tl: { fin: "Tapos na ang teritoryo", ask: "Humiling ng bago", done: "✓ Natapos noong {d}", msg: 'Hello po, natapos ko na ang teritoryong "{n}" ({d}). Makakahingi po ba ako ng bago? Salamat!' },
    vi: { fin: "Đã xong khu vực", ask: "Xin khu vực mới", done: "✓ Hoàn thành {d}", msg: 'Xin chào, tôi đã làm xong khu vực "{n}" ({d}). Cho tôi xin một khu vực mới nhé. Cảm ơn!' },
    he: { fin: "השטח הושלם", ask: "בקש שטח חדש", done: "✓ הושלם ב-{d}", msg: 'שלום, סיימתי את השטח "{n}" ({d}). האם אוכל לקבל שטח חדש בבקשה? תודה!' },
    el: { fin: "Ο τομέας ολοκληρώθηκε", ask: "Αίτημα για νέο", done: "✓ Ολοκληρώθηκε {d}", msg: 'Γεια σου, ολοκλήρωσα τον τομέα «{n}» ({d}). Θα μπορούσα να έχω έναν νέο, παρακαλώ; Ευχαριστώ!' },
    ee: { fin: "Anyigbamama wu enu", ask: "Bia yeye", done: "✓ Ewu enu le {d}", msg: 'Ŋdi/Ɣetrɔ, mewu anyigbamama "{n}" ({d}) nu. Meɖekuku, mate ŋu axɔ yeyea? Akpe!' },
    km: { fin: "តំបន់បានបញ្ចប់", ask: "ស្នើសុំតំបន់ថ្មី", done: "✓ បានបញ្ចប់ {d}", msg: 'សួស្តី! ខ្ញុំបានបញ្ចប់តំបន់ "{n}" ({d}) ហើយ។ តើខ្ញុំអាចសុំតំបន់ថ្មីមួយបានទេ? អរគុណ!' },
    lo: { fin: "ເຂດສຳເລັດແລ້ວ", ask: "ຂໍເຂດໃໝ່", done: "✓ ສຳເລັດ {d}", msg: 'ສະບາຍດີ, ຂ້ອຍເຮັດເຂດ "{n}" ({d}) ແລ້ວໆ. ຂໍເຂດໃໝ່ແດ່ໄດ້ບໍ? ຂອບໃຈ!' },
    sr: { fin: "Подручје завршено", ask: "Затражи ново", done: "✓ Завршено {d}", msg: 'Здраво, завршио сам подручје „{n}” ({d}). Да ли бих могао да добијем ново? Хвала!' },
    hr: { fin: "Područje završeno", ask: "Zatraži novo", done: "✓ Završeno {d}", msg: 'Bok, završio sam područje „{n}” ({d}). Mogu li, molim te, dobiti novo? Hvala!' },
    ta: { fin: "பிராந்தியம் முடிந்தது", ask: "புதிய பிராந்தியம் கேள்", done: "✓ முடிந்தது: {d}", msg: 'வணக்கம், நான் "{n}" ({d}) பிராந்தியத்தை முடித்துவிட்டேன். தயவுசெய்து எனக்குப் புதிய பிராந்தியம் தர முடியுமா? நன்றி!' },
    si: { fin: "ප්‍රදේශය අවසන්", ask: "නව ප්‍රදේශයක් ඉල්ලන්න", done: "✓ අවසන් කළේ {d}", msg: 'ආයුබෝවන්, මම "{n}" ({d}) ප්‍රදේශය අවසන් කළා. කරුණාකර මට නව ප්‍රදේශයක් ලබා දිය හැකිද? ස්තූතියි!' },
    ms: { fin: "Kawasan selesai", ask: "Mohon kawasan baharu", done: "✓ Selesai pada {d}", msg: 'Helo, saya telah selesai mengerjakan kawasan "{n}" ({d}). Bolehkah saya dapatkan kawasan baharu? Terima kasih!' }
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
  }

  function shareNewTerritoryRequest(terrName, doneDate) {
    const text = terrText("msg", { n: terrName, d: doneDate ? fmtAgendaDate(doneDate) : fmtAgendaDate(localDateIso()) });
    if (navigator.share) navigator.share({ title: "GoodNews", text }).catch(() => {});
    else window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener,noreferrer");
  }

  let planManagerOpen = false;
  let territoryCenterMarker = null;

  function findTerritoryByTid(tid) {
    if (!tid || tid === "all") return null;
    return savedPlans.find((p) => String(p.territoryId || p.id) === String(tid)) || null;
  }

  function extractPlaceQueryFromTerritoryName(rawName) {
    if (!rawName || typeof rawName !== "string") return "";
    let s = rawName.trim().replace(/\.(pdf|jpe?g|png|webp)$/i, "").trim();
    if (/^(screenshot|capture|img|dsc|photo|image|scan|document|whatsapp|signal|pxl)[\s_\-\d().]*$/i.test(s)) {
      return "";
    }
    // Si le nom est du type "Territoire 4 - Bd d'Europe" ou "T12 : Rue Galilée", extrait la rue
    const sepMatch = s.match(/^(?:territoire|territory|gebiet|territorio|terreny|teren|क्षेत्र|구역|区域|téritwar|plan|t)\s*#?\d*\s*[:\-–—•]\s*(.+)$/i);
    if (sepMatch && sepMatch[1].trim().length >= 3) return sepMatch[1].trim();
    if (/^(?:territoire|territory|gebiet|territorio|teren|téritwar|plan)\s*#?\d+$/i.test(s)) return "";
    return s.length >= 3 ? s : "";
  }

  function syncTerritoryActionButtons() {
    const terr = findTerritoryByTid(doorFilter);
    const hasTerr = Boolean(terr);
    const hasCoords = Boolean(terr && isValidLatLon(terr.lat, terr.lon));

    const btnGoto = document.getElementById("btnGotoTerritory");
    const btnPin = document.getElementById("btnPinTerritoryHere");
    const thumbBtn = document.getElementById("terrMapPlanThumb");
    const thumbImg = document.getElementById("terrMapPlanThumbImg");

    if (btnGoto) btnGoto.hidden = !(hasTerr && hasCoords);
    if (btnPin) {
      btnPin.hidden = !(hasTerr && territoryMode === "map");
      btnPin.classList.toggle("needs-pin", Boolean(hasTerr && !hasCoords));
    }

    if (thumbBtn && thumbImg) {
      const showThumb = Boolean(hasTerr && territoryMode === "map" && isSafeImageDataUrl(terr.dataUrl));
      thumbBtn.hidden = !showThumb;
      if (showThumb && thumbImg.getAttribute("src") !== terr.dataUrl) {
        thumbImg.src = terr.dataUrl;
      }
    }
  }

  function renderTerritoryCenterBadge() {
    if (!map || typeof L === "undefined") return;
    if (territoryCenterMarker) {
      territoryCenterMarker.remove();
      territoryCenterMarker = null;
    }
    const terr = findTerritoryByTid(doorFilter);
    if (!terr || !isValidLatLon(terr.lat, terr.lon)) return;
    const badgeIcon = L.divIcon({
      className: "gn-terr-center-icon",
      html: `<div class="gn-terr-badge-pill">📍 ${escapeHtml(terr.name || t("defaultPlanName"))}</div>`,
      iconSize: [0, 0],
      iconAnchor: [0, 0]
    });
    territoryCenterMarker = L.marker([terr.lat, terr.lon], { icon: badgeIcon, interactive: false }).addTo(map);
  }

  async function focusTerritoryOnMap(tid, switchToMap = false, notifyIfNotFound = false) {
    const terr = findTerritoryByTid(tid);
    syncTerritoryActionButtons();
    if (!terr) {
      if (territoryCenterMarker) { territoryCenterMarker.remove(); territoryCenterMarker = null; }
      return;
    }

    if (switchToMap && territoryMode !== "map") {
      switchTerritoryMode("map");
    }

    initMap(false);

    // 1. Coordonnées déjà mémorisées sur ce territoire -> centrage immédiat
    if (isValidLatLon(terr.lat, terr.lon)) {
      setTimeout(() => {
        if (!map) return;
        map.invalidateSize();
        map.setView([terr.lat, terr.lon], terr.zoom || 17);
        renderTerritoryCenterBadge();
      }, switchToMap ? 160 : 40);
      return;
    }

    if (!navigator.onLine) return;

    // 2. Sinon, on cherche à partir de la première porte enregistrée dans ce territoire
    const terrDoors = state.doors.filter((d) => String(d.territoryId || "") === String(tid));
    let queryCandidate = "";
    for (const d of terrDoors) {
      const cleanDoor = parseDoorAddr(d.addr).text.trim();
      if (cleanDoor.length >= 4) { queryCandidate = cleanDoor; break; }
    }

    // 3. Sinon, on tente à partir du nom du territoire (s'il contient un nom de rue ou quartier)
    if (!queryCandidate) {
      queryCandidate = extractPlaceQueryFromTerritoryName(terr.name);
    }

    if (!queryCandidate) {
      if (notifyIfNotFound) showToast(t("toastAddressNotFound"));
      return;
    }

    const hit = await geocodeAddress(queryCandidate);
    if (hit && isValidLatLon(hit.lat, hit.lon)) {
      const nextList = savedPlans.map((x) =>
        String(x.id) === String(terr.id) ? { ...x, lat: hit.lat, lon: hit.lon, zoom: 17 } : x
      );
      savePlansList(nextList);
      if (activePlan && String(activePlan.id) === String(terr.id)) {
        activePlan = { ...activePlan, lat: hit.lat, lon: hit.lon, zoom: 17 };
      }
      syncTerritoryActionButtons();
      if (map) {
        map.invalidateSize();
        map.setView([hit.lat, hit.lon], 17);
        renderTerritoryCenterBadge();
      }
    } else if (notifyIfNotFound) {
      showToast(t("toastAddressNotFound"));
    }
  }

  function pinCurrentMapToTerritory() {
    const terr = findTerritoryByTid(doorFilter);
    if (!terr) return;
    if (territoryMode !== "map") switchTerritoryMode("map");
    initMap(false);
    if (!map) return;
    const c = map.getCenter();
    const z = Math.max(15, map.getZoom() || 17);
    const nextList = savedPlans.map((x) =>
      String(x.id) === String(terr.id) ? { ...x, lat: c.lat, lon: c.lng, zoom: z } : x
    );
    if (savePlansList(nextList)) {
      if (activePlan && String(activePlan.id) === String(terr.id)) {
        activePlan = { ...activePlan, lat: c.lat, lon: c.lng, zoom: z };
      }
      if (navigator.vibrate) navigator.vibrate(15);
      syncTerritoryActionButtons();
      renderTerritoryCenterBadge();
      renderPlans();
      showToast(t("toastAddressPinned"));
    }
  }

  document.getElementById("btnGotoTerritory")?.addEventListener("click", () => {
    if (doorFilter !== "all") focusTerritoryOnMap(doorFilter, true, true);
  });
  document.getElementById("btnPinTerritoryHere")?.addEventListener("click", pinCurrentMapToTerritory);
  document.getElementById("terrMapPlanThumb")?.addEventListener("click", () => {
    planManagerOpen = false;
    switchTerritoryMode("plan");
  });

  function populateTerritoryFilter() {
    const sel = document.getElementById("doorTerritoryFilter");
    if (!sel) return;
    const opts = [`<option value="all">${escapeHtml(t("territoryAll"))}</option>`];
    savedPlans.forEach((p) => {
      const tid = p.territoryId || p.id;
      const pinMark = isValidLatLon(p.lat, p.lon) ? " 📍" : "";
      opts.push(`<option value="${escapeHtml(tid)}">${escapeHtml((p.name || t("defaultPlanName")) + pinMark)}</option>`);
    });
    sel.innerHTML = opts.join("");
    if (doorFilter !== "all" && !savedPlans.some((p) => (p.territoryId || p.id) === doorFilter)) doorFilter = "all";
    sel.value = doorFilter;
    syncTerritoryActionButtons();
  }

  function setPlanManagerVisibility(open) {
    const hasActiveImg = Boolean(activePlan && isSafeImageDataUrl(activePlan.dataUrl));
    planManagerOpen = hasActiveImg ? Boolean(open) : true;
    const mgr = document.getElementById("planManagerPanel");
    const closeBtn = document.getElementById("btnClosePlanManager");
    const toggleBtn = document.getElementById("btnTogglePlanManager");
    if (mgr) mgr.hidden = !planManagerOpen;
    if (closeBtn) closeBtn.hidden = !hasActiveImg;
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", String(planManagerOpen));
  }

  document.getElementById("btnTogglePlanManager")?.addEventListener("click", () => {
    setPlanManagerVisibility(!planManagerOpen);
  });
  document.getElementById("btnClosePlanManager")?.addEventListener("click", () => {
    setPlanManagerVisibility(false);
  });
  document.getElementById("btnQuickImportPlan")?.addEventListener("click", () => {
    document.getElementById("planFileInput")?.click();
  });

  function samplePlanBackdropColor(img, box) {
    if (!img || !box || !img.naturalWidth || !img.naturalHeight) return;
    try {
      const cv = document.createElement("canvas");
      cv.width = 8;
      cv.height = 8;
      const ctx = cv.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, 8, 8);
      const pts = [[0, 0], [7, 0], [0, 7], [7, 7], [3, 0], [4, 7], [0, 3], [7, 4]];
      let r = 0, g = 0, b = 0;
      for (const [x, y] of pts) {
        const d = ctx.getImageData(x, y, 1, 1).data;
        r += d[0]; g += d[1]; b += d[2];
      }
      const n = pts.length;
      box.style.backgroundColor = `rgb(${Math.round(r / n)}, ${Math.round(g / n)}, ${Math.round(b / n)})`;
    } catch {
      box.style.backgroundColor = "";
    }
  }

  function computePlanMetrics(img, box) {
    const natW = img.naturalWidth || 1200;
    const natH = img.naturalHeight || 800;
    const isMobile = window.innerWidth < 768;
    const rect = box.getBoundingClientRect();
    const boxW = Math.max(240, rect.width || box.clientWidth || window.innerWidth || 384);
    const boxH = Math.max(260, rect.height || box.clientHeight || (window.innerHeight - 129));
    const rotated = (planRot % 180) !== 0;
    const effW = rotated ? natH : natW;
    const effH = rotated ? natW : natH;

    if (!isMobile) {
      const scale = planFitMode === "contain"
        ? Math.min(boxW / effW, boxH / effH) * 0.96
        : Math.max(boxW / effW, boxH / effH) * 1.02;
      return { baseScale: scale, biasY: 0 };
    }

    // Mesure la hauteur réelle de l'aperçu bas du tiroir pour glisser le plan dessous sans aucune bande claire
    const topFixed = document.getElementById("doorsSheetTopFixed");
    const fixedH = topFixed ? Math.ceil(topFixed.getBoundingClientRect().height || topFixed.offsetHeight || 156) : 156;
    const peekH = Math.max(154, fixedH + 14);

    if (planFitMode === "contain") {
      const topUiH = 102;
      const availH = Math.max(220, boxH - topUiH - peekH - 8);
      const scale = Math.min(boxW / effW, availH / effH) * 0.97;
      const biasY = Math.round((topUiH - peekH) / 2);
      return { baseScale: scale, biasY };
    }

    // Mode Plein Cadre ("cover") bord-à-bord :
    // Couvre de y=0 (tout en haut sous la barre GoodNews, derrière les onglets flottants)
    // jusqu'à 46px SOUS le bord supérieur arrondi du tiroir -> zéro bande en haut, zéro bande en bas !
    const tuckBottom = Math.max(96, peekH - 46);
    const coverH = Math.max(260, boxH - tuckBottom);
    const biasY = -Math.round(tuckBottom / 2);
    const scale = Math.max(boxW / effW, coverH / effH) * 1.03;
    return { baseScale: scale, biasY };
  }

  function applyPlanTransform(smooth = false) {
    const box = document.getElementById("planPreviewBox");
    const img = document.getElementById("planPreviewImg");
    if (!box || !img || !img.getAttribute("src")) return;
    const { baseScale, biasY } = computePlanMetrics(img, box);
    const baseW = img.naturalWidth || 1200;
    img.style.width = `${baseW}px`;
    const totalScale = baseScale * planZoom;
    img.style.transition = smooth ? "transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)" : "none";
    img.style.transform = `translate3d(calc(-50% + ${Math.round(planPanX)}px), calc(-50% + ${Math.round(planPanY + biasY)}px), 0) rotate(${planRot}deg) scale(${totalScale.toFixed(4)})`;
  }
  applyPlanGpuTransform = applyPlanTransform;

  // Gestuelle GPU 60/120fps : glisser 1 doigt + pincement 2 doigts + double-tap + ResizeObserver auto
  ;(() => {
    const box = document.getElementById("planPreviewBox");
    const img = document.getElementById("planPreviewImg");
    if (!box || !img) return;
    const pointers = new Map();
    let lastPanX = 0, lastPanY = 0;
    let pinchStartDist = 0, pinchStartZoom = 1;
    let downX = 0, downY = 0, movedDuringTap = false;
    let lastTapTime = 0, lastTapX = 0, lastTapY = 0;

    const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

    if (typeof ResizeObserver === "function") {
      const ro = new ResizeObserver((entries) => {
        for (const entry of entries) {
          if (entry.contentRect && entry.contentRect.width > 40 && entry.contentRect.height > 40) {
            if (!box.hidden && img.complete && img.naturalWidth) {
              applyPlanTransform(false);
            }
          }
        }
      });
      ro.observe(box);
    }

    box.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".terr-plan-fab")) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      try { box.setPointerCapture(e.pointerId); } catch {}
      if (pointers.size === 1) {
        lastPanX = e.clientX;
        lastPanY = e.clientY;
        downX = e.clientX;
        downY = e.clientY;
        movedDuringTap = false;
      } else if (pointers.size === 2) {
        movedDuringTap = true;
        const [p1, p2] = [...pointers.values()];
        pinchStartDist = Math.max(12, dist(p1, p2));
        pinchStartZoom = planZoom;
      }
    });

    box.addEventListener("pointermove", (e) => {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 1) {
        const p = pointers.get(e.pointerId);
        if (Math.hypot(p.x - downX, p.y - downY) > 10) movedDuringTap = true;
        planPanX += p.x - lastPanX;
        planPanY += p.y - lastPanY;
        lastPanX = p.x;
        lastPanY = p.y;
        applyPlanTransform(false);
      } else if (pointers.size === 2) {
        const [p1, p2] = [...pointers.values()];
        const ratio = dist(p1, p2) / pinchStartDist;
        planZoom = Math.min(4.5, Math.max(0.35, pinchStartZoom * ratio));
        applyPlanTransform(false);
      }
    });

    const releasePtr = (e) => {
      const wasSingle = pointers.size === 1 && !movedDuringTap;
      pointers.delete(e.pointerId);
      if (pointers.size === 1) {
        const [rem] = [...pointers.values()];
        lastPanX = rem.x;
        lastPanY = rem.y;
      }
      if (pointers.size === 0) {
        if (wasSingle && e.type === "pointerup") {
          const now = Date.now();
          if (now - lastTapTime < 280 && Math.hypot(e.clientX - lastTapX, e.clientY - lastTapY) < 28) {
            lastTapTime = 0;
            if (planZoom > 1.25 || planFitMode === "contain") {
              planFitMode = "cover"; planZoom = 1; planPanX = 0; planPanY = 0;
            } else {
              planZoom = 1.7;
            }
            applyPlanTransform(true);
            schedulePersistPlanView();
            return;
          }
          lastTapTime = now;
          lastTapX = e.clientX;
          lastTapY = e.clientY;
        }
        if (movedDuringTap) schedulePersistPlanView();
      }
    };
    box.addEventListener("pointerup", releasePtr);
    box.addEventListener("pointercancel", releasePtr);
  })();

  function renderPlans() {
    populateTerritoryFilter();
    const tb = document.getElementById("planToolbar"), box = document.getElementById("planPreviewBox");
    const img = document.getElementById("planPreviewImg"), list = document.getElementById("savedPlansList");
    const countEl = document.getElementById("planCountPill");

    if (countEl) countEl.textContent = String(savedPlans.length);

    const hasActiveImg = Boolean(activePlan && isSafeImageDataUrl(activePlan.dataUrl));
    if (hasActiveImg) {
      if (String(activePlan.id || "") !== loadedPlanViewId) {
        loadPlanViewFromRecord(activePlan);
      }
      tb.hidden = false;
      box.hidden = false;
      const changedSrc = img.getAttribute("src") !== activePlan.dataUrl;
      if (changedSrc) {
        img.onload = () => {
          samplePlanBackdropColor(img, box);
          applyPlanTransform(false);
        };
        img.src = activePlan.dataUrl;
      }
      if (img.complete && img.naturalWidth) {
        if (!box.style.backgroundColor) samplePlanBackdropColor(img, box);
        applyPlanTransform(false);
      }
    } else {
      tb.hidden = true;
      box.hidden = true;
      if (box) box.style.backgroundColor = "";
    }

    setPlanManagerVisibility(hasActiveImg ? planManagerOpen : true);

    const doneBtnTxt = terrText("fin"), askNewTxt = terrText("ask");
    list.innerHTML = savedPlans.map((p) => {
      const hasImg = isSafeImageDataUrl(p.dataUrl);
      const hasCoords = isValidLatLon(p.lat, p.lon);
      const isAct = activePlan && String(activePlan.id) === String(p.id);
      const statusTxt = p.done ? terrText("done", { d: fmtAgendaDate(p.doneDate) }) : (hasImg ? (isAct ? t("planDisplayed") : t("planTapEye")) : t("territoryFileHint"));
      return `
      <div class="list-item" style="flex-direction:column; align-items:stretch; gap:8px;">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
          <div class="list-item-main">
            <strong>${hasImg ? SVG.file : SVG.folder}<span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(p.name)}${isAct ? " • ★" : ""}${hasCoords ? " 📍" : ""}</span></strong>
            <small>${escapeHtml(statusTxt)}</small>
          </div>
          <div class="item-actions">
            ${hasImg ? `<button type="button" class="mini-btn" data-view-plan="${escapeHtml(p.id)}" aria-label="${escapeHtml(t("planDisplayed"))}">${SVG.eye}</button>` : `<button type="button" class="mini-btn" data-select-terr="${escapeHtml(p.id)}" aria-label="${escapeHtml(t("defaultPlanName"))}">${SVG.star}</button>`}
            <button type="button" class="mini-btn" data-loc-plan="${escapeHtml(p.id)}" title="${escapeHtml(t("locateOnMapTitle"))}" aria-label="${escapeHtml(t("locateOnMapTitle"))}">${SVG.pin}</button>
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
      loadPlanViewFromRecord(activePlan);
      planManagerOpen = false;
      renderPlans(); renderDoors();
    }));
    list.querySelectorAll("[data-select-terr]").forEach((b) => b.addEventListener("click", () => {
      activePlan = savedPlans.find((x) => String(x.id) === b.dataset.selectTerr) || null;
      doorFilter = activePlan ? (activePlan.territoryId || activePlan.id) : "all";
      loadPlanViewFromRecord(activePlan);
      renderPlans(); renderDoors();
    }));
    list.querySelectorAll("[data-loc-plan]").forEach((b) => b.addEventListener("click", () => {
      const target = savedPlans.find((x) => String(x.id) === b.dataset.locPlan);
      if (!target) return;
      activePlan = target;
      doorFilter = target.territoryId || target.id;
      loadPlanViewFromRecord(activePlan);
      renderPlans();
      renderDoors();
      focusTerritoryOnMap(doorFilter, true, false);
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
        if (!isValidLatLon(target.lat, target.lon)) {
          focusTerritoryOnMap(target.territoryId || target.id, false, false);
        }
      }
    }));
    list.querySelectorAll("[data-del-plan]").forEach((b) => b.addEventListener("click", () => {
      if (!confirm(t("confirmDeleteTerritory"))) return;
      const next = savedPlans.filter((x) => String(x.id) !== b.dataset.delPlan);
      if (savePlansList(next)) {
        if (activePlan && String(activePlan.id) === b.dataset.delPlan) {
          activePlan = savedPlans[0] || null;
          loadPlanViewFromRecord(activePlan);
        }
        renderPlans(); renderDoors(); renderTerritoryCenterBadge();
      }
    }));
  }

  document.getElementById("formAddTerritory")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const inp = document.getElementById("territoryNameInput");
    const name = (inp?.value || "").trim() || `${t("defaultPlanName")} ${savedPlans.length + 1}`;
    const tid = "t_" + Date.now();
    const terr = { id: tid, territoryId: tid, name, dataUrl: null };
    if (savePlansList([terr, ...savedPlans])) {
      activePlan = terr; doorFilter = tid; loadPlanViewFromRecord(terr); if (inp) inp.value = "";
      renderPlans(); renderDoors(); showToast(t("toastTerritorySaved"));
      focusTerritoryOnMap(tid, false, false);
    }
  });

  const USE_LOCAL_PDFJS = false;
  function ensurePdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    return new Promise((res, rej) => {
      const s = document.createElement("script");
      const base = USE_LOCAL_PDFJS ? "./vendor" : "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174";
      s.src = `${base}/pdf.min.js`;
      s.crossOrigin = "anonymous";
      s.referrerPolicy = "no-referrer";
      s.onload = () => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = `${base}/pdf.worker.min.js`; res(window.pdfjsLib); };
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
        const pdf = await pdfjs.getDocument({ data: await file.arrayBuffer(), isEvalSupported: false }).promise;
        const page = await pdf.getPage(1);
        const vp = page.getViewport({ scale: 1.5 });
        const ratio = Math.min(1, 2200 / Math.max(vp.width, vp.height));
        const finalVp = page.getViewport({ scale: 1.5 * ratio });
        cv.width = finalVp.width; cv.height = finalVp.height;
        await page.render({ canvasContext: cv.getContext("2d"), viewport: finalVp }).promise;
      } else {
        objUrl = URL.createObjectURL(file);
        const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = objUrl; });
        const ratio = Math.min(1, 2200 / Math.max(img.naturalWidth, img.naturalHeight));
        cv.width = Math.round(img.naturalWidth * ratio); cv.height = Math.round(img.naturalHeight * ratio);
        cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
      }
      const nameInp = document.getElementById("territoryNameInput");
      const customName = (nameInp?.value || "").trim(), tid = "t_" + Date.now();
      const plan = { id: "p_" + Date.now(), territoryId: tid, name: customName || file.name, dataUrl: cv.toDataURL("image/jpeg", 0.88) };
      if (savePlansList([plan, ...savedPlans])) {
        activePlan = plan; doorFilter = tid; loadPlanViewFromRecord(plan); planManagerOpen = false;
        if (nameInp) nameInp.value = "";
        renderPlans(); renderDoors(); showToast(t("toastPlanDisplayed"));
        focusTerritoryOnMap(tid, false, false);
      }
    } catch (err) {
      showToast(err && err.message === "pdf_unavailable" ? t("toastPdfUnavailable") : t("toastPlanError"));
    } finally { if (objUrl) URL.revokeObjectURL(objUrl); }
  });

  document.getElementById("btnPlanZoomIn").addEventListener("click", () => {
    planZoom = Math.min(4.5, planZoom * 1.28);
    if (applyPlanGpuTransform) applyPlanGpuTransform(true);
    schedulePersistPlanView();
  });
  document.getElementById("btnPlanZoomOut").addEventListener("click", () => {
    planZoom = Math.max(0.35, planZoom / 1.28);
    if (applyPlanGpuTransform) applyPlanGpuTransform(true);
    schedulePersistPlanView();
  });
  document.getElementById("btnPlanZoomReset")?.addEventListener("click", () => {
    // Bascule intelligente entre Plein écran bord-à-bord (cover) et Vue entière (contain) tout en recentrant
    planFitMode = (Math.abs(planZoom - 1) < 0.02 && Math.abs(planPanX) < 3 && Math.abs(planPanY) < 3 && planFitMode === "cover") ? "contain" : "cover";
    planZoom = 1; planPanX = 0; planPanY = 0;
    if (applyPlanGpuTransform) applyPlanGpuTransform(true);
    schedulePersistPlanView();
  });
  document.getElementById("btnPlanRotate").addEventListener("click", () => {
    planRot = (planRot + 90) % 360; planPanX = 0; planPanY = 0;
    if (applyPlanGpuTransform) applyPlanGpuTransform(true);
    schedulePersistPlanView();
  });

  function doorStatusLabel(status) {
    return status === "revoir" ? t("doorRevoir")
      : status === "fait" ? t("doorFait")
      : status === "courrier" ? t("doorCourrier")
      : status === "telephone" ? t("doorTelephone")
      : t("doorAbsent");
  }

  function territoryNameById(tid) {
    if (!tid) return "";
    const hit = savedPlans.find((p) => (p.territoryId || p.id) === tid);
    return hit ? hit.name : "";
  }

  function parseDoorAddr(raw) {
    const str = String(raw || "");
    const match = str.match(/https?:\/\/[^\s<]+/i);
    if (!match) return { text: str, url: "" };
    return { text: str.replace(match[0], "").replace(/\s{2,}/g, " ").trim(), url: match[0] };
  }

  let doorStatusFilter = "all";

  document.getElementById("doorTerritoryFilter")?.addEventListener("change", (e) => {
    doorFilter = e.target.value || "all";
    if (doorFilter !== "all") {
      const picked = findTerritoryByTid(doorFilter);
      if (picked) {
        activePlan = picked;
        loadPlanViewFromRecord(picked);
      }
    }
    renderDoors();
    renderPlans();
    if (doorFilter !== "all") {
      focusTerritoryOnMap(doorFilter, false, false);
    } else {
      syncTerritoryActionButtons();
      renderTerritoryCenterBadge();
    }
  });

  document.querySelectorAll("[data-door-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-door-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      doorStatusFilter = btn.dataset.doorFilter || "all";
      const statusSel = document.getElementById("doorStatus");
      if (statusSel && doorStatusFilter !== "all") statusSel.value = doorStatusFilter;
      renderDoors();
    });
  });

  function renderDoors() {
    populateTerritoryFilter();
    const list = document.getElementById("doorsList");
    const byTerr = doorFilter === "all" ? state.doors : state.doors.filter((d) => (d.territoryId || "") === doorFilter);
    const items = doorStatusFilter === "all" ? byTerr : byTerr.filter((d) => (d.status || "absent") === doorStatusFilter);
    if (!items.length) { list.innerHTML = `<p class="empty-msg">${escapeHtml(t("noDoors"))}</p>`; return; }
    list.innerHTML = items.map((d) => {
      const tLabel = doorFilter === "all" ? territoryNameById(d.territoryId) : "";
      const { text: doorText, url: doorUrl } = parseDoorAddr(d.addr);
      let linkLabel = "Lien";
      if (doorUrl) {
        try { linkLabel = new URL(doorUrl).hostname.replace(/^www\./, ""); } catch {}
      }
      const linkHtml = (doorUrl && /^https?:\/\//i.test(doorUrl))
        ? `<a href="${escapeHtml(doorUrl)}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" class="mini-btn" style="display:inline-flex; margin-top:4px; text-decoration:none; font-size:0.78rem; padding:4px 10px; min-height:26px;">${escapeHtml(linkLabel)} ↗</a>`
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
          <button type="button" class="mini-btn" data-edit-door="${escapeHtml(d.id)}" aria-label="Modifier">${SVG.edit}</button>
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
      const next = prompt(t("editLabel") + " :", d.addr);
      if (next === null || !next.trim()) return;
      d.addr = next.trim();
      saveState();
      renderDoors();
    }));
  }

  document.getElementById("formDoor").addEventListener("submit", (e) => {
    e.preventDefault();
    const addr = document.getElementById("doorInput").value.trim();
    if (!addr) return;
    const tid = doorFilter !== "all" ? doorFilter : (activePlan ? (activePlan.territoryId || activePlan.id) : "");
    state.doors.unshift({ id: "d_" + Date.now(), addr, status: document.getElementById("doorStatus").value, territoryId: tid });
    document.getElementById("doorInput").value = "";
    if (navigator.vibrate) navigator.vibrate(14);
    saveState(); renderDoors();
    // Si le territoire actif n'avait pas encore de coordonnées GPS, la 1re porte le géolocalise automatiquement !
    if (tid) {
      const terr = findTerritoryByTid(tid);
      if (terr && !isValidLatLon(terr.lat, terr.lon)) {
        focusTerritoryOnMap(tid, false, false);
      }
    }
  });

  // FILTRES D'ÉPINGLES SOUS LA CARTE INTERACTIVE
  document.querySelectorAll("[data-pin-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const k = btn.dataset.pinFilter;
      if (!(k in pinFilters)) return;
      pinFilters[k] = !pinFilters[k];
      btn.classList.toggle("active", pinFilters[k]);
      renderMapPins(false);
    });
  });

  function refreshMapLabels(fitPins = false) {
    if (!map || !googlePlanLayer || !googleSatLayer || !osmLayer) return;
    if (layerControl) map.removeControl(layerControl);
    const baseLayers = { [t("mapLayerPlan")]: googlePlanLayer, [t("mapLayerSat")]: googleSatLayer, [t("mapLayerOsm")]: osmLayer };
    layerControl = L.control.layers(baseLayers, null, { collapsed: true }).addTo(map);
    renderMapPins(fitPins);
    renderTerritoryCenterBadge();
    if (searchDestMarker && lastSearchHit) {
      const gmUrl = `https://www.google.com/maps/search/?api=1&query=${lastSearchHit.lat},${lastSearchHit.lon}`;
      searchDestMarker.setPopupContent(`<strong>${escapeHtml(lastSearchHit.label)}</strong><br><a class="gm-link" href="${gmUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("goToGMaps"))}</a>`);
    }
  }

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

    // Appui long (ou clic droit) sur un bâtiment de la carte -> pré-remplit le numéro et la rue dans le tiroir !
    map.on("contextmenu", async (ev) => {
      const { lat, lng } = ev.latlng || {};
      if (!isValidLatLon(lat, lng)) return;
      if (navigator.vibrate) navigator.vibrate(18);
      const doorInp = document.getElementById("doorInput");
      if (!doorInp || !navigator.onLine) return;
      try {
        const rFr = await fetch(`https://data.geopf.fr/geocodage/reverse?lon=${lng}&lat=${lat}&limit=1`);
        if (rFr.ok) {
          const dFr = await rFr.json();
          const props = dFr?.features?.[0]?.properties;
          if (props && (props.name || props.label)) {
            doorInp.value = props.name || props.label;
            doorInp.focus();
            return;
          }
        }
      } catch {}
      try {
        const rOsm = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`);
        if (rOsm.ok) {
          const dOsm = await rOsm.json();
          const a = dOsm?.address || {};
          const road = a.road || a.pedestrian || a.residential || "";
          const num = a.house_number ? `${a.house_number} ` : "";
          const built = (num + road).trim() || (dOsm?.display_name || "").split(",").slice(0, 2).join(",").trim();
          if (built) {
            doorInp.value = built;
            doorInp.focus();
          }
        }
      } catch {}
    });

    refreshMapLabels(fitPins);
  }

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
        if (isStudy && !pinFilters.study) return;
        if (!isStudy && !pinFilters.outing) return;
        addPin(a.lat, a.lon, isStudy ? "#D4942A" : "#22C55E", `<strong>${escapeHtml(isStudy ? t("popupStudy") : t("popupOuting"))} : ${escapeHtml(a.title)}</strong><br>${escapeHtml(a.date)} • ${escapeHtml(a.time)}${a.address ? `<br><small>${escapeHtml(a.address)}</small>` : ""}`);
      }
    });
    state.contacts.forEach((c) => {
      if (isValidLatLon(c.lat, c.lon)) {
        const isStudy = c.type === "etude";
        if (isStudy && !pinFilters.study) return;
        if (!isStudy && !pinFilters.revoir) return;
        addPin(c.lat, c.lon, isStudy ? "#D4942A" : "#3B82F6", `<strong>${escapeHtml(isStudy ? t("popupStudy") : t("popupRevoir"))} : ${escapeHtml(c.name)}</strong>${c.address ? `<br><small>${escapeHtml(c.address)}</small>` : ""}${c.note ? `<br><small>${escapeHtml(c.note)}</small>` : ""}`);
      }
    });
    if (fitPins) {
      const coords = [];
      pinsLayer.eachLayer((l) => { if (l.getLatLng) coords.push(l.getLatLng()); });
      if (coords.length === 1) map.setView(coords[0], 16);
      else if (coords.length > 1) map.fitBounds(coords, { padding: [30, 30], maxZoom: 16 });
    }
  }

  let gpsWatchId = null;
  let gpsWatchTimer = null;

  function createGoodNewsGpsIcon() {
    return L.divIcon({
      className: "gn-user-gps-icon",
      html: `
        <div class="gn-gps-wrap" aria-hidden="true">
          <span class="gn-gps-halo"></span>
          <span class="gn-gps-core">
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="4.5" r="2"/>
              <path d="M9 21l1.8-6.2L9.5 12V8.8l3.6-1 2.9 2.7 2 .8"/>
              <path d="M9.5 9.2L7 11.8l-.5 2.4"/>
              <path d="M12.6 14.8L15.5 21"/>
            </svg>
          </span>
        </div>`,
      iconSize: [38, 38],
      iconAnchor: [19, 19],
      popupAnchor: [0, -18]
    });
  }

  function createGoodNewsDestIcon() {
    return L.divIcon({
      className: "gn-dest-pin-icon",
      html: `
        <svg class="gn-dest-pin-svg" width="34" height="42" viewBox="0 0 34 42" aria-hidden="true">
          <path d="M17 2C9.27 2 3 8.27 3 16c0 10.2 14 23.5 14 23.5S31 26.2 31 16c0-7.73-6.27-14-14-14z" fill="#1B5E43" stroke="#FFFFFF" stroke-width="2.4"/>
          <circle cx="17" cy="15.5" r="5.5" fill="#E0A43B" stroke="#FFFFFF" stroke-width="1.5"/>
        </svg>`,
      iconSize: [34, 42],
      iconAnchor: [17, 40],
      popupAnchor: [0, -36]
    });
  }

  function updateUserGpsMarker(coords, recenter = true, openBubble = false) {
    initMap(false);
    if (!map || typeof L === "undefined") return;
    const { latitude, longitude, accuracy } = coords;
    if (recenter) map.setView([latitude, longitude], Math.max(map.getZoom() || 17, 17));
    if (userGpsMarker) userGpsMarker.remove();
    if (accuracyCircle) accuracyCircle.remove();
    accuracyCircle = L.circle([latitude, longitude], {
      radius: Math.max(5, accuracy || 12),
      color: "#E0A43B",
      fillColor: "#E0A43B",
      fillOpacity: 0.14,
      weight: 1.5
    }).addTo(map);
    userGpsMarker = L.marker([latitude, longitude], { icon: createGoodNewsGpsIcon() }).addTo(map).bindPopup(
      `<strong>${escapeHtml(t("youAreHere"))}</strong><br><small>${escapeHtml(t("accuracyLabel"))} : ~${Math.round(accuracy || 0)} m</small>`
    );
    if (openBubble) userGpsMarker.openPopup();
  }

  document.getElementById("btnLocateMe").addEventListener("click", () => {
    const gpsBtn = document.getElementById("btnLocateMe");
    if (!navigator.geolocation) return showToast(t("toastGpsUnsupported"));
    if (navigator.vibrate) navigator.vibrate(12);
    gpsBtn?.classList.add("gps-searching");
    showToast(t("toastGpsSearching"));

    let gotInitialFix = false;

    // Étape 1 : Position instantanée (< 1 s) via cache récent / Wi-Fi / antennes
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        gotInitialFix = true;
        gpsBtn?.classList.remove("gps-searching");
        updateUserGpsMarker(pos.coords, true, true);
      },
      () => {
        // Étape 2 (fallback si aucun cache récent) : requête haute précision directe
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            gotInitialFix = true;
            gpsBtn?.classList.remove("gps-searching");
            updateUserGpsMarker(pos.coords, true, true);
          },
          () => {
            gpsBtn?.classList.remove("gps-searching");
            showToast(t("toastGpsDenied"));
          },
          { enableHighAccuracy: true, timeout: 12000, maximumAge: 5000 }
        );
      },
      { enableHighAccuracy: false, timeout: 2200, maximumAge: 45000 }
    );

    // Étape 3 : Affinage satellite haute précision en arrière-plan pendant 18 secondes
    if (gpsWatchId !== null) navigator.geolocation.clearWatch(gpsWatchId);
    clearTimeout(gpsWatchTimer);
    gpsWatchId = navigator.geolocation.watchPosition(
      (pos) => {
        gpsBtn?.classList.remove("gps-searching");
        updateUserGpsMarker(pos.coords, !gotInitialFix, !gotInitialFix);
        gotInitialFix = true;
      },
      () => {},
      { enableHighAccuracy: true, maximumAge: 3000, timeout: 12000 }
    );
    gpsWatchTimer = setTimeout(() => {
      if (gpsWatchId !== null) {
        navigator.geolocation.clearWatch(gpsWatchId);
        gpsWatchId = null;
      }
      gpsBtn?.classList.remove("gps-searching");
    }, 18000);
  });

  document.getElementById("formMapSearch").addEventListener("submit", async (e) => {
    e.preventDefault();
    const q = document.getElementById("mapSearchInput").value.trim();
    if (!q) return;
    showToast(t("toastSearching"));
    const hit = await geocodeAddress(q);
    if (!hit || !isValidLatLon(hit.lat, hit.lon)) return showToast(t("toastPlaceNotFound"));
    initMap(false); map.setView([hit.lat, hit.lon], 17);
    if (searchDestMarker) searchDestMarker.remove();
    const gmUrl = `https://www.google.com/maps/search/?api=1&query=${hit.lat},${hit.lon}`;
    lastSearchHit = hit;
    searchDestMarker = L.marker([hit.lat, hit.lon], { icon: createGoodNewsDestIcon() }).addTo(map).bindPopup(`<strong>${escapeHtml(hit.label)}</strong><br><a class="gm-link" href="${gmUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("goToGMaps"))}</a>`).openPopup();
  });

  let territoryMode = "map";
  let snapDoorsSheet = null;

  function syncTerrMapViewportLock() {
    const terrPane = document.getElementById("tab-territories");
    const isTerrActive = Boolean(terrPane?.classList.contains("active"));
    document.documentElement.classList.toggle("terr-map-lock", isTerrActive);
    document.body.classList.toggle("terr-map-lock", isTerrActive);
  }

  function switchTerritoryMode(mode) {
    territoryMode = mode === "plan" ? "plan" : "map";
    const isMap = territoryMode === "map";
    const terrPane = document.getElementById("tab-territories");
    if (terrPane) terrPane.setAttribute("data-terr-mode", territoryMode);
    const btnMap = document.getElementById("btnModeMap"), btnPlan = document.getElementById("btnModePlan");
    const panelMap = document.getElementById("territoryPanelMap"), panelPlan = document.getElementById("territoryPanelPlan");
    const snapLowBtn = document.getElementById("btnSheetSnapLow");
    if (snapLowBtn) {
      const i18nKey = isMap ? "territoryModeMap" : "defaultPlanName";
      snapLowBtn.dataset.i18n = i18nKey;
      snapLowBtn.textContent = t(i18nKey);
    }
    if (btnMap) { btnMap.classList.toggle("active", isMap); btnMap.setAttribute("aria-selected", String(isMap)); }
    if (btnPlan) { btnPlan.classList.toggle("active", !isMap); btnPlan.setAttribute("aria-selected", String(!isMap)); }
    if (panelMap) panelMap.hidden = !isMap;
    if (panelPlan) panelPlan.hidden = isMap;
    syncTerrMapViewportLock();
    syncTerritoryActionButtons();
    if (typeof snapDoorsSheet === "function") requestAnimationFrame(() => snapDoorsSheet("low", false));
    if (isMap) {
      setTimeout(() => {
        initMap(doorFilter === "all");
        if (map) {
          map.invalidateSize();
          renderTerritoryCenterBadge();
          if (doorFilter !== "all") focusTerritoryOnMap(doorFilter, false, false);
        }
      }, 130);
    } else {
      requestAnimationFrame(() => {
        renderPlans();
        requestAnimationFrame(() => {
          if (applyPlanGpuTransform) applyPlanGpuTransform(false);
        });
      });
    }
  }
  document.getElementById("btnModeMap")?.addEventListener("click", () => switchTerritoryMode("map"));
  document.getElementById("btnModePlan")?.addEventListener("click", () => switchTerritoryMode("plan"));

  function switchTab(tabName) {
    document.querySelectorAll(".tab-pane").forEach((p) => p.classList.toggle("active", p.id === "tab-" + tabName));
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabName));
    if (tabName === "territories") switchTerritoryMode(territoryMode);
    else syncTerrMapViewportLock();
  }

  // CONTRÔLEUR TACTILE DU TIROIR COULISSANT DELIVEROO (CALIBRÉ AU PIXEL SANS COUPURE EN CARTE & PLAN)
  ;(() => {
    const sheet = document.getElementById("doorsBottomSheet");
    const topFixed = document.getElementById("doorsSheetTopFixed");
    const handle = document.getElementById("doorsSheetHandle");
    const legend = document.getElementById("terrMapLegend");
    const thumb = document.getElementById("terrMapPlanThumb");
    const mgr = document.getElementById("planManagerPanel");
    const planInner = document.getElementById("planCanvasInner");
    if (!sheet || !handle || !topFixed) return;

    let currentSnap = "low";
    let dragging = false;
    let startY = 0;
    let startOffset = 0;
    let liveOffset = 0;

    function isMobileSheetMode() {
      return window.innerWidth < 768;
    }

    function measurePeekHeight() {
      const measured = Math.ceil(topFixed.getBoundingClientRect().height || topFixed.offsetHeight || 160);
      return Math.max(154, measured + 14);
    }

    function computeOffsets() {
      const h = sheet.offsetHeight || Math.round(window.innerHeight * 0.74);
      const peekH = measurePeekHeight();
      return {
        peekH,
        high: 0,
        mid: Math.round(h * 0.44),
        low: Math.max(0, h - peekH)
      };
    }

    function applySnap(level, vibrate = false) {
      currentSnap = ["low", "mid", "high"].includes(level) ? level : "low";
      sheet.dataset.snap = currentSnap;
      sheet.querySelectorAll("[data-sheet-snap]").forEach((b) => {
        b.classList.toggle("active", b.dataset.sheetSnap === currentSnap);
      });
      if (!isMobileSheetMode()) {
        sheet.style.transform = "";
        if (legend) { legend.style.bottom = ""; legend.classList.remove("sheet-raised"); }
        if (thumb) { thumb.style.bottom = ""; thumb.classList.remove("sheet-raised"); }
        if (mgr) mgr.style.bottom = "";
        return;
      }
      const offsets = computeOffsets();
      liveOffset = offsets[currentSnap];
      sheet.classList.remove("is-dragging");
      sheet.style.transform = `translateY(${liveOffset}px)`;

      // Positionne dynamiquement les pilules, la vignette plan et le panneau gestionnaire juste au-dessus du tiroir !
      if (legend) {
        legend.style.bottom = `${offsets.peekH + 8}px`;
        legend.classList.toggle("sheet-raised", currentSnap !== "low");
      }
      if (thumb) {
        thumb.style.bottom = `${offsets.peekH + 46}px`;
        thumb.classList.toggle("sheet-raised", currentSnap !== "low");
      }
      if (mgr) {
        mgr.style.bottom = `${offsets.peekH + 10}px`;
      }

      if (vibrate && navigator.vibrate) navigator.vibrate(10);
    }

    snapDoorsSheet = applySnap;

    topFixed.addEventListener("pointerdown", (e) => {
      if (!isMobileSheetMode()) return;
      if (e.target.closest("select, button, input, a, label")) return;
      dragging = true;
      startY = e.clientY;
      const offsets = computeOffsets();
      startOffset = offsets[currentSnap] ?? offsets.low;
      liveOffset = startOffset;
      sheet.classList.add("is-dragging");
      try { topFixed.setPointerCapture(e.pointerId); } catch {}
    });

    topFixed.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const offsets = computeOffsets();
      const delta = e.clientY - startY;
      liveOffset = Math.min(offsets.low, Math.max(0, startOffset + delta));
      sheet.style.transform = `translateY(${liveOffset}px)`;
    });

    const finishDrag = () => {
      if (!dragging) return;
      dragging = false;
      const offsets = computeOffsets();
      const candidates = [
        { k: "high", val: offsets.high },
        { k: "mid", val: offsets.mid },
        { k: "low", val: offsets.low }
      ];
      const nearest = candidates
        .map((c) => ({ k: c.k, d: Math.abs(liveOffset - c.val) }))
        .sort((a, b) => a.d - b.d)[0];
      applySnap(nearest ? nearest.k : "low", true);
    };

    topFixed.addEventListener("pointerup", finishDrag);
    topFixed.addEventListener("pointercancel", finishDrag);

    sheet.querySelectorAll("[data-sheet-snap]").forEach((btn) => {
      btn.addEventListener("click", () => applySnap(btn.dataset.sheetSnap, true));
    });

    sheet.querySelectorAll("[data-door-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (isMobileSheetMode() && currentSnap === "low") applySnap("mid", false);
      });
    });

    window.addEventListener("resize", () => {
      applySnap(currentSnap, false);
      if (territoryMode === "map" && map) setTimeout(() => map.invalidateSize(), 120);
      else if (territoryMode === "plan") requestAnimationFrame(() => renderPlans());
    });
  })();
  document.querySelectorAll(".nav-btn").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)));
  document.getElementById("cardNextOutings")?.addEventListener("click", () => switchTab("agenda"));
  document.getElementById("btnToggleLogAll")?.addEventListener("click", () => { showAllLogs = !showAllLogs; renderHome(); });

  document.getElementById("btnTheme")?.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState(); applyTheme();
  });
  document.getElementById("langSelect")?.addEventListener("change", (e) => loadLocale(e.target.value, true));
  document.getElementById("monthSelect")?.addEventListener("change", (e) => {
    state.activeMonth = e.target.value;
    saveState(); renderHome();
  });

  function renderAll() {
    renderAvatar();
    renderHome();
    renderTimer();
    renderAgenda();
    renderContacts();
    renderPlans();
    renderDoors();
    renderNextVisitWidget();
  }

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).then((reg) => {
      reg.update().catch(() => {});
      const showUpdate = () => {
        if (document.getElementById("pwaUpdateBanner")) return;
        const bar = document.createElement("div");
        bar.id = "pwaUpdateBanner";
        bar.style.cssText = "position:fixed;bottom:76px;left:50%;transform:translateX(-50%);z-index:9999;background:#101613;border:1px solid #E0A43B;color:#fff;padding:10px 14px;border-radius:10px;display:flex;align-items:center;gap:10px;font-size:0.86rem;";
        bar.innerHTML = `<span>${escapeHtml(t("updateBannerMsg") !== "updateBannerMsg" ? t("updateBannerMsg") : "Nouvelle version disponible")}</span><button type="button" style="background:#1B5E43;color:#fff;border:none;border-radius:8px;padding:6px 12px;font-weight:700;cursor:pointer;">${escapeHtml(t("updateBannerBtn") !== "updateBannerBtn" ? t("updateBannerBtn") : "Actualiser")}</button>`;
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
  }

  ;(async () => {
    const agDateEl = document.getElementById("agDate");
    if (agDateEl) agDateEl.value = localDateIso();
    populateLangSelectors(); applyTheme(); applyI18n(); renderAll(); startTick();
    await loadLangIndex();
    const hasSavedState = Boolean(localStorage.getItem(STORAGE_KEY));
    const targetLang = hasSavedState ? (state.lang || "fr") : detectInitialLang();
    await loadLocale(targetLang, false);

    // Exécution des raccourcis d'appui long sur l'icône PWA (?action=timer | visit | report)
    try {
      const params = new URLSearchParams(location.search);
      const action = params.get("action");
      if (action && state.hasCompletedSetup) {
        if (action === "timer") {
          switchTab("home");
          if (!state.timer.running) {
            state.timer.running = true;
            state.timer.startedAt = Date.now();
            saveState(); renderTimer(); startTick();
          }
        } else if (action === "visit") {
          switchTab("notes");
          const f = document.getElementById("formContact");
          if (f) { f.reset(); delete f.dataset.editId; }
          openModal("modalContact");
        } else if (action === "report") {
          switchTab("home");
          openMonthlyReportModal();
        }
        params.delete("action");
        const cleanQuery = params.toString();
        history.replaceState(null, "", location.pathname + (cleanQuery ? "?" + cleanQuery : "") + location.hash);
      }
    } catch {}
  })();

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
  }

  function showOnboardingStep(step) {
    obStep = Math.min(3, Math.max(1, step));
    [1, 2, 3].forEach((n) => { const el = document.getElementById("obStep" + n); if (el) el.hidden = n !== obStep; });
    document.querySelectorAll(".ob-dot").forEach((d) => d.classList.toggle("active", Number(d.dataset.obStep) <= obStep));
  }

  function openOnboarding(force = false) {
    const overlay = document.getElementById("onboardingOverlay");
    if (!overlay) return;
    if (!force && state.hasCompletedSetup) { overlay.hidden = true; return; }
    syncOnboardingSelectors(); showOnboardingStep(1); overlay.hidden = false;
  }

  const obLangEl = document.getElementById("obLangSelect"), obNext1El = document.getElementById("obNext1");
  let obLocalePromise = Promise.resolve(true);

  async function applyOnboardingLang(code, notify = true) {
    const langCode = hasLangCode(code) ? code : "fr";
    const ok = await loadLocale(langCode, notify);
    applyI18n();
    syncOnboardingSelectors();
    if (!ok) showToast(t("toastLangFallback"));
    return ok;
  }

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
    const parts = [`<div class="spotlight-hero"><strong>${escapeHtml(t("spotlightGoal"))}</strong><div>${escapeHtml(fmtHM(grandTotalMin))}${goalMin > 0 ? " / " + escapeHtml(fmtHM(goalMin)) : ""}</div></div>`];
    if (upcoming.length) parts.push(`<div class="spotlight-item"><strong>${escapeHtml(t("spotlightAgenda"))}</strong>` + upcoming.map((a) => `<div>• ${escapeHtml(a.date || "")}${a.time ? " " + escapeHtml(a.time) : ""} — ${escapeHtml(a.title || "")}</div>`).join("") + `</div>`);
    if (pending.length) parts.push(`<div class="spotlight-item"><strong>${escapeHtml(t("spotlightRevoir"))}</strong>` + pending.map((c) => `<div>• ${escapeHtml(c.name || "")}${c.address ? " (" + escapeHtml(c.address) + ")" : ""}</div>`).join("") + `</div>`);
    if (!upcoming.length && !pending.length) parts.push(`<p class="empty-msg">${escapeHtml(t("spotlightEmpty"))}</p>`);
    body.innerHTML = parts.join(""); openModal("modalSpotlight");
  }

  document.getElementById("btnBell")?.addEventListener("click", openSpotlightModal);
  setTimeout(() => openOnboarding(false), 120);

    const SPOT_STEPS = [
    { sel: ".cockpit", titleKey: "spot1Title", descKey: "spot1Desc" },
    { sel: ".stats-grid", titleKey: "spot2Title", descKey: "spot2Desc" },
    { sel: "#btnOpenAddHours, #btnOpenReport", titleKey: "spot3Title", descKey: "spot3Desc" },
    { sel: ".bottom-nav", titleKey: "spot4Title", descKey: "spot4Desc" },
    { sel: "#btnSettings", titleKey: "spot5Title", descKey: "spot5Desc" }
  ];
  let spotIdx = 0;

  function getSpotTargetRect(selector) {
    const els = [...document.querySelectorAll(selector)].filter((e) => e.offsetParent !== null || getComputedStyle(e).position === "fixed");
    if (!els.length) return null;
    const rects = els.map((e) => e.getBoundingClientRect());
    const top = Math.min(...rects.map((r) => r.top));
    const left = Math.min(...rects.map((r) => r.left));
    const right = Math.max(...rects.map((r) => r.right));
    const bottom = Math.max(...rects.map((r) => r.bottom));
    return { top, left, right, bottom, width: right - left, height: bottom - top, firstEl: els[0] };
  }

  function positionSpotElements(instant = false) {
    const overlay = document.getElementById("spotOverlay"), ring = document.getElementById("spotRing"), card = document.getElementById("spotCard");
    if (!overlay || overlay.hidden || !ring || !card) return;
    const step = SPOT_STEPS[spotIdx];
    const r = step ? getSpotTargetRect(step.sel) : null;
    if (!r) return;

    if (instant) {
      ring.style.transition = "none";
      card.style.transition = "none";
    }

    const pad = 6;
    ring.style.top = (r.top - pad) + "px";
    ring.style.left = (r.left - pad) + "px";
    ring.style.width = (r.width + pad * 2) + "px";
    ring.style.height = (r.height + pad * 2) + "px";

    const cardH = card.offsetHeight || 165, cardW = card.offsetWidth || 320;
    const spaceBelow = window.innerHeight - r.bottom;
    let top = spaceBelow > cardH + 20 ? r.bottom + 14 : r.top - cardH - 14;
    top = Math.max(14, Math.min(window.innerHeight - cardH - 14, top));
    const left = Math.max(14, Math.min(window.innerWidth - cardW - 14, r.left + r.width / 2 - cardW / 2));
    card.style.top = top + "px";
    card.style.left = left + "px";

    if (instant) {
      void ring.offsetWidth;
      ring.style.transition = "";
      card.style.transition = "";
    }
  }

  function renderSpotStep(isFirst = false) {
    const overlay = document.getElementById("spotOverlay");
    const step = SPOT_STEPS[spotIdx];
    const target = step ? getSpotTargetRect(step.sel) : null;
    if (!overlay || !target) { closeSpotlight(); return; }

    overlay.hidden = false;
    document.getElementById("spotStep").textContent = `${spotIdx + 1} / ${SPOT_STEPS.length}`;
    document.getElementById("spotTitle").textContent = t(step.titleKey);

    let descText = t(step.descKey);
    if (step.descKey === "spot4Desc") {
      descText = descText.replace(/«\s*À revoir\s*»|"À revoir"|À revoir/gi, `« ${t("navVisitsStudies")} »`);
    }
    document.getElementById("spotDesc").textContent = descText;
    document.getElementById("spotNext").textContent = spotIdx === SPOT_STEPS.length - 1 ? t("spotFinish") : t("spotNext");

    const pos = getComputedStyle(target.firstEl).position;
    if (pos !== "fixed" && pos !== "sticky") {
      target.firstEl.scrollIntoView({ behavior: "instant", block: "center" });
    }

    requestAnimationFrame(() => {
      positionSpotElements(isFirst);
      requestAnimationFrame(() => positionSpotElements(false));
    });
  }

  function startSpotlight() {
    document.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.remove("open"));
    document.querySelector('.nav-btn[data-tab="home"]')?.click();
    spotIdx = 0;
    renderSpotStep(true);
  }
  function closeSpotlight() { document.getElementById("spotOverlay").hidden = true; localStorage.setItem("goodnews_tutorial_done", "1"); }
  document.getElementById("spotSkip")?.addEventListener("click", closeSpotlight);
  document.getElementById("spotNext")?.addEventListener("click", () => { if (spotIdx < SPOT_STEPS.length - 1) { spotIdx++; renderSpotStep(false); } else closeSpotlight(); });
  document.getElementById("btnStartTutorial")?.addEventListener("click", startSpotlight);
  window.addEventListener("resize", () => positionSpotElements(true));


  function quickAddMinutes(minsToAdd) {
    const hInput = document.getElementById("addH"), mInput = document.getElementById("addM");
    if (!hInput || !mInput) return;
    const total = Math.min(100 * 60 + 59, Math.max(0, (parseInt(hInput.value || 0, 10) * 60) + parseInt(mInput.value || 0, 10) + (parseInt(minsToAdd, 10) || 0)));
    hInput.value = String(Math.floor(total / 60));
    mInput.value = String(total % 60);
  }
  document.querySelectorAll("[data-quick-min]").forEach((btn) => {
    btn.addEventListener("click", () => quickAddMinutes(btn.dataset.quickMin));
  });

  ;(() => {
    var gnInstallPromptEvt = null;
    const INSTALL_DISMISSED_KEY = "goodnews_install_dismissed";

    function isStandaloneApp() {
      return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
    }

    function trInstall(key, fallback) {
      if (typeof t === "function") {
        const val = t(key);
        if (val && val !== key) return val;
      }
      return fallback;
    }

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
      bar.style.cssText = "position:fixed;bottom:76px;left:50%;transform:translateX(-50%);z-index:9998;max-width:92vw;background:#101613;color:#F2F5F3;border:1px solid rgba(224,164,59,0.45);padding:10px 14px;border-radius:12px;display:flex;align-items:center;gap:10px;font-size:0.86rem;";

      const msg = mode === "prompt"
        ? trInstall("installBannerPrompt", "Installer GoodNews sur l'écran d'accueil")
        : trInstall("installBannerIos", "Sur iPhone/Safari : Partager → Sur l'écran d'accueil");
      const ctaLabel = trInstall("installBannerCta", "Installer");

      bar.innerHTML = `
        <span>${escapeHtml(msg)}</span>
        ${mode === "prompt" ? `<button type="button" id="btnPwaInstall" style="background:#E0A43B;color:#000000;border:none;border-radius:8px;padding:6px 11px;font-weight:700;cursor:pointer;">${escapeHtml(ctaLabel)}</button>` : ""}
        <button type="button" id="btnPwaDismiss" aria-label="Fermer" style="background:transparent;color:#8FA398;border:none;font-size:1rem;cursor:pointer;padding:2px 6px;">✕</button>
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
    }

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      gnInstallPromptEvt = e;
      showInstallBanner("prompt");
    });

    window.addEventListener("appinstalled", () => {
  gnInstallPromptEvt = null;
  document.getElementById("pwaInstallBanner")?.remove();
  try { localStorage.setItem("goodnews_pwa_installed", "1"); } catch (_) {}
});



    const isIosSafari = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream && !/Instagram|FBAN|FBAV|CriOS|FxiOS/i.test(navigator.userAgent);

    if (isIosSafari && !isStandaloneApp()) {
      setTimeout(() => showInstallBanner("ios"), 1200);
    }
  })();

})();
(function trackAnonymousPwaUsage() {
  try {
    // Exclut le téléphone du créateur si le Mode Créateur est activé (5 touches dans Paramètres)
    if (localStorage.getItem("gn_dev") === "1") return;

    // Exclut les robots d'indexation (Googlebot, Bingbot, Lighthouse, etc.) et navigateurs automatisés
    const ua = navigator.userAgent || "";
    const isBot =
      navigator.webdriver === true ||
      /bot|crawl|spider|slurp|googleother|inspectiontool|lighthouse|headlesschrome|ptst|facebookexternalhit|whatsapp|twitterbot/i.test(ua);
    if (isBot) return;

    // Compte uniquement une vraie PWA installée en mode standalone (sans se faire piéger par ?mode=pwa visité par un crawler)
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;

    window.addEventListener("appinstalled", () => {
      if (navigator.onLine) {
        fetch("/pwa-installed", { method: "HEAD", cache: "no-store" }).catch(() => {});
      }
    });

    if (isStandalone && navigator.onLine) {
      const nowD = new Date();
      const today = `${nowD.getFullYear()}-${String(nowD.getMonth() + 1).padStart(2, "0")}-${String(nowD.getDate()).padStart(2, "0")}`;
      if (localStorage.getItem("goodnews_pwa_ping_v2") !== today) {
        localStorage.setItem("goodnews_pwa_ping_v2", today);
        fetch("/pwa-active", { method: "HEAD", cache: "no-store" }).catch(() => {});
      }
    }
  } catch (_) {}
})();

(function detectInAppBrowserForPwa() {
  try {
    const ua = navigator.userAgent || navigator.vendor || "";
    // Détecte le navigateur interne d'Instagram (ainsi que Facebook / TikTok)
    const isInApp = /Instagram|FBAN|FBAV|BytedanceWebview|Musical\.ly/i.test(ua);
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;

    if (!isInApp || isStandalone) return;
    if (sessionStorage.getItem("gn_inapp_dismissed") === "1") return;

    const isAndroid = /Android/i.test(ua);
    const isFr = (document.documentElement.lang || navigator.language || "fr")
      .toLowerCase()
      .startsWith("fr");

    const titleText = isFr
      ? "Installer GoodNews sur ton écran"
      : "Install GoodNews on your phone";

    const descText = isFr
      ? "Le navigateur intégré d'Instagram bloque l'installation directe. Touche <strong>⋯</strong> en haut à droite puis <strong>« Ouvrir dans le navigateur externe »</strong>."
      : "Instagram's built-in browser blocks app installation. Tap <strong>⋯</strong> at the top right, then <strong>“Open in external browser”</strong>.";

    const openBtnText = isFr ? "Ouvrir dans le navigateur" : "Open in browser";
    const copyBtnText = isFr ? "Copier le lien" : "Copy link";
    const copiedText = isFr ? "Lien copié !" : "Link copied!";

    const bar = document.createElement("div");
    bar.id = "gnInAppBanner";
    bar.style.cssText = [
      "position:fixed",
      "left:12px",
      "right:12px",
      "top:calc(10px + env(safe-area-inset-top, 0px))",
      "z-index:9998",
      "background:var(--card, #101613)",
      "color:var(--text, #F2F5F3)",
      "border:1.5px solid var(--gold, #E0A43B)",
      "border-radius:14px",
      "padding:13px 14px",
      "box-shadow:0 12px 30px rgba(0,0,0,0.55)",
      "font-size:0.83rem",
      "line-height:1.4"
    ].join(";");

    // Sur Android, un lien intent:// permet souvent de sortir de la WebView vers le navigateur par défaut
    const cleanHostPath = (location.host + location.pathname).replace(/["'<>\s]/g, "");
    const safeIntentHref = (
      "intent://" +
      cleanHostPath +
      "#Intent;scheme=https;S.browser_fallback_url=" +
      encodeURIComponent(location.origin + location.pathname) +
      ";end"
    ).replace(/"/g, "%22");

    bar.innerHTML =
      '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">' +
        '<div style="min-width:0;flex:1;">' +
          '<div style="font-weight:800;color:var(--gold, #E0A43B);margin-bottom:4px;font-size:0.88rem;">' +
            titleText +
          "</div>" +
          '<div style="color:var(--text, #F2F5F3);opacity:0.92;">' +
            descText +
          "</div>" +
        "</div>" +
        '<button type="button" id="gnInAppClose" aria-label="Fermer" style="background:var(--card-soft, #18211D);border:1px solid var(--border, #232F29);color:var(--muted, #8FA398);width:28px;height:28px;border-radius:8px;font-size:1rem;line-height:1;cursor:pointer;flex-shrink:0;">✕</button>' +
      "</div>" +
      '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">' +
        (isAndroid
          ? '<a href="' +
            safeIntentHref +
            '" style="flex:1;text-align:center;text-decoration:none;background:var(--gold, #E0A43B);color:#16130B;font-weight:800;padding:8px 10px;border-radius:9px;font-size:0.8rem;">' +
            openBtnText +
            "</a>"
          : "") +
        '<button type="button" id="gnInAppCopy" style="flex:1;background:var(--card-soft, #18211D);color:var(--text, #F2F5F3);border:1px solid var(--border, #232F29);font-weight:700;padding:8px 10px;border-radius:9px;font-size:0.8rem;cursor:pointer;">' +
          copyBtnText +
        "</button>" +
      "</div>";

    const mount = () => {
      // Évite de superposer ta bannière iOS classique par-dessus dans Instagram sur iPhone
      document.getElementById("pwaInstallBanner")?.remove();
      document.body.appendChild(bar);

      document.getElementById("gnInAppClose")?.addEventListener("click", () => {
        try { sessionStorage.setItem("gn_inapp_dismissed", "1"); } catch (_) {}
        bar.remove();
      });

      document.getElementById("gnInAppCopy")?.addEventListener("click", (ev) => {
        const btn = ev.currentTarget;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText("https://good-news.dev").then(() => {
            btn.textContent = copiedText;
          }).catch(() => {});
        }
      });
    };

    if (document.body) {
      setTimeout(mount, 700);
    } else {
      window.addEventListener("DOMContentLoaded", () => setTimeout(mount, 700));
    }
  } catch (_) {}
})();

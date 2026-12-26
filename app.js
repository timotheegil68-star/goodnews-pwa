(() => {
  const STORAGE_KEY = "goodnews_v2_state";
  const PLANS_KEY = "goodnews_v2_plans";
  const AVATAR_KEY = "goodnews_v2_avatar";
  const LOCALE_CACHE_PREFIX = "goodnews_locale_";

  // Icônes SVG cohérentes avec index.html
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

  // Secours français intégré (fonctionne hors-ligne ou en file://)
  const FR_FALLBACK = {"_dir":"ltr","_locale":"fr-FR","hello":"Bonjour","themeTitle":"Thème","remindersTitle":"Rappels","settingsTitle":"Paramètres","langLabel":"Langue","monthLabel":"Mois","changePhotoTitle":"Changer la photo","timer":"Chronomètre","reset":"Reset","start":"Démarrer","pause":"Pause","stop":"Arrêter","timerNote":"Chronomètre","ministry":"Ministère","credits":"Crédits d'heures","studies":"Études","daysLeft":"jours restants","perWeek":"/ sem.","serviceYear":"Année de service","goalWord":"Objectif","creditsTapTitle":"Appuyer pour saisir","creditsPrompt":"Total des crédits d'heures (ex. 2 ou 1.5) :","creditsInLogHint":"Modifiez ou supprimez les crédits ajoutés dans le Journal d'activité.","addHours":"Ajouter des heures","sendReport":"Rapport mensuel","nextOutings":"Prochaines sorties & Activité","activityLog":"Journal d'activité & Corrections","seeAll":"Voir tout ›","seeLess":"Réduire","noEntries":"Aucune activité enregistrée ce mois-ci.","navAgenda":"Agenda","navNotes":"À revoir","navTerritories":"Territoires","status_aux_pioneer":"Pionnier auxiliaire","status_reg_pioneer":"Pionnier permanent","status_publisher":"Proclamateur","planOuting":"Planifier une sortie","date":"Date","time":"Heure","notePlace":"Lieu / Compagnon / Note","phAgTitle":"Ex. Rendez-vous prédication...","type":"Type","agTypePreaching":"Rendez-vous","agTypeStudy":"Étude","addressMap":"Adresse (pour la carte, optionnel)","phAgAddress":"Ex. 10 rue de la Paix","save":"Enregistrer","upcomingOutings":"Sorties prévues","noOutings":"Aucune sortie prévue.","defaultOutingTitle":"Rendez-vous","addContact":"Ajouter une personne à revoir / étude","name":"Nom / Prénom","phCtName":"Ex. Marc","category":"Catégorie","ctTypeRevoir":"À revoir","ctTypeEtude":"Étude","address":"Adresse","phCtAddress":"Ex. 12 rue des Fleurs","topic":"Sujet / Prochaine question","phCtNote":"Sujet abordé, créneau souhaité...","phCtSearch":"Rechercher un nom, une rue...","noContacts":"Aucune personne enregistrée.","defaultContactName":"Contact","territoryPlan":"Plan PDF / Photo du territoire","importPlan":"Importer PDF / Photo","planDisplayed":"Affiché","planTapEye":"Appuyer sur l'œil pour afficher","defaultPlanName":"Plan","doorTracker":"Suivi des portes / Immeubles","phDoorInput":"Ex. 14 Rue de la Paix","doorAbsent":"Absent","doorRevoir":"À revoir","doorFait":"Fait","doorCourrier":"Courrier","doorTelephone":"Téléphone","noDoors":"Aucune porte enregistrée.","interactiveMap":"Carte interactive","myPosition":"Ma position","phMapSearch":"Rechercher une rue, une ville...","go":"Aller","legendOuting":"Rendez-vous (Agenda)","legendRevoir":"À revoir","legendStudy":"Étude","mapLayerPlan":"Plan","mapLayerSat":"Satellite","mapLayerOsm":"OpenStreetMap","goToGMaps":"Y aller (Google Maps)","youAreHere":"Vous êtes ici","accuracyLabel":"Précision","locateOnMapTitle":"Placer / voir sur la carte","popupStudy":"Étude","popupRevoir":"À revoir","popupOuting":"Rendez-vous","hours":"Heures","minutes":"Minutes","noteOptional":"Note (optionnel)","phAddNote":"Ex. Porte-à-porte, présentoir...","monthlyReport":"Rapport mensuel","copy":"Copier","share":"Partager","settings":"Paramètres & Sauvegarde","firstName":"Prénom","statusLabel":"Statut","monthlyGoal":"Objectif mensuel (heures)","exportJson":"Export JSON","importJson":"Import JSON","shareBackup":"Envoyer vers le cloud / Partager","backupShareText":"Sauvegarde GoodNews (JSON)","removePhoto":"Supprimer la photo de profil","toastEntryDeleted":"Entrée supprimée","toastLessThanMin":"Moins d'une minute écoulée.","toastSavedFmt":"+{val} enregistré !","toastAddedFmt":"+{val} ajouté !","toastAddedMonthFmt":"+{val} ajouté ({month}) !","toastMinOneMinute":"Saisissez au moins 1 minute.","toastReportCopied":"Rapport copié !","toastCopyError":"Impossible de copier.","toastSettingsSaved":"Paramètres enregistrés","toastAvatarUpdated":"Photo de profil mise à jour !","toastAvatarError":"Image invalide ou illisible.","toastAvatarRemoved":"Photo supprimée","toastBackupRestored":"Sauvegarde restaurée !","toastBackupAvatarSkipped":"Photo ignorée (format invalide ou mémoire pleine).","toastShareBackupFallback":"Fichier téléchargé : envoyez-le vers votre cloud (Drive, OneDrive...).","toastInvalidJson":"Fichier JSON invalide.","toastOutingAdded":"Sortie ajoutée !","toastOutingPinned":"Rendez-vous placé sur la carte !","toastAddressNotFound":"Adresse non trouvée sur la carte.","toastContactSaved":"Personne enregistrée !","toastAddressPinned":"Adresse placée sur la carte !","toastStorageFull":"Mémoire pleine : supprimez un ancien plan.","toastPlanLoading":"Chargement du plan...","toastPlanDisplayed":"Plan affiché !","toastPlanError":"Erreur : fichier illisible.","toastPdfUnavailable":"Lecteur PDF indisponible","toastGpsUnsupported":"GPS non supporté.","toastGpsSearching":"Recherche GPS haute précision...","toastGpsDenied":"Position refusée ou indisponible.","toastSearching":"Recherche...","toastPlaceNotFound":"Lieu introuvable.","toastOsmFallback":"Fonds Google indisponibles : bascule sur OpenStreetMap.","toastLangLoadedFmt":"Langue : {name}","toastLangFallback":"Impossible de charger cette langue (mode hors-ligne ?).","toastInvalidCredits":"Valeur invalide.","territoryModeMap":"Carte","territoryModePlan":"Plan territoire","territoryAll":"Tous les territoires","territoryNamePh":"Nom / Numéro (ex. Territoire 4)","territoryFileHint":"Plan / Photo (optionnel) — vous pouvez aussi créer un territoire sans fichier.","territoryRenameTitle":"Renommer","territoryRenamePrompt":"Nouveau nom du territoire :","toastTerritorySaved":"Territoire enregistré !","toastTerritoryRenamed":"Territoire renommé !","confirmDeleteTerritory":"Supprimer ce territoire ?","status_spec_pioneer":"Pionnier spécial","onboardingTitle":"Bienvenue dans GoodNews","onboardingStep1Title":"Quelle est votre langue ?","onboardingStep2Title":"Quel est votre prénom ?","onboardingStep2Ph":"Votre prénom...","onboardingStep3Title":"Quel est votre statut et votre objectif ?","onboardingGoalHint":"Objectif mensuel (heures)","onboardingNext":"Suivant","onboardingBack":"Retour","onboardingFinish":"Commencer","onboardingRelaunch":"Relancer l'assistant d'accueil","spotlightTitle":"Rappels","spotlightEmpty":"Aucun rappel urgent pour le moment.","spotlightAgenda":"Rendez-vous à venir","spotlightRevoir":"À revoir en attente","spotlightGoal":"Progression de l'objectif","navHome":"Accueil","confirmResetTimer":"Réinitialiser le chronomètre à 00:00 ?","privacyNote":"Toutes vos données restent uniquement sur cet appareil. Pensez à faire un Export JSON régulièrement.","backupReminder":"Astuce : pensez à sauvegarder vos données régulièrement (Paramètres → Export JSON).","spotReplayBtn":"Revoir le tutoriel Spotlight","spotSkip":"Passer","spotNext":"Suivant →","spotFinish":"Terminer ✓","spot1Title":"Chronomètre & Objectif","spot1Desc":"Lancez, mettez en pause et enregistrez vos heures de ministère en un clic.","spot2Title":"Compteurs rapides","spot2Desc":"Suivez vos crédits d'heures et ajustez votre nombre d'études bibliques.","spot3Title":"Ajout & Rapport","spot3Desc":"Ajoutez des heures manuellement ou partagez votre rapport mensuel sur WhatsApp.","spot4Title":"Navigation","spot4Desc":"Passez facilement de l'Accueil à l'Agenda, aux « À revoir » et aux Territoires.","spot5Title":"Paramètres & Sauvegarde","spot5Desc":"Changez de langue, d'objectif ou exportez vos données en JSON."};

  const DEFAULT_LANG_INDEX = [
    {"code":"fr","label":"Français","name":"Français","dir":"ltr"},
    {"code":"en","label":"English","name":"English","dir":"ltr"},
    {"code":"es","label":"Español","name":"Español","dir":"ltr"},
    {"code":"it","label":"Italiano","name":"Italiano","dir":"ltr"},
    {"code":"de","label":"Deutsch","name":"Deutsch","dir":"ltr"},
    {"code":"pt","label":"Português","name":"Português","dir":"ltr"},
    {"code":"nl","label":"Nederlands","name":"Nederlands","dir":"ltr"},
    {"code":"pl","label":"Polski","name":"Polski","dir":"ltr"},
    {"code":"ro","label":"Română","name":"Română","dir":"ltr"},
    {"code":"sq","label":"Shqip","name":"Shqip","dir":"ltr"},
    {"code":"rom","label":"Romani","name":"Romani","dir":"ltr"},
    {"code":"ru","label":"Русский","name":"Русский","dir":"ltr"},
    {"code":"uk","label":"Українська","name":"Українська","dir":"ltr"},
    {"code":"tr","label":"Türkçe","name":"Türkçe","dir":"ltr"},
    {"code":"ar","label":"العربية","name":"العربية","dir":"rtl"},
    {"code":"hi","label":"हिन्दी","name":"हिन्दी","dir":"ltr"},
    {"code":"zh","label":"中文 (简体)","name":"中文 (简体)","dir":"ltr"},
    {"code":"ja","label":"日本語","name":"日本語","dir":"ltr"},
    {"code":"ko","label":"한국어","name":"한국어","dir":"ltr"},
    {"code":"sw","label":"Kiswahili","name":"Kiswahili","dir":"ltr"},
    {"code":"tl","label":"Tagalog","name":"Tagalog","dir":"ltr"},
    {"code":"vi","label":"Tiếng Việt","name":"Tiếng Việt","dir":"ltr"},
    {"code":"he","label":"עברית","name":"עברית","dir":"rtl"},
    {"code":"el","label":"Ελληνικά","name":"Ελληνικά","dir":"ltr"}
  ];

  // Traductions intégrées pour l'assistant d'accueil, Spotlight, Pionnier spécial et Courrier/Téléphone
  const EXTRA_I18N = {
    en: { status_spec_pioneer: "Special pioneer", doorCourrier: "Letter", doorTelephone: "Phone", onboardingTitle: "Welcome to GoodNews", onboardingStep1Title: "What is your language?", onboardingStep2Title: "What is your first name?", onboardingStep2Ph: "e.g. Timothy", onboardingStep3Title: "What is your status and goal?", onboardingGoalHint: "Monthly goal (hours)", onboardingNext: "Next", onboardingBack: "Back", onboardingFinish: "Get started", onboardingRelaunch: "Relaunch setup assistant", spotlightTitle: "Spotlight Reminders", spotlightEmpty: "No urgent reminders right now.", spotlightAgenda: "Upcoming outings", spotlightRevoir: "Pending return visits", spotlightGoal: "Goal progress" },
    es: { status_spec_pioneer: "Precursor especial", doorCourrier: "Carta", doorTelephone: "Teléfono", onboardingTitle: "Bienvenido a GoodNews", onboardingStep1Title: "¿Cuál es tu idioma?", onboardingStep2Title: "¿Cuál es tu nombre?", onboardingStep2Ph: "Ej. Timoteo", onboardingStep3Title: "¿Cuál es tu estatus y meta?", onboardingGoalHint: "Meta mensual (horas)", onboardingNext: "Siguiente", onboardingBack: "Atrás", onboardingFinish: "Empezar", onboardingRelaunch: "Reiniciar asistente", spotlightTitle: "Recordatorios Spotlight", spotlightEmpty: "No hay recordatorios urgentes.", spotlightAgenda: "Próximas salidas", spotlightRevoir: "Revisitas pendientes", spotlightGoal: "Progreso de la meta" },
    tr: { status_spec_pioneer: "Özel öncü", doorCourrier: "Mektup", doorTelephone: "Telefon", onboardingTitle: "GoodNews'e Hoş Geldiniz", onboardingStep1Title: "Diliniz nedir?", onboardingStep2Title: "Adınız nedir?", onboardingStep2Ph: "Örn. Ahmet", onboardingStep3Title: "Durumunuz ve hedefiniz nedir?", onboardingGoalHint: "Aylık hedef (saat)", onboardingNext: "İleri", onboardingBack: "Geri", onboardingFinish: "Başla", onboardingRelaunch: "Kurulumu yeniden başlat", spotlightTitle: "Spotlight Hatırlatıcılar", spotlightEmpty: "Şu an acil hatırlatıcı yok.", spotlightAgenda: "Yaklaşan randevular", spotlightRevoir: "Bekleyen tekrar ziyaretler", spotlightGoal: "Hedef ilerlemesi" },
    it: { status_spec_pioneer: "Pioniere speciale", doorCourrier: "Lettera", doorTelephone: "Telefono", onboardingTitle: "Benvenuto in GoodNews", onboardingStep1Title: "Qual è la tua lingua?", onboardingStep2Title: "Qual è il tuo nome?", onboardingStep2Ph: "Es. Marco", onboardingStep3Title: "Qual è il tuo stato e obiettivo?", onboardingGoalHint: "Obiettivo mensile (ore)", onboardingNext: "Avanti", onboardingBack: "Indietro", onboardingFinish: "Inizia", onboardingRelaunch: "Riavvia configurazione", spotlightTitle: "Promemoria Spotlight", spotlightEmpty: "Nessun promemoria urgente.", spotlightAgenda: "Prossime uscite", spotlightRevoir: "Visite ulteriori in attesa", spotlightGoal: "Progresso obiettivo" },
    de: { status_spec_pioneer: "Sonderpionier", doorCourrier: "Brief", doorTelephone: "Telefon", onboardingTitle: "Willkommen bei GoodNews", onboardingStep1Title: "Welche Sprache sprichst du?", onboardingStep2Title: "Wie ist dein Vorname?", onboardingStep2Ph: "z. B. Lukas", onboardingStep3Title: "Was ist dein Status und Ziel?", onboardingGoalHint: "Monatsziel (Stunden)", onboardingNext: "Weiter", onboardingBack: "Zurück", onboardingFinish: "Starten", onboardingRelaunch: "Assistent neu starten", spotlightTitle: "Spotlight-Erinnerungen", spotlightEmpty: "Derzeit keine dringenden Erinnerungen.", spotlightAgenda: "Anstehende Termine", spotlightRevoir: "Offene Rückbesuche", spotlightGoal: "Zielfortschritt" },
    pt: { status_spec_pioneer: "Pioneiro especial", doorCourrier: "Carta", doorTelephone: "Telefone", onboardingTitle: "Bem-vindo ao GoodNews", onboardingStep1Title: "Qual é o seu idioma?", onboardingStep2Title: "Qual é o seu nome?", onboardingStep2Ph: "Ex. Tiago", onboardingStep3Title: "Qual é o seu status e alvo?", onboardingGoalHint: "Alvo mensal (horas)", onboardingNext: "Próximo", onboardingBack: "Voltar", onboardingFinish: "Começar", onboardingRelaunch: "Reiniciar assistente", spotlightTitle: "Lembretes Spotlight", spotlightEmpty: "Nenhum lembrete urgente.", spotlightAgenda: "Próximas saídas", spotlightRevoir: "Revisitas pendentes", spotlightGoal: "Progresso do alvo" },
    nl: { status_spec_pioneer: "Speciale pionier", doorCourrier: "Brief", doorTelephone: "Telefoon", onboardingTitle: "Welkom bij GoodNews", onboardingStep1Title: "Wat is je taal?", onboardingStep2Title: "Wat is je voornaam?", onboardingStep2Ph: "Bijv. Tim", onboardingStep3Title: "Wat is je status en doel?", onboardingGoalHint: "Maanddoel (uren)", onboardingNext: "Volgende", onboardingBack: "Terug", onboardingFinish: "Beginnen", onboardingRelaunch: "Assistent opnieuw starten", spotlightTitle: "Spotlight-herinneringen", spotlightEmpty: "Geen dringende herinneringen.", spotlightAgenda: "Komende afspraken", spotlightRevoir: "Openstaande nabezoeken", spotlightGoal: "Doelvoortgang" },
    pl: { status_spec_pioneer: "Pionier specjalny", doorCourrier: "List", doorTelephone: "Telefon", onboardingTitle: "Witamy w GoodNews", onboardingStep1Title: "Jaki jest Twój język?", onboardingStep2Title: "Jak masz na imię?", onboardingStep2Ph: "Np. Tomasz", onboardingStep3Title: "Jaki jest Twój status i cel?", onboardingGoalHint: "Cel miesięczny (godziny)", onboardingNext: "Dalej", onboardingBack: "Wstecz", onboardingFinish: "Rozpocznij", onboardingRelaunch: "Uruchom kreator ponownie", spotlightTitle: "Przypomnienia Spotlight", spotlightEmpty: "Brak pilnych przypomnień.", spotlightAgenda: "Nadchodzące wyjścia", spotlightRevoir: "Oczekujące odwiedziny", spotlightGoal: "Postęp celu" },
    ro: { status_spec_pioneer: "Pionier special", doorCourrier: "Scrisoare", doorTelephone: "Telefon", onboardingTitle: "Bun venit în GoodNews", onboardingStep1Title: "Care este limba ta?", onboardingStep2Title: "Care este prenumele tău?", onboardingStep2Ph: "Ex. Andrei", onboardingStep3Title: "Care este statutul și obiectivul tău?", onboardingGoalHint: "Obiectiv lunar (ore)", onboardingNext: "Următorul", onboardingBack: "Înapoi", onboardingFinish: "Începe", onboardingRelaunch: "Relansează asistentul", spotlightTitle: "Mementouri Spotlight", spotlightEmpty: "Niciun memento urgent.", spotlightAgenda: "Ieșiri viitoare", spotlightRevoir: "Vizite ulterioare", spotlightGoal: "Progres obiectiv" },
    sq: { status_spec_pioneer: "Pionier special", doorCourrier: "Letër", doorTelephone: "Telefon", onboardingTitle: "Mirë se vini në GoodNews", onboardingStep1Title: "Cila është gjuha juaj?", onboardingStep2Title: "Cili është emri juaj?", onboardingStep2Ph: "P.sh. Arben", onboardingStep3Title: "Cili është statusi dhe synimi juaj?", onboardingGoalHint: "Synimi mujor (orë)", onboardingNext: "Tjetër", onboardingBack: "Kthehu", onboardingFinish: "Fillo", onboardingRelaunch: "Rinis asistentin", spotlightTitle: "Kujtesa Spotlight", spotlightEmpty: "Asnjë kujtesë urgjente.", spotlightAgenda: "Takimet e ardhshme", spotlightRevoir: "Rivizita në pritje", spotlightGoal: "Progresi i synimit" },
    rom: { status_spec_pioneer: "Pioniero specialo", doorCourrier: "Lil", doorTelephone: "Telefono", onboardingTitle: "Mišto avilan ando GoodNews", onboardingStep1Title: "Savi si tiri čhib?", onboardingStep2Title: "Sar si tiro anav?", onboardingStep2Ph: "Ex. Marko", onboardingStep3Title: "Savo si tiro statuso thaj celo?", onboardingGoalHint: "Čhonengo celo (čhasura)", onboardingNext: "Angle", onboardingBack: "Palpale", onboardingFinish: "Šuruin", onboardingRelaunch: "Kerde pale o asistento", spotlightTitle: "Spotlight Ripenimata", spotlightEmpty: "Nane urgentne ripenimata.", spotlightAgenda: "Avutne dikhimata", spotlightRevoir: "Dikhimata kaj ačhen", spotlightGoal: "Progreso e celosko" },
    ru: { status_spec_pioneer: "Специальный пионер", doorCourrier: "Письмо", doorTelephone: "Телефон", onboardingTitle: "Добро пожаловать в GoodNews", onboardingStep1Title: "Выберите язык", onboardingStep2Title: "Как вас зовут?", onboardingStep2Ph: "Напр. Тимофей", onboardingStep3Title: "Ваш статус и цель?", onboardingGoalHint: "Цель на месяц (часы)", onboardingNext: "Далее", onboardingBack: "Назад", onboardingFinish: "Начать", onboardingRelaunch: "Перезапустить настройку", spotlightTitle: "Напоминания Spotlight", spotlightEmpty: "Срочных напоминаний нет.", spotlightAgenda: "Ближайшие встречи", spotlightRevoir: "Повторные посещения", spotlightGoal: "Прогресс цели" },
    uk: { status_spec_pioneer: "Спеціальний піонер", doorCourrier: "Лист", doorTelephone: "Телефон", onboardingTitle: "Ласкаво просимо до GoodNews", onboardingStep1Title: "Оберіть мову", onboardingStep2Title: "Як вас звати?", onboardingStep2Ph: "Напр. Тимофій", onboardingStep3Title: "Ваш статус і мета?", onboardingGoalHint: "Місячна мета (години)", onboardingNext: "Далі", onboardingBack: "Назад", onboardingFinish: "Почати", onboardingRelaunch: "Перезапустити налаштування", spotlightTitle: "Нагадування Spotlight", spotlightEmpty: "Термінових нагадувань немає.", spotlightAgenda: "Найближчі зустрічі", spotlightRevoir: "Повторні відвідини", spotlightGoal: "Прогрес мети" },
    ar: { status_spec_pioneer: "فاتح خاص", doorCourrier: "رسالة", doorTelephone: "هاتف", onboardingTitle: "مرحباً بك في GoodNews", onboardingStep1Title: "ما هي لغتك؟", onboardingStep2Title: "ما هو اسمك الأول؟", onboardingStep2Ph: "مثال: سامي", onboardingStep3Title: "ما هي حالتك وهدفك؟", onboardingGoalHint: "الهدف الشهري (ساعات)", onboardingNext: "التالي", onboardingBack: "رجوع", onboardingFinish: "ابدأ", onboardingRelaunch: "إعادة تشغيل المساعد", spotlightTitle: "تذكيرات Spotlight", spotlightEmpty: "لا توجد تذكيرات عاجلة حالياً.", spotlightAgenda: "المواعيد القادمة", spotlightRevoir: "زيارات مكررة معلقة", spotlightGoal: "تقدم الهدف" },
    hi: { status_spec_pioneer: "विशेष पायनियर", doorCourrier: "पत्र", doorTelephone: "फ़ोन", onboardingTitle: "GoodNews में आपका स्वागत है", onboardingStep1Title: "आपकी भाषा क्या है?", onboardingStep2Title: "आपका पहला नाम क्या है?", onboardingStep2Ph: "उदा. अमित", onboardingStep3Title: "आपकी स्थिति और लक्ष्य क्या है?", onboardingGoalHint: "मासिक लक्ष्य (घंटे)", onboardingNext: "आगे", onboardingBack: "पीछे", onboardingFinish: "शुरू करें", onboardingRelaunch: "सेटअप फिर से चलाएं", spotlightTitle: "Spotlight रिमाइंडर", spotlightEmpty: "अभी कोई ज़रूरी रिमाइंडर नहीं है।", spotlightAgenda: "आगामी कार्यक्रम", spotlightRevoir: "बाकी पुनः भेंट", spotlightGoal: "लक्ष्य प्रगति" },
    zh: { status_spec_pioneer: "特别先驱", doorCourrier: "信件", doorTelephone: "电话", onboardingTitle: "欢迎使用 GoodNews", onboardingStep1Title: "请选择您的语言", onboardingStep2Title: "您的名字是？", onboardingStep2Ph: "例如：小明", onboardingStep3Title: "您的身份和目标？", onboardingGoalHint: "每月目标（小时）", onboardingNext: "下一步", onboardingBack: "返回", onboardingFinish: "开始使用", onboardingRelaunch: "重新启动设置向导", spotlightTitle: "Spotlight 提醒", spotlightEmpty: "目前没有紧急提醒。", spotlightAgenda: "即将到来的行程", spotlightRevoir: "待续访对象", spotlightGoal: "目标进度" },
    ja: { status_spec_pioneer: "特別開拓者", doorCourrier: "手紙", doorTelephone: "電話", onboardingTitle: "GoodNewsへようこそ", onboardingStep1Title: "言語を選択してください", onboardingStep2Title: "お名前は？", onboardingStep2Ph: "例：太郎", onboardingStep3Title: "立場と目標を選択", onboardingGoalHint: "月間目標（時間）", onboardingNext: "次へ", onboardingBack: "戻る", onboardingFinish: "始める", onboardingRelaunch: "初期設定を再実行", spotlightTitle: "Spotlight リマインダー", spotlightEmpty: "緊急のリマインダーはありません。", spotlightAgenda: "今後の予定", spotlightRevoir: "保留中の再訪問", spotlightGoal: "目標の進捗" },
    ko: { status_spec_pioneer: "특별 파이오니아", doorCourrier: "편지", doorTelephone: "전화", onboardingTitle: "GoodNews에 오신 것을 환영합니다", onboardingStep1Title: "언어를 선택하세요", onboardingStep2Title: "이름이 무엇인가요?", onboardingStep2Ph: "예: 민수", onboardingStep3Title: "상태와 목표를 선택하세요", onboardingGoalHint: "월간 목표 (시간)", onboardingNext: "다음", onboardingBack: "뒤로", onboardingFinish: "시작하기", onboardingRelaunch: "설정 마법사 다시 실행", spotlightTitle: "Spotlight 알림", spotlightEmpty: "긴급한 알림이 없습니다.", spotlightAgenda: "다가오는 일정", spotlightRevoir: "대기 중인 재방문", spotlightGoal: "목표 진행률" },
    sw: { status_spec_pioneer: "Painia wa pekee", doorCourrier: "Barua", doorTelephone: "Simu", onboardingTitle: "Karibu GoodNews", onboardingStep1Title: "Lugha yako ni ipi?", onboardingStep2Title: "Jina lako la kwanza ni nani?", onboardingStep2Ph: "Mf. Juma", onboardingStep3Title: "Hali yako na lengo lako?", onboardingGoalHint: "Lengo la mwezi (saa)", onboardingNext: "Inayofuata", onboardingBack: "Nyuma", onboardingFinish: "Anza", onboardingRelaunch: "Anzisha upya usanidi", spotlightTitle: "Vikumbusho vya Spotlight", spotlightEmpty: "Hakuna vikumbusho vya dharura.", spotlightAgenda: "Ratiba zijazo", spotlightRevoir: "Ziara za kurudia", spotlightGoal: "Maendeleo ya lengo" },
    tl: { status_spec_pioneer: "Espesyal na payunir", doorCourrier: "Liham", doorTelephone: "Telepono", onboardingTitle: "Maligayang pagdating sa GoodNews", onboardingStep1Title: "Ano ang iyong wika?", onboardingStep2Title: "Ano ang iyong pangalan?", onboardingStep2Ph: "Hal. Juan", onboardingStep3Title: "Ano ang iyong katayuan at tunguhin?", onboardingGoalHint: "Buwanang tunguhin (oras)", onboardingNext: "Susunod", onboardingBack: "Bumalik", onboardingFinish: "Magsimula", onboardingRelaunch: "Ulitin ang setup", spotlightTitle: "Mga Paalala sa Spotlight", spotlightEmpty: "Walang agarang paalala.", spotlightAgenda: "Mga paparating na lakad", spotlightRevoir: "Mga nakabinbing pagdalaw-muli", spotlightGoal: "Progreso ng tunguhin" },
    vi: { status_spec_pioneer: "Tiên phong đặc biệt", doorCourrier: "Thư", doorTelephone: "Điện thoại", onboardingTitle: "Chào mừng đến với GoodNews", onboardingStep1Title: "Ngôn ngữ của bạn là gì?", onboardingStep2Title: "Tên của bạn là gì?", onboardingStep2Ph: "VD: Minh", onboardingStep3Title: "Vai trò và mục tiêu của bạn?", onboardingGoalHint: "Mục tiêu tháng (giờ)", onboardingNext: "Tiếp theo", onboardingBack: "Quay lại", onboardingFinish: "Bắt đầu", onboardingRelaunch: "Chạy lại hướng dẫn", spotlightTitle: "Nhắc nhở Spotlight", spotlightEmpty: "Không có nhắc nhở khẩn cấp.", spotlightAgenda: "Lịch hẹn sắp tới", spotlightRevoir: "Lượt thăm lại đang chờ", spotlightGoal: "Tiến độ mục tiêu" },
    he: { status_spec_pioneer: "חלוץ מיוחד", doorCourrier: "מכתב", doorTelephone: "טלפון", onboardingTitle: "ברוכים הבאים ל-GoodNews", onboardingStep1Title: "מהי השפה שלך?", onboardingStep2Title: "מה שמך הפרטי?", onboardingStep2Ph: "השם שלך...", onboardingStep3Title: "מה הסטטוס והיעד שלך?", onboardingGoalHint: "יעד חודשי (שעות)", onboardingNext: "הבא", onboardingBack: "חזור", onboardingFinish: "התחל", onboardingRelaunch: "הפעל מחדש את אשף ההגדרה", spotlightTitle: "תזכורות Spotlight", spotlightEmpty: "אין תזכורות דחופות כרגע.", spotlightAgenda: "פגישות קרובות", spotlightRevoir: "ביקורים חוזרים בהמתנה", spotlightGoal: "התקדמות לעבר היעד" },
    el: { status_spec_pioneer: "Ειδικός σκαπανέας", doorCourrier: "Επιστολή", doorTelephone: "Τηλέφωνο", onboardingTitle: "Καλώς ήρθατε στο GoodNews", onboardingStep1Title: "Ποια είναι η γλώσσα σας;", onboardingStep2Title: "Ποιο είναι το όνομά σας;", onboardingStep2Ph: "Το όνομά σας...", onboardingStep3Title: "Ποια είναι η ιδιότητα και ο στόχος σας;", onboardingGoalHint: "Μηνιαίος στόχος (ώρες)", onboardingNext: "Επόμενο", onboardingBack: "Πίσω", onboardingFinish: "Έναρξη", onboardingRelaunch: "Επανεκκίνηση οδηγού εγκατάστασης", spotlightTitle: "Υπενθυμίσεις Spotlight", spotlightEmpty: "Δεν υπάρχουν επείγουσες υπενθυμίσεις.", spotlightAgenda: "Επερχόμενα ραντεβού", spotlightRevoir: "Επανεπισκέψεις σε εκκρεμότητα", spotlightGoal: "Πρόοδος στόχου" }
  };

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

  // Helpers de validation / sécurité (import JSON, images, langues, coordonnées)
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
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      return structuredClone(defaultState);
    }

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

    return {
      // Conserve les codes présents uniquement dans ./locales/index.json avant son chargement
      lang: isValidLangCodeFormat(raw.lang) ? raw.lang : "fr",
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

  function t(key, vars) {
    // EXTRA_I18N reste prioritaire tant que les 21 autres .json n'ont pas ces clés traduites.
    const extra = EXTRA_I18N[state.lang];
    let str = (extra && extra[key] !== undefined)
      ? extra[key]
      : ((activeDict && activeDict[key] !== undefined)
        ? activeDict[key]
        : (FR_FALLBACK[key] !== undefined ? FR_FALLBACK[key] : key));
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
        if (Array.isArray(data)) {
          const valid = data.filter((l) => l && typeof l === "object" && isValidLangCodeFormat(l.code));
          if (valid.length) {
            langList = valid;
            populateLangSelectors();
          }
        }
      }
    } catch {
      // Utilise la liste embarquée si hors-ligne ou file://
    }
  }

  async function loadLocale(code, notify = false) {
    if (!hasLangCode(code)) {
      if (notify) showToast(t("toastLangFallback"));
      return false;
    }
    if (code === "fr" && !localeCache.fr) localeCache.fr = FR_FALLBACK;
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
      } catch {
        try {
          const cached = JSON.parse(localStorage.getItem(LOCALE_CACHE_PREFIX + code) || "null");
          if (cached && typeof cached === "object" && !Array.isArray(cached)) {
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

    if (hasLangCode(state.lang)) {
      document.getElementById("langSelect").value = state.lang;
      document.getElementById("setLangSelect").value = state.lang;
    }
    populateMonths();
  }

  /* === GÉOCODAGE PRÉCIS (Géoplateforme IGN France + secours Nominatim) === */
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
      if (isValidMonthKey(k)) keys.add(k);
    });
    if (isValidMonthKey(state.activeMonth)) keys.add(state.activeMonth);

    const sorted = [...keys].sort().reverse();
    sel.innerHTML = sorted.map((val) =>
      `<option value="${val}"${val === state.activeMonth ? " selected" : ""}>${escapeHtml(monthLabel(val))}</option>`
    ).join("");
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btnTheme = document.getElementById("btnTheme");
    if (btnTheme) {
      btnTheme.dataset.themeIcon = state.theme;
      btnTheme.innerHTML = state.theme === "dark" ? SVG.moon : SVG.sun;
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", state.theme === "dark" ? "#08120C" : "#F4F6F1");
  }

  function renderAvatar() {
    const dataUrl = localStorage.getItem(AVATAR_KEY);
    const img = document.getElementById("avatarImg");
    const fb = document.getElementById("avatarFallback");
    if (isSafeImageDataUrl(dataUrl)) {
      img.src = dataUrl; img.hidden = false; fb.hidden = true;
    } else if ((state.firstName || "").trim()) {
      img.hidden = true; fb.hidden = false;
      fb.textContent = state.firstName.trim().charAt(0).toUpperCase();
    } else {
      img.src = "./icon-192.png"; img.hidden = false; fb.hidden = true;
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

    const fn = (state.firstName || "").trim();
    document.getElementById("greetingText").textContent = fn
      ? `${t("hello")}, ${fn} 👋`
      : `${t("hello")} 👋`;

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

  /* === CRÉDITS D'HEURES & ÉTUDES MANUELS === */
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

  // Rapport mensuel (texte brut destiné au partage WhatsApp / SMS)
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
    } catch {
      showToast(t("toastCopyError"));
    }
  });
  document.getElementById("btnShareReport").addEventListener("click", async () => {
    const text = document.getElementById("reportText").value;
    if (navigator.share) {
      try { await navigator.share({ title: "GoodNews", text }); } catch {}
    } else {
      window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener,noreferrer");
    }
  });

  // Paramètres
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

  // Photo de profil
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

  /* === TERRITOIRES : DONNÉES & MULTI-TERRITOIRES (PDF / PHOTO) === */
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
    } catch {
      showToast(t("toastStorageFull"));
      return false;
    }
  }

  /* === EXPORT / IMPORT JSON COMPLET (v4 : state + avatar + plans) & PARTAGE CLOUD === */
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
    return {
      format: "goodnews-backup",
      version: 4,
      exportedAt: new Date().toISOString(),
      state,
      avatar,
      plans
    };
  }

  function buildBackupFile() {
    const json = JSON.stringify(buildBackupPayload(), null, 2);
    const filename = `goodnews-backup-${localDateIso()}.json`;
    const blob = new Blob([json], { type: "application/json" });
    return { filename, blob };
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function ensureShareBackupButton() {
    let btn = document.getElementById("btnShareBackup");
    if (btn) return btn;
    const exportBtn = document.getElementById("btnExportJson");
    const row = exportBtn?.closest(".row-2");
    if (!row || !row.parentNode) return null;
    btn = document.createElement("button");
    btn.type = "button";
    btn.id = "btnShareBackup";
    btn.className = "btn btn-soft btn-full";
    btn.style.marginTop = "10px";
    btn.innerHTML = `${SVG.cloud}<span data-i18n="shareBackup">${escapeHtml(t("shareBackup"))}</span>`;
    row.parentNode.insertBefore(btn, row.nextSibling);
    return btn;
  }

  document.getElementById("btnExportJson").addEventListener("click", () => {
    const { blob, filename } = buildBackupFile();
    downloadBlob(blob, filename);
  });

  const shareBackupBtn = ensureShareBackupButton();
  shareBackupBtn?.addEventListener("click", async () => {
    const { blob, filename } = buildBackupFile();
    try {
      if (typeof File === "function" && navigator.share && navigator.canShare) {
        const file = new File([blob], filename, { type: "application/json" });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: "GoodNews",
            text: t("backupShareText")
          });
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

      if (raw && typeof raw === "object" && !Array.isArray(raw) && raw.format === "goodnews-backup" && raw.state && typeof raw.state === "object" && !Array.isArray(raw.state)) {
        // Format complet v4 (state + avatar + plans)
        state = sanitizeState(raw.state);
        if (raw.avatar !== undefined && raw.avatar !== null) {
          if (isSafeImageDataUrl(raw.avatar)) {
            try { localStorage.setItem(AVATAR_KEY, raw.avatar); }
            catch { restoredOk = false; }
          } else {
            showToast(t("toastBackupAvatarSkipped"));
          }
        }
        if (Array.isArray(raw.plans)) {
          const importedPlans = raw.plans
            .filter((p) => p && typeof p === "object" && !Array.isArray(p))
            .map((p, i) => {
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
      } else if (raw && typeof raw === "object" && !Array.isArray(raw) && raw.state && typeof raw.state === "object" && !Array.isArray(raw.state) && Array.isArray(raw.state.entries)) {
        // Ancien format v15
        const old = raw.state;
        const months = {};
        old.entries.forEach((en) => {
          if (!en || typeof en !== "object" || Array.isArray(en)) return;
          const candidateMk = typeof en.month === "string"
            ? en.month
            : (typeof en.date === "string" ? en.date.slice(0, 7) : ymKey());
          const mk = isValidMonthKey(candidateMk) ? candidateMk : ymKey();
          if (!months[mk]) months[mk] = { creditsMin: 0, studies: 0, entries: [] };
          if (en.category === "study" && Number(en.count) > 0) {
            months[mk].studies += Number(en.count);
          }
          if (Number(en.minutes) > 0) {
            months[mk].entries.push({
              id: String(en.id || Date.now() + Math.random()),
              type: en.category === "credit" ? "credit" : "ministry",
              minutes: Number(en.minutes || 0),
              date: typeof en.date === "string" ? en.date : localDateIso(),
              note: typeof en.note === "string" ? en.note : ""
            });
          }
        });

        const agenda = (Array.isArray(old.agenda) ? old.agenda : [])
          .filter((a) => a && typeof a === "object" && !Array.isArray(a))
          .map((a) => ({
            id: String(a.id || Date.now() + Math.random()),
            date: typeof a.date === "string" ? a.date : "",
            time: typeof a.time === "string" ? a.time : "09:30",
            title: typeof a.who === "string" ? a.who : (typeof a.note === "string" ? a.note : t("defaultOutingTitle")),
            address: typeof a.place === "string" ? a.place : "",
            type: a.type === "study" ? "study" : "preaching",
            lat: typeof a.lat === "number" && Number.isFinite(a.lat) ? a.lat : undefined,
            lon: typeof a.lng === "number" && Number.isFinite(a.lng)
              ? a.lng
              : (typeof a.lon === "number" && Number.isFinite(a.lon) ? a.lon : undefined)
          }));

        const contacts = (Array.isArray(old.contacts) ? old.contacts : [])
          .filter((c) => c && typeof c === "object" && !Array.isArray(c))
          .map((c) => ({
            id: String(c.id || Date.now() + Math.random()),
            name: typeof c.name === "string" ? c.name : (typeof c.who === "string" ? c.who : t("defaultContactName")),
            type: c.type === "study" || c.type === "etude" ? "etude" : "revoir",
            address: typeof c.address === "string" ? c.address : (typeof c.place === "string" ? c.place : ""),
            note: typeof c.note === "string" ? c.note : "",
            lat: typeof c.lat === "number" && Number.isFinite(c.lat) ? c.lat : undefined,
            lon: typeof c.lng === "number" && Number.isFinite(c.lng)
              ? c.lng
              : (typeof c.lon === "number" && Number.isFinite(c.lon) ? c.lon : undefined)
          }));

        const doors = (Array.isArray(old.doorNotes) ? old.doorNotes : []).map((d) =>
          typeof d === "string"
            ? { id: "d_" + Math.random().toString(36).slice(2), addr: d, status: "absent" }
            : (d && typeof d === "object" && !Array.isArray(d)
              ? {
                  id: String(d.id || "d_" + Math.random().toString(36).slice(2)),
                  addr: typeof d.addr === "string" ? d.addr : (typeof d.address === "string" ? d.address : (typeof d.note === "string" ? d.note : "")),
                  status: ["absent", "revoir", "fait", "courrier", "telephone"].includes(d.status) ? d.status : "absent"
                }
              : null)
        ).filter((d) => d && d.addr);

        state = sanitizeState({
          ...defaultState,
          lang: hasLangCode(old.lang) ? old.lang : "fr",
          theme: old.dark === false ? "light" : "dark",
          firstName: typeof old.name === "string" ? old.name : "",
          status: normalizeStatus(old.status),
          goalHours: Math.round(parseNonNegNumber(old.goalMinutes, 900) / 60),
          activeMonth: isValidMonthKey(old.monthKey) ? old.monthKey : ymKey(),
          months, agenda, contacts, doors
        });

        if (Array.isArray(old.territoryDocs) && old.territoryDocs.length) {
          const importedPlans = old.territoryDocs
            .filter((d) => d && typeof d === "object" && isSafeImageDataUrl(d.data))
            .map((d) => ({
              id: String(d.id || "p_" + Date.now() + Math.random()),
              name: typeof d.name === "string" ? d.name : t("defaultPlanName"),
              dataUrl: d.data,
              territoryId: String(d.id || "p_" + Date.now())
            }));
          if (importedPlans.length && !savePlansList(importedPlans, true)) restoredOk = false;
        }
      } else if (raw && typeof raw === "object" && !Array.isArray(raw)) {
        // Ancien format v2/v3 (state brut)
        state = sanitizeState(raw);
      } else {
        throw new Error("Invalid");
      }

      if (!hasLangCode(state.lang)) state.lang = "fr";
      saveState();
      applyTheme();
      const loaded = await loadLocale(state.lang, false);
      if (!loaded) {
        applyI18n();
        renderAll();
      }
      renderMapPins();
      closeModals();
      showToast(restoredOk ? t("toastBackupRestored") : t("toastStorageFull"));
    } catch {
      showToast(t("toastInvalidJson"));
    }
  });

  /* === LOCALISATION DEPUIS UNE LISTE (AGENDA / CONTACTS) === */
  async function locateItemOnMap(item, listRef, rerender) {
    if (isValidLatLon(item.lat, item.lon)) {
      switchTab("territories");
      switchTerritoryMode("map");
      setTimeout(() => {
        initMap(false);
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
    switchTerritoryMode("map");
    setTimeout(() => {
      initMap(false);
      if (map) map.setView([item.lat, item.lon], 17);
    }, 180);
  }

  /* === AGENDA === */
  const AG_CHECK_SVG = `<svg class="ico-xs" viewBox="0 0 24 24" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
  const AG_REPEAT_SVG = `<svg class="ico-xs" viewBox="0 0 24 24" aria-hidden="true"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>`;

  function fmtAgendaDate(iso) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || "")) return iso || "";
    const [y, m, d] = iso.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    const locale = activeDict._locale || (state.lang === "rom" ? "fr-FR" : state.lang);
    try {
      return dt.toLocaleDateString(locale, { weekday: "short", day: "2-digit", month: "short", year: "numeric" });
    } catch {
      return iso;
    }
  }

  function parseAgendaTitle(rawTitle) {
    const raw = String(rawTitle || "");
    const isRepeat = /^🔁\uFE0F?\s*/.test(raw);
    const clean = (isRepeat ? raw.replace(/^🔁\uFE0F?\s*/, "") : raw).trim();
    return { isRepeat, clean };
  }

  function prunePastAgenda() {
    const todayIso = localDateIso();
    const before = state.agenda.length;
    state.agenda = state.agenda.filter((a) => !/^\d{4}-\d{2}-\d{2}$/.test(a.date || "") || a.date >= todayIso);
    if (state.agenda.length !== before) saveState();
  }

  function renderAgenda() {
    const list = document.getElementById("agendaList");
    prunePastAgenda();

    const sorted = [...state.agenda].sort((a, b) =>
      ((a.date || "") + (a.time || "")).localeCompare((b.date || "") + (b.time || ""))
    );
    if (!sorted.length) {
      list.innerHTML = `<p class="empty-msg">${escapeHtml(t("noOutings"))}</p>`;
      return;
    }

    // Regroupe les occurrences futures identiques (ex. rendez-vous hebdomadaires)
    const groups = [];
    const byKey = new Map();
    for (const a of sorted) {
      const { clean } = parseAgendaTitle(a.title);
      const key = `${a.type || "preaching"}|${clean.toLowerCase()}|${a.time || ""}|${(a.address || "").trim().toLowerCase()}`;
      if (byKey.has(key)) byKey.get(key).rest.push(a);
      else {
        const grp = { key, next: a, rest: [] };
        byKey.set(key, grp);
        groups.push(grp);
      }
    }

    const doneLabel = state.lang === "fr" ? "Marquer comme accompli" : "Mark done";
    const delLabel = state.lang === "fr" ? "Supprimer" : "Delete";
    const moreLabel = (n) => state.lang === "fr"
      ? `+${n} autre${n > 1 ? "s" : ""} date${n > 1 ? "s" : ""}`
      : `+${n} more`;
    const delSeriesLabel = (n) => state.lang === "fr"
      ? `Supprimer toute la série (${n})`
      : `Delete series (${n})`;

    list.innerHTML = groups.map((grp, idx) => {
      const a = grp.next;
      const { isRepeat, clean } = parseAgendaTitle(a.title);
      const totalInSeries = 1 + grp.rest.length;
      const extraHtml = grp.rest.length ? `
        <details style="margin-top:6px;">
          <summary style="cursor:pointer; font-size:0.78rem; font-weight:600; color:var(--muted);">${escapeHtml(moreLabel(grp.rest.length))}</summary>
          <div style="margin-top:4px; padding-inline-start:10px; border-inline-start:2px solid var(--border);">
            ${grp.rest.map((r) => `
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:4px 0; font-size:0.8rem; color:var(--muted);">
                <span>${escapeHtml(fmtAgendaDate(r.date))} • ${escapeHtml(r.time || "")}</span>
                <button type="button" class="mini-btn" style="min-height:26px; min-width:26px; padding:4px;" data-del-ag="${escapeHtml(r.id)}" aria-label="${escapeHtml(delLabel)}">${SVG.trash}</button>
              </div>
            `).join("")}
            <button type="button" class="mini-btn" style="margin-top:4px; font-size:0.75rem; color:var(--danger);" data-del-series="${idx}">${escapeHtml(delSeriesLabel(totalInSeries))}</button>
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

    list.querySelectorAll("[data-done-ag]").forEach((b) => {
      b.addEventListener("click", () => {
        state.agenda = state.agenda.filter((x) => String(x.id) !== b.dataset.doneAg);
        saveState(); renderAgenda(); renderHome(); renderMapPins();
        showToast(state.lang === "fr" ? "Rendez-vous accompli !" : "Done!");
      });
    });

    list.querySelectorAll("[data-del-ag]").forEach((b) => {
      b.addEventListener("click", () => {
        state.agenda = state.agenda.filter((x) => String(x.id) !== b.dataset.delAg);
        saveState(); renderAgenda(); renderHome(); renderMapPins();
      });
    });

    list.querySelectorAll("[data-ics-ag]").forEach((b) => {
      b.addEventListener("click", () => {
        const item = state.agenda.find((x) => String(x.id) === b.dataset.icsAg);
        if (!item) return;
        const start = new Date(`${item.date}T${item.time || "09:00"}:00`);
        const end = new Date(start.getTime() + 60 * 60 * 1000);
        const fmt = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
        const ics = [
          "BEGIN:VCALENDAR",
          "VERSION:2.0",
          "PRODID:-//GoodNews//FR",
          "BEGIN:VEVENT",
          `DTSTART:${fmt(start)}`,
          `DTEND:${fmt(end)}`,
          `SUMMARY:${(item.title || "Sortie").replace(/\n/g, " ")}`,
          `LOCATION:${(item.address || "").replace(/\n/g, " ")}`,
          "END:VEVENT",
          "END:VCALENDAR"
        ].join("\r\n");
        const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
        downloadBlob(blob, `sortie-${item.date || "goodnews"}.ics`);
      });
    });

    list.querySelectorAll("[data-del-series]").forEach((b) => {
      b.addEventListener("click", () => {
        const grp = groups[Number(b.dataset.delSeries)];
        if (!grp) return;
        const msg = state.lang === "fr"
          ? `Supprimer les ${1 + grp.rest.length} dates de cette série ?`
          : `Delete all ${1 + grp.rest.length} dates in this series?`;
        if (!confirm(msg)) return;
        const ids = new Set([grp.next, ...grp.rest].map((x) => String(x.id)));
        state.agenda = state.agenda.filter((x) => !ids.has(String(x.id)));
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
    const dateVal = document.getElementById("agDate").value;
    if (dateVal && /^\d{4}-\d{2}-\d{2}$/.test(dateVal) && dateVal < localDateIso()) {
      showToast(state.lang === "fr" ? "Date déjà passée." : "Past date.");
      return;
    }
    const item = {
      id: "ag_" + Date.now(),
      date: dateVal,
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
          <strong><span>${escapeHtml(c.name)}</span> <span class="badge">${c.type === "etude" ? `${SVG.book}<span>${escapeHtml(t("ctTypeEtude"))}</span>` : escapeHtml(t("ctTypeRevoir"))}</span></strong>
          ${c.address ? `<small>${SVG.pin}<span>${escapeHtml(c.address)}${isValidLatLon(c.lat, c.lon) ? " ✓" : ""}</span></small>` : ""}
          ${c.note ? `<small>${escapeHtml(c.note)}</small>` : ""}
        </div>
        <div class="item-actions">
          ${c.address ? `<button type="button" class="mini-btn" data-loc-ct="${escapeHtml(c.id)}" title="${escapeHtml(t("locateOnMapTitle"))}" aria-label="${escapeHtml(t("locateOnMapTitle"))}">${SVG.pin}</button>` : ""}
          <button type="button" class="mini-btn" data-del-ct="${escapeHtml(c.id)}" aria-label="Supprimer">${SVG.trash}</button>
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

  /* === TERRITOIRES : AFFICHAGE PLANS & DEMANDE DE NOUVEAU TERRITOIRE === */
  const TERR_I18N = {
    fr: { fin: "Territoire fini", ask: "Demander un nouveau", done: "✓ Terminé le {d}", msg: 'Bonjour, j\'ai terminé le territoire "{n}" ({d}). Est-ce que je pourrais en avoir un nouveau s\'il te plaît ? Merci !' },
    en: { fin: "Territory finished", ask: "Request new", done: "✓ Finished on {d}", msg: 'Hello, I finished territory "{n}" ({d}). Could I please get a new territory? Thank you!' },
    es: { fin: "Territorio terminado", ask: "Pedir uno nuevo", done: "✓ Terminado el {d}", msg: 'Hola, terminé el territorio "{n}" ({d}). ¿Podría tener uno nuevo, por favor? ¡Gracias!' },
    it: { fin: "Territorio completato", ask: "Chiedine uno nuovo", done: "✓ Completato il {d}", msg: 'Ciao, ho completato il territorio "{n}" ({d}). Potrei averne uno nuovo, per favore? Grazie!' },
    de: { fin: "Gebiet fertig", ask: "Neues anfragen", done: "✓ Beendet am {d}", msg: 'Hallo, ich habe das Gebiet "{n}" ({d}) abgeschlossen. Könnte ich bitte ein neues bekommen? Danke!' },
    pt: { fin: "Território concluído", ask: "Pedir um novo", done: "✓ Concluído em {d}", msg: 'Olá, concluí o território "{n}" ({d}). Poderia receber um novo, por favor? Obrigado!' },
    nl: { fin: "Gebied afgerond", ask: "Nieuw aanvragen", done: "✓ Afgerond op {d}", msg: 'Hallo, ik heb gebied "{n}" ({d}) afgerond. Mag ik alstublieft een nieuw gebied? Dank je!' },
    pl: { fin: "Teren ukończony", ask: "Poproś o nowy", done: "✓ Ukończono {d}", msg: 'Cześć, ukończyłem teren "{n}" ({d}). Czy mógłbym prosić o nowy teren? Dziękuję!' },
    ro: { fin: "Teritoriu terminat", ask: "Cere unul nou", done: "✓ Terminat pe {d}", msg: 'Bună, am terminat teritoriul "{n}" ({d}). Aș putea primi unul nou, te rog? Mulțumesc!' },
    sq: { fin: "Territori mbaroi", ask: "Kërko një të ri", done: "✓ Mbaruar më {d}", msg: 'Përshëndetje, e mbarova territorin "{n}" ({d}). A mund të marr një të ri, të lutem? Faleminderit!' },
    rom: { fin: "Teritorio gata", ask: "Mang nevo", done: "✓ Gata pe {d}", msg: 'Baxtalo dives, kerdem gata o teritorio "{n}" ({d}). Šaj te lav jek nevo, mangav tut? Nais!' },
    ru: { fin: "Участок пройден", ask: "Попросить новый", done: "✓ Пройден {d}", msg: 'Здравствуйте, я закончил участок "{n}" ({d}). Можно, пожалуйста, получить новый? Спасибо!' },
    uk: { fin: "Дільницю пройдено", ask: "Попросити нову", done: "✓ Пройдено {d}", msg: 'Вітаю, я закінчив дільницю "{n}" ({d}). Чи можна, будь ласка, отримати нову? Дякую!' },
    tr: { fin: "Saha bitti", ask: "Yeni saha iste", done: "✓ Bitiş: {d}", msg: 'Merhaba, "{n}" sahasını ({d}) bitirdim. Rica etsem yeni bir saha alabilir miyim? Teşekkürler!' },
    ar: { fin: "انتهت المقاطعة", ask: "طلب مقاطعة جديدة", done: "✓ انتهت في {d}", msg: 'مرحباً، لقد أنهيت المقاطعة "{n}" ({d}). هل يمكنني الحصول على مقاطعة جديدة من فضلك؟ شكراً!' },
    hi: { fin: "इलाका पूरा हुआ", ask: "नया इलाका माँगें", done: "✓ पूरा हुआ: {d}", msg: 'नमस्ते, मैंने इलाका "{n}" ({d}) पूरा कर लिया है। क्या मुझे कृपया एक नया इलाका मिल सकता है? धन्यवाद!' },
    zh: { fin: "地区已完成", ask: "申请新地区", done: "✓ 完成于 {d}", msg: '你好，我已完成地区“{n}”（{d}）。请问可以给我分配一个新的地区吗？谢谢！' },
    ja: { fin: "区域完了", ask: "新しい区域を依頼", done: "✓ 完了日: {d}", msg: 'こんにちは、区域「{n}」（{d}）を完了しました。新しい区域をお願いできますか？ありがとうございます！' },
    ko: { fin: "구역 완료", ask: "새 구역 요청", done: "✓ 완료일: {d}", msg: '안녕하세요, "{n}" 구역({d})을 완료했습니다. 새 구역을 받을 수 있을까요? 감사합니다!' },
    sw: { fin: "Eneo limekamilika", ask: "Omba eneo jipya", done: "✓ Limekamilika {d}", msg: 'Habari, nimemaliza eneo "{n}" ({d}). Naomba nipate eneo jipya tafadhali? Asante!' },
    tl: { fin: "Tapos na ang teritoryo", ask: "Humiling ng bago", done: "✓ Natapos noong {d}", msg: 'Kumusta, natapos ko na ang teritoryong "{n}" ({d}). Puwede po bang makahingi ng bago? Salamat!' },
    vi: { fin: "Đã xong khu vực", ask: "Xin khu vực mới", done: "✓ Hoàn thành {d}", msg: 'Chào bạn, mình đã hoàn thành khu vực "{n}" ({d}). Cho mình xin một khu vực mới nhé? Cảm ơn!' },
    he: { fin: "השטח הושלם", ask: "בקש שטח חדש", done: "✓ הושלם ב-{d}", msg: 'שלום, סיימתי את השטח "{n}" ({d}). האם אוכל לקבל שטח חדש בבקשה? תודה!' },
    el: { fin: "Ο τομέας ολοκληρώθηκε", ask: "Ζήτησε νέο τομέα", done: "✓ Ολοκληρώθηκε {d}", msg: 'Γεια σας, ολοκλήρωσα τον τομέα "{n}" ({d}). Θα μπορούσα να πάρω έναν νέο, παρακαλώ; Ευχαριστώ!' }
  };

  function terrText(key, vars = {}) {
    const pack = TERR_I18N[state.lang] || TERR_I18N.en;
    let s = pack[key] || TERR_I18N.en[key] || "";
    for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, v);
    return s;
  }

  function shareNewTerritoryRequest(terrName, doneDate) {
    const dateTxt = doneDate ? fmtAgendaDate(doneDate) : fmtAgendaDate(localDateIso());
    const text = terrText("msg", { n: terrName, d: dateTxt });
    if (navigator.share) {
      navigator.share({ title: "GoodNews", text }).catch(() => {});
    } else {
      window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener,noreferrer");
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
    if (activePlan && isSafeImageDataUrl(activePlan.dataUrl)) {
      tb.hidden = false; box.hidden = false;
      img.src = activePlan.dataUrl;
      const baseW = Math.max(200, box.clientWidth - 18);
      img.style.width = `${Math.round(baseW * planZoom)}px`;
      img.style.transform = `rotate(${planRot}deg)`;
      img.style.margin = planRot % 180 !== 0 ? "40px auto" : "0 auto";
    } else {
      tb.hidden = true; box.hidden = true;
    }

    const doneBtnTxt = terrText("fin");
    const askNewTxt = terrText("ask");

    list.innerHTML = savedPlans.map((p) => {
      const hasImg = isSafeImageDataUrl(p.dataUrl);
      const isAct = activePlan && String(activePlan.id) === String(p.id);
      const statusTxt = p.done
        ? terrText("done", { d: fmtAgendaDate(p.doneDate) })
        : (hasImg ? (isAct ? t("planDisplayed") : t("planTapEye")) : t("territoryFileHint"));
      return `
      <div class="list-item" style="flex-direction:column; align-items:stretch; gap:8px;">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
          <div class="list-item-main">
            <strong>${hasImg ? SVG.file : SVG.folder}<span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(p.name)}${isAct ? " • ★" : ""}</span></strong>
            <small>${escapeHtml(statusTxt)}</small>
          </div>
          <div class="item-actions">
            ${hasImg
              ? `<button type="button" class="mini-btn" data-view-plan="${escapeHtml(p.id)}" aria-label="${escapeHtml(t("planDisplayed"))}">${SVG.eye}</button>`
              : `<button type="button" class="mini-btn" data-select-terr="${escapeHtml(p.id)}" aria-label="${escapeHtml(t("defaultPlanName"))}">${SVG.star}</button>`}
            <button type="button" class="mini-btn" data-rename-plan="${escapeHtml(p.id)}" title="${escapeHtml(t("territoryRenameTitle"))}" aria-label="${escapeHtml(t("territoryRenameTitle"))}">${SVG.edit}</button>
            <button type="button" class="mini-btn" data-del-plan="${escapeHtml(p.id)}" aria-label="Supprimer">${SVG.trash}</button>
          </div>
        </div>
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn ${p.done ? "btn-soft" : "btn-green"}" style="flex:1; padding:8px 10px; font-size:0.82rem;" data-finish-plan="${escapeHtml(p.id)}">
            ${p.done ? "✓ " + escapeHtml(doneBtnTxt) : escapeHtml(doneBtnTxt)}
          </button>
          <button type="button" class="btn btn-gold" style="flex:1; padding:8px 10px; font-size:0.82rem;" data-ask-plan="${escapeHtml(p.id)}">
            ${escapeHtml(askNewTxt)}
          </button>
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
      const nowDone = !target.done;
      const doneDate = nowDone ? localDateIso() : "";
      const nextList = savedPlans.map((x) => String(x.id) === String(target.id) ? { ...x, done: nowDone, doneDate } : x);
      if (savePlansList(nextList)) {
        if (activePlan && String(activePlan.id) === String(target.id)) activePlan = { ...activePlan, done: nowDone, doneDate };
        renderPlans();
        if (nowDone) shareNewTerritoryRequest(target.name, doneDate);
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

  // Passer à true seulement après avoir hébergé pdf.min.js + pdf.worker.min.js (build UMD) dans ./vendor/
  const USE_LOCAL_PDFJS = false;
  function ensurePdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    return new Promise((res, rej) => {
      const s = document.createElement("script");
      const base = USE_LOCAL_PDFJS
        ? "./vendor"
        : "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174";
      s.src = `${base}/pdf.min.js`;
      s.onload = () => {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = `${base}/pdf.worker.min.js`;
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
        // isEvalSupported: false bloque la faille CVE-2024-4367 dans pdf.js 3.11.174
        const pdf = await pdfjs.getDocument({
          data: await file.arrayBuffer(),
          isEvalSupported: false
        }).promise;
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
    if (status === "courrier") return t("doorCourrier");
    if (status === "telephone") return t("doorTelephone");
    return t("doorAbsent");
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
    const url = match[0];
    const text = str.replace(url, "").replace(/\s{2,}/g, " ").trim();
    return { text, url };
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
      const { text: doorText, url: doorUrl } = parseDoorAddr(d.addr);
      const linkHtml = doorUrl
        ? `<a href="${escapeHtml(doorUrl)}" target="_blank" rel="noopener noreferrer" style="color:#3B82F6; text-decoration:underline; word-break:break-all;">${escapeHtml(doorUrl)}</a>`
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

  /* === CARTE INTERACTIVE (Leaflet + Google Maps Plan / Satellite + OpenStreetMap) === */
  function refreshMapLabels(fitPins = false) {
    if (!map || !googlePlanLayer || !googleSatLayer || !osmLayer) return;
    if (layerControl) map.removeControl(layerControl);
    const baseLayers = {};
    baseLayers[t("mapLayerPlan")] = googlePlanLayer;
    baseLayers[t("mapLayerSat")] = googleSatLayer;
    baseLayers[t("mapLayerOsm")] = osmLayer;
    layerControl = L.control.layers(baseLayers, null, { collapsed: false }).addTo(map);
    renderMapPins(fitPins);
    if (mapMarker && lastSearchHit) {
      const gmUrl = `https://www.google.com/maps/search/?api=1&query=${lastSearchHit.lat},${lastSearchHit.lon}`;
      mapMarker.setPopupContent(
        `<strong>${escapeHtml(lastSearchHit.label)}</strong><br><a class="gm-link" href="${gmUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("goToGMaps"))}</a>`
      );
    }
  }

  function initMap(fitPins = true) {
    if (typeof L === "undefined") return;
    if (map) {
      setTimeout(() => { map.invalidateSize(); renderMapPins(false); }, 150);
      return;
    }
    map = L.map("mapBox").setView([20, 0], 2);
    map.attributionControl.setPrefix(false);

    googlePlanLayer = L.tileLayer("https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}", {
      maxZoom: 20, attribution: "© Google Maps"
    });
    googleSatLayer = L.tileLayer("https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}", {
      maxZoom: 20, attribution: "© Google Maps"
    });
    osmLayer = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19, attribution: "© OpenStreetMap"
    });

    googlePlanLayer.on("tileload", () => { googleTileLoaded = true; });
    googlePlanLayer.on("tileerror", () => {
      if (!navigator.onLine || googleTileLoaded || osmFallbackDone) return;
      googleTileErrors += 1;
      if (googleTileErrors >= 4 && map && map.hasLayer(googlePlanLayer)) {
        osmFallbackDone = true;
        map.removeLayer(googlePlanLayer);
        osmLayer.addTo(map);
        showToast(t("toastOsmFallback"));
      }
    });

    googlePlanLayer.addTo(map);
    refreshMapLabels(fitPins);
  }

  function renderMapPins(fitPins = false) {
    if (!map || typeof L === "undefined") return;
    if (pinsLayer) pinsLayer.clearLayers();
    else pinsLayer = L.layerGroup().addTo(map);

    const addPin = (lat, lon, color, html) => {
      const gmUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;
      L.circleMarker([lat, lon], {
        radius: 8, fillColor: color, color: "#FFFFFF", weight: 2, fillOpacity: 0.95
      }).bindPopup(`${html}<br><a class="gm-link" href="${gmUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("goToGMaps"))}</a>`).addTo(pinsLayer);
    };

    state.agenda.forEach((a) => {
      if (isValidLatLon(a.lat, a.lon)) {
        const isStudy = a.type === "study";
        const badge = isStudy ? escapeHtml(t("popupStudy")) : escapeHtml(t("popupOuting"));
        addPin(a.lat, a.lon, isStudy ? "#A855F7" : "#22C55E",
          `<strong>${badge} : ${escapeHtml(a.title)}</strong><br>` +
          `${escapeHtml(a.date)} • ${escapeHtml(a.time)}` +
          (a.address ? `<br><small>${escapeHtml(a.address)}</small>` : "")
        );
      }
    });

    state.contacts.forEach((c) => {
      if (isValidLatLon(c.lat, c.lon)) {
        const isStudy = c.type === "etude";
        const badge = isStudy ? escapeHtml(t("popupStudy")) : escapeHtml(t("popupRevoir"));
        addPin(c.lat, c.lon, isStudy ? "#A855F7" : "#3B82F6",
          `<strong>${badge} : ${escapeHtml(c.name)}</strong>` +
          (c.address ? `<br><small>${escapeHtml(c.address)}</small>` : "") +
          (c.note ? `<br><small>${escapeHtml(c.note)}</small>` : "")
        );
      }
    });

    if (fitPins) {
      const coords = [];
      pinsLayer.eachLayer((l) => { if (l.getLatLng) coords.push(l.getLatLng()); });
      if (coords.length === 1) map.setView(coords[0], 16);
      else if (coords.length > 1) map.fitBounds(coords, { padding: [30, 30], maxZoom: 16 });
    }
  }

  document.getElementById("btnLocateMe").addEventListener("click", () => {
    if (!navigator.geolocation) return showToast(t("toastGpsUnsupported"));
    showToast(t("toastGpsSearching"));
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        initMap(false);
        const { latitude, longitude, accuracy } = pos.coords;
        map.setView([latitude, longitude], 17);
        if (mapMarker) mapMarker.remove();
        if (accuracyCircle) accuracyCircle.remove();
        lastSearchHit = null;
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
    if (!hit || !isValidLatLon(hit.lat, hit.lon)) return showToast(t("toastPlaceNotFound"));
    initMap(false);
    map.setView([hit.lat, hit.lon], 17);
    if (mapMarker) mapMarker.remove();
    const gmUrl = `https://www.google.com/maps/search/?api=1&query=${hit.lat},${hit.lon}`;
    lastSearchHit = hit;
    mapMarker = L.marker([hit.lat, hit.lon]).addTo(map)
      .bindPopup(`<strong>${escapeHtml(hit.label)}</strong><br><a class="gm-link" href="${gmUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("goToGMaps"))}</a>`).openPopup();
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

  // Enregistrement Service Worker (http(s)/localhost uniquement)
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
      const ok = await loadLocale(state.lang, false);
      if (!ok) {
        state.lang = "fr";
        activeDict = FR_FALLBACK;
        applyI18n();
        renderAll();
      }
    }
  })();

  /* === ASSISTANT D'ACCUEIL & RAPPELS === */
  const GOAL_BY_STATUS = { publisher: 0, aux_pioneer: 15, reg_pioneer: 50, spec_pioneer: 100 };
  let obStep = 1;

  function syncOnboardingSelectors() {
    const obLang = document.getElementById("obLangSelect");
    if (obLang) {
      obLang.innerHTML = langList.map((l) =>
        `<option value="${escapeHtml(l.code)}">${escapeHtml(l.name || l.label || l.code.toUpperCase())}</option>`
      ).join("");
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
    const langCode = hasLangCode(code) ? code : "fr";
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
        const res = await fetch(`./locales/${encodeURIComponent(langCode)}.json`);
        if (res.ok) {
          const dict = await res.json();
          if (dict && typeof dict === "object" && !Array.isArray(dict)) {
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
      if (state.lang !== selected || (activeDict === FR_FALLBACK && selected !== "fr")) {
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
    const todayIso = localDateIso();
    const upcoming = (state.agenda || [])
      .filter((a) => (a.date || "") >= todayIso)
      .sort((a, b) => ((a.date || "") + (a.time || "")).localeCompare((b.date || "") + (b.time || "")))
      .slice(0, 3);
    const pending = (state.contacts || []).filter((c) => c.type !== "etude" && c.type !== "study").slice(0, 3);
    const parts = [
      `<div class="spotlight-hero"><strong>${escapeHtml(t("spotlightGoal"))}</strong><div>${escapeHtml(fmtHM(grandTotalMin))} / ${escapeHtml(fmtHM(goalMin))}</div></div>`
    ];
    if (upcoming.length) {
      parts.push(`<div class="spotlight-item"><strong>${escapeHtml(t("spotlightAgenda"))}</strong>` +
        upcoming.map((a) =>
          `<div>• ${escapeHtml(a.date || "")}${a.time ? " " + escapeHtml(a.time) : ""} — ${escapeHtml(a.title || "")}</div>`
        ).join("") + `</div>`);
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

  document.getElementById("btnBell")?.addEventListener("click", openSpotlightModal);

  setTimeout(() => openOnboarding(false), 120);

  // === TUTORIEL SPOTLIGHT ===
  const SPOT_STEPS = [
    { sel: ".cockpit", titleKey: "spot1Title", descKey: "spot1Desc" },
    { sel: ".stats-grid", titleKey: "spot2Title", descKey: "spot2Desc" },
    { sel: ".dual-actions", titleKey: "spot3Title", descKey: "spot3Desc" },
    { sel: ".bottom-nav", titleKey: "spot4Title", descKey: "spot4Desc" },
    { sel: "#btnSettings", titleKey: "spot5Title", descKey: "spot5Desc" }
  ];
  let spotIdx = 0;

  function renderSpotStep() {
    const overlay = document.getElementById("spotOverlay");
    const ring = document.getElementById("spotRing");
    const card = document.getElementById("spotCard");
    const step = SPOT_STEPS[spotIdx];
    const el = document.querySelector(step.sel);
    if (!el) { closeSpotlight(); return; }

    overlay.hidden = false;
    document.getElementById("spotStep").textContent = `${spotIdx + 1} / ${SPOT_STEPS.length}`;
    document.getElementById("spotTitle").textContent = t(step.titleKey);
    document.getElementById("spotDesc").textContent = t(step.descKey);
    document.getElementById("spotNext").textContent = spotIdx === SPOT_STEPS.length - 1 ? t("spotFinish") : t("spotNext");

    el.scrollIntoView({ behavior: "instant", block: "center" });

    requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const pad = 6;
      ring.style.top = (r.top - pad) + "px";
      ring.style.left = (r.left - pad) + "px";
      ring.style.width = (r.width + pad * 2) + "px";
      ring.style.height = (r.height + pad * 2) + "px";

      const cardH = card.offsetHeight || 165;
      const cardW = card.offsetWidth || 320;
      const spaceBelow = window.innerHeight - r.bottom;
      let top = spaceBelow > cardH + 20 ? r.bottom + 14 : r.top - cardH - 14;
      top = Math.max(14, Math.min(window.innerHeight - cardH - 14, top));
      const left = Math.max(14, Math.min(window.innerWidth - cardW - 14, r.left + r.width / 2 - cardW / 2));
      card.style.top = top + "px";
      card.style.left = left + "px";
    });
  }

  function startSpotlight() {
    document.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.remove("open"));
    const homeBtn = document.querySelector('.nav-btn[data-tab="home"]');
    if (homeBtn) homeBtn.click();
    spotIdx = 0;
    renderSpotStep();
  }

  function closeSpotlight() {
    document.getElementById("spotOverlay").hidden = true;
    localStorage.setItem("goodnews_tutorial_done", "1");
  }

  document.getElementById("spotSkip")?.addEventListener("click", closeSpotlight);
  document.getElementById("spotNext")?.addEventListener("click", () => {
    if (spotIdx < SPOT_STEPS.length - 1) { spotIdx++; renderSpotStep(); }
    else closeSpotlight();
  });
  document.getElementById("btnStartTutorial")?.addEventListener("click", startSpotlight);

  let deferredPrompt = null;
  const btnInstall = document.getElementById('btn-install-pwa');
  const iosHint = document.getElementById('ios-install-hint');

  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);

  // Android / Chrome
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (!isStandalone && btnInstall) btnInstall.style.display = 'block';
  });

  btnInstall?.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted' && btnInstall) btnInstall.style.display = 'none';
    deferredPrompt = null;
  });

  // iOS (pas de beforeinstallprompt)
  if (isIOS && !isStandalone && iosHint) {
    iosHint.style.display = 'block';
  }

  window.quickAddMinutes = function(minsToAdd) {
    const hInput = document.getElementById("addH");
    const mInput = document.getElementById("addM");
    if (!hInput || !mInput) return;
    const total = (parseInt(hInput.value || 0, 10) * 60) + parseInt(mInput.value || 0, 10) + minsToAdd;
    hInput.value = Math.floor(total / 60);
    mInput.value = total % 60;
  };
})();

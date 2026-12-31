(() => {
  "use strict";

  const STORAGE_KEY = "miruleta.options.v1";
  const PITY_STORAGE_KEY = "miruleta.pity.v1";
  const APPEARANCE_STORAGE_KEY = "miruleta.appearance.v1";
  const WHEELS_STORAGE_KEY = "miruleta.wheels.v1";
  const ACTIVE_WHEEL_KEY = "miruleta.active-wheel.v1";
  const MAX_OPTIONS = 100;
  const TOTAL_UNITS = 10000;
  const TAU = Math.PI * 2;
  const DEFAULT_PITY_LIMIT = 70;
  const THEMES = {
    dark: {
      description: "Noche violeta · giros misteriosos",
      ornament: "✦",
      mascot: "🦉",
      effect: "sparkles",
      particles: ["✦", "✧", "·", "✦", "✧", "·", "✦", "✧"],
      themeColor: "#101322",
      waveform: "sine",
      spin: [150, 470],
      sounds: {
        win: [659, 880, 1047],
        miss: [392, 330],
        pity: [784, 988, 1319, 1568],
        theme: [523, 659],
      },
    },
    christmas: {
      description: "Pino, nieve y campanillas",
      ornament: "❄",
      mascot: "🎅",
      effect: "snow",
      particles: ["❄", "❅", "✧", "❄", "❅", "✦", "❄", "❅"],
      themeColor: "#10201d",
      waveform: "sine",
      spin: [196, 659],
      sounds: {
        win: [784, 988, 1175],
        miss: [392, 330],
        pity: [988, 1175, 1480, 1760],
        theme: [659, 784, 988],
      },
    },
    halloween: {
      description: "Noche de calabazas · eco embrujado",
      ornament: "☾",
      mascot: "👹",
      effect: "spooky",
      particles: ["🦇", "✦", "👻", "·", "🕸️", "✧", "🦇", "·"],
      themeColor: "#1b1221",
      waveform: "triangle",
      spin: [110, 392],
      sounds: {
        win: [523, 659, 784],
        miss: [220, 185, 146],
        pity: [392, 523, 659, 784],
        theme: [311, 392, 523],
      },
    },
    autumn: {
      description: "Hojas cobrizas · tonos de madera",
      ornament: "🍂",
      mascot: "🦊",
      effect: "leaves",
      particles: ["🍂", "🍁", "·", "🍁", "🍂", "·", "🍁", "🍂"],
      themeColor: "#211713",
      waveform: "triangle",
      spin: [130, 440],
      sounds: {
        win: [587, 698, 880],
        miss: [294, 220],
        pity: [587, 698, 880, 1047],
        theme: [440, 587, 698],
      },
    },
    spring: {
      description: "Flores frescas · melodías alegres",
      ornament: "✿",
      mascot: "🐰",
      effect: "petals",
      particles: ["🌸", "✿", "·", "🌼", "✿", "·", "🌸", "✿"],
      themeColor: "#1a1725",
      waveform: "sine",
      spin: [175, 587],
      sounds: {
        win: [659, 784, 988],
        miss: [349, 294],
        pity: [784, 988, 1175, 1397],
        theme: [523, 659, 784],
      },
    },
    summer: {
      description: "Atardecer marino · brillo tropical",
      ornament: "☀",
      mascot: "🌞",
      effect: "sunshine",
      particles: ["☀", "✧", "·", "🌺", "✧", "·", "☀", "✧"],
      themeColor: "#102020",
      waveform: "triangle",
      spin: [165, 523],
      sounds: {
        win: [587, 740, 988],
        miss: [330, 262],
        pity: [740, 988, 1175, 1480],
        theme: [494, 587, 740],
      },
    },
    winter: {
      description: "Hielo azul · campanas cristalinas",
      ornament: "❄",
      mascot: "⛄",
      effect: "snow",
      particles: ["❄", "❅", "✧", "❄", "❅", "✦", "❄", "❅"],
      themeColor: "#111b2b",
      waveform: "sine",
      spin: [147, 523],
      sounds: {
        win: [880, 1047, 1319],
        miss: [440, 370],
        pity: [1047, 1319, 1568, 1760],
        theme: [698, 880, 1047],
      },
    },
  };
  const DEFAULT_OPTIONS = [
    { name: "Premio legendario", chance: 5, color: "#f46e62" },
    { name: "Premio épico", chance: 10, color: "#f5b94c" },
    { name: "Premio raro", chance: 15, color: "#57c9a5" },
    { name: "Premio común", chance: 20, color: "#6686ed" },
    { name: "Premio extra", chance: 10, color: "#b180eb" },
    { name: "Premio sorpresa", chance: 10, color: "#ef83b5" },
  ];
  const TEMPLATE_COLORS = [
    "#f46e62", "#f5b94c", "#57c9a5", "#6686ed", "#b180eb",
    "#ef83b5", "#38b7c5", "#a8c75b", "#ed914c", "#8a9bb8",
    "#d85c8a", "#66a8d8",
  ];
  const WHEEL_TEMPLATES = [
    {
      id: "months",
      name: "Meses",
      icon: "📅",
      description: "Los doce meses del año",
      options: buildEqualOptions(
        ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"],
        TEMPLATE_COLORS,
        8.33,
      ),
    },
    {
      id: "colors",
      name: "Colores",
      icon: "🎨",
      description: "Una rueda llena de color",
      options: buildEqualOptions(
        ["Rojo", "Naranja", "Amarillo", "Verde", "Turquesa", "Azul", "Violeta", "Rosa"],
        ["#f03b55", "#f47b37", "#f5d547", "#45bd67", "#27b9ae", "#3889d8", "#8a5bd6", "#e95c9f"],
        12.5,
      ),
    },
    {
      id: "numbers",
      name: "Números",
      icon: "🔢",
      description: "Del 1 al 10, todos cuentan",
      options: buildEqualOptions(
        ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
        TEMPLATE_COLORS,
        10,
      ),
    },
    {
      id: "dice",
      name: "Dado",
      icon: "🎲",
      description: "Seis caras para decidir",
      options: buildEqualOptions(
        ["1", "2", "3", "4", "5", "6"],
        TEMPLATE_COLORS,
        0,
      ).map((option, index) => ({ ...option, chance: index < 4 ? 16.67 : 16.66 })),
    },
    {
      id: "rps",
      name: "Piedra, papel o tijera",
      icon: "✊",
      description: "El clásico para desempatar",
      options: buildEqualOptions(
        ["Piedra", "Papel", "Tijera"],
        ["#64748b", "#35a9c5", "#e8a52f"],
        33.33,
      ),
    },
    {
      id: "yes-no",
      name: "Sí / No",
      icon: "✨",
      description: "Una respuesta sin vueltas",
      options: [
        { name: "Sí", chance: 50, color: "#21bd91" },
        { name: "No", chance: 50, color: "#344052" },
      ],
    },
    {
      id: "win-lose",
      name: "Gana o pierde",
      icon: "🏆",
      description: "¿Te toca ganar esta vez?",
      options: [
        { name: "Ganas", chance: 50, color: "#43bf83" },
        { name: "Pierdes", chance: 50, color: "#ea5969" },
      ],
    },
    {
      id: "gachapon",
      name: "Gachapón",
      icon: "💎",
      description: "Rarezas y garantía Pity a 70",
      pityTargetIndex: 3,
      options: [
        { name: "Común", chance: 60, color: "#64748b" },
        { name: "Raro", chance: 25, color: "#3a9ada" },
        { name: "Épico", chance: 10, color: "#a36be0" },
        { name: "Legendario", chance: 5, color: "#f1bd4e" },
      ],
    },
  ];
  const canvas = document.querySelector("#wheel");
  const context = canvas.getContext("2d");
  const list = document.querySelector("#options-list");
  const totalPill = document.querySelector("#total-pill");
  const summary = document.querySelector("#wheel-summary");
  const count = document.querySelector("#slot-count");
  const spinButton = document.querySelector("#spin-button");
  const spinTenButton = document.querySelector("#spin-ten-button");
  const hint = document.querySelector("#wheel-hint");
  const resultCard = document.querySelector("#result-card");
  const resultLabel = document.querySelector("#result-label");
  const resultName = document.querySelector("#result-name");
  const resultChance = document.querySelector("#result-chance");
  const nextButton = document.querySelector("#next-button");
  const pityEnabledInput = document.querySelector("#pity-enabled");
  const pityTargetSelect = document.querySelector("#pity-target");
  const pityLimitInput = document.querySelector("#pity-limit");
  const pityCountLabel = document.querySelector("#pity-count");
  const pityStatus = document.querySelector("#pity-status");
  const pityResetButton = document.querySelector("#pity-reset");
  const addForm = document.querySelector("#add-option-form");
  const toast = document.querySelector("#toast");
  const themeSelect = document.querySelector("#season-select");
  const seasonDescription = document.querySelector("#season-description");
  const seasonOrnament = document.querySelector("#season-ornament");
  const mascotInput = document.querySelector("#season-mascot-input");
  const seasonMascot = document.querySelector("#season-mascot");
  const seasonalEffects = document.querySelector("#seasonal-effects");
  const effectToggle = document.querySelector("#effect-toggle");
  const effectIcon = document.querySelector("#effect-icon");
  const effectLabel = document.querySelector("#effect-label");
  const soundToggle = document.querySelector("#sound-toggle");
  const soundIcon = document.querySelector("#sound-icon");
  const soundLabel = document.querySelector("#sound-label");
  const galleryView = document.querySelector("#gallery-view");
  const editorView = document.querySelector("#wheel-editor-view");
  const savedWheelList = document.querySelector("#saved-wheel-list");
  const templateList = document.querySelector("#wheel-template-list");
  const backToGalleryButton = document.querySelector("#back-to-gallery");
  const createBlankWheelButton = document.querySelector("#create-blank-wheel");
  const activeWheelKind = document.querySelector("#active-wheel-kind");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let options = loadOptions();
  let pity = loadPity();
  if (!options.some((option) => option.id === pity.targetId)) {
    pity.targetId = options[0].id;
  }
  let wheels = loadWheels(options, pity);
  let activeWheelId = loadActiveWheelId(wheels);
  const initialWheel = wheels.find((wheel) => wheel.id === activeWheelId);
  options = initialWheel.options.map(normalizeOption);
  pity = normalizePity(initialWheel.pity, options);
  let appearance = loadAppearance();
  let audioContext = null;
  let isSpinning = false;
  let isBatchRunning = false;
  let batchPullsRemaining = 0;
  let spinToken = 0;
  let rotation = 0;
  let toastTimer;

  function createId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  }

  function buildEqualOptions(names, colors, chance) {
    return names.map((name, index) => ({
      name,
      chance,
      color: colors[index % colors.length],
    }));
  }

  function normalizeOption(option) {
    const chance = Number(option.chance);
    return {
      id: typeof option.id === "string" ? option.id : createId(),
      name: typeof option.name === "string" ? option.name.slice(0, 28) : "Espacio",
      chance: Number.isFinite(chance) ? chance : 0,
      color: /^#[0-9a-f]{6}$/i.test(option.color) ? option.color : "#a58bff",
    };
  }

  function loadOptions() {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (Array.isArray(stored) && stored.length > 0 && stored.length <= MAX_OPTIONS) {
        return stored.map(normalizeOption);
      }
    } catch (error) {
      console.warn("No se pudo leer la ruleta guardada; se usarán los espacios iniciales.", error);
    }
    return DEFAULT_OPTIONS.map((option) => ({ ...option, id: createId() }));
  }

  function loadPity() {
    try {
      const stored = JSON.parse(localStorage.getItem(PITY_STORAGE_KEY));
      if (stored && typeof stored === "object") {
        const limit = Number(stored.limit);
        const misses = Number(stored.misses);
        return {
          enabled: stored.enabled === true,
          targetId: typeof stored.targetId === "string" ? stored.targetId : "",
          limit: Number.isInteger(limit) && limit >= 1 && limit <= 9999
            ? limit
            : DEFAULT_PITY_LIMIT,
          misses: Number.isInteger(misses) && misses >= 0 ? misses : 0,
        };
      }
    } catch (error) {
      console.warn("No se pudo leer el pity guardado; se usarán los valores iniciales.", error);
    }
    return {
      enabled: true,
      targetId: options[0].id,
      limit: DEFAULT_PITY_LIMIT,
      misses: 0,
    };
  }

  function normalizePity(value, wheelOptions) {
    const limit = Number(value && value.limit);
    const targetId = value && typeof value.targetId === "string" ? value.targetId : "";
    const validTarget = wheelOptions.some((option) => option.id === targetId);
    const misses = Number(value && value.misses);
    return {
      enabled: Boolean(value && value.enabled === true),
      targetId: validTarget ? targetId : wheelOptions[0].id,
      limit: Number.isInteger(limit) && limit >= 1 && limit <= 9999
        ? limit
        : DEFAULT_PITY_LIMIT,
      misses: validTarget && Number.isInteger(misses) && misses >= 0 ? misses : 0,
    };
  }

  function loadWheels(fallbackOptions, fallbackPity) {
    try {
      const stored = JSON.parse(localStorage.getItem(WHEELS_STORAGE_KEY));
      if (Array.isArray(stored) && stored.length > 0) {
        const seen = new Set();
        const restored = stored.filter((wheel) => {
          if (!wheel || typeof wheel.id !== "string" || seen.has(wheel.id)
            || !Array.isArray(wheel.options) || wheel.options.length === 0
            || wheel.options.length > MAX_OPTIONS) return false;
          seen.add(wheel.id);
          return true;
        }).map((wheel) => {
          const wheelOptions = wheel.options.map(normalizeOption);
          return {
            id: wheel.id,
            name: typeof wheel.name === "string" && wheel.name.trim()
              ? wheel.name.trim().slice(0, 32)
              : "Mi ruleta",
            kind: wheel.kind === "original" ? "original" : "saved",
            createdAt: Number.isFinite(Number(wheel.createdAt)) ? Number(wheel.createdAt) : 0,
            options: wheelOptions,
            pity: normalizePity(wheel.pity, wheelOptions),
          };
        });
        if (restored.length > 0) return restored;
      }
    } catch (error) {
      console.warn("No se pudo leer la colección de ruletas; se conservará la ruleta guardada.", error);
    }
    return [{
      id: createId(),
      name: "Mi ruleta",
      kind: "original",
      createdAt: Date.now(),
      options: fallbackOptions.map(normalizeOption),
      pity: normalizePity(fallbackPity, fallbackOptions),
    }];
  }

  function loadActiveWheelId(wheelCollection) {
    try {
      const storedId = localStorage.getItem(ACTIVE_WHEEL_KEY);
      if (wheelCollection.some((wheel) => wheel.id === storedId)) return storedId;
    } catch (error) {
      console.warn("No se pudo leer la ruleta activa; se abrirá la primera guardada.", error);
    }
    return wheelCollection[0].id;
  }

  function loadAppearance() {
    try {
      const stored = JSON.parse(localStorage.getItem(APPEARANCE_STORAGE_KEY));
      if (stored && typeof stored === "object") {
        return {
          theme: Object.prototype.hasOwnProperty.call(THEMES, stored.theme) ? stored.theme : "dark",
          sound: stored.sound !== false,
          mascot: typeof stored.mascot === "string" ? Array.from(stored.mascot).slice(0, 3).join("") : "",
          effects: stored.effects !== false,
        };
      }
    } catch (error) {
      console.warn("No se pudo leer el ambiente guardado; se usará el estilo nocturno.", error);
    }
    return { theme: "dark", sound: true, mascot: "", effects: true };
  }

  function saveOptions() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(options));
    } catch (error) {
      console.error("No se pudo guardar la ruleta en este dispositivo.", error);
      showToast("No se pudo guardar. Revisa el espacio disponible del navegador.");
    }
    persistWheelCollection();
  }

  function savePity() {
    try {
      localStorage.setItem(PITY_STORAGE_KEY, JSON.stringify(pity));
    } catch (error) {
      console.error("No se pudo guardar la configuración de pity.", error);
      showToast("No se pudo guardar el contador de pity en este dispositivo.");
    }
    persistWheelCollection();
  }

  function persistWheelCollection() {
    const activeWheel = wheels.find((wheel) => wheel.id === activeWheelId);
    if (activeWheel) {
      activeWheel.options = options.map(normalizeOption);
      activeWheel.pity = { ...pity };
    }
    try {
      localStorage.setItem(WHEELS_STORAGE_KEY, JSON.stringify(wheels));
      localStorage.setItem(ACTIVE_WHEEL_KEY, activeWheelId);
    } catch (error) {
      console.error("No se pudo guardar la colección de ruletas.", error);
      showToast("No se pudo guardar la colección. Revisa el espacio disponible del navegador.");
    }
  }

  function saveAppearance() {
    try {
      localStorage.setItem(APPEARANCE_STORAGE_KEY, JSON.stringify(appearance));
    } catch (error) {
      console.error("No se pudo guardar el ambiente de la ruleta.", error);
      showToast("No se pudo guardar el ambiente en este dispositivo.");
    }
  }

  function applyAppearance() {
    const theme = THEMES[appearance.theme];
    document.body.dataset.theme = appearance.theme;
    document.body.dataset.ornament = theme.ornament;
    document.body.dataset.effects = appearance.effects ? "on" : "off";
    themeSelect.value = appearance.theme;
    seasonDescription.textContent = theme.description;
    seasonOrnament.textContent = theme.ornament;
    if (document.activeElement !== mascotInput) mascotInput.value = appearance.mascot;
    mascotInput.placeholder = theme.mascot;
    seasonMascot.textContent = appearance.mascot || theme.mascot;
    seasonMascot.setAttribute(
      "aria-label",
      `Personaje: ${appearance.mascot || theme.mascot}. Escribe otro en el campo Personaje para personalizarlo.`,
    );
    seasonalEffects.dataset.effect = theme.effect;
    seasonalEffects.innerHTML = theme.particles.map((particle) => (
      `<span class="effect-particle">${escapeAttribute(particle)}</span>`
    )).join("");
    seasonalEffects.hidden = !appearance.effects;
    effectToggle.setAttribute("aria-pressed", String(appearance.effects));
    effectToggle.setAttribute(
      "aria-label",
      appearance.effects ? "Desactivar efectos estacionales" : "Activar efectos estacionales",
    );
    effectIcon.textContent = appearance.effects ? "✨" : "·";
    effectLabel.textContent = appearance.effects ? "Efectos activados" : "Efectos apagados";
    soundToggle.setAttribute("aria-pressed", String(appearance.sound));
    soundToggle.setAttribute(
      "aria-label",
      appearance.sound ? "Desactivar sonidos" : "Activar sonidos",
    );
    soundIcon.textContent = appearance.sound ? "♫" : "♪";
    soundLabel.textContent = appearance.sound ? "Sonidos activados" : "Sonido silenciado";
    document.querySelector('meta[name="theme-color"]').content = theme.themeColor;
  }

  function disableUnavailableSound(error) {
    console.warn("No se pudo reproducir el sonido ambiental.", error);
    appearance.sound = false;
    saveAppearance();
    applyAppearance();
    showToast("El navegador no pudo reproducir el sonido; puedes seguir usando la ruleta.");
  }

  function getAudioContext() {
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) {
      disableUnavailableSound(new Error("Web Audio API no disponible."));
      return null;
    }
    try {
      if (!audioContext) audioContext = new AudioContextConstructor();
      if (audioContext.state === "suspended") {
        audioContext.resume().catch(disableUnavailableSound);
      }
      return audioContext;
    } catch (error) {
      disableUnavailableSound(error);
      return null;
    }
  }

  function scheduleTone(audio, frequency, start, duration, waveform, volume, endFrequency = frequency) {
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = waveform;
    oscillator.frequency.setValueAtTime(frequency, start);
    oscillator.frequency.exponentialRampToValueAtTime(endFrequency, start + duration);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.025);
  }

  function playSpinSound() {
    if (!appearance.sound) return;
    try {
      const audio = getAudioContext();
      if (!audio) return;
      const [startFrequency, endFrequency] = THEMES[appearance.theme].spin;
      scheduleTone(
        audio,
        startFrequency,
        audio.currentTime,
        0.32,
        THEMES[appearance.theme].waveform,
        0.025,
        endFrequency,
      );
    } catch (error) {
      disableUnavailableSound(error);
    }
  }

  function playSeasonSound(kind) {
    if (!appearance.sound) return;
    try {
      const audio = getAudioContext();
      if (!audio) return;
      const theme = THEMES[appearance.theme];
      const notes = theme.sounds[kind];
      const start = audio.currentTime;
      const volume = kind === "pity" ? 0.055 : 0.04;
      notes.forEach((frequency, index) => {
        scheduleTone(
          audio,
          frequency,
          start + index * 0.11,
          0.22,
          theme.waveform,
          volume,
        );
      });
    } catch (error) {
      disableUnavailableSound(error);
    }
  }

  function getPityTarget() {
    return options.find((option) => option.id === pity.targetId) || null;
  }

  function isPityDue() {
    return pity.enabled
      && Boolean(getPityTarget())
      && pity.misses + 1 >= pity.limit;
  }

  function renderPityTargets() {
    pityTargetSelect.innerHTML = options.map((option) => `
      <option value="${escapeAttribute(option.id)}">${escapeAttribute(option.name)} · ${escapeAttribute(option.color)}</option>
    `).join("");
    pityTargetSelect.value = pity.targetId;
  }

  function updatePityStatus() {
    const target = getPityTarget();
    pityEnabledInput.checked = pity.enabled;
    pityLimitInput.value = String(pity.limit);
    pityCountLabel.textContent = `Pity: ${pity.misses} / ${pity.limit}`;
    if (!pity.enabled) {
      pityStatus.textContent = "Modo gachapón desactivado; el progreso queda guardado.";
    } else if (isPityDue()) {
      pityStatus.textContent = `Siguiente tirada garantizada: ${target.name}.`;
    } else if (target) {
      const remaining = Math.max(0, pity.limit - pity.misses);
      pityStatus.textContent = `Garantía: ${target.name} · faltan ${remaining} ${remaining === 1 ? "tirada" : "tiradas"}.`;
    } else {
      pityStatus.textContent = "Elige un premio para la garantía.";
    }
  }

  function chanceUnits(option) {
    const chance = Number(option.chance);
    if (!Number.isFinite(chance) || chance < 0 || chance > 100) return null;
    return Math.round(chance * 100);
  }

  function currentTotalUnits() {
    const values = options.map(chanceUnits);
    if (values.some((value) => value === null)) return null;
    return values.reduce((total, value) => total + value, 0);
  }

  function formatChance(chance) {
    return `${new Intl.NumberFormat("es", { maximumFractionDigits: 2 }).format(chance)}%`;
  }

  function escapeAttribute(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll('"', "&quot;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  }

  function getPreviewGradient(wheelOptions) {
    const units = wheelOptions.map((option) => chanceUnits(option));
    if (units.some((value) => value === null)) return "conic-gradient(#41445b, #41445b)";
    const total = units.reduce((sum, value) => sum + value, 0);
    const denominator = Math.max(TOTAL_UNITS, total);
    let current = 0;
    const stops = wheelOptions.flatMap((option, index) => {
      const segmentUnits = units[index];
      if (segmentUnits <= 0) return [];
      const start = (current / denominator) * 360;
      current += segmentUnits;
      const end = (current / denominator) * 360;
      return [`${option.color} ${start}deg ${end}deg`];
    });
    if (total < TOTAL_UNITS) {
      stops.push(`var(--miss-slice) ${(total / TOTAL_UNITS) * 360}deg 360deg`);
    }
    return `conic-gradient(from -90deg, ${stops.join(", ")})`;
  }

  function renderGallery() {
    const savedWheels = [...wheels].sort((first, second) => {
      if (first.kind === "original") return -1;
      if (second.kind === "original") return 1;
      return second.createdAt - first.createdAt;
    });
    savedWheelList.innerHTML = savedWheels.map((wheel) => {
      const isOriginal = wheel.kind === "original";
      const pitySummary = wheel.pity.enabled
        ? `Pity ${wheel.pity.misses}/${wheel.pity.limit}`
        : "Pity desactivado";
      const summaryText = `${wheel.options.length} espacios · ${pitySummary}`;
      return `
        <article class="wheel-tile saved-wheel-tile${wheel.id === activeWheelId ? " is-active" : ""}">
          <button class="wheel-tile-main" type="button" data-open-wheel="${escapeAttribute(wheel.id)}" aria-label="Abrir ${escapeAttribute(wheel.name)}">
            <span class="mini-wheel" style="--mini-gradient: ${getPreviewGradient(wheel.options)}" aria-hidden="true">
              <span class="mini-wheel-center">${isOriginal ? "✳" : "↻"}</span>
            </span>
            <span class="wheel-tile-copy">
              <strong>${escapeAttribute(wheel.name)}</strong>
              <small>${escapeAttribute(summaryText)}</small>
              <span class="wheel-tile-action">${wheel.id === activeWheelId ? "Continuar" : "Abrir"} <span aria-hidden="true">→</span></span>
            </span>
          </button>
          ${isOriginal ? "" : `<button class="delete-wheel-button" type="button" data-delete-wheel="${escapeAttribute(wheel.id)}" aria-label="Eliminar ${escapeAttribute(wheel.name)}">×</button>`}
        </article>
      `;
    }).join("");

    templateList.innerHTML = WHEEL_TEMPLATES.map((template) => `
      <button class="wheel-tile template-wheel-tile" type="button" data-create-template="${escapeAttribute(template.id)}">
        <span class="mini-wheel" style="--mini-gradient: ${getPreviewGradient(template.options)}" aria-hidden="true">
          <span class="mini-wheel-center">${template.icon}</span>
        </span>
        <span class="wheel-tile-copy">
          <strong>${escapeAttribute(template.name)}</strong>
          <small>${escapeAttribute(template.description)}</small>
          <span class="wheel-tile-action">Crear ruleta <span aria-hidden="true">＋</span></span>
        </span>
      </button>
    `).join("");
  }

  function createSavedWheel(name, sourceOptions, settings = {}) {
    const wheelOptions = sourceOptions.map((option) => normalizeOption({
      ...option,
      id: createId(),
    }));
    const targetIndex = Number.isInteger(settings.pityTargetIndex) ? settings.pityTargetIndex : 0;
    const wheel = {
      id: createId(),
      name,
      kind: "saved",
      createdAt: Date.now(),
      options: wheelOptions,
      pity: {
        enabled: settings.pityEnabled === true,
        targetId: wheelOptions[Math.min(targetIndex, wheelOptions.length - 1)].id,
        limit: DEFAULT_PITY_LIMIT,
        misses: 0,
      },
    };
    wheels.push(wheel);
    openWheel(wheel.id);
  }

  function openWheel(wheelId) {
    if (isSpinning || isBatchRunning) return;
    const wheel = wheels.find((item) => item.id === wheelId);
    if (!wheel) return;
    persistWheelCollection();
    activeWheelId = wheel.id;
    options = wheel.options.map(normalizeOption);
    pity = normalizePity(wheel.pity, options);
    galleryView.hidden = true;
    editorView.hidden = false;
    document.body.classList.add("is-editing-wheel");
    backToGalleryButton.hidden = false;
    activeWheelKind.textContent = wheel.kind === "original"
      ? "TÚ PONES LAS REGLAS"
      : wheel.name.toLocaleUpperCase("es");
    resultCard.hidden = true;
    rotation = 0;
    renderList();
    renderPityTargets();
    canvas.style.transitionDuration = "0ms";
    canvas.style.transform = "rotate(0rad)";
    canvas.getBoundingClientRect();
    canvas.style.transitionDuration = "";
    drawWheel();
    updateStatus();
    saveOptions();
    savePity();
    persistWheelCollection();
    window.scrollTo(0, 0);
  }

  function showGallery() {
    if (isSpinning || isBatchRunning) return;
    persistWheelCollection();
    renderGallery();
    editorView.hidden = true;
    galleryView.hidden = false;
    document.body.classList.remove("is-editing-wheel");
    backToGalleryButton.hidden = true;
    window.scrollTo(0, 0);
  }

  function deleteSavedWheel(wheelId) {
    const wheel = wheels.find((item) => item.id === wheelId);
    if (!wheel || wheel.kind === "original") return;
    if (!window.confirm(`¿Eliminar la ruleta “${wheel.name}”? Esta acción no se puede deshacer.`)) return;
    persistWheelCollection();
    wheels = wheels.filter((item) => item.id !== wheelId);
    if (activeWheelId === wheelId) {
      const fallback = wheels.find((item) => item.kind === "original") || wheels[0];
      activeWheelId = fallback.id;
      options = fallback.options.map(normalizeOption);
      pity = normalizePity(fallback.pity, options);
      saveOptions();
      savePity();
      renderGallery();
      return;
    }
    persistWheelCollection();
    renderGallery();
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3200);
  }

  function renderList() {
    list.innerHTML = options.map((option) => `
      <div class="option-row" data-id="${escapeAttribute(option.id)}">
        <input class="option-color" data-field="color" type="color" value="${escapeAttribute(option.color)}" aria-label="Color de ${escapeAttribute(option.name)}">
        <input class="option-name" data-field="name" type="text" maxlength="28" value="${escapeAttribute(option.name)}" aria-label="Nombre del espacio">
        <label class="chance-wrap">
          <input class="option-chance" data-field="chance" type="number" min="0" max="100" step="0.01" value="${escapeAttribute(option.chance)}" inputmode="decimal" aria-label="Probabilidad de ${escapeAttribute(option.name)}">
          <span class="percent-sign">%</span>
        </label>
        <button class="remove-option" type="button" data-action="remove" aria-label="Eliminar ${escapeAttribute(option.name)}">×</button>
      </div>
    `).join("");
    updateStatus();
  }

  function updateStatus() {
    const total = currentTotalUnits();
    const valid = total !== null && total <= TOTAL_UNITS;
    const pityDue = isPityDue();
    const missUnits = valid ? TOTAL_UNITS - total : null;
    totalPill.textContent = total === null ? "—" : formatChance(total / 100);
    totalPill.setAttribute(
      "aria-label",
      valid
        ? `Probabilidad de obtener cualquier premio: ${formatChance(total / 100)}`
        : "La suma de probabilidades supera 100%",
    );
    totalPill.classList.toggle("is-valid", valid);
    totalPill.classList.toggle("is-invalid", !valid);
    summary.textContent = valid
      ? `${options.length} premios · ${formatChance(missUnits / 100)} sin premio`
      : `${options.length} premios · reduce el total a 100% o menos`;
    count.textContent = `${options.length} / ${MAX_OPTIONS}`;
    canvas.setAttribute(
      "aria-label",
      valid
        ? `Ruleta con ${options.length} premios y ${formatChance(missUnits / 100)} de probabilidad de Sin premio`
        : `Ruleta con ${options.length} premios; reduce la suma a 100% o menos`,
    );
    const canSpin = valid || pityDue;
    spinButton.disabled = isSpinning || isBatchRunning || !canSpin;
    spinTenButton.disabled = isSpinning || isBatchRunning || !canSpin;
    themeSelect.disabled = isSpinning || isBatchRunning;
    mascotInput.disabled = isSpinning || isBatchRunning;
    effectToggle.disabled = isSpinning || isBatchRunning;
    soundToggle.disabled = isSpinning || isBatchRunning;
    backToGalleryButton.disabled = isSpinning || isBatchRunning;
    nextButton.disabled = isBatchRunning && batchPullsRemaining > 0;
    updatePityStatus();
    if (isSpinning) {
      hint.textContent = "La suerte está echada…";
    } else if (isBatchRunning) {
      hint.textContent = `Tirada x10 en curso · quedan ${batchPullsRemaining}.`;
    } else if (!valid && pityDue) {
      hint.textContent = "La próxima tirada activa la garantía Pity.";
    } else if (!valid) {
      hint.textContent = "La suma de los premios no puede superar 100%.";
    } else if (missUnits > 0) {
      hint.textContent = `Probabilidad de no obtener premio: ${formatChance(missUnits / 100)}.`;
    } else {
      hint.textContent = "Cada premio tiene la probabilidad que elegiste.";
    }
  }

  function getWheelLayout(forcedTargetId = null) {
    const total = currentTotalUnits();
    if (total === null || total > TOTAL_UNITS) {
      const target = options.find((option) => option.id === forcedTargetId);
      if (target) {
        return {
          segments: [{ ...target, units: TOTAL_UNITS }],
          totalUnits: TOTAL_UNITS,
        };
      }
      return null;
    }

    const segments = options
      .map((option) => {
        const units = chanceUnits(option);
        return {
          ...option,
          units: units === 0 && option.id === forcedTargetId ? 100 : units,
        };
      })
      .filter((option) => option.units > 0);
    const missUnits = TOTAL_UNITS - total;
    if (missUnits > 0) {
      segments.push({
        name: "Sin premio",
        color: getComputedStyle(document.body).getPropertyValue("--miss-slice").trim() || "#454257",
        units: missUnits,
        isMiss: true,
      });
    }
    return {
      segments,
      totalUnits: segments.reduce((sum, option) => sum + option.units, 0),
    };
  }

  function getWheelMidpoint(optionId, forcedTargetId = null, isMiss = false) {
    const layout = getWheelLayout(forcedTargetId);
    if (!layout) return .5;
    let cumulative = 0;
    for (const segment of layout.segments) {
      if ((isMiss && segment.isMiss) || (!isMiss && segment.id === optionId)) {
        return (cumulative + segment.units / 2) / layout.totalUnits;
      }
      cumulative += segment.units;
    }
    return .5;
  }

  function drawWheel(forcedTargetId = null) {
    const width = canvas.width;
    const center = width / 2;
    const radius = width / 2 - 3;
    context.clearRect(0, 0, width, canvas.height);

    const layout = getWheelLayout(forcedTargetId);
    if (!layout) {
      context.beginPath();
      context.arc(center, center, radius, 0, TAU);
      context.fillStyle = getComputedStyle(document.body).getPropertyValue("--miss-slice").trim() || "#363047";
      context.fill();
      context.fillStyle = "#f5f6fb";
      context.font = "600 22px 'DM Sans', sans-serif";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText("Reduce el total", center, center - 98);
      context.fillText("a 100% o menos", center, center - 68);
      return;
    }

    let start = -Math.PI / 2;
    layout.segments.forEach((option) => {
      const span = (option.units / layout.totalUnits) * TAU;
      const end = start + span;
      context.beginPath();
      context.moveTo(center, center);
      context.arc(center, center, radius, start, end);
      context.closePath();
      context.fillStyle = option.color;
      context.fill();
      context.lineWidth = Math.min(2, Math.max(.1, radius * span * .15));
      context.strokeStyle = "rgba(26, 24, 42, .48)";
      context.stroke();

      if (span > 0.105) {
        const middle = start + span / 2;
        const textRadius = radius * 0.66;
        const maxWidth = Math.max(22, radius * Math.min(.92, span / .32));
        context.save();
        context.translate(
          center + Math.cos(middle) * textRadius,
          center + Math.sin(middle) * textRadius,
        );
        context.rotate(middle + Math.PI / 2);
        context.fillStyle = "#fff";
        context.shadowColor = "rgba(0, 0, 0, .42)";
        context.shadowBlur = 5;
        context.font = `700 ${Math.max(10, Math.min(18, radius * span * .3))}px 'DM Sans', sans-serif`;
        context.textAlign = "center";
        context.textBaseline = "middle";
        const label = option.name.length > 18 ? `${option.name.slice(0, 17)}…` : option.name;
        context.fillText(label, 0, 0, maxWidth);
        context.restore();
      }
      start = end;
    });
    context.beginPath();
    context.arc(center, center, radius, 0, TAU);
    context.lineWidth = 5;
    context.strokeStyle = "rgba(255, 255, 255, .7)";
    context.stroke();
  }

  function updateWheel() {
    drawWheel();
    updateStatus();
  }

  function setEditorLocked(locked) {
    list.querySelectorAll("input, button").forEach((control) => {
      control.disabled = locked;
    });
    Array.from(addForm.elements).forEach((control) => {
      control.disabled = locked;
    });
    [
      pityEnabledInput,
      pityTargetSelect,
      pityLimitInput,
      pityResetButton,
    ].forEach((control) => {
      control.disabled = locked;
    });
  }

  function pickUniform(units) {
    const range = 0x100000000;
    const limit = Math.floor(range / units) * units;
    const buffer = new Uint32Array(1);
    let value;
    do {
      window.crypto.getRandomValues(buffer);
      value = buffer[0];
    } while (value >= limit);
    return value % units;
  }

  function beginBatch(size) {
    if (isSpinning || isBatchRunning) return;
    const total = currentTotalUnits();
    if ((total === null || total > TOTAL_UNITS) && !isPityDue()) {
      showToast("Reduce las probabilidades de premio a 100% o menos para girar.");
      return;
    }
    isBatchRunning = size > 1;
    batchPullsRemaining = size > 1 ? size : 0;
    runPull();
  }

  function runPull() {
    if (isSpinning) return;
    const total = currentTotalUnits();
    const forcedPity = isPityDue();
    if ((total === null || total > TOTAL_UNITS) && !forcedPity) {
      isBatchRunning = false;
      batchPullsRemaining = 0;
      setEditorLocked(false);
      updateStatus();
      showToast("Reduce las probabilidades de premio a 100% o menos para girar.");
      return;
    }
    if (isBatchRunning) batchPullsRemaining -= 1;

    let winner = null;
    let isMiss = false;
    const pityPullNumber = pity.misses + 1;
    const pityLimit = pity.limit;
    if (forcedPity) {
      winner = getPityTarget();
    } else {
      const prizes = options
        .map((option) => ({ ...option, units: chanceUnits(option) }))
        .filter((option) => option.units > 0);
      const target = pickUniform(TOTAL_UNITS);
      let cumulative = 0;
      for (const option of prizes) {
        const next = cumulative + option.units;
        if (target < next) {
          winner = option;
          break;
        }
        cumulative = next;
      }
      isMiss = !winner;
    }

    if (!winner && !isMiss) {
      showToast("No se pudo seleccionar un resultado. Vuelve a intentarlo.");
      return;
    }

    const pityTargetId = pity.targetId;
    const pityActive = pity.enabled;
    const pityHit = pityActive && winner && winner.id === pityTargetId;
    const missChance = total === null ? 0 : (TOTAL_UNITS - total) / 100;
    if (pityActive) {
      pity.misses = pityHit ? 0 : pity.misses + 1;
      savePity();
    }

    const forcedTargetId = forcedPity ? winner.id : null;
    const winnerMidpoint = winner
      ? getWheelMidpoint(winner.id, forcedTargetId)
      : getWheelMidpoint(null, null, true);
    const batchPull = isBatchRunning;
    const reducedSpin = reducedMotion.matches;
    const duration = reducedSpin
      ? (batchPull ? 700 : 1200)
      : (batchPull ? 1300 : 5400);
    const transitionId = ++spinToken;
    isSpinning = true;
    resultCard.hidden = true;
    setEditorLocked(true);
    drawWheel(forcedTargetId);
    updateStatus();
    hint.textContent = "La suerte está echada…";
    playSpinSound();

    const targetRotation = ((1 - winnerMidpoint) * TAU) % TAU;
    const currentMod = ((rotation % TAU) + TAU) % TAU;
    const extraTurn = ((targetRotation - currentMod + TAU) % TAU);
    const spins = reducedSpin ? 1 : batchPull ? 3 : 6;
    rotation += spins * TAU + extraTurn;
    canvas.style.setProperty(
      "transition-duration",
      `${duration}ms`,
      reducedSpin ? "important" : "",
    );
    canvas.style.transform = `rotate(${rotation}rad)`;

    let finished = false;
    const finish = () => {
      if (finished || transitionId !== spinToken) return;
      finished = true;
      canvas.removeEventListener("transitionend", finish);
      isSpinning = false;
      drawWheel();
      resultLabel.textContent = forcedPity
        ? "¡GARANTIZADO! · PITY"
        : pityHit ? "¡PREMIO OBJETIVO!" : winner ? "¡PREMIO!" : "SIN PREMIO";
      resultName.textContent = winner ? winner.name : "Sin premio";
      resultChance.textContent = forcedPity
        ? `Garantizado en la tirada ${pityPullNumber} de ${pityLimit}.`
        : winner
          ? `Probabilidad configurada: ${formatChance(winner.chance)}`
          : `Probabilidad de no obtener premio: ${formatChance(missChance)}`;
      resultCard.classList.toggle("is-miss", !winner);
      resultCard.hidden = false;
      playSeasonSound(forcedPity ? "pity" : winner ? "win" : "miss");

      if (isBatchRunning && pityHit) batchPullsRemaining = 0;
      const continueBatch = isBatchRunning && batchPullsRemaining > 0;
      if (!continueBatch) {
        isBatchRunning = false;
        batchPullsRemaining = 0;
      }
      setEditorLocked(continueBatch);
      updateStatus();
      hint.textContent = continueBatch
        ? `Tirada x10 en curso · quedan ${batchPullsRemaining}.`
        : winner
          ? "Premio obtenido. Puedes seguir jugando cuando quieras."
          : "No salió premio. Pulsa Saltar para hacer otra tirada.";
      if (continueBatch) window.setTimeout(runPull, 500);
    };
    if (reducedSpin) {
      window.setTimeout(finish, duration + 100);
    } else {
      canvas.addEventListener("transitionend", finish, { once: true });
      window.setTimeout(() => {
        if (transitionId === spinToken && isSpinning) finish();
      }, duration + 600);
    }
  }

  list.addEventListener("input", (event) => {
    if (isSpinning || isBatchRunning) return;
    const field = event.target.dataset.field;
    if (!field) return;
    const row = event.target.closest(".option-row");
    const option = options.find((item) => item.id === row.dataset.id);
    if (!option) return;
    if (field === "name") {
      option.name = event.target.value.slice(0, 28);
    } else if (field === "color") {
      option.color = event.target.value;
    } else if (field === "chance") {
      const value = event.target.value;
      option.chance = value === "" ? 0 : Number(value);
      if (Number.isFinite(option.chance)) {
        option.chance = Math.max(0, Math.min(100, Math.round(option.chance * 100) / 100));
      }
    }
    saveOptions();
    if (field === "name" || field === "color") renderPityTargets();
    resultCard.hidden = true;
    updateWheel();
  });

  list.addEventListener("change", (event) => {
    if (isSpinning || isBatchRunning) return;
    const field = event.target.dataset.field;
    if (!field) return;
    const row = event.target.closest(".option-row");
    const option = options.find((item) => item.id === row.dataset.id);
    if (!option) return;
    if (field === "name") {
      option.name = event.target.value.trim() || "Espacio sin nombre";
      event.target.value = option.name;
    }
    if (field === "chance") {
      const value = Number(event.target.value);
      if (!Number.isFinite(value) || value < 0 || value > 100) {
        option.chance = 0;
        event.target.value = "0";
      } else {
        option.chance = Math.round(value * 100) / 100;
        event.target.value = String(option.chance);
      }
    }
    saveOptions();
    if (field === "name" || field === "color") renderPityTargets();
    resultCard.hidden = true;
    updateWheel();
  });

  list.addEventListener("click", (event) => {
    if (isSpinning || isBatchRunning) return;
    const button = event.target.closest("[data-action='remove']");
    if (!button) return;
    if (options.length <= 2) {
      showToast("Deja al menos dos espacios para que la ruleta pueda decidir.");
      return;
    }
    const row = button.closest(".option-row");
    const removedId = row.dataset.id;
    options = options.filter((option) => option.id !== removedId);
    if (pity.targetId === removedId) {
      pity.targetId = options[0].id;
      pity.misses = 0;
      savePity();
    }
    saveOptions();
    renderList();
    renderPityTargets();
    drawWheel();
    resultCard.hidden = true;
  });

  addForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (isSpinning || isBatchRunning) return;
    if (options.length >= MAX_OPTIONS) {
      showToast("Ya tienes el máximo de 100 espacios.");
      return;
    }
    const nameField = addForm.elements.name;
    const name = nameField.value.trim();
    if (!name) {
      nameField.focus();
      return;
    }
    options.push({
      id: createId(),
      name: name.slice(0, 28),
      chance: 0,
      color: addForm.elements.color.value,
    });
    saveOptions();
    renderList();
    renderPityTargets();
    drawWheel();
    resultCard.hidden = true;
    addForm.reset();
    addForm.elements.color.value = "#e87454";
    list.lastElementChild.scrollIntoView({ block: "nearest", behavior: "smooth" });
    list.lastElementChild.querySelector(".option-chance").focus();
  });

  pityEnabledInput.addEventListener("change", () => {
    if (isSpinning || isBatchRunning) return;
    pity.enabled = pityEnabledInput.checked;
    savePity();
    updateStatus();
  });

  pityTargetSelect.addEventListener("change", () => {
    if (isSpinning || isBatchRunning) return;
    pity.targetId = pityTargetSelect.value;
    pity.misses = 0;
    savePity();
    updateStatus();
  });

  pityLimitInput.addEventListener("change", () => {
    if (isSpinning || isBatchRunning) return;
    const limit = Number(pityLimitInput.value);
    if (!Number.isInteger(limit) || limit < 1 || limit > 9999) {
      showToast("El límite debe ser un número entero entre 1 y 9999.");
      updatePityStatus();
      return;
    }
    pity.limit = limit;
    savePity();
    updateStatus();
  });

  pityResetButton.addEventListener("click", () => {
    if (isSpinning || isBatchRunning) return;
    pity.misses = 0;
    savePity();
    updateStatus();
    showToast("Contador Pity reiniciado.");
  });

  backToGalleryButton.addEventListener("click", showGallery);
  createBlankWheelButton.addEventListener("click", () => {
    createSavedWheel("Nueva ruleta", DEFAULT_OPTIONS, { pityEnabled: true });
  });

  savedWheelList.addEventListener("click", (event) => {
    const openButton = event.target.closest("[data-open-wheel]");
    if (openButton) {
      openWheel(openButton.dataset.openWheel);
      return;
    }
    const deleteButton = event.target.closest("[data-delete-wheel]");
    if (deleteButton) deleteSavedWheel(deleteButton.dataset.deleteWheel);
  });

  templateList.addEventListener("click", (event) => {
    const templateButton = event.target.closest("[data-create-template]");
    if (!templateButton) return;
    const template = WHEEL_TEMPLATES.find((item) => item.id === templateButton.dataset.createTemplate);
    if (!template) return;
    createSavedWheel(template.name, template.options, {
      pityEnabled: template.id === "gachapon",
      pityTargetIndex: template.pityTargetIndex,
    });
  });

  themeSelect.addEventListener("change", () => {
    if (isSpinning || isBatchRunning) return;
    if (!Object.prototype.hasOwnProperty.call(THEMES, themeSelect.value)) return;
    appearance.theme = themeSelect.value;
    saveAppearance();
    applyAppearance();
    drawWheel();
    playSeasonSound("theme");
  });

  mascotInput.addEventListener("input", () => {
    if (isSpinning || isBatchRunning) return;
    appearance.mascot = Array.from(mascotInput.value.trim()).slice(0, 3).join("");
    if (mascotInput.value !== appearance.mascot) mascotInput.value = appearance.mascot;
    saveAppearance();
    applyAppearance();
  });

  effectToggle.addEventListener("click", () => {
    if (isSpinning || isBatchRunning) return;
    appearance.effects = !appearance.effects;
    saveAppearance();
    applyAppearance();
  });

  soundToggle.addEventListener("click", () => {
    appearance.sound = !appearance.sound;
    saveAppearance();
    applyAppearance();
    if (appearance.sound) playSeasonSound("theme");
  });

  spinButton.addEventListener("click", () => beginBatch(1));
  spinTenButton.addEventListener("click", () => beginBatch(10));
  nextButton.addEventListener("click", () => beginBatch(1));

  window.addEventListener("resize", () => {
    window.requestAnimationFrame(drawWheel);
  });

  applyAppearance();
  renderList();
  renderPityTargets();
  updatePityStatus();
  drawWheel();
  renderGallery();

  if ("serviceWorker" in navigator && window.isSecureContext) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch((error) => {
        console.warn("No se pudo preparar el modo sin conexión.", error);
      });
    });
  }
})();

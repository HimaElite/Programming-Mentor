/* ==============================================================================
   Debugging Detective — frontend client
   Vanilla JS, no build step. Handles UI state, API contract, and safe rendering.
   ============================================================================== */

"use strict";

/* ---------- Configuration ---------- */

const API_BASE = (() => {
  // Served by FastAPI -> same origin. Opened as a local file -> local backend.
  if (window.location.protocol === "file:") return "http://127.0.0.1:8000";
  return window.location.origin;
})();

const MAX_CODE = 25000;
const MAX_ERROR = 10000;
const REQUEST_TIMEOUT_MS = 90000;

const LEVELS = {
  1: {
    name: "Inform",
    badge: "L1 · Inform",
    badgeClass: "level-1-badge",
    tone: "tone-1",
    desc: "<strong>Level 1 · Inform:</strong> diagnostic questions and tiny experiments only. No corrected code."
  },
  2: {
    name: "Support",
    badge: "L2 · Support",
    badgeClass: "level-2-badge",
    tone: "tone-2",
    desc: "<strong>Level 2 · Support:</strong> the underlying concept and Socratic questions, but no replacement code."
  },
  3: {
    name: "Control",
    badge: "L3 · Control",
    badgeClass: "level-3-badge",
    tone: "tone-3",
    desc: "<strong>Level 3 · Control:</strong> pseudocode and a structural skeleton that you complete yourself."
  },
  4: {
    name: "Override",
    badge: "L4 · Override",
    badgeClass: "level-4-badge",
    tone: "tone-4",
    desc: "<strong>Level 4 · Override:</strong> the corrected solution, followed by reflection questions to check your understanding."
  }
};

const CATEGORY_LABELS = {
  syntax: "Syntax errors",
  runtime: "Runtime errors",
  logic: "Logical errors",
  context: "Insufficient context",
  insufficient_context: "Insufficient context"
};

const FOCUSABLE = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])"
].join(",");

/* ---------- State ---------- */

let currentLevel = 1;
let currentTheme = "light";
let currentLanguage = "en";
let conversationHistory = [];
let currentCode = "";
let currentError = "";
let currentSuspects = [];
let selectedSuspectId = null;
let sampleCases = [];
let busy = false;

/* ---------- DOM ---------- */

const themeToggleBtn = document.getElementById("themeToggleBtn");
const themeToggleLabel = document.getElementById("themeToggleLabel");
const langToggleBtn = document.getElementById("langToggleBtn");
const langToggleLabel = document.getElementById("langToggleLabel");

const intakePanel = document.querySelector(".intake-panel");
const intakeToggle = document.getElementById("intakeToggle");
const probeToggleBtn = document.getElementById("probeToggleBtn");
const chatPanel = document.querySelector(".chat-panel");
const chatToggle = document.getElementById("chatToggle");

const backendStatus = document.getElementById("backendStatus");
const sampleSelect = document.getElementById("sampleSelect");
const levelCard = document.getElementById("levelCard");
const levelBadge = document.getElementById("levelBadge");
const levelDesc = document.getElementById("levelDesc");
const levelButtons = Array.from(document.querySelectorAll(".level-btn"));
const codeInput = document.getElementById("codeInput");
const errorInput = document.getElementById("errorInput");
const codeCount = document.getElementById("codeCount");
const errorCount = document.getElementById("errorCount");
const codeError = document.getElementById("codeError");
const intakeForm = document.getElementById("intakeForm");
const submitDebugBtn = document.getElementById("submitDebugBtn");
const resetBtn = document.getElementById("resetBtn");
const suspectsContainer = document.getElementById("suspectsContainer");
const suspectsCount = document.getElementById("suspectsCount");
const boardPanel = document.querySelector(".board-panel");
const boardToggle = document.getElementById("boardToggle");
const boardBody = document.getElementById("boardBody");
const investigationCol = document.querySelector(".investigation");
const probeContainer = document.getElementById("probeContainer");
const probeDesc = document.getElementById("probeDesc");
const probeCode = document.getElementById("probeCode");
const probeLookFor = document.getElementById("probeLookFor");
const copyProbeBtn = document.getElementById("copyProbeBtn");
const chatMessages = document.getElementById("chatMessages");
const turnsCount = document.getElementById("turnsCount");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const sendBtn = document.getElementById("sendBtn");
const quickReplies = document.getElementById("quickReplies");

const onboardingBtn = document.getElementById("onboardingBtn");
const onboardingModal = document.getElementById("onboardingModal");
const closeOnboardingBtn = document.getElementById("closeOnboardingBtn");
const onboardingTabs = document.querySelector(".onboarding-tabs");
const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
const stagePanels = Array.from(document.querySelectorAll(".onboarding-stage"));
const loadStage1ExampleBtn = document.getElementById("loadStage1ExampleBtn");

const handoverBtn = document.getElementById("handoverBtn");
const handoverModal = document.getElementById("handoverModal");
const closeHandoverBtn = document.getElementById("closeHandoverBtn");
const cancelHandoverBtn = document.getElementById("cancelHandoverBtn");
const copyHandoverBtn = document.getElementById("copyHandoverBtn");
const handoverSummary = document.getElementById("handoverSummary");
const handoverNotes = document.getElementById("handoverNotes");

const confirmModal = document.getElementById("confirmModal");
const confirmTitle = document.getElementById("confirmTitle");
const confirmMessage = document.getElementById("confirmMessage");
const confirmOkBtn = document.getElementById("confirmOkBtn");
const confirmCancelBtn = document.getElementById("confirmCancelBtn");
const confirmCloseBtn = document.getElementById("confirmCloseBtn");

const toastRegion = document.getElementById("toastRegion");

/* ---------- Safe Storage Helpers ---------- */

function safeGet(key) {
  try {
    return localStorage.getItem(key);
  } catch (_) {
    return null;
  }
}

function safeSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (_) {}
}

/* ---------- Bootstrap ---------- */

function bootApp() {
  initTheme();
  initLanguage();
  setupEventListeners();
  setAssistanceLevel(1, { announce: false });
  updateCounts();
  updateTurnsCount();
  checkBackendHealth();
  loadSampleCases();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootApp);
} else {
  bootApp();
}

/* ---------- Event wiring ---------- */

function setupEventListeners() {
  if (themeToggleBtn) themeToggleBtn.addEventListener("click", toggleTheme);
  if (langToggleBtn) langToggleBtn.addEventListener("click", toggleLanguage);

  if (intakeToggle) intakeToggle.addEventListener("click", toggleIntake);
  if (boardToggle) boardToggle.addEventListener("click", toggleBoard);
  if (probeToggleBtn) probeToggleBtn.addEventListener("click", toggleProbe);
  if (chatToggle) chatToggle.addEventListener("click", toggleChat);

  levelButtons.forEach((btn, idx) => {
    btn.addEventListener("click", () => handleLevelClick(Number(btn.dataset.level)));
    btn.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const dir = currentLanguage === "ar"
        ? (event.key === "ArrowLeft" ? 1 : -1)
        : (event.key === "ArrowRight" ? 1 : -1);
      const next = levelButtons[(idx + dir + levelButtons.length) % levelButtons.length];
      if (next) {
        next.focus();
        handleLevelClick(Number(next.dataset.level));
      }
    });
  });

  codeInput.addEventListener("input", () => {
    updateCount(codeInput, codeCount, MAX_CODE);
    clearFieldError();
  });
  errorInput.addEventListener("input", () => updateCount(errorInput, errorCount, MAX_ERROR));

  sampleSelect.addEventListener("change", handleSampleSelect);
  intakeForm.addEventListener("submit", handleIntakeSubmit);
  chatForm.addEventListener("submit", handleChatSubmit);
  resetBtn.addEventListener("click", handleResetCase);

  quickReplies.addEventListener("click", (event) => {
    const button = event.target.closest(".quick-btn");
    if (!button || busy) return;
    chatInput.value = button.dataset.msg || "";
    if (typeof chatForm.requestSubmit === "function") {
      chatForm.requestSubmit();
    } else {
      chatForm.dispatchEvent(new Event("submit", { cancelable: true }));
    }
  });

  copyProbeBtn.addEventListener("click", () => {
    copyText(probeCode.textContent || "", "Probe code copied.");
  });

  // Copy buttons inside rendered code blocks
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-copy-code]");
    if (!button) return;
    const block = button.closest(".code-block");
    const code = block ? block.querySelector("pre") : null;
    copyText(code ? code.textContent : "", "Code copied.");
  });

  // Onboarding
  onboardingBtn.addEventListener("click", () => {
    openModal(onboardingModal);
  });
  closeOnboardingBtn.addEventListener("click", () => closeModal(onboardingModal));
  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => switchOnboardingTab(btn.dataset.tab));
  });
  onboardingTabs.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    const index = tabButtons.indexOf(document.activeElement);
    if (index === -1) return;
    event.preventDefault();
    const nextIndex = (index + (event.key === "ArrowRight" ? 1 : -1) + tabButtons.length) % tabButtons.length;
    const next = tabButtons[nextIndex];
    next.focus();
    switchOnboardingTab(next.dataset.tab);
  });
  loadStage1ExampleBtn.addEventListener("click", loadStage1DemoCase);

  // Handover
  handoverBtn.addEventListener("click", openHandoverModal);
  closeHandoverBtn.addEventListener("click", () => closeModal(handoverModal));
  cancelHandoverBtn.addEventListener("click", () => closeModal(handoverModal));
  copyHandoverBtn.addEventListener("click", copyHandoverPackage);

  // Confirm dialog
  confirmOkBtn.addEventListener("click", () => resolveConfirm(true));
  confirmCancelBtn.addEventListener("click", () => resolveConfirm(false));

  window.addEventListener("resize", refreshBoardFade);
  confirmCloseBtn.addEventListener("click", () => resolveConfirm(false));
  confirmModal.addEventListener("click", (event) => {
    if (event.target === confirmModal) resolveConfirm(false);
  });

  // Backdrop click for standard modals
  [onboardingModal, handoverModal].forEach((overlay) => {
    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) closeModal(overlay);
    });
  });
}

/* ---------- Modal manager (stack + focus trap) ---------- */

const modalStack = [];

function openModal(el) {
  if (!el || modalStack.some((entry) => entry.el === el)) return;
  modalStack.push({ el, restore: document.activeElement });
  el.classList.remove("hidden");
  document.body.classList.add("modal-open");

  const target = el.querySelector("[data-autofocus]") || el.querySelector(FOCUSABLE);
  if (target) {
    requestAnimationFrame(() => target.focus());
  }
}

function closeModal(el) {
  const index = modalStack.findIndex((entry) => entry.el === el);
  if (index === -1) {
    el.classList.add("hidden");
    return;
  }
  const [entry] = modalStack.splice(index, 1);
  el.classList.add("hidden");
  if (!modalStack.length) document.body.classList.remove("modal-open");
  if (entry.restore && document.contains(entry.restore) && typeof entry.restore.focus === "function") {
    entry.restore.focus();
  }
}

document.addEventListener("keydown", (event) => {
  if (!modalStack.length) return;
  const top = modalStack[modalStack.length - 1];

  if (event.key === "Escape") {
    event.preventDefault();
    if (top.el === confirmModal) resolveConfirm(false);
    else closeModal(top.el);
    return;
  }

  if (event.key !== "Tab") return;
  const focusable = Array.from(top.el.querySelectorAll(FOCUSABLE)).filter(
    (el) => el.getClientRects().length > 0
  );
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

/* ---------- Confirm dialog ---------- */

let confirmResolver = null;

function openConfirm({ title, message, confirmLabel = "Confirm", cancelLabel = "Cancel" }) {
  if (confirmResolver) resolveConfirm(false);
  confirmTitle.textContent = title;
  confirmMessage.textContent = message;
  confirmOkBtn.textContent = confirmLabel;
  confirmCancelBtn.textContent = cancelLabel;
  openModal(confirmModal);
  return new Promise((resolve) => {
    confirmResolver = resolve;
  });
}

function resolveConfirm(value) {
  if (!confirmResolver) return;
  const resolve = confirmResolver;
  confirmResolver = null;
  closeModal(confirmModal);
  resolve(value);
}

/* ---------- Toasts ---------- */

function toast(message, type = "info", timeout = 4200) {
  const el = document.createElement("div");
  el.className = `toast toast-${type}`;
  el.setAttribute("role", "status");

  const icon = document.createElement("span");
  icon.className = "toast-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = type === "success" ? "✓" : type === "error" ? "!" : "i";

  const text = document.createElement("span");
  text.className = "toast-text";
  text.textContent = String(message);

  const close = document.createElement("button");
  close.type = "button";
  close.className = "toast-close";
  close.setAttribute("aria-label", "Dismiss notification");
  close.textContent = "×";

  el.append(icon, text, close);
  toastRegion.appendChild(el);

  let timer = window.setTimeout(dismiss, timeout);

  function dismiss() {
    window.clearTimeout(timer);
    if (!el.isConnected) return;
    el.classList.add("is-leaving");
    window.setTimeout(() => el.remove(), 180);
  }

  close.addEventListener("click", dismiss);
  el.addEventListener("mouseenter", () => window.clearTimeout(timer));
}

/* ---------- HTTP layer ---------- */

async function apiGet(path, timeout = 10000) {
  return requestJson(path, { method: "GET" }, timeout);
}

async function apiPost(path, body, timeout = REQUEST_TIMEOUT_MS) {
  return requestJson(path, { method: "POST", body: JSON.stringify(body) }, timeout);
}

async function requestJson(path, options, timeout) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(`${API_BASE}${path}`, {
      ...options,
      signal: controller.signal,
      headers: {
        Accept: "application/json",
        ...(options.body ? { "Content-Type": "application/json" } : {})
      }
    });

    const contentType = response.headers.get("content-type") || "";
    const payload = contentType.includes("application/json")
      ? await response.json().catch(() => null)
      : await response.text().catch(() => null);

    if (!response.ok) {
      const detail = payload && typeof payload === "object" ? payload.detail : payload;
      throw new Error(humanError(detail, response.status));
    }

    return payload;
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("The request timed out. Check that the backend is running, then try again.");
    }
    if (error instanceof TypeError) {
      throw new Error(`Cannot reach the backend at ${API_BASE}. Start it with: uvicorn backend.main:app --port 8000`);
    }
    throw error;
  } finally {
    window.clearTimeout(timer);
  }
}

function humanError(detail, status) {
  if (Array.isArray(detail)) {
    const messages = detail.map((item) => item && item.msg ? item.msg : JSON.stringify(item)).filter(Boolean);
    if (messages.length) return messages.join("; ");
  }
  if (typeof detail === "string" && detail.trim()) return detail;
  if (detail && typeof detail === "object") {
    try {
      return JSON.stringify(detail);
    } catch (_) {
      /* fall through */
    }
  }
  return `Request failed (HTTP ${status}).`;
}

/* ---------- Backend health ---------- */

async function checkBackendHealth() {
  const connectingText = currentLanguage === "ar" ? "جارِ الاتصال…" : "Connecting…";
  setBackendStatus("loading", connectingText, "Checking backend health…");
  try {
    const data = await apiGet("/health", 7000);
    if (data && data.status === "missing_groq_key") {
      setBackendStatus("warning", currentLanguage === "ar" ? "مفتاح ناقص" : "Key missing", "GROQ_API_KEY is not configured in backend/.env");
      return;
    }

    const model = data && typeof data.model === "string" && data.model.trim()
      ? data.model.split("/").pop()
      : "AI mentor";
    const provider = data && typeof data.provider === "string" && data.provider.trim()
      ? data.provider
      : "Backend";
    const readyText = currentLanguage === "ar" ? `${model} جاهز` : `${model} ready`;
    setBackendStatus("connected", readyText, `${provider} · ${data && data.model ? data.model : "model unknown"}`);
  } catch (error) {
    setBackendStatus("error", currentLanguage === "ar" ? "غير متصل" : "Offline", error.message);
    console.warn("Backend health check failed:", error.message);
  }
}

function setBackendStatus(state, text, title) {
  backendStatus.className = `status-pill status-${state}`;
  const label = backendStatus.querySelector(".status-text");
  if (label) label.textContent = text;
  if (title) backendStatus.title = title;
}

/* ---------- Sample cases ---------- */

async function loadSampleCases() {
  try {
    const data = await apiGet("/examples", 9000);
    const cases = Array.isArray(data && data.cases) ? data.cases.filter((item) => item && item.case_id) : [];
    if (!cases.length) {
      sampleSelect.disabled = true;
      sampleSelect.options[0].textContent = "No sample cases available";
      return;
    }

    sampleCases = cases;
    sampleSelect.innerHTML = "";
    sampleSelect.appendChild(new Option("Choose a sample case…", ""));

    const groups = new Map();
    cases.forEach((item, index) => {
      const categoryKey = String(item.category || "other");
      if (!groups.has(categoryKey)) {
        const group = document.createElement("optgroup");
        group.label = CATEGORY_LABELS[categoryKey] || categoryKey;
        groups.set(categoryKey, group);
        sampleSelect.appendChild(group);
      }
      const title = String(item.title || "Untitled case");
      const option = new Option(`${item.case_id} · ${truncate(title, 52)}`, String(index));
      option.title = title;
      groups.get(categoryKey).appendChild(option);
    });
  } catch (error) {
    console.warn("Sample cases unavailable:", error.message);
    sampleSelect.disabled = true;
    sampleSelect.options[0].textContent = "Sample cases unavailable";
  }
}

function handleSampleSelect() {
  if (busy) return;
  const index = sampleSelect.value;
  if (index === "") return;
  const sample = sampleCases[Number(index)];
  if (!sample) return;

  codeInput.value = sample.code || "";
  errorInput.value = sample.error || "";
  updateCounts();
  clearFieldError();
  sampleSelect.value = "";

  toast(`Loaded ${sample.case_id}: ${truncate(String(sample.title || "sample case"), 56)}`, "info", 3400);
  codeInput.focus();
}

/* ---------- Theme Management ---------- */

function initTheme() {
  const saved = safeGet("debugging_detective_theme");
  if (saved === "dark" || (!saved && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
    applyTheme("dark");
  } else {
    applyTheme("light");
  }
}

function toggleTheme() {
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  applyTheme(newTheme);
  const msg = currentTheme === "dark" 
    ? (currentLanguage === "ar" ? "تم تفعيل الوضع الداكن" : "Dark mode enabled")
    : (currentLanguage === "ar" ? "تم تفعيل الوضع النهاري" : "Light mode enabled");
  toast(msg, "info", 1800);
}

function applyTheme(theme) {
  currentTheme = theme;
  if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    document.documentElement.classList.add("dark-mode");
    if (document.body) document.body.classList.add("dark-mode");
  } else {
    document.documentElement.removeAttribute("data-theme");
    document.documentElement.classList.remove("dark-mode");
    if (document.body) document.body.classList.remove("dark-mode");
  }
  safeSet("debugging_detective_theme", theme);
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;
  if (themeToggleLabel) {
    themeToggleLabel.textContent = theme === "dark" ? t.themeLight : t.themeDark;
  }
  if (themeToggleBtn) {
    themeToggleBtn.setAttribute(
      "aria-label",
      theme === "dark"
        ? (currentLanguage === "ar" ? "تبديل للوضع النهاري" : "Switch to light mode")
        : (currentLanguage === "ar" ? "تبديل للوضع الداكن" : "Switch to dark mode")
    );
  }
}

/* ---------- Internationalization / Language Management ---------- */

const TRANSLATIONS = {
  en: {
    appTitle: "Debugging Detective",
    appSubtitle: "An AI mentor that asks before it answers",
    themeDark: "Dark",
    themeLight: "Light",
    langName: "العربية",
    onboardingBtn: "Onboarding guide",
    handoverBtn: "Instructor handover",
    intakeEyebrow: "01 · Case intake",
    intakeTitle: "Open a case file",
    sampleLabel: "Load a benchmark sample",
    sampleDefault: "Choose a sample case…",
    levelEyebrow: "Your control",
    codeLabel: "Python code",
    codePlaceholder: "def my_function(items):\n    # Paste the Python code that misbehaves…\n    return items[10]",
    errorLabel: "Error, traceback or symptoms",
    errorPlaceholder: "IndexError: list index out of range\n— or describe what happened instead of what you expected.",
    investigateBtn: "Investigate error",
    resetBtn: "Reset",
    fieldNote: "Your code is never executed on the server. Probes run on your own machine.",
    boardEyebrow: "02 · Evidence board",
    boardTitle: "The Detective's case file",
    boardDesc: "Plot your suspects, then run a targeted probe before you touch the code.",
    noSuspects: "No suspects yet",
    emptyTitle: "No case file yet",
    emptyDesc: "Paste your Python code and error on the left, then press <strong>Investigate error</strong> to generate suspect hypotheses.",
    probeTag: "FORENSICS · recommended probe",
    copyCode: "Copy code",
    copied: "Probe code copied.",
    whatToObserve: "What to observe:",
    chatEyebrow: "03 · Mentoring dialogue",
    chatTitle: "Talk it through",
    messagesCount: "messages",
    detective: "Detective",
    welcomeP1: "Welcome to <strong>Debugging Detective</strong>. I will not hand you finished code — we will gather evidence and find the root cause together.",
    welcomeP2: "You are at <strong>Level 1 · Inform</strong>. Change the level or pick a suspect at any time; you stay in control of this investigation.",
    quick1: "Explain the error simply",
    quick2: "What to check first?",
    quick3: "How do I test a suspect?",
    chatPlaceholder: "Ask a follow-up question or report what your probe showed…",
    sendBtn: "Send",
    minimize: "Minimize",
    expand: "Expand",
    levels: {
      1: {
        name: "Inform",
        hint: "Probes",
        badge: "L1 · Inform",
        desc: "<strong>Level 1 · Inform:</strong> diagnostic questions and tiny experiments only. No corrected code."
      },
      2: {
        name: "Support",
        hint: "Concepts",
        badge: "L2 · Support",
        desc: "<strong>Level 2 · Support:</strong> the underlying concept and Socratic questions, but no replacement code."
      },
      3: {
        name: "Control",
        hint: "Skeletons",
        badge: "L3 · Control",
        desc: "<strong>Level 3 · Control:</strong> pseudocode and a structural skeleton that you complete yourself."
      },
      4: {
        name: "Override",
        hint: "Reveal fix",
        badge: "L4 · Override",
        desc: "<strong>Level 4 · Override:</strong> the corrected solution, followed by reflection questions to check your understanding."
      }
    },
    onboardingEyebrow: "How this works",
    onboardingTitle: "Three-stage onboarding journey",
    tabStage1: "1 · System does it",
    tabStage2: "2 · Co-pilot",
    tabStage3: "3 · You do it",
    stg1Badge: "Stage 1 · Demonstration",
    stg1Title: "See how the detective works",
    stg1Desc: "The mentor investigates without touching your code. It reads the traceback, proposes suspects, and hands you one small probe that isolates the cause.",
    stg1PreviewTag: "Case example · list index out of range",
    stg1Action: "<strong>System action:</strong> notices that <code>range(len(items) + 1)</code> tries to reach index 3 of a three-item list, then asks you to inspect <code>len(items)</code>.",
    stg1Note: "<strong>Best for Omar</strong> (novice), who needs a clear visual model before debugging alone.",
    stg2Badge: "Stage 2 · Guided practice",
    stg2Title: "Debug your first case with Socratic guidance",
    stg2Desc: "Paste your own error. The detective outlines suspects and asks which one fits your evidence. Raise the assistance level only when you decide you need it.",
    stg2PreviewTag: "Co-pilot flow",
    stg2Step1: "You select a suspect hypothesis card.",
    stg2Step2: "The detective suggests a one-line probe such as <code>print(f\"len={len(items)}, i={i}\")</code>.",
    stg2Step3: "You run it, report back, and name the root cause yourself.",
    stg2Note: "<strong>Best for Maya</strong> (typical), who knows syntax but wants structure for runtime errors.",
    stg3Badge: "Stage 3 · Autonomous mastery",
    stg3Title: "Run the investigation yourself",
    stg3Desc: "You drive. The detective waits to be consulted, offering probes on request. Need structure? Switch to Level 3. Stuck or misled? Export an instructor handover in one click.",
    stg3PreviewTag: "Autonomous mode",
    stg3ModeText: "Work in your IDE and use the detective as a peer consultant, not an answer machine.",
    stg3Note: "<strong>Best for Daniel</strong> (advanced), who wants fast validation of subtle logic hypotheses.",
    onboardingSampleBtn: "Try the stage 1 sample case",
    handoverEyebrow: "Escalation",
    handoverTitle: "Instructor handover package",
    handoverLede: "Stuck, or think the guidance is misleading? Package this session for your instructor or TA. Nothing is sent automatically — you copy it and share it yourself.",
    handoverNotesLabel: "What are you confused about?",
    handoverNotesPlaceholder: "e.g., I ran the diagnostic print probe but still do not understand why the loop index exceeds the list size.",
    copyHandoverBtn: "Copy full package",
    cancelHandoverBtn: "Cancel",
    confirmTitle: "Are you sure?",
    confirmCancel: "Cancel",
    confirmOk: "Confirm"
  },
  ar: {
    appTitle: "المحقق البرمجي",
    appSubtitle: "مرشد ذكي يسألك قبل أن يجيبك",
    themeDark: "داكن",
    themeLight: "نهاري",
    langName: "English",
    onboardingBtn: "دليل البدء",
    handoverBtn: "تسليم للأستاذ",
    intakeEyebrow: "01 · استلام القضية",
    intakeTitle: "فتح ملف قضية جديدة",
    sampleLabel: "تحميل نموذج معياري",
    sampleDefault: "اختر قضية نموذجية…",
    levelEyebrow: "مستوى تحكمك",
    codeLabel: "كود بايثون",
    codePlaceholder: "def my_function(items):\n    # الصق كود بايثون الذي به المشكلة هنا…\n    return items[10]",
    errorLabel: "الخطأ، التتبع (Traceback) أو الأعراض",
    errorPlaceholder: "IndexError: list index out of range\n— أو صف ما حدث بدلاً مما كنت تتوقعه.",
    investigateBtn: "تحقيق في الخطأ",
    resetBtn: "إعادة تعيين",
    fieldNote: "كودك لا يتم تنفيذه أبداً على الخادم. الفحوصات التشخيصية تعمل على جهازك المحلي فقط.",
    boardEyebrow: "02 · لوحة الأدلة",
    boardTitle: "ملف قضية المحقق",
    boardDesc: "حدد الشبهات المحتملة، ثم قم بإجراء فحص تشخيصي مستهدف قبل تعديل الكود.",
    noSuspects: "لا توجد شبهات بعد",
    emptyTitle: "لا يوجد ملف قضية بعد",
    emptyDesc: "الصق كود بايثون والخطأ على اليمين، ثم اضغط <strong>تحقيق في الخطأ</strong> لاستخراج فرضيات الشبهات.",
    probeTag: "فحص الأدلة الجنائية · فحص موصى به",
    copyCode: "نسخ الكود",
    copied: "تم نسخ كود الفحص التشخيصي.",
    whatToObserve: "ما يجب ملاحظته:",
    chatEyebrow: "03 · حوار التوجيه",
    chatTitle: "ناقش القضية خطوة بخطوة",
    messagesCount: "رسائل",
    detective: "المحقق",
    welcomeP1: "مرحباً بك في <strong>المحقق البرمجي (Debugging Detective)</strong>. لن أمنحك كوداً جاهزاً — بل سنجمع الأدلة معاً ونكتشف السبب الجذري للخطأ.",
    welcomeP2: "أنت الآن في <strong>المستوى 1 · إعلام</strong>. يمكنك تغيير المستوى أو اختيار شبهة في أي وقت؛ أنت من يقود التحقيق.",
    quick1: "اشرح لي الخطأ بكلمات بسيطة",
    quick2: "ما الذي يجب عليّ فحصه أولاً؟",
    quick3: "كيف أختبر الشبهة المرجحة محلياً؟",
    chatPlaceholder: "اطرح سؤال متابعة أو اكتب ما أظهرته نتيجة فحصك…",
    sendBtn: "إرسال",
    minimize: "تصغير",
    expand: "توسيع",
    levels: {
      1: {
        name: "إعلام",
        hint: "فحوصات",
        badge: "م1 · إعلام",
        desc: "<strong>المستوى 1 · إعلام:</strong> أسئلة تشخيصية وفحوصات مصغرة فقط. بدون تقديم كود تصحيح."
      },
      2: {
        name: "دعم",
        hint: "مفاهيم",
        badge: "م2 · دعم",
        desc: "<strong>المستوى 2 · دعم:</strong> شرح المفهوم البرمجي وأسئلة سقراطية موجهة، بدون استبدال الكود."
      },
      3: {
        name: "تحكم",
        hint: "هياكل",
        badge: "م3 · تحكم",
        desc: "<strong>المستوى 3 · تحكم:</strong> كود زائف (Pseudocode) وهيكل هيكلي تكمله بنفسك."
      },
      4: {
        name: "تجاوز",
        hint: "كشف الحل",
        badge: "م4 · كشف الحل",
        desc: "<strong>المستوى 4 · تجاوز:</strong> الحل المصحح بالكامل متبوعاً بأسئلة تأملية للتحقق من فهمك."
      }
    },
    onboardingEyebrow: "كيف يعمل النظام",
    onboardingTitle: "رحلة التهيئة ثلاثية المراحل",
    tabStage1: "1 · النظام ينفذ",
    tabStage2: "2 · المساعد المشترك",
    tabStage3: "3 · أنت تنفذ",
    stg1Badge: "المرحلة 1 · العرض التوضيحي",
    stg1Title: "شاهد كيف يعمل المحقق البرمجي",
    stg1Desc: "يقوم المرشد بالتحقيق دون لمس كودك. يقرأ تتبع الخطأ، ويقترح شبهات محتملة، ويمنحك فحصاً صغيراً يعزل السبب.",
    stg1PreviewTag: "مثال قضية · تجاوز حدود القائمة (IndexError)",
    stg1Action: "<strong>إجراء النظام:</strong> يلاحظ أن <code>range(len(items) + 1)</code> تحاول الوصول للموقع 3 في قائمة من 3 عناصر، ثم يطلب منك فحص <code>len(items)</code>.",
    stg1Note: "<strong>الأفضل لعمر</strong> (المبتدئ)، الذي يحتاج لنموذج بصري واضح قبل البدء بالتصحيح منفرداً.",
    stg2Badge: "المرحلة 2 · ممارسة موجهة",
    stg2Title: "صحح أول قضية بتوجيه سقراطي",
    stg2Desc: "الصق خطأك الخاص. يحدد المحقق الشبهات ويسألك أيها يطابق أدلتك. ارفع مستوى المساعدة فقط عندما تقرر أنك بحاجة لذلك.",
    stg2PreviewTag: "مسار المساعد المشترك",
    stg2Step1: "تختار بطاقة الشبهة التي تريد فحصها.",
    stg2Step2: "يقترح المحقق فحصاً من سطر واحد مثل <code>print(f\"len={len(items)}, i={i}\")</code>.",
    stg2Step3: "تنفذه في محرك الكود لديك، وتذكر السبب الجذري بنفسك.",
    stg2Note: "<strong>الأفضل لمايا</strong> (المتوسطة)، التي تفهم الصياغة لكن تحتاج لبناء منهجي لأخطاء التشغيل.",
    stg3Badge: "المرحلة 3 · إتقان مستقل",
    stg3Title: "قم بإجراء التحقيق بنفسك",
    stg3Desc: "أنت من يقود. المحقق ينتظر استشارتك ويقدم فحوصات عند الطلب. تحتاج لهيكل؟ انتقل للمستوى 3. علقت؟ استخرج حزمة تسليم للأستاذ بنقرة واحدة.",
    stg3PreviewTag: "الوضع المستقل",
    stg3ModeText: "اعمل في بيئة التطوير الخاصة بك واستخدم المحقق كزميل استشاري وليس كآلة لإعطاء الإجابات.",
    stg3Note: "<strong>الأفضل لدانيال</strong> (المتقدم)، الذي يريد تحققاً سريعاً من فرضياته المنطقية الدقيقة.",
    onboardingSampleBtn: "جرب حالة المرحلة 1 النموذجية",
    handoverEyebrow: "تصعيد المشكلة",
    handoverTitle: "حزمة تسليم القضية للأستاذ",
    handoverLede: "هل تواجه صعوبة أو تظن أن التوجيه مضلل؟ اجمع بيانات هذه الجلسة لمشاركتها مع أستاذك أو المعيد. لا يتم إرسال أي شيء تلقائياً — أنت من ينسخها ويشاركها.",
    handoverNotesLabel: "ما الذي لا يزال غير واضح بالنسبة لك؟",
    handoverNotesPlaceholder: "مثال: قمت بتشغيل أمر الطباعة التشخيصي ولكن لا زلت لا أفهم لماذا يتجاوز مؤشر التكرار حجم القائمة.",
    copyHandoverBtn: "نسخ الحزمة كاملة",
    cancelHandoverBtn: "إلغاء",
    confirmTitle: "هل أنت متأكد؟",
    confirmCancel: "إلغاء",
    confirmOk: "تأكيد"
  }
};

function initLanguage() {
  const saved = safeGet("debugging_detective_lang");
  if (saved === "ar") {
    applyLanguage("ar");
  } else {
    applyLanguage("en");
  }
}

function toggleLanguage() {
  const newLang = currentLanguage === "ar" ? "en" : "ar";
  applyLanguage(newLang);
  const msg = newLang === "ar" ? "تم التحويل إلى اللغة العربية" : "Switched to English";
  toast(msg, "info", 2000);
}

function applyLanguage(lang) {
  currentLanguage = lang;
  safeSet("debugging_detective_lang", lang);

  document.documentElement.setAttribute("lang", lang);
  if (document.body) document.body.setAttribute("lang", lang);
  if (lang === "ar") {
    document.documentElement.setAttribute("dir", "rtl");
    if (document.body) document.body.setAttribute("dir", "rtl");
  } else {
    document.documentElement.removeAttribute("dir");
    if (document.body) document.body.removeAttribute("dir");
  }

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  // Brand Header
  const titleEl = document.querySelector(".brand-title");
  if (titleEl) titleEl.textContent = t.appTitle;
  const subtitleEl = document.querySelector(".brand-subtitle");
  if (subtitleEl) subtitleEl.textContent = t.appSubtitle;
  if (langToggleLabel) langToggleLabel.textContent = t.langName;
  if (themeToggleLabel) themeToggleLabel.textContent = currentTheme === "dark" ? t.themeLight : t.themeDark;
  const onbLbl = document.getElementById("onboardingBtnLabel");
  if (onbLbl) onbLbl.textContent = t.onboardingBtn;
  const hndLbl = document.getElementById("handoverBtnLabel");
  if (hndLbl) hndLbl.textContent = t.handoverBtn;

  // Intake Panel
  const inEyebrow = document.getElementById("intakeEyebrow");
  if (inEyebrow) inEyebrow.textContent = t.intakeEyebrow;
  const inHeading = document.getElementById("intakeHeading");
  if (inHeading) inHeading.textContent = t.intakeTitle;
  const smpLbl = document.getElementById("sampleLabel");
  if (smpLbl) smpLbl.textContent = t.sampleLabel;
  if (sampleSelect && sampleSelect.options.length > 0 && sampleSelect.options[0].value === "") {
    sampleSelect.options[0].textContent = t.sampleDefault;
  }
  const lvlEyebrow = document.getElementById("levelEyebrow");
  if (lvlEyebrow) lvlEyebrow.textContent = t.levelEyebrow;

  // Level selector buttons
  for (let l = 1; l <= 4; l++) {
    const n = document.getElementById(`lvlName${l}`);
    if (n) n.textContent = t.levels[l].name;
    const h = document.getElementById(`lvlHint${l}`);
    if (h) h.textContent = t.levels[l].hint;
  }
  const lvlCfg = t.levels[currentLevel];
  if (lvlCfg) {
    levelBadge.textContent = lvlCfg.badge;
    levelDesc.innerHTML = lvlCfg.desc;
  }

  // Inputs
  const cLbl = document.getElementById("codeLabel");
  if (cLbl) cLbl.textContent = t.codeLabel;
  codeInput.placeholder = t.codePlaceholder;
  const eLbl = document.getElementById("errorLabel");
  if (eLbl) eLbl.textContent = t.errorLabel;
  errorInput.placeholder = t.errorPlaceholder;
  const invLbl = document.getElementById("investigateBtnLabel");
  if (invLbl) invLbl.textContent = t.investigateBtn;
  const rstLbl = document.getElementById("resetBtnLabel");
  if (rstLbl) rstLbl.textContent = t.resetBtn;
  const fnTxt = document.getElementById("fieldNoteText");
  if (fnTxt) fnTxt.textContent = t.fieldNote;

  // Board
  const bEyebrow = document.getElementById("boardEyebrow");
  if (bEyebrow) bEyebrow.textContent = t.boardEyebrow;
  const bHeading = document.getElementById("boardHeading");
  if (bHeading) bHeading.textContent = t.boardTitle;
  const bDesc = document.getElementById("boardDesc");
  if (bDesc) bDesc.textContent = t.boardDesc;
  const empTitle = document.getElementById("emptyTitle");
  if (empTitle) empTitle.textContent = t.emptyTitle;
  const empDesc = document.getElementById("emptyDesc");
  if (empDesc) empDesc.innerHTML = t.emptyDesc;

  // Minimize labels
  updateMinimizeLabels();

  // Probe
  const prTag = document.getElementById("probeTagText");
  if (prTag) prTag.textContent = t.probeTag;
  const prCopy = document.getElementById("copyProbeLabel");
  if (prCopy) prCopy.textContent = t.copyCode;
  const prLook = document.getElementById("probeLookForLabel");
  if (prLook) prLook.textContent = t.whatToObserve;

  // Chat
  const cEyebrow = document.getElementById("chatEyebrow");
  if (cEyebrow) cEyebrow.textContent = t.chatEyebrow;
  const cHeading = document.getElementById("chatHeading");
  if (cHeading) cHeading.textContent = t.chatTitle;
  const detLbl = document.getElementById("detectiveLabel");
  if (detLbl) detLbl.textContent = t.detective;
  const wBubble = document.getElementById("welcomeBubble");
  if (wBubble && conversationHistory.length === 0) {
    wBubble.innerHTML = `<p>${t.welcomeP1}</p><p>${t.welcomeP2}</p>`;
  }
  const qb1 = document.getElementById("quickBtn1");
  if (qb1) { qb1.textContent = t.quick1; qb1.dataset.msg = t.quick1; }
  const qb2 = document.getElementById("quickBtn2");
  if (qb2) { qb2.textContent = t.quick2; qb2.dataset.msg = t.quick2; }
  const qb3 = document.getElementById("quickBtn3");
  if (qb3) { qb3.textContent = t.quick3; qb3.dataset.msg = t.quick3; }

  chatInput.placeholder = t.chatPlaceholder;
  const sndLbl = document.getElementById("sendBtnLabel");
  if (sndLbl) sndLbl.textContent = t.sendBtn;

  // Onboarding Modal
  const onbEyebrow = document.getElementById("onboardingEyebrow");
  if (onbEyebrow) onbEyebrow.textContent = t.onboardingEyebrow;
  const onbTitle = document.getElementById("onboardingModalTitle");
  if (onbTitle) onbTitle.textContent = t.onboardingTitle;
  const tab1 = document.getElementById("tabStage1");
  if (tab1) tab1.textContent = t.tabStage1;
  const tab2 = document.getElementById("tabStage2");
  if (tab2) tab2.textContent = t.tabStage2;
  const tab3 = document.getElementById("tabStage3");
  if (tab3) tab3.textContent = t.tabStage3;

  const s1b = document.getElementById("stg1Badge"); if (s1b) s1b.textContent = t.stg1Badge;
  const s1t = document.getElementById("stg1Title"); if (s1t) s1t.textContent = t.stg1Title;
  const s1d = document.getElementById("stg1Desc"); if (s1d) s1d.textContent = t.stg1Desc;
  const s1p = document.getElementById("stg1PreviewTag"); if (s1p) s1p.textContent = t.stg1PreviewTag;
  const s1a = document.getElementById("stg1Action"); if (s1a) s1a.innerHTML = t.stg1Action;
  const s1n = document.getElementById("stg1Note"); if (s1n) s1n.innerHTML = t.stg1Note;

  const s2b = document.getElementById("stg2Badge"); if (s2b) s2b.textContent = t.stg2Badge;
  const s2t = document.getElementById("stg2Title"); if (s2t) s2t.textContent = t.stg2Title;
  const s2d = document.getElementById("stg2Desc"); if (s2d) s2d.textContent = t.stg2Desc;
  const s2p = document.getElementById("stg2PreviewTag"); if (s2p) s2p.textContent = t.stg2PreviewTag;
  const s2s = document.getElementById("stg2Steps");
  if (s2s) {
    s2s.innerHTML = `<li>${t.stg2Step1}</li><li>${t.stg2Step2}</li><li>${t.stg2Step3}</li>`;
  }
  const s2n = document.getElementById("stg2Note"); if (s2n) s2n.innerHTML = t.stg2Note;

  const s3b = document.getElementById("stg3Badge"); if (s3b) s3b.textContent = t.stg3Badge;
  const s3t = document.getElementById("stg3Title"); if (s3t) s3t.textContent = t.stg3Title;
  const s3d = document.getElementById("stg3Desc"); if (s3d) s3d.textContent = t.stg3Desc;
  const s3p = document.getElementById("stg3PreviewTag"); if (s3p) s3p.textContent = t.stg3PreviewTag;
  const s3m = document.getElementById("stg3ModeText"); if (s3m) s3m.textContent = t.stg3ModeText;
  const s3n = document.getElementById("stg3Note"); if (s3n) s3n.innerHTML = t.stg3Note;

  if (loadStage1ExampleBtn) loadStage1ExampleBtn.textContent = t.onboardingSampleBtn;

  // Handover Modal
  const hEyebrow = document.getElementById("handoverEyebrow"); if (hEyebrow) hEyebrow.textContent = t.handoverEyebrow;
  const hTitle = document.getElementById("handoverModalTitle"); if (hTitle) hTitle.textContent = t.handoverTitle;
  const hLede = document.getElementById("handoverLede"); if (hLede) hLede.textContent = t.handoverLede;
  const hNLbl = document.getElementById("handoverNotesLabel"); if (hNLbl) hNLbl.textContent = t.handoverNotesLabel;
  if (handoverNotes) handoverNotes.placeholder = t.handoverNotesPlaceholder;
  if (copyHandoverBtn) copyHandoverBtn.textContent = t.copyHandoverBtn;
  if (cancelHandoverBtn) cancelHandoverBtn.textContent = t.cancelHandoverBtn;

  // Confirm dialog
  if (confirmTitle) confirmTitle.textContent = t.confirmTitle;
  if (confirmCancelBtn) confirmCancelBtn.textContent = t.confirmCancel;
  if (confirmOkBtn) confirmOkBtn.textContent = t.confirmOk;

  // 3-step stepper labels & nav buttons
  const sIn = document.getElementById("stepLabelIntake");
  if (sIn) sIn.textContent = lang === "ar" ? "فتح القضية" : "Open Case";
  const sBd = document.getElementById("stepLabelBoard");
  if (sBd) sBd.textContent = lang === "ar" ? "الشبهات والفحص" : "Suspects & Probe";
  const sCh = document.getElementById("stepLabelChat");
  if (sCh) sCh.textContent = lang === "ar" ? "حوار المحقق" : "Mentoring Chat";
  const qLvl = document.getElementById("quickLvlTitle");
  if (qLvl) qLvl.textContent = lang === "ar" ? "المستوى:" : "Level:";
  const bBack = document.getElementById("boardBackBtn");
  if (bBack) bBack.textContent = lang === "ar" ? "تعديل الكود ←" : "← Edit code";
  const bNext = document.getElementById("boardNextBtn");
  if (bNext) bNext.textContent = lang === "ar" ? "← متابعة للحوار" : "Continue to chat →";
  const cBack = document.getElementById("chatBackBtn");
  if (cBack) cBack.textContent = lang === "ar" ? "الشبهات ←" : "← Suspects";

  updateTurnsCount();
  if (currentSuspects.length > 0) {
    renderSuspects(currentSuspects, selectedSuspectId);
  } else {
    renderSuspects([], null);
  }

  // Status text is produced by the health check, so refresh it in the new language.
  if (typeof checkBackendHealth === "function") {
    checkBackendHealth();
  }
}

/* ---------- Collapsible Minimize Bars ---------- */

function updateMinimizeLabels() {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;
  
  if (intakeToggle) {
    const collapsed = intakePanel && intakePanel.classList.contains("is-collapsed");
    const lbl = intakeToggle.querySelector(".panel-toggle-label");
    if (lbl) lbl.textContent = collapsed ? t.expand : t.minimize;
    intakeToggle.setAttribute("aria-expanded", collapsed ? "false" : "true");
  }

  if (boardToggle) {
    const collapsed = boardPanel && boardPanel.classList.contains("is-collapsed");
    const lbl = boardToggle.querySelector(".panel-toggle-label");
    if (lbl) lbl.textContent = collapsed ? t.expand : t.minimize;
    boardToggle.setAttribute("aria-expanded", collapsed ? "false" : "true");
  }

  if (probeToggleBtn) {
    const collapsed = probeContainer && probeContainer.classList.contains("is-collapsed");
    const lbl = probeToggleBtn.querySelector(".panel-toggle-label");
    if (lbl) lbl.textContent = collapsed ? t.expand : t.minimize;
    probeToggleBtn.setAttribute("aria-expanded", collapsed ? "false" : "true");
  }

  if (chatToggle) {
    const collapsed = chatPanel && chatPanel.classList.contains("is-collapsed");
    const lbl = chatToggle.querySelector(".panel-toggle-label");
    if (lbl) lbl.textContent = collapsed ? t.expand : t.minimize;
    chatToggle.setAttribute("aria-expanded", collapsed ? "false" : "true");
    if (investigationCol) investigationCol.classList.toggle("is-chat-collapsed", collapsed);
  }
}

function toggleIntake() {
  if (!intakePanel || !intakeToggle) return;
  const collapsed = intakePanel.classList.toggle("is-collapsed");
  intakeToggle.setAttribute("aria-expanded", collapsed ? "false" : "true");
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;
  const label = intakeToggle.querySelector(".panel-toggle-label");
  if (label) label.textContent = collapsed ? t.expand : t.minimize;
}

function toggleBoard() {
  if (!boardPanel || !boardToggle) return;
  const collapsed = boardPanel.classList.toggle("is-collapsed");
  boardToggle.setAttribute("aria-expanded", collapsed ? "false" : "true");
  boardToggle.setAttribute(
    "aria-label",
    collapsed
      ? (currentLanguage === "ar" ? "توسيع لوحة الأدلة" : "Expand the evidence board")
      : (currentLanguage === "ar" ? "تصغير لوحة الأدلة" : "Minimize the evidence board to give the chat more room")
  );
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;
  const label = boardToggle.querySelector(".panel-toggle-label");
  if (label) label.textContent = collapsed ? t.expand : t.minimize;
  refreshBoardFade();
}

function toggleProbe() {
  if (!probeContainer || !probeToggleBtn) return;
  const collapsed = probeContainer.classList.toggle("is-collapsed");
  probeToggleBtn.setAttribute("aria-expanded", collapsed ? "false" : "true");
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;
  const label = probeToggleBtn.querySelector(".panel-toggle-label");
  if (label) label.textContent = collapsed ? t.expand : t.minimize;
  refreshBoardFade();
}

function toggleChat() {
  if (!chatPanel || !chatToggle) return;
  const collapsed = chatPanel.classList.toggle("is-collapsed");
  chatToggle.setAttribute("aria-expanded", collapsed ? "false" : "true");
  if (investigationCol) {
    investigationCol.classList.toggle("is-chat-collapsed", collapsed);
  }
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;
  const label = chatToggle.querySelector(".panel-toggle-label");
  if (label) label.textContent = collapsed ? t.expand : t.minimize;
}

function goToStep(step) {
  const valid = ["intake", "board", "chat"];
  const target = valid.includes(step) ? step : "intake";
  const ws = document.getElementById("mainWorkspace");
  if (!ws) return;

  ws.classList.remove("step-intake", "step-board", "step-chat");
  ws.classList.add(`step-${target}`);

  document.querySelectorAll(".step-tab").forEach((tab) => {
    const active = tab.dataset.step === target;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", active ? "true" : "false");
  });

  if (target === "chat" && chatInput) {
    requestAnimationFrame(() => scrollChat(true));
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Global window fallbacks for direct onclick invocation
window.toggleTheme = toggleTheme;
window.toggleLanguage = toggleLanguage;
window.toggleIntake = toggleIntake;
window.toggleBoard = toggleBoard;
window.toggleProbe = toggleProbe;
window.toggleChat = toggleChat;
window.goToStep = goToStep;
window.handleLevelClick = handleLevelClick;

/* ---------- Assistance levels ---------- */

async function handleLevelClick(level) {
  if (!LEVELS[level] || level === currentLevel || busy) return;

  if (level === 4) {
    const confirmed = await openConfirm({
      title: "Reveal the full solution?",
      message: "Level 4 shows corrected code immediately. We will still ask you to explain the fix, but this skips the diagnostic work. You can return to a lower level at any time.",
      confirmLabel: "Reveal solution",
      cancelLabel: "Keep investigating"
    });
    if (!confirmed) return;
  }

  setAssistanceLevel(level);
}

function setAssistanceLevel(level, { announce = true } = {}) {
  const config = LEVELS[level];
  if (!config) return;

  const changed = level !== currentLevel;
  currentLevel = level;

  const langConfig = (TRANSLATIONS[currentLanguage] && TRANSLATIONS[currentLanguage].levels[level]) || null;
  const badgeText = langConfig ? langConfig.badge : config.badge;
  const descText = langConfig ? langConfig.desc : config.desc;

  levelBadge.textContent = badgeText;
  levelBadge.className = `level-badge ${config.badgeClass}`;
  levelDesc.innerHTML = descText;
  levelCard.className = `level-card ${config.tone}`;

  levelButtons.forEach((button) => {
    const isActive = Number(button.dataset.level) === level;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-checked", isActive ? "true" : "false");
  });

  document.querySelectorAll(".quick-lvl-btn").forEach((button) => {
    button.classList.toggle("active", Number(button.dataset.level) === level);
  });

  if (announce && changed) {
    const noteText = currentLanguage === "ar"
      ? `تم تغيير مستوى المساعدة إلى ${badgeText}.`
      : `Assistance level changed to ${badgeText}.`;
    appendSystemNote(noteText);
    toast(`${badgeText} ${currentLanguage === "ar" ? "نشط" : "active"}`, "info", 2600);
  }
}

/* ---------- Intake ---------- */

function updateCounts() {
  updateCount(codeInput, codeCount, MAX_CODE);
  updateCount(errorInput, errorCount, MAX_ERROR);
}

function updateCount(input, output, max) {
  const length = input.value.length;
  output.textContent = `${length.toLocaleString()} / ${max.toLocaleString()}`;
  output.classList.toggle("is-near-limit", length > max * 0.9);
}

function showFieldError(message) {
  codeError.textContent = message;
  codeError.classList.remove("hidden");
  codeInput.setAttribute("aria-invalid", "true");
}

function clearFieldError() {
  codeError.textContent = "";
  codeError.classList.add("hidden");
  codeInput.removeAttribute("aria-invalid");
}

async function handleIntakeSubmit(event) {
  event.preventDefault();
  if (busy) return;

  const code = codeInput.value.trim();
  const error = errorInput.value.trim();

  clearFieldError();
  if (!code) {
    showFieldError("Paste the Python code you want to investigate.");
    toast("Add your Python code first.", "error");
    codeInput.focus();
    return;
  }

  if (conversationHistory.length > 0 || currentSuspects.length > 0) {
    const confirmed = await openConfirm({
      title: "Start a new investigation?",
      message: "This case already has dialogue and evidence. Starting a new investigation clears them. Your code stays in the intake fields.",
      confirmLabel: "Start new case",
      cancelLabel: "Keep this case"
    });
    if (!confirmed) return;
  }

  clearCaseArtifacts();
  currentCode = code;
  currentError = error;
  await runInvestigation();
}

async function runInvestigation() {
  setBusy(true);
  const loadingText = currentLanguage === "ar" ? "جارِ فحص مسرح الجريمة البرمجية…" : "Examining the crime scene…";
  const bubble = appendLoading(loadingText);

  try {
    const data = await apiPost("/debug", {
      code: currentCode,
      error: currentError,
      level: currentLevel,
      history: [],
      language: currentLanguage
    });

    const reply = pickReply(data && data.reply, "I could not produce a reply for this case. Try adding the full traceback.");
    bubble.classList.remove("bubble-loading");
    bubble.innerHTML = formatBotResponse(reply);

    renderSuspects(Array.isArray(data && data.hypotheses) ? data.hypotheses : [], null);
    renderProbe(data && data.probe ? data.probe : null);

    conversationHistory.push({ role: "assistant", content: reply });
    updateTurnsCount();
    scrollChat(true);
    goToStep("board");

    if (!currentSuspects.length) {
      toast("No suspects were isolated. Try a follow-up question with more detail.", "info", 5200);
    }
  } catch (error) {
    failBubble(bubble, "Investigation failed", error);
  } finally {
    setBusy(false);
  }
}

/* ---------- Chat ---------- */

async function handleChatSubmit(event) {
  event.preventDefault();
  if (busy) return;

  const message = chatInput.value.trim();
  if (!message) return;

  if (!currentCode) {
    toast("Open a case first so the detective has your code for context.", "error");
    codeInput.focus();
    return;
  }

  const priorHistory = conversationHistory.slice();
  chatInput.value = "";
  appendMessage("user", message);
  conversationHistory.push({ role: "user", content: message });
  updateTurnsCount();
  setQuickRepliesVisible(false);

  const loadingText = currentLanguage === "ar" ? "جارِ فحص الأدلة وتحليل السؤال…" : "Examining the evidence…";
  await runChat(message, priorHistory, loadingText);
}

async function runChat(message, priorHistory, loadingLabel) {
  setBusy(true);
  const bubble = appendLoading(loadingLabel);

  try {
    const data = await apiPost("/chat", {
      message,
      code: currentCode,
      error: currentError,
      level: currentLevel,
      history: priorHistory,
      language: currentLanguage
    });

    const reply = pickReply(data && data.reply, "The detective returned an empty reply. Try rephrasing your question.");
    bubble.classList.remove("bubble-loading");
    bubble.innerHTML = formatBotResponse(reply);

    conversationHistory.push({ role: "assistant", content: reply });
    updateTurnsCount();
    scrollChat(true);
  } catch (error) {
    failBubble(bubble, "Chat failed", error);
  } finally {
    setBusy(false);
  }
}

/* ---------- Suspect selection ---------- */

function handleSuspectSelection(suspect, cardEl) {
  if (busy || !suspect) return;

  if (!currentCode) {
    toast("Open a case first, then investigate its suspects.", "error");
    return;
  }

  document.querySelectorAll(".suspect-card.selected").forEach((card) => card.classList.remove("selected"));
  cardEl.classList.add("selected");
  selectedSuspectId = suspect.id;

  const title = String(suspect.title || "this suspect");
  const priorHistory = conversationHistory.slice();

  const userMsg = currentLanguage === "ar"
    ? `تحقيق في الشبهة: ${title}`
    : `Investigating suspect: ${title}`;
  appendMessage("user", userMsg);
  
  conversationHistory.push({
    role: "user",
    content: currentLanguage === "ar"
      ? `لقد اخترت التحقيق في الشبهة: "${title}". كيف يمكنني التحقق مما إذا كانت هي السبب الجذري الفعلي؟`
      : `I have chosen to investigate suspect: "${title}". How can I verify if this is the actual root cause?`
  });
  updateTurnsCount();
  goToStep("chat");

  void investigateSuspect(suspect, priorHistory);
}

async function investigateSuspect(suspect, priorHistory) {
  setBusy(true);
  const loadingText = currentLanguage === "ar" ? "جارِ جمع الأدلة حول هذه الشبهة…" : "Collecting evidence on this suspect…";
  const bubble = appendLoading(loadingText);

  try {
    const data = await apiPost("/debug", {
      code: currentCode,
      error: currentError,
      level: currentLevel,
      history: priorHistory,
      message: currentLanguage === "ar"
        ? `لقد اخترت التحقيق في الشبهة "${suspect.title}". ما هي الأدلة والفحوصات التي يجب أن أجمعها للتأكد؟`
        : `I have chosen to investigate suspect "${suspect.title}". What evidence should I gather to verify it?`,
      selected_hypothesis: suspect.id,
      language: currentLanguage
    });

    const reply = pickReply(data && data.reply, "I could not gather more evidence on that suspect. Try a follow-up question.");
    bubble.classList.remove("bubble-loading");
    bubble.innerHTML = formatBotResponse(reply);

    renderSuspects(
      Array.isArray(data && data.hypotheses) ? data.hypotheses : [],
      suspect.id
    );
    renderProbe(data && data.probe ? data.probe : null);

    conversationHistory.push({ role: "assistant", content: reply });
    updateTurnsCount();
    scrollChat(true);
  } catch (error) {
    failBubble(bubble, "Suspect investigation failed", error);
  } finally {
    setBusy(false);
  }
}

/* ---------- Rendering: suspects & probe ---------- */

function renderSuspects(suspects, selectedId = null) {
  const safeSuspects = Array.isArray(suspects) ? suspects.filter((item) => item && typeof item === "object") : [];
  currentSuspects = safeSuspects;
  suspectsContainer.innerHTML = "";

  const boardBadge = document.getElementById("stepBoardBadge");
  if (boardBadge) {
    boardBadge.textContent = String(safeSuspects.length);
    boardBadge.classList.toggle("hidden", safeSuspects.length === 0);
  }

  if (!safeSuspects.length) {
    suspectsCount.textContent = currentLanguage === "ar" ? "لا توجد شبهات بعد" : "No suspects yet";
    suspectsContainer.innerHTML = emptyStateMarkup(
      currentLanguage === "ar" ? "لم يتم عزل أي شبهة" : "No suspects isolated",
      currentLanguage === "ar"
        ? "لم يتمكن المحقق من عزل شبهة محددة من هذا الدليل. جرب طرح سؤال متابعة يحتوي على التتبع الكامل أو السلوك المتوقع."
        : "The detective could not isolate a suspect from this evidence. Try a follow-up question with the exact traceback or expected behaviour."
    );
    selectedSuspectId = null;
    refreshBoardFade();
    return;
  }

  suspectsCount.textContent = currentLanguage === "ar"
    ? `${safeSuspects.length} ${safeSuspects.length === 1 ? "شبهة محددة" : "شبهات محددة"}`
    : `${safeSuspects.length} suspect${safeSuspects.length === 1 ? "" : "s"} identified`;
  let matchedSelection = false;

  safeSuspects.forEach((suspect, index) => {
    const likelihood = normalizeLikelihood(suspect.likelihood);
    const isSelected = selectedId !== null && String(suspect.id) === String(selectedId);
    if (isSelected) matchedSelection = true;

    const card = document.createElement("div");
    card.className = "suspect-card" + (isSelected ? " selected" : "");
    card.setAttribute("role", "listitem");
    card.dataset.id = suspect.id;

    const head = document.createElement("div");
    head.className = "suspect-card-head";

    const number = document.createElement("span");
    number.className = "suspect-number";
    number.textContent = currentLanguage === "ar" ? `الشبهة #${index + 1}` : `Suspect #${index + 1}`;

    const pill = document.createElement("span");
    pill.className = `likelihood-pill likelihood-${likelihood.toLowerCase()}`;
    let likelihoodText = `${likelihood} likelihood`;
    if (currentLanguage === "ar") {
      const lMap = { High: "احتمالية مرتفعة", Medium: "احتمالية متوسطة", Low: "احتمالية منخفضة" };
      likelihoodText = lMap[likelihood] || likelihood;
    }
    pill.textContent = likelihoodText;

    head.append(number, pill);

    const title = document.createElement("h3");
    title.className = "suspect-title";
    title.textContent = String(suspect.title || (currentLanguage === "ar" ? `شبهة ${index + 1}` : `Suspect ${index + 1}`));

    const explanation = document.createElement("p");
    explanation.className = "suspect-explanation";
    const explanationText = String(suspect.explanation || "").trim();
    explanation.textContent = explanationText;
    if (!explanationText) explanation.classList.add("hidden");

    const action = document.createElement("div");
    action.className = "suspect-action";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-xs btn-outline";
    if (currentLanguage === "ar") {
      button.textContent = isSelected ? "مختارة · اطلب الأدلة" : "تحقيق في هذه الشبهة";
    } else {
      button.textContent = isSelected ? "Selected · ask for evidence" : "Investigate this suspect";
    }
    button.setAttribute("aria-label", `Investigate suspect ${index + 1}: ${title.textContent}`);
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      handleSuspectSelection(suspect, card);
    });

    action.appendChild(button);
    card.append(head, title, explanation, action);
    card.addEventListener("click", () => handleSuspectSelection(suspect, card));

    suspectsContainer.appendChild(card);
  });

  selectedSuspectId = matchedSelection ? selectedId : null;
  refreshBoardFade();
}

/* Reveal a soft fade only when the board actually scrolls */
function refreshBoardFade() {
  if (!boardBody) return;
  const overflowing = boardBody.scrollHeight - boardBody.clientHeight > 4;
  boardBody.classList.toggle("is-scrollable", overflowing);
}

function renderProbe(probe) {
  if (!probe || (!probe.description && !probe.code_to_run)) {
    probeContainer.classList.add("hidden");
    return;
  }

  probeDesc.textContent = String(probe.description || "Run this probe locally to collect evidence.");
  probeCode.textContent = String(probe.code_to_run || "# Add a print statement before the failing line\nprint('debug:', locals())");
  probeLookFor.innerHTML = formatInlineHtml(
    String(probe.what_to_look_for || "Compare the values with what your logic expects at that point.")
  );
  probeContainer.classList.remove("hidden");
  refreshBoardFade();
}

function normalizeLikelihood(value) {
  const text = String(value || "Medium").toLowerCase();
  if (text === "high") return "High";
  if (text === "low") return "Low";
  return "Medium";
}

/* ---------- Rendering: chat ---------- */

function appendMessage(sender, text) {
  const bubble = createMessageElement(sender);
  bubble.innerHTML = escapeHtml(String(text)).replace(/\n/g, "<br>");
  scrollChat(true);
  return bubble;
}

function appendBotMessage(html) {
  const bubble = createMessageElement("bot");
  bubble.innerHTML = html;
  scrollChat(true);
  return bubble;
}

function appendSystemNote(text) {
  const wrap = document.createElement("div");
  wrap.className = "message message-system";
  const note = document.createElement("div");
  note.className = "system-note";
  note.textContent = String(text);
  wrap.appendChild(note);
  chatMessages.appendChild(wrap);
  scrollChat(true);
}

function createMessageElement(sender) {
  const wrap = document.createElement("div");
  wrap.className = `message message-${sender}`;

  const avatar = document.createElement("div");
  avatar.className = "message-avatar";
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = sender === "bot" ? "🕵️" : "YOU";

  const body = document.createElement("div");
  body.className = "message-body";

  const meta = document.createElement("div");
  meta.className = "message-meta";
  const name = document.createElement("span");
  name.textContent = sender === "bot" ? "Detective" : "You";

  const time = document.createElement("time");
  const now = new Date();
  time.dateTime = now.toISOString();
  time.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  meta.append(name, document.createTextNode(" · "), time);

  const bubble = document.createElement("div");
  bubble.className = "message-bubble";

  body.append(meta, bubble);
  wrap.append(avatar, body);
  chatMessages.appendChild(wrap);
  return bubble;
}

function appendLoading(label) {
  const bubble = createMessageElement("bot");
  bubble.classList.add("bubble-loading");
  bubble.innerHTML = `<span class="typing-dots" aria-hidden="true"><span></span><span></span><span></span></span><span>${escapeHtml(label)}</span>`;
  scrollChat(true);
  return bubble;
}

function failBubble(bubble, title, error) {
  bubble.classList.remove("bubble-loading");
  bubble.classList.add("bubble-error");
  bubble.innerHTML = formatBotResponse(`**${title}.** ${error.message}`);
  toast(error.message, "error", 6500);
  scrollChat(true);
}

function scrollChat(smooth = false) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  chatMessages.scrollTo({
    top: chatMessages.scrollHeight,
    behavior: smooth && !reduceMotion ? "smooth" : "auto"
  });
}

function updateTurnsCount() {
  const count = conversationHistory.length;
  if (currentLanguage === "ar") {
    turnsCount.textContent = `${count} ${count === 1 ? "رسالة" : "رسائل"}`;
  } else {
    turnsCount.textContent = `${count} message${count === 1 ? "" : "s"}`;
  }
  const chatBadge = document.getElementById("stepChatBadge");
  if (chatBadge) {
    chatBadge.textContent = String(count);
    chatBadge.classList.toggle("hidden", count === 0);
  }
}

function setQuickRepliesVisible(visible) {
  quickReplies.classList.toggle("is-hidden", !visible);
}

/* ---------- State reset ---------- */

const EMPTY_SUSPECTS = () => emptyStateMarkup(
  "No case file yet",
  "Paste your Python code and error on the left, then press <strong>Investigate error</strong> to generate suspect hypotheses."
);

function emptyStateMarkup(title, description) {
  return `
    <div class="empty-state">
      <span class="empty-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
          <circle cx="10.5" cy="10.5" r="6.5"></circle>
          <path d="m15.5 15.5 4.5 4.5"></path>
          <path d="M8 10.5h5M10.5 8v5"></path>
        </svg>
      </span>
      <h3 class="empty-title">${escapeHtml(title)}</h3>
      <p>${description}</p>
    </div>`;
}

function welcomeMarkup() {
  const badge = LEVELS[currentLevel].badge;
  return `
    <div class="message message-bot">
      <div class="message-avatar" aria-hidden="true">🕵️</div>
      <div class="message-body">
        <div class="message-meta"><span>Detective</span></div>
        <div class="message-bubble">
          <p>Case file cleared — ready for a new investigation. You are still at <strong>${badge}</strong>, and you can change it whenever you like.</p>
        </div>
      </div>
    </div>`;
}

function clearCaseArtifacts({ welcome = false } = {}) {
  conversationHistory = [];
  currentSuspects = [];
  selectedSuspectId = null;
  currentCode = "";
  currentError = "";

  suspectsContainer.innerHTML = EMPTY_SUSPECTS();
  suspectsCount.textContent = "No suspects yet";
  probeContainer.classList.add("hidden");
  probeDesc.textContent = "";
  probeCode.textContent = "";
  probeLookFor.textContent = "";

  chatMessages.innerHTML = welcome ? welcomeMarkup() : "";
  const boardBadge = document.getElementById("stepBoardBadge");
  if (boardBadge) {
    boardBadge.textContent = "0";
    boardBadge.classList.add("hidden");
  }
  updateTurnsCount();
  setQuickRepliesVisible(true);
  if (welcome) goToStep("intake");
}

async function handleResetCase() {
  if (busy) return;

  const confirmed = await openConfirm({
    title: "Reset this case?",
    message: "This clears the code, traceback, suspects, probe and dialogue. It cannot be undone.",
    confirmLabel: "Reset case",
    cancelLabel: "Cancel"
  });
  if (!confirmed) return;

  codeInput.value = "";
  errorInput.value = "";
  sampleSelect.value = "";
  clearFieldError();
  updateCounts();
  clearCaseArtifacts({ welcome: true });
  toast("Case cleared. Ready for a new investigation.", "success");
  codeInput.focus();
}

/* ---------- Busy state ---------- */

function setBusy(state) {
  busy = state;
  submitDebugBtn.disabled = state;
  sendBtn.disabled = state;
  resetBtn.disabled = state;
  sampleSelect.disabled = state;
  levelButtons.forEach((button) => {
    button.disabled = state;
  });
  quickReplies.querySelectorAll(".quick-btn").forEach((button) => {
    button.disabled = state;
  });

  const submitLabel = submitDebugBtn.querySelector(".btn-text");
  if (submitLabel) submitLabel.textContent = state ? "Investigating…" : "Investigate error";

  chatMessages.setAttribute("aria-busy", state ? "true" : "false");
}

/* ---------- Onboarding ---------- */

function switchOnboardingTab(target) {
  tabButtons.forEach((button) => {
    const isTarget = button.dataset.tab === target;
    button.classList.toggle("active", isTarget);
    button.setAttribute("aria-selected", isTarget ? "true" : "false");
    button.tabIndex = isTarget ? 0 : -1;
  });

  stagePanels.forEach((panel) => {
    const isTarget = panel.id === `${target}Content`;
    panel.classList.toggle("active", isTarget);
    panel.classList.toggle("hidden", !isTarget);
  });
}

async function loadStage1DemoCase() {
  if (busy) return;
  closeModal(onboardingModal);

  codeInput.value = "# Stage 1 example: off-by-one IndexError\n"
    + "def get_student_scores():\n"
    + "    scores = [88, 92, 79, 95]\n"
    + "    # Bug: the loop runs one step past the last index\n"
    + "    for i in range(len(scores) + 1):\n"
    + "        print(f\"Score {i}: {scores[i]}\")\n\n"
    + "get_student_scores()";
  errorInput.value = "IndexError: list index out of range\n"
    + "  File \"main.py\", line 6, in get_student_scores\n"
    + "    print(f\"Score {i}: {scores[i]}\")";

  updateCounts();
  clearFieldError();
  clearCaseArtifacts();
  setAssistanceLevel(1, { announce: false });

  currentCode = codeInput.value.trim();
  currentError = errorInput.value.trim();

  toast("Stage 1 sample loaded. Watch how the detective works.", "info");
  await runInvestigation();
}

/* ---------- Handover ---------- */

function openHandoverModal() {
  const selected = currentSuspects.find((suspect) => String(suspect.id) === String(selectedSuspectId));
  const rows = [
    ["Assistance level", LEVELS[currentLevel].badge],
    ["Code submitted", currentCode ? `${currentCode.length.toLocaleString()} characters` : "Nothing submitted yet"],
    ["Messages exchanged", String(conversationHistory.length)],
    ["Selected suspect", selected ? String(selected.title) : "None selected"],
    ["Suspects on board", String(currentSuspects.length)]
  ];

  const nodes = [];
  rows.forEach(([label, value]) => {
    const dt = document.createElement("dt");
    dt.textContent = label;
    const dd = document.createElement("dd");
    dd.textContent = value;
    nodes.push(dt, dd);
  });
  handoverSummary.replaceChildren(...nodes);

  openModal(handoverModal);
}

async function copyHandoverPackage() {
  const note = handoverNotes.value.trim() || "None provided";
  const transcript = conversationHistory.length
    ? conversationHistory.map((turn) => `[${turn.role.toUpperCase()}]: ${turn.content}`).join("\n\n")
    : "No conversation yet.";

  const pkg = [
    "=== DEBUGGING DETECTIVE: INSTRUCTOR HANDOVER PACKAGE ===",
    `Generated: ${new Date().toLocaleString()}`,
    `Assistance level: ${LEVELS[currentLevel].badge}`,
    `Student note: ${note}`,
    "",
    "--- STUDENT PYTHON CODE ---",
    currentCode || "No code submitted",
    "",
    "--- ERROR / TRACEBACK ---",
    currentError || "No traceback provided",
    "",
    `--- CONVERSATION TRANSCRIPT (${conversationHistory.length} turns) ---`,
    transcript,
    "========================================================"
  ].join("\n");

  const copied = await copyText(pkg, "Handover package copied to your clipboard.");
  if (copied) closeModal(handoverModal);
}

/* ---------- Clipboard ---------- */

async function copyText(text, successMessage) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      fallbackCopy(text);
    }
    if (successMessage) toast(successMessage, "success", 3200);
    return true;
  } catch (error) {
    toast("Could not copy automatically. Select the text and copy it manually.", "error", 5000);
    return false;
  }
}

function fallbackCopy(text) {
  const helper = document.createElement("textarea");
  helper.value = text;
  helper.setAttribute("readonly", "");
  helper.style.position = "fixed";
  helper.style.top = "-1000px";
  helper.style.opacity = "0";
  document.body.appendChild(helper);
  helper.select();
  const ok = document.execCommand("copy");
  helper.remove();
  if (!ok) throw new Error("Copy command rejected");
}

/* ---------- Markdown-ish renderer for AI replies ---------- */

function formatBotResponse(rawText) {
  const raw = (typeof rawText === "string" ? rawText : String(rawText == null ? "" : rawText))
    .replace(/\r\n?/g, "\n")
    .trim();

  if (!raw) return "<p>The detective returned an empty message.</p>";

  const escaped = escapeHtml(raw);
  const blocks = [];
  const stash = (html) => {
    blocks.push(html);
    return `\n\u0000${blocks.length - 1}\u0000\n`;
  };

  // Fenced code blocks, tolerating an unterminated fence at the end.
  const text = escaped.replace(
    /```([A-Za-z0-9_+\-.#]*)[ \t]*\n?([\s\S]*?)(?:```|$)/g,
    (_match, language, code) => stash(renderCodeBlock(code, language))
  );

  const output = [];
  let paragraph = [];
  let list = null;
  let quote = [];
  let table = [];

  const flushParagraph = () => {
    if (!paragraph.length) return;
    output.push(`<p>${paragraph.map(inlineFormat).join("<br>")}</p>`);
    paragraph = [];
  };

  const flushList = () => {
    if (!list) return;
    const items = list.items.map((item) => `<li>${inlineFormat(item)}</li>`).join("");
    output.push(`<${list.type}>${items}</${list.type}>`);
    list = null;
  };

  const flushQuote = () => {
    if (!quote.length) return;
    output.push(`<blockquote>${quote.map(inlineFormat).join("<br>")}</blockquote>`);
    quote = [];
  };

  const splitCells = (line) =>
    line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());

  const isDividerRow = (cells) =>
    cells.length > 0 && cells.every((cell) => /^:?-{2,}:?$/.test(cell));

  const flushTable = () => {
    if (!table.length) return;
    const rows = table.map(splitCells);
    let head = null;
    let body = rows;
    if (rows.length > 1 && isDividerRow(rows[1])) {
      head = rows[0];
      body = rows.slice(2);
    }
    const renderRow = (cells, tag) =>
      `<tr>${cells.map((cell) => `<${tag}>${inlineFormat(cell)}</${tag}>`).join("")}</tr>`;
    const thead = head ? `<thead>${renderRow(head, "th")}</thead>` : "";
    const tbody = body.length ? `<tbody>${body.map((row) => renderRow(row, "td")).join("")}</tbody>` : "";
    output.push(`<div class="table-wrap"><table class="md-table">${thead}${tbody}</table></div>`);
    table = [];
  };

  const flushAll = () => {
    flushParagraph();
    flushList();
    flushQuote();
    flushTable();
  };

  for (const line of text.split("\n")) {
    if (!line.trim()) {
      flushAll();
      continue;
    }

    const placeholder = line.match(/^\u0000(\d+)\u0000$/);
    if (placeholder) {
      flushAll();
      output.push(blocks[Number(placeholder[1])] || "");
      continue;
    }

    const heading = line.match(/^\s{0,3}(#{1,4})\s+(.*)$/);
    if (heading) {
      flushAll();
      const level = Math.min(heading[1].length + 2, 5);
      output.push(`<h${level}>${inlineFormat(heading[2].trim())}</h${level}>`);
      continue;
    }

    if (/^\s*([-*_])\1{2,}\s*$/.test(line)) {
      flushAll();
      output.push("<hr>");
      continue;
    }

    if (/^\s*\|.*\|\s*$/.test(line)) {
      flushParagraph();
      flushList();
      flushQuote();
      table.push(line);
      continue;
    }
    flushTable();

    const bullet = line.match(/^\s*[-*•]\s+(.+)$/);
    if (bullet) {
      flushParagraph();
      flushQuote();
      if (!list || list.type !== "ul") {
        flushList();
        list = { type: "ul", items: [] };
      }
      list.items.push(bullet[1]);
      continue;
    }

    const ordered = line.match(/^\s*\d+[.)]\s+(.+)$/);
    if (ordered) {
      flushParagraph();
      flushQuote();
      if (!list || list.type !== "ol") {
        flushList();
        list = { type: "ol", items: [] };
      }
      list.items.push(ordered[1]);
      continue;
    }

    const blockquote = line.match(/^\s*(?:>|&gt;)\s?(.*)$/);
    if (blockquote) {
      flushParagraph();
      flushList();
      quote.push(blockquote[1]);
      continue;
    }

    flushList();
    flushQuote();
    paragraph.push(line);
  }

  flushAll();

  return output.join("").replace(/\u0000(\d+)\u0000/g, (_match, index) => blocks[Number(index)] || "");
}

function inlineFormat(text) {
  const codeSnippets = [];
  let result = text.replace(/`([^`\n]+)`/g, (_match, code) => {
    codeSnippets.push(`<code class="inline-code">${code}</code>`);
    return `\u0001${codeSnippets.length - 1}\u0001`;
  });

  result = result
    .replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>")
    .replace(/__([^_\n]+)__/g, "<strong>$1</strong>")
    .replace(/(^|[\s(])\*([^*\n]+)\*/g, "$1<em>$2</em>")
    .replace(/(^|[\s(])_([^_\n]+)_/g, "$1<em>$2</em>")
    .replace(/\[SUSPECT\s*(\d+)\]/gi, '<span class="tag tag-suspect">Suspect $1</span>')
    .replace(/\[PROBE\]/gi, '<span class="tag tag-probe">Probe</span>');

  return result.replace(/\u0001(\d+)\u0001/g, (_match, index) => codeSnippets[Number(index)] || "");
}

function formatInlineHtml(text) {
  return inlineFormat(escapeHtml(text));
}

function renderCodeBlock(code, language) {
  const clean = String(code || "").replace(/^\n+|\n+$/g, "");
  const label = language && language.trim() ? language.trim().toLowerCase() : "python";
  return `<div class="code-block">`
    + `<div class="code-block-bar"><span>${escapeHtml(label)}</span>`
    + `<button type="button" class="code-copy" data-copy-code>Copy</button></div>`
    + `<pre><code class="code-font">${clean}</code></pre>`
    + `</div>`;
}

/* ---------- Utilities ---------- */

function pickReply(value, fallback) {
  return typeof value === "string" && value.trim() ? value : fallback;
}

function truncate(text, max) {
  const value = String(text);
  return value.length > max ? `${value.slice(0, max - 1).trimEnd()}…` : value;
}

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

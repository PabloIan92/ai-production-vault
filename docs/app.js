(() => {
  "use strict";

  const UI_STRINGS = {
    es: {
      pageTitle: "AI Production Vault — Prompts de Producción Sin Registro (ES / EN)",
      utilityLabel: "Herramientas en vivo:",
      utilityPro: "Pro Vault + Blueprints ($19 pago único) →",
      zeroSignup: "SIN REGISTRO",
      headerCta: "Pro Bundle · $19",
      heroKicker: "BANCO TÉCNICO DE PROMPTS // CERO LOGIN · CERO HUMO",
      heroTitle: "Prompts de producción que sí usamos en servidores reales.",
      heroSub: "Nada de listas genéricas de marketing. 12 prompts estructurados con contratos de salida verificables para YouTube Faceless, seguridad MCP, webhooks idempotentes + n8n, Postgres RLS y evals determinísticos. Rellena las [VARIABLES] y copia en 1 clic.",
      metricFree: "Prompts gratis sin registro",
      metricSystems: "Sistemas de producción",
      metricLang: "Bilingüe nativo en 1 clic",
      metricPrice: "Sin suscripciones de humo",
      searchPlaceholder: "Buscar por tema, herramienta o variable (ej: RLS, DLQ, MCP, Short)...",
      allCategory: "Todos",
      resultsLabel: (shown, total) => `${shown} / ${total} prompts`,
      returnsLabel: "Devuelve:",
      gotchaLabel: "Regla de producción:",
      copyBtn: "Copiar prompt",
      copiedBtn: "Copiado",
      fillVarsBtn: (n) => `Rellenar [${n}] vars`,
      hideVarsBtn: "Ocultar vars",
      resetVarsBtn: "Limpiar",
      varDrawerTitle: "Personaliza variables antes de copiar (opcional)",
      expandBtn: "Ver completo",
      collapseBtn: "Contraer",
      toastCopied: (id, filled) =>
        filled
          ? `Prompt ${id} copiado con tus variables aplicadas.`
          : `Prompt ${id} copiado al portapapeles.`,
      toastCopyErr: "No se pudo copiar automáticamente. Selecciona el bloque de texto.",
      emptyTitle: "No hay prompts que coincidan con tu búsqueda.",
      emptyHint: "Prueba limpiar el filtro o buscar términos como MCP, n8n, RLS, Short o Eval.",
      clearFilters: "Limpiar filtros",
      loadErrorTitle: "No se pudo cargar prompts.json",
      loadErrorHint: "Sirve esta carpeta por HTTP (GitHub Pages o servidor local) para cargar el catálogo JSON.",
      proKicker: "ESCALERA HONESTA // SIN ESCASEZ FALSA",
      proTitle: "Lleva estos prompts a pipelines determinísticos y código listo",
      proSub: "Los 12 prompts de arriba son gratis para siempre y sin cuenta. Cuando quieras ahorrar semanas de pruebas con scripts, blueprints y auditorías automatizadas, elige el kit exacto que necesitas.",
      proCardTitle: "AI Production Vault Pro + Blueprints",
      proCardSub: "Pago único · Sin suscripción mensual",
      proPriceBadge: "USD · PAGO ÚNICO",
      proCompare: "vs. bancos genéricos de $7/mes ($84/año): pago único de $19 con 50+ prompts técnicos + plantillas JSON/SQL/Python que corren en producción.",
      proItem1: "50+ prompts técnicos bilingües (ES/EN) con variables y contratos de salida estrictos.",
      proItem2: "Scripts determinísticos en Python/SQL para validar salidas, RLS, webhooks y calidad anti-slop.",
      proItem3: "Plantillas listas de workflows n8n endurecidos (timeouts, backoff, alertas y DLQ).",
      proItem4: "Kit de funnel YouTube Faceless → Producto (guiones, matriz CTR y checklists de publicación).",
      proItem5: "Actualizaciones incluidas en el paquete sin cobros recurrentes.",
      proBtnPrimary: "Ver Blueprints en Gumroad →",
      proBtnSecondary: "Explorar repos OSS en GitHub",
      stackTitle: "Herramientas en vivo y kits disponibles hoy",
      stack1Title: "Webhook DLQ Production Blueprint / Instalación 72h",
      stack1Desc: "Ingesta idempotente, HMAC, PostgreSQL DLQ, replay CLI y opción de despliegue llave en mano en tu VPS.",
      stack2Title: "Supabase RLS Auditor Pro",
      stack2Desc: "Audita migraciones SQL, detecta tablas públicas sin RLS y genera parches deny-by-default en CI.",
      stack3Title: "MCP Trust Lens — Escáner Forense",
      stack3Desc: "Inspecciona servidores MCP, tool poisoning y cambios rug-pull directo en el navegador, 100% client-side.",
      stack4Title: "Webhook DLQ Lab — Simulador Interactivo",
      stack4Desc: "Prueba ráfagas duplicadas, caídas 503 y recuperación desde Dead-Letter Queue en vivo.",
      stack5Title: "Apify Store — Auditores MCP y Automatización",
      stack5Desc: "Ejecuta auditores de endpoints, n8n y RLS vía API/MCP con pago por evento sin servidores propios.",
      badgeFree: "GRATIS",
      footerCredit: "Construido por Pablo Ian · Sitio estático 100% client-side · Cero rastreo, cero cookies de terceros."
    },
    en: {
      pageTitle: "AI Production Vault — Zero-Signup Production Prompts (ES / EN)",
      utilityLabel: "Live tools:",
      utilityPro: "Pro Vault + Blueprints ($19 one-time) →",
      zeroSignup: "ZERO SIGNUP",
      headerCta: "Pro Bundle · $19",
      heroKicker: "PRODUCTION PROMPT VAULT // ZERO LOGIN · ZERO FLUFF",
      heroTitle: "Production prompts built from real servers, not ChatGPT fluff.",
      heroSub: "No generic marketing lists. 12 structured technical prompts with strict output contracts for Faceless YouTube funnels, MCP security auditing, idempotent webhooks + n8n, Postgres RLS, and deterministic eval harnesses. Fill [VARIABLES] and copy in 1 click.",
      metricFree: "Free prompts, zero signup",
      metricSystems: "Production domains",
      metricLang: "Native 1-click bilingual",
      metricPrice: "No recurring fluff fees",
      searchPlaceholder: "Search by topic, stack, or variable (e.g. RLS, DLQ, MCP, Short)...",
      allCategory: "All",
      resultsLabel: (shown, total) => `${shown} / ${total} prompts`,
      returnsLabel: "Returns:",
      gotchaLabel: "Production rule:",
      copyBtn: "Copy prompt",
      copiedBtn: "Copied",
      fillVarsBtn: (n) => `Fill [${n}] vars`,
      hideVarsBtn: "Hide vars",
      resetVarsBtn: "Reset",
      varDrawerTitle: "Customize placeholders before copying (optional)",
      expandBtn: "Expand full",
      collapseBtn: "Collapse",
      toastCopied: (id, filled) =>
        filled
          ? `Prompt ${id} copied with your filled variables.`
          : `Prompt ${id} copied to clipboard.`,
      toastCopyErr: "Clipboard blocked. Select and copy the prompt text directly.",
      emptyTitle: "No prompts match your filter.",
      emptyHint: "Clear the search or try terms like MCP, n8n, RLS, Short, or Eval.",
      clearFilters: "Reset filters",
      loadErrorTitle: "Could not load prompts.json",
      loadErrorHint: "Serve this directory over HTTP (GitHub Pages or local static server) to load the JSON catalog.",
      proKicker: "HONEST VALUE LADDER // ZERO FAKE SCARCITY",
      proTitle: "Turn these prompts into deterministic pipelines and deployable code",
      proSub: "All 12 prompts above are free forever with zero login. When you want deployable scripts, hardened n8n templates, and automated audit workflows, pick the exact kit you need.",
      proCardTitle: "AI Production Vault Pro + Blueprints",
      proCardSub: "One-time purchase · No monthly subscription",
      proPriceBadge: "USD · ONE-TIME",
      proCompare: "vs. generic $7/mo prompt banks ($84/yr): one-time $19 bundle with 50+ technical prompts + deterministic JSON/SQL/Python templates.",
      proItem1: "50+ bilingual production prompts (EN/ES) with strict output contracts and failure gates.",
      proItem2: "Deterministic Python/SQL scripts to validate outputs, RLS policies, webhooks, and anti-slop quality.",
      proItem3: "Hardened n8n production workflow templates (timeouts, retry backoff, alerts, and DLQ).",
      proItem4: "Faceless YouTube → Product funnel kit (4-col scripts, CTR matrices, publishing checklists).",
      proItem5: "Package updates included with zero recurring billing.",
      proBtnPrimary: "View Blueprints on Gumroad →",
      proBtnSecondary: "Browse OSS Repos on GitHub",
      stackTitle: "Live tools and kits available today",
      stack1Title: "Webhook DLQ Production Blueprint / 72h VPS Install",
      stack1Desc: "Idempotent ingestion, HMAC verification, Postgres DLQ, replay CLI, plus optional 72h turnkey VPS setup.",
      stack2Title: "Supabase RLS Auditor Pro",
      stack2Desc: "Audit SQL migrations, catch exposed public tables missing RLS, and generate deny-by-default patches in CI.",
      stack3Title: "MCP Trust Lens — Forensic Scanner",
      stack3Desc: "Inspect MCP servers, tool poisoning, and rug-pull diffs directly in the browser, 100% client-side.",
      stack4Title: "Webhook DLQ Lab — Interactive Simulator",
      stack4Desc: "Simulate duplicate webhook bursts, 503 outages, and live Dead-Letter Queue recovery.",
      stack5Title: "Apify Store — MCP & Automation Auditors",
      stack5Desc: "Run endpoint, n8n, and RLS auditors via API/MCP with pay-per-event pricing and zero server ops.",
      badgeFree: "FREE",
      footerCredit: "Built by Pablo Ian · 100% client-side static app · Zero tracking, zero third-party cookies."
    }
  };

  const state = {
    lang: "es",
    category: "all",
    query: "",
    data: null,
    expandedIds: new Set(),
    openVarDrawerIds: new Set(),
    varValues: {}
  };

  const els = {
    searchInput: document.getElementById("search-input"),
    searchClear: document.getElementById("search-clear"),
    resultsMeta: document.getElementById("results-meta"),
    filterPills: document.getElementById("filter-pills"),
    promptGrid: document.getElementById("prompt-grid"),
    toast: document.getElementById("toast"),
    btnEs: document.getElementById("btn-lang-es"),
    btnEn: document.getElementById("btn-lang-en")
  };

  let toastTimer = null;

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = (params.get("lang") || "").toLowerCase();
    if (paramLang === "es" || paramLang === "en") return paramLang;
    try {
      const saved = localStorage.getItem("ai_vault_lang");
      if (saved === "es" || saved === "en") return saved;
    } catch (_) {
      // Ignore storage access errors in private contexts
    }
    return "es";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function extractVariables(promptText) {
    const matches = promptText.match(/\[[A-Z0-9_]{2,}\]/g) || [];
    return Array.from(new Set(matches));
  }

  function getPromptVarKey(promptId) {
    return `${promptId}:${state.lang}`;
  }

  function getFilledPromptText(promptObj) {
    const raw = promptObj.prompt[state.lang];
    const key = getPromptVarKey(promptObj.id);
    const map = state.varValues[key] || {};
    let hasFilled = false;
    const text = raw.replace(/\[[A-Z0-9_]{2,}\]/g, (token) => {
      const val = (map[token] || "").trim();
      if (val) {
        hasFilled = true;
        return val;
      }
      return token;
    });
    return { text, hasFilled };
  }

  function renderHighlightedPrompt(promptObj) {
    const raw = promptObj.prompt[state.lang];
    const key = getPromptVarKey(promptObj.id);
    const map = state.varValues[key] || {};
    const escaped = escapeHtml(raw);
    return escaped.replace(/\[[A-Z0-9_]{2,}\]/g, (token) => {
      const val = (map[token] || "").trim();
      if (val) {
        return `<span class="var-token filled" title="${escapeHtml(token)}">${escapeHtml(val)}</span>`;
      }
      return `<span class="var-token">${token}</span>`;
    });
  }

  function showToast(msg) {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove("show");
    }, 2400);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    if (!ok) throw new Error("Copy failed");
    return true;
  }

  function applyStaticTranslations() {
    const t = UI_STRINGS[state.lang];
    document.documentElement.lang = state.lang;
    document.title = t.pageTitle;

    els.btnEs.setAttribute("aria-pressed", String(state.lang === "es"));
    els.btnEn.setAttribute("aria-pressed", String(state.lang === "en"));

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (typeof t[key] === "string") {
        node.textContent = t[key];
      }
    });

    if (els.searchInput) {
      els.searchInput.placeholder = t.searchPlaceholder;
    }
  }

  function getFilteredPrompts() {
    if (!state.data) return [];
    const q = state.query.trim().toLowerCase();
    return state.data.prompts.filter((p) => {
      if (state.category !== "all" && p.category !== state.category) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        p.id,
        p.category,
        p.models,
        p.title.es,
        p.title.en,
        p.whenToUse.es,
        p.whenToUse.en,
        p.prompt.es,
        p.prompt.en
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderFilterPills() {
    if (!state.data || !els.filterPills) return;
    const t = UI_STRINGS[state.lang];
    const counts = { all: state.data.prompts.length };
    state.data.prompts.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });

    const buttons = [
      { id: "all", label: t.allCategory, count: counts.all },
      ...state.data.categories.map((cat) => ({
        id: cat.id,
        label: cat.label[state.lang],
        count: counts[cat.id] || 0
      }))
    ];

    els.filterPills.innerHTML = buttons
      .map(
        (b) => `
        <button
          type="button"
          class="filter-pill"
          data-cat="${escapeHtml(b.id)}"
          aria-pressed="${String(state.category === b.id)}"
        >
          <span>${escapeHtml(b.label)}</span>
          <span class="filter-count">${b.count}</span>
        </button>`
      )
      .join("");
  }

  function renderPromptGrid() {
    if (!state.data || !els.promptGrid) return;
    const t = UI_STRINGS[state.lang];
    const catMap = Object.fromEntries(state.data.categories.map((c) => [c.id, c]));
    const items = getFilteredPrompts();

    els.resultsMeta.textContent = t.resultsLabel(items.length, state.data.prompts.length);
    els.searchClear.classList.toggle("visible", state.query.length > 0);

    if (items.length === 0) {
      els.promptGrid.innerHTML = `
        <div class="state-box">
          <h3>${escapeHtml(t.emptyTitle)}</h3>
          <p style="margin:0 0 16px;">${escapeHtml(t.emptyHint)}</p>
          <button type="button" class="btn btn-primary" id="btn-reset-filters">${escapeHtml(t.clearFilters)}</button>
        </div>`;
      const resetBtn = document.getElementById("btn-reset-filters");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state.query = "";
          state.category = "all";
          els.searchInput.value = "";
          renderFilterPills();
          renderPromptGrid();
        });
      }
      return;
    }

    els.promptGrid.innerHTML = items
      .map((p) => {
        const cat = catMap[p.category];
        const vars = extractVariables(p.prompt[state.lang]);
        const isExpanded = state.expandedIds.has(p.id);
        const isDrawerOpen = state.openVarDrawerIds.has(p.id);
        const varKey = getPromptVarKey(p.id);
        const values = state.varValues[varKey] || {};

        const varInputsHtml = vars
          .map(
            (token) => `
            <div class="var-field">
              <label for="var-${escapeHtml(p.id)}-${escapeHtml(token)}">${escapeHtml(token)}</label>
              <input
                type="text"
                id="var-${escapeHtml(p.id)}-${escapeHtml(token)}"
                data-var-prompt="${escapeHtml(p.id)}"
                data-var-token="${escapeHtml(token)}"
                value="${escapeHtml(values[token] || "")}"
                placeholder="${escapeHtml(token.slice(1, -1).toLowerCase().replace(/_/g, " "))}"
              />
            </div>`
          )
          .join("");

        return `
          <article class="prompt-card" data-prompt-id="${escapeHtml(p.id)}">
            <div class="card-head">
              <div class="card-meta-row">
                <div class="card-badges">
                  <span class="cat-badge ${escapeHtml(cat.accent)}">${escapeHtml(cat.short[state.lang])}</span>
                  <span class="id-tag">#${escapeHtml(p.id)}</span>
                </div>
                <span class="model-tag">${escapeHtml(p.models)}</span>
              </div>
              <h2 class="card-title">${escapeHtml(p.title[state.lang])}</h2>
              <p class="card-when">${escapeHtml(p.whenToUse[state.lang])}</p>
            </div>

            <div class="var-drawer ${isDrawerOpen ? "open" : ""}" data-drawer="${escapeHtml(p.id)}">
              <div class="var-drawer-title">
                <span>${escapeHtml(t.varDrawerTitle)}</span>
                <button type="button" class="var-reset-btn" data-action="reset-vars" data-id="${escapeHtml(p.id)}">${escapeHtml(t.resetVarsBtn)}</button>
              </div>
              <div class="var-grid">${varInputsHtml}</div>
            </div>

            <div class="card-body">
              <pre class="prompt-code ${isExpanded ? "expanded" : ""}" data-code="${escapeHtml(p.id)}">${renderHighlightedPrompt(p)}</pre>
              <div class="card-notes">
                <div class="note-line"><strong>${escapeHtml(t.returnsLabel)}</strong> ${escapeHtml(p.returns[state.lang])}</div>
                <div class="note-line gotcha"><strong>${escapeHtml(t.gotchaLabel)}</strong> ${escapeHtml(p.gotcha[state.lang])}</div>
              </div>
            </div>

            <div class="card-foot">
              <div class="card-foot-left">
                <button type="button" class="btn btn-ghost" data-action="toggle-vars" data-id="${escapeHtml(p.id)}">
                  ${escapeHtml(isDrawerOpen ? t.hideVarsBtn : t.fillVarsBtn(vars.length))}
                </button>
                <button type="button" class="btn btn-ghost" data-action="toggle-expand" data-id="${escapeHtml(p.id)}">
                  ${escapeHtml(isExpanded ? t.collapseBtn : t.expandBtn)}
                </button>
              </div>
              <button type="button" class="btn btn-primary" data-action="copy" data-id="${escapeHtml(p.id)}">
                ${escapeHtml(t.copyBtn)}
              </button>
            </div>
          </article>`;
      })
      .join("");
  }

  function setLang(lang) {
    if (lang !== "es" && lang !== "en") return;
    state.lang = lang;
    try {
      localStorage.setItem("ai_vault_lang", lang);
    } catch (_) {
      // ignore
    }
    applyStaticTranslations();
    renderFilterPills();
    renderPromptGrid();
  }

  function bindEvents() {
    els.btnEs.addEventListener("click", () => setLang("es"));
    els.btnEn.addEventListener("click", () => setLang("en"));

    els.searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      renderPromptGrid();
    });

    els.searchClear.addEventListener("click", () => {
      state.query = "";
      els.searchInput.value = "";
      els.searchInput.focus();
      renderPromptGrid();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && document.activeElement !== els.searchInput && document.activeElement.tagName !== "INPUT") {
        e.preventDefault();
        els.searchInput.focus();
      }
    });

    els.filterPills.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      state.category = btn.getAttribute("data-cat") || "all";
      renderFilterPills();
      renderPromptGrid();
    });

    els.promptGrid.addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn || !state.data) return;

      const action = btn.getAttribute("data-action");
      const id = btn.getAttribute("data-id");
      const promptObj = state.data.prompts.find((p) => p.id === id);
      if (!promptObj) return;

      const t = UI_STRINGS[state.lang];

      if (action === "copy") {
        const { text, hasFilled } = getFilledPromptText(promptObj);
        try {
          await copyText(text);
          btn.textContent = t.copiedBtn;
          btn.classList.add("copied");
          showToast(t.toastCopied(id, hasFilled));
          setTimeout(() => {
            btn.textContent = UI_STRINGS[state.lang].copyBtn;
            btn.classList.remove("copied");
          }, 1600);
        } catch (_) {
          showToast(t.toastCopyErr);
        }
      } else if (action === "toggle-expand") {
        if (state.expandedIds.has(id)) {
          state.expandedIds.delete(id);
        } else {
          state.expandedIds.add(id);
        }
        renderPromptGrid();
      } else if (action === "toggle-vars") {
        if (state.openVarDrawerIds.has(id)) {
          state.openVarDrawerIds.delete(id);
        } else {
          state.openVarDrawerIds.add(id);
        }
        renderPromptGrid();
      } else if (action === "reset-vars") {
        const key = getPromptVarKey(id);
        delete state.varValues[key];
        renderPromptGrid();
      }
    });

    els.promptGrid.addEventListener("input", (e) => {
      const input = e.target.closest("input[data-var-prompt]");
      if (!input || !state.data) return;
      const id = input.getAttribute("data-var-prompt");
      const token = input.getAttribute("data-var-token");
      const promptObj = state.data.prompts.find((p) => p.id === id);
      if (!promptObj) return;

      const key = getPromptVarKey(id);
      if (!state.varValues[key]) state.varValues[key] = {};
      state.varValues[key][token] = input.value;

      const codeEl = els.promptGrid.querySelector(`pre[data-code="${id}"]`);
      if (codeEl) {
        codeEl.innerHTML = renderHighlightedPrompt(promptObj);
      }
    });
  }

  async function init() {
    state.lang = detectInitialLang();
    applyStaticTranslations();
    bindEvents();

    try {
      const res = await fetch("./prompts.json", { cache: "no-cache" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      state.data = await res.json();
      renderFilterPills();
      renderPromptGrid();
    } catch (_) {
      const t = UI_STRINGS[state.lang];
      els.promptGrid.innerHTML = `
        <div class="state-box">
          <h3>${escapeHtml(t.loadErrorTitle)}</h3>
          <p style="margin:0;">${escapeHtml(t.loadErrorHint)}</p>
        </div>`;
    }
  }

  init();
})();

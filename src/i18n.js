// ==========================================================================
// Commitlint D'oh - Internationalization (i18n: ES / EN)
// ==========================================================================

export const translations = {
  es: {
    doc_title: "commitlint_d'oh! — Editor y pre-linter de commits convencionales",
    nav_lint_badge: "lint commit messages",
    nav_engine: "Motor",
    nav_conventional: "Especificación",
    nav_ecosystem: "CLI y ecosistema",
    theme_dark: "Oscuro",
    theme_light: "Claro",
    theme_title_dark: "Cambiar a modo oscuro",
    theme_title_light: "Cambiar a modo claro",
    lang_toggle_code: "EN",
    lang_toggle_title: "Switch to English",

    hero_title: "Editor de commits convencionales",
    hero_subtitle: "Redacta y valida mensajes de commit con la especificación Conventional Commits.",
    hero_meta: "100% local, sin conexión externa",

    card_builder_title: "Mensaje",
    btn_clear: "Limpiar",
    label_type: "Tipo",
    badge_required: "obligatorio",
    badge_optional: "opcional",
    tooltip_type: "Tipo de cambio realizado",
    type_opt_placeholder: "Seleccionar tipo",
    type_opt_feat: "feat (nueva funcionalidad)",
    type_opt_fix: "fix (corrección de error)",
    type_opt_docs: "docs (documentación)",
    type_opt_style: "style (formato, espacios, comas)",
    type_opt_refactor: "refactor (reestructuración sin cambiar comportamiento)",
    type_opt_perf: "perf (mejora de rendimiento)",
    type_opt_test: "test (pruebas)",
    type_opt_build: "build (sistema de compilación o dependencias)",
    type_opt_ci: "ci (integración continua)",
    type_opt_chore: "chore (mantenimiento)",
    type_opt_revert: "revert (revertir un commit previo)",

    type_hint_default: "Elige el tipo de cambio",
    type_hint_feat: "Nueva funcionalidad",
    type_hint_fix: "Corrección de error",
    type_hint_docs: "Solo documentación",
    type_hint_style: "Formato y estilo",
    type_hint_refactor: "Refactorización",
    type_hint_perf: "Rendimiento",
    type_hint_test: "Pruebas",
    type_hint_build: "Build o dependencias",
    type_hint_ci: "Integración continua",
    type_hint_chore: "Mantenimiento",
    type_hint_revert: "Revertir commit",

    label_scope: "Ámbito",
    placeholder_scope: "auth, api, ui",
    tooltip_scope: "Módulo o sección afectada, sin espacios",

    label_breaking: "Breaking",
    tooltip_breaking: "Marca un cambio que rompe compatibilidad (!)",
    breaking_opt_no: "No",
    breaking_opt_yes: "Sí (!)",

    label_subject: "Descripción corta",
    placeholder_subject: "add authentication middleware for api routes",
    tooltip_subject: "Usa modo imperativo presente, minúsculas y sin punto final",
    help_subject: "Modo imperativo (\"add\", no \"added\"), minúsculas y sin punto final.",
    ruler_meta: "Límite recomendado: 50 caracteres (máximo 72 en terminal)",

    label_body: "Cuerpo",
    placeholder_body: "Explica por qué haces el cambio y qué cambia respecto a antes...",
    tooltip_body: "Se ajusta automáticamente a 70 caracteres con soporte para viñetas",
    help_body: "Ajuste automático por línea con sangría en listas.",

    label_footer: "Footer",
    accordion_footer_title: "Etiquetas rápidas de footer",
    footer_breaking_help: "Ruptura de compatibilidad",
    footer_fixes_help: "Referencia a issue",
    footer_closes_help: "Cierra issue",
    footer_deprecated_help: "Obsoleto",
    footer_reviewed_help: "Revisor",
    placeholder_footer: "BREAKING CHANGE: se eliminó el endpoint v1, Closes: #104",
    tooltip_footer: "Referencias a issues o detalles de cambios incompatibles",

    preview_title: "commit-message.txt",
    status_waiting: "Sin completar",
    status_valid: "Válido",
    status_invalid: "Revisar",
    btn_copy_msg: "Copiar mensaje",
    btn_copy_git: "git commit -m",
    btn_copied: "Copiado",
    btn_git_copied: "Comando copiado",
    btn_disabled_title: "Completa los campos obligatorios antes de copiar",
    copy_msg_title: "Copiar mensaje ({shortcut} o Alt+C)",
    copy_git_title: "Copiar comando git commit ({shortcut})",
    toast_copied_msg: "Mensaje de commit copiado al portapapeles.",
    toast_copied_git: "Comando git commit copiado al portapapeles.",
    feedback_cannot_create: "Falta corregir",
    feedback_reasons: "reglas",
    feedback_fill_required: "completa el tipo y la descripción corta antes de copiar",

    lint_empty_title: "Borrador vacío",
    lint_empty_desc: "Selecciona un tipo y escribe una descripción corta para validar el mensaje.",
    lint_valid_title: "Listo para copiar",
    lint_valid_desc: "Cumple la especificación Conventional Commits. Usa el botón o el atajo de teclado.",
    lint_reasons_single: "Revisa este punto antes de copiar:",
    lint_reasons_plural: "Revisa estos puntos antes de copiar:",

    lint_type_must: "Selecciona un tipo de commit válido (feat, fix, chore, docs, entre otros).",
    lint_subject_must: "Escribe una descripción corta después de los dos puntos.",
    lint_message_length: "La primera línea supera los 50 caracteres recomendados.",
    lint_line_len_dynamic: "La primera línea tiene {len} caracteres (se recomiendan 50 o menos para evitar cortes en git log).",
    lint_backslash_never: "No uses barras invertidas (\\) en el mensaje.",
    lint_scope_no_whitespace: "El ámbito no puede contener espacios.",
    lint_period_never: "Quita el punto final (.) de la descripción corta.",
    lint_format_invalid: "El formato no coincide con tipo[(ámbito)][!]: descripción.",

    card_structure_title: "Estructura",
    struct_body: "[cuerpo opcional]",
    struct_footer: "[footer opcional]",

    card_shortcuts_title: "Atajos",
    shortcut_copy_msg: "Copiar mensaje",
    shortcut_copy_git: "Copiar comando git",
    shortcut_or: "o",

    tab_types: "Tipos",
    types_title: "Referencia de tipos",
    types_hint: "Haz clic en un tipo para seleccionarlo en el editor.",
    th_type: "Tipo",
    th_desc: "Cuándo usarlo",
    th_semver: "SemVer",
    desc_feat: "Nueva funcionalidad para quien usa el producto.",
    desc_fix: "Corrección de un fallo o defecto.",
    desc_docs: "Cambios solo en documentación (README, guías, docstrings).",
    desc_style: "Formato, espacios, sangría o puntuación sin cambios de lógica.",
    desc_refactor: "Reestructuración de código que no añade funciones ni corrige bugs.",
    desc_perf: "Cambio que mejora el rendimiento.",
    desc_test: "Añadir o ajustar pruebas unitarias o de integración.",
    desc_build: "Cambios en dependencias o sistema de compilación (npm, pnpm, gradle).",
    desc_ci: "Cambios en integración continua (GitHub Actions, Netlify, GitLab CI).",
    desc_chore: "Tareas de mantenimiento que no alteran el código de producción.",
    desc_revert: "Revierte un commit anterior del historial.",
    desc_breaking: "Cualquier tipo seguido de <code>!</code> indica un cambio incompatible.",
    semver_none: "Ninguno",

    tab_faq: "Reglas y FAQ",
    faq_q1: "Por qué 50 caracteres en la primera línea",
    faq_a1: "La primera línea aparece como resumen en <code>git log --oneline</code>, GitHub y terminales. Con 50 caracteres se lee entera sin truncarse.",
    faq_q2: "Por qué envolver a 72 caracteres",
    faq_a2: "Git añade sangría al mostrar mensajes en consola. El límite de 72 caracteres evita saltos irregulares en terminales de 80 columnas.",
    faq_q3: "Por qué evitar barras invertidas (\\)",
    faq_a3: "Las contrabarras (<code>\\</code>) se interpretan como caracteres de escape en shells, scripts de CI/CD y parsers de Markdown.",
    faq_q4: "Por qué modo imperativo presente",
    faq_a4: "Sigue la convención de Git (\"Merge branch...\"). El asunto completa la frase: <em>\"Si se aplica este commit, va a [tu descripción]\"</em>.",

    tab_about: "Privacidad",
    about_title: "Se ejecuta por completo en tu navegador",
    about_desc: "<strong>commitlint_d'oh!</strong> es una herramienta de código abierto para redactar commits conforme al estándar sin instalar nada ni configurar hooks locales. No envía datos a servidores externos ni carga recursos desde CDNs.",
    btn_download_zip: "Descargar ZIP para uso offline",
    about_benefits: "Características",
    benefit_1: "Privacidad total: cero envíos de datos",
    benefit_2: "Fuentes e iconos autoalojados",
    benefit_3: "Tema claro y oscuro persistente",
    benefit_4: "Guardado automático en localStorage",
    benefit_5: "Funciona con cualquier lenguaje o repo",

    tab_links: "Recursos",
    reading_title: "Lecturas",
    credits_title: "Créditos",
    credit_regex_by: "Expresión regular de validación por",
    credit_bootstrap_by: "Base de utilidades con",
    credit_original_by: "Repositorio original por",

    footer_license: "Licencia MIT",
    footer_repo: "Repositorio",
    footer_spec: "Especificación"
  },

  en: {
    doc_title: "commitlint_d'oh! — Conventional Commits editor and pre-linter",
    nav_lint_badge: "lint commit messages",
    nav_engine: "Engine",
    nav_conventional: "Specification",
    nav_ecosystem: "CLI & ecosystem",
    theme_dark: "Dark",
    theme_light: "Light",
    theme_title_dark: "Switch to dark mode",
    theme_title_light: "Switch to light mode",
    lang_toggle_code: "ES",
    lang_toggle_title: "Cambiar a español",

    hero_title: "Conventional Commits editor",
    hero_subtitle: "Write and lint commit messages against the Conventional Commits specification.",
    hero_meta: "Runs locally, zero external requests",

    card_builder_title: "Message",
    btn_clear: "Clear",
    label_type: "Type",
    badge_required: "required",
    badge_optional: "optional",
    tooltip_type: "Type of change made",
    type_opt_placeholder: "Select type",
    type_opt_feat: "feat (new feature)",
    type_opt_fix: "fix (bug fix)",
    type_opt_docs: "docs (documentation)",
    type_opt_style: "style (formatting, spacing, commas)",
    type_opt_refactor: "refactor (code change with no behavior change)",
    type_opt_perf: "perf (performance improvement)",
    type_opt_test: "test (tests)",
    type_opt_build: "build (build system or dependencies)",
    type_opt_ci: "ci (continuous integration)",
    type_opt_chore: "chore (maintenance)",
    type_opt_revert: "revert (revert a previous commit)",

    type_hint_default: "Choose a change type",
    type_hint_feat: "New feature",
    type_hint_fix: "Bug fix",
    type_hint_docs: "Documentation only",
    type_hint_style: "Formatting and style",
    type_hint_refactor: "Refactor",
    type_hint_perf: "Performance",
    type_hint_test: "Tests",
    type_hint_build: "Build or dependencies",
    type_hint_ci: "Continuous integration",
    type_hint_chore: "Maintenance",
    type_hint_revert: "Revert commit",

    label_scope: "Scope",
    placeholder_scope: "auth, api, ui",
    tooltip_scope: "Affected module or area, no spaces",

    label_breaking: "Breaking",
    tooltip_breaking: "Mark a backward-incompatible change (!)",
    breaking_opt_no: "No",
    breaking_opt_yes: "Yes (!)",

    label_subject: "Short description",
    placeholder_subject: "add authentication middleware for api routes",
    tooltip_subject: "Use imperative present tense, lowercase, no trailing period",
    help_subject: "Imperative mood (\"add\", not \"added\"), lowercase, no trailing period.",
    ruler_meta: "Recommended limit: 50 characters (72 max in terminal)",

    label_body: "Body",
    placeholder_body: "Explain why this change is needed and how it differs from before...",
    tooltip_body: "Lines wrap automatically at 70 characters with bullet hanging indent",
    help_body: "Automatic line wrapping with hanging indent for lists.",

    label_footer: "Footer",
    accordion_footer_title: "Quick footer tags",
    footer_breaking_help: "Breaking change",
    footer_fixes_help: "Issue reference",
    footer_closes_help: "Closes issue",
    footer_deprecated_help: "Deprecated",
    footer_reviewed_help: "Reviewer",
    placeholder_footer: "BREAKING CHANGE: removed v1 endpoint, Closes: #104",
    tooltip_footer: "Issue references or breaking change details",

    preview_title: "commit-message.txt",
    status_waiting: "Draft",
    status_valid: "Valid",
    status_invalid: "Fix issues",
    btn_copy_msg: "Copy message",
    btn_copy_git: "git commit -m",
    btn_copied: "Copied",
    btn_git_copied: "Command copied",
    btn_disabled_title: "Complete required fields before copying",
    copy_msg_title: "Copy message ({shortcut} or Alt+C)",
    copy_git_title: "Copy git commit command ({shortcut})",
    toast_copied_msg: "Commit message copied to clipboard.",
    toast_copied_git: "Git commit command copied to clipboard.",
    feedback_cannot_create: "Needs attention",
    feedback_reasons: "rules",
    feedback_fill_required: "select a type and add a short description before copying",

    lint_empty_title: "Empty draft",
    lint_empty_desc: "Pick a commit type and write a short description to validate.",
    lint_valid_title: "Ready to copy",
    lint_valid_desc: "Matches Conventional Commits. Use the button or keyboard shortcut.",
    lint_reasons_single: "Fix this before copying:",
    lint_reasons_plural: "Fix these before copying:",

    lint_type_must: "Select a valid commit type (feat, fix, chore, docs, etc.).",
    lint_subject_must: "Write a short description after the colon.",
    lint_message_length: "First line exceeds the recommended 50 characters.",
    lint_line_len_dynamic: "First line has {len} characters (50 or fewer recommended to prevent truncation in git log).",
    lint_backslash_never: "Avoid backslashes (\\) in the commit message.",
    lint_scope_no_whitespace: "Scope must not contain spaces.",
    lint_period_never: "Remove the trailing period (.) from the short description.",
    lint_format_invalid: "Format does not match type[(scope)][!]: description.",

    card_structure_title: "Structure",
    struct_body: "[optional body]",
    struct_footer: "[optional footer]",

    card_shortcuts_title: "Shortcuts",
    shortcut_copy_msg: "Copy message",
    shortcut_copy_git: "Copy git command",
    shortcut_or: "or",

    tab_types: "Types",
    types_title: "Type reference",
    types_hint: "Click any type to select it in the editor.",
    th_type: "Type",
    th_desc: "When to use it",
    th_semver: "SemVer",
    desc_feat: "New feature for the end user.",
    desc_fix: "Fix for a bug or defect.",
    desc_docs: "Documentation changes only (README, guides, docstrings).",
    desc_style: "Formatting, whitespace, or punctuation with no logic changes.",
    desc_refactor: "Code restructuring that neither adds features nor fixes bugs.",
    desc_perf: "Change that improves performance.",
    desc_test: "Adding or updating unit or integration tests.",
    desc_build: "Changes to dependencies or build tooling (npm, pnpm, gradle).",
    desc_ci: "Changes to continuous integration (GitHub Actions, Netlify, GitLab CI).",
    desc_chore: "Routine maintenance that does not change production code.",
    desc_revert: "Reverts a previous commit in history.",
    desc_breaking: "Any type followed by <code>!</code> marks a breaking change.",
    semver_none: "None",

    tab_faq: "Rules & FAQ",
    faq_q1: "Why 50 characters on the first line",
    faq_a1: "The first line is the summary in <code>git log --oneline</code>, GitHub, and terminal views. Staying at 50 characters keeps it untruncated.",
    faq_q2: "Why wrap at 72 characters",
    faq_a2: "Git indents commit messages in console output. Wrapping at 72 characters prevents ragged lines in 80-column terminals.",
    faq_q3: "Why avoid backslashes (\\)",
    faq_a3: "Backslashes (<code>\\</code>) can be parsed as escape sequences in shells, CI/CD scripts, and Markdown renderers.",
    faq_q4: "Why imperative present tense",
    faq_a4: "Matches Git's own convention (\"Merge branch...\"). The subject finishes: <em>\"If applied, this commit will [your description]\"</em>.",

    tab_about: "Privacy",
    about_title: "Runs completely inside your browser",
    about_desc: "<strong>commitlint_d'oh!</strong> is an open-source tool for writing standard-compliant commits without installing packages or local hooks. It sends no data to external servers and loads no CDN assets.",
    btn_download_zip: "Download ZIP for offline use",
    about_benefits: "Details",
    benefit_1: "Zero data sent externally",
    benefit_2: "Self-hosted fonts and icons",
    benefit_3: "Persistent light and dark theme",
    benefit_4: "Autosaves draft in localStorage",
    benefit_5: "Works with any language or repo",

    tab_links: "Resources",
    reading_title: "Reading",
    credits_title: "Credits",
    credit_regex_by: "Validation regular expression by",
    credit_bootstrap_by: "Layout utilities with",
    credit_original_by: "Original repository by",

    footer_license: "MIT License",
    footer_repo: "Repository",
    footer_spec: "Specification"
  }
};

const LANG_STORAGE_KEY = "commitlint_lang";

export function getSavedLanguage() {
  const saved = localStorage.getItem(LANG_STORAGE_KEY);
  if (saved === "es" || saved === "en") return saved;
  return "es";
}

let currentLanguage = getSavedLanguage();
const changeListeners = [];

export function getLanguage() {
  return currentLanguage;
}

export function t(key, params = {}) {
  const langDict = translations[currentLanguage] || translations.es;
  let str = langDict[key] !== undefined ? langDict[key] : (translations.es[key] || key);
  for (const [paramKey, paramVal] of Object.entries(params)) {
    str = str.replace(new RegExp(`\\{${paramKey}\\}`, "g"), paramVal);
  }
  return str;
}

export function onLanguageChange(callback) {
  if (typeof callback === "function") {
    changeListeners.push(callback);
  }
}

export function applyLanguage(lang) {
  if (lang !== "es" && lang !== "en") lang = "es";
  currentLanguage = lang;
  localStorage.setItem(LANG_STORAGE_KEY, lang);
  document.documentElement.setAttribute("lang", lang);

  document.title = t("doc_title");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key) {
      el.textContent = t(key);
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (key) {
      el.innerHTML = t(key);
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key) {
      el.setAttribute("placeholder", t(key));
    }
  });

  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const key = el.getAttribute("data-i18n-title");
    if (key) {
      const translated = t(key);
      el.setAttribute("title", translated);
      if (typeof window.bootstrap !== "undefined" && window.bootstrap.Tooltip) {
        const instance = window.bootstrap.Tooltip.getInstance(el);
        if (instance) {
          instance.setContent({ '.tooltip-inner': translated });
        }
      }
    }
  });

  const langToggleCode = document.getElementById("lang_toggle_code");
  const langToggleBtn = document.getElementById("lang_toggle_btn");
  if (langToggleCode) {
    langToggleCode.textContent = t("lang_toggle_code");
  }
  if (langToggleBtn) {
    langToggleBtn.setAttribute("title", t("lang_toggle_title"));
    langToggleBtn.setAttribute("aria-label", t("lang_toggle_title"));
  }

  changeListeners.forEach((cb) => {
    try {
      cb(currentLanguage);
    } catch (err) {
      console.warn("Language change listener error: ", err);
    }
  });
}

export function toggleLanguage() {
  const nextLang = currentLanguage === "es" ? "en" : "es";
  applyLanguage(nextLang);
  return nextLang;
}

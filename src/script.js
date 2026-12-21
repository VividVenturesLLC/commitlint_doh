// ==========================================================================
// commitlint_d'oh! — Main Logic & Validation
// ==========================================================================

import * as bootstrap from 'bootstrap';
import { t, getLanguage, applyLanguage, toggleLanguage, onLanguageChange, getSavedLanguage } from './i18n.js';

if (typeof window !== 'undefined') {
    window.bootstrap = bootstrap;
    window.i18n = { t, getLanguage, applyLanguage, toggleLanguage };
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", main);
} else {
    main();
}

// Page Loader — adapted from 21st.dev elements-/loader-terminal-decode
function initPageLoader() {
    const overlay = document.getElementById("page_loader");
    const output = document.getElementById("terminal_decode_loader");
    const charsContainer = output ? output.querySelector(".decode-chars") : null;
    const barFill = document.getElementById("loader_bar_fill");
    if (!overlay || !output || !charsContainer) return;

    const targetText = output.getAttribute("data-text") || "commitlint_d'oh!";
    const charset = "!@#$%^&*()_+-=[]{}|;:,.<>?/~";
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const charSpeed = 30;
    const minDuration = reducedMotion ? 120 : targetText.length * charSpeed + 180;
    const maxTimeout = 1800;

    let rafId = null;
    let dismissed = false;
    let pageReady = document.readyState === "complete";
    let fontsReady = !document.fonts;
    const startTime = performance.now();
    let lastResolveTime = 0;
    let resolvedCount = 0;

    const spans = targetText.split("").map((ch) => {
        const span = document.createElement("span");
        span.className = "decode-char";
        if (ch === " " || reducedMotion) {
            span.textContent = ch;
            span.classList.add("is-resolved");
            resolvedCount++;
        } else {
            span.textContent = charset[Math.floor(Math.random() * charset.length)];
        }
        return span;
    });

    charsContainer.textContent = "";
    spans.forEach((span) => charsContainer.appendChild(span));

    function finishLoader() {
        if (dismissed) return;
        dismissed = true;
        if (rafId !== null) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }
        spans.forEach((span, idx) => {
            span.textContent = targetText[idx];
            span.classList.add("is-resolved");
        });
        if (barFill) barFill.style.width = "100%";

        overlay.classList.add("is-hidden");
        overlay.setAttribute("aria-hidden", "true");
        setTimeout(() => {
            overlay.remove();
        }, 360);
    }

    function tick(now) {
        if (dismissed) return;
        const elapsed = now - startTime;

        if (!reducedMotion) {
            if (resolvedCount < targetText.length && elapsed - lastResolveTime >= charSpeed) {
                while (resolvedCount < targetText.length && targetText[resolvedCount] === " ") {
                    spans[resolvedCount].textContent = " ";
                    spans[resolvedCount].classList.add("is-resolved");
                    resolvedCount++;
                }
                if (resolvedCount < targetText.length) {
                    spans[resolvedCount].textContent = targetText[resolvedCount];
                    spans[resolvedCount].classList.add("is-resolved");
                    resolvedCount++;
                    lastResolveTime = elapsed;
                }
            }

            for (let i = resolvedCount; i < targetText.length; i++) {
                if (targetText[i] !== " ") {
                    spans[i].textContent = charset[Math.floor(Math.random() * charset.length)];
                }
            }
        }

        const decodeProgress = resolvedCount / targetText.length;
        const timeProgress = Math.min(1, elapsed / minDuration);
        if (barFill) {
            barFill.style.width = `${Math.round(Math.max(decodeProgress, timeProgress) * 100)}%`;
        }

        if (elapsed >= minDuration && pageReady && fontsReady && resolvedCount >= targetText.length) {
            finishLoader();
            return;
        }

        if (elapsed >= maxTimeout) {
            finishLoader();
            return;
        }

        rafId = requestAnimationFrame(tick);
    }

    if (!pageReady) {
        window.addEventListener("load", () => { pageReady = true; }, { once: true });
    }
    if (!fontsReady && document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => { fontsReady = true; }).catch(() => { fontsReady = true; });
    }

    setTimeout(finishLoader, maxTimeout + 100);
    rafId = requestAnimationFrame(tick);
}

initPageLoader();

function main() {
    let hasInteracted = false;

    function get_version() {
        return "0.0.13";
    }

    function displayVersion(div_id) {
        const element = document.getElementById(div_id);
        if (element) {
            element.textContent = "v" + get_version();
            element.classList.remove("is-halted");
        }
    }

    displayVersion("js_version");

    function initUrlHashProtection() {
        function removeHash() {
            if (window.location.hash || window.location.href.includes('#')) {
                history.replaceState(null, '', window.location.pathname + window.location.search);
            }
        }

        removeHash();
        window.addEventListener('hashchange', removeHash);

        document.addEventListener('click', (e) => {
            const anchor = e.target.closest('a');
            if (anchor) {
                const href = anchor.getAttribute('href');
                if (href === '#' || href === '') {
                    e.preventDefault();
                    removeHash();
                }
            }
        });

        const brand = document.querySelector('.brand-link');
        if (brand) {
            brand.addEventListener('click', (e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                removeHash();
            });
        }
    }
    initUrlHashProtection();

    // Enable Bootstrap tooltips on elements with data-bs-toggle="tooltip"
    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    [...tooltipTriggerList].forEach((tooltipTriggerEl) => {
        try {
            new bootstrap.Tooltip(tooltipTriggerEl);
        } catch (e) {
            console.warn("Tooltip init skipped: ", e);
        }
    });

    const isMac = typeof navigator !== "undefined" && (
        /Mac|iPod|iPhone|iPad/.test(navigator.platform || "") ||
        /Macintosh|Mac OS X/.test(navigator.userAgent || "")
    );
    const shortcutLabel = isMac ? "⌘↵" : "Ctrl+↵";
    const gitShortcutLabel = isMac ? "⌘⇧↵" : "Ctrl+⇧+↵";

    function escapeHtml(str) {
        if (!str) return "";
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    function syncTypeChips(selectedType) {
        const chips = document.querySelectorAll('.type-chip[data-type]');
        chips.forEach((chip) => {
            const isActive = chip.getAttribute('data-type') === selectedType;
            chip.classList.toggle('is-selected', isActive);
            chip.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });

        const hintEl = document.getElementById('type_hint');
        if (hintEl) {
            const key = selectedType ? `type_hint_${selectedType}` : 'type_hint_default';
            hintEl.textContent = t(key);
        }
    }

    function renderHighlightedCommit({ type, scopeRaw, exclamation, subject, body, footer, isPlaceholder }) {
        const el = document.getElementById('commit_message');
        if (!el) return;

        if (isPlaceholder) {
            el.classList.add('is-placeholder');
            el.innerHTML =
                `<span class="tok-type">feat</span><span class="tok-scope">(auth)</span>: ` +
                `<span class="tok-subject">add google sso login</span>\n\n` +
                `<span class="tok-body">Implement OAuth 2.0 flow with Google identity provider.</span>\n\n` +
                `<span class="tok-footer">Closes: #42</span>`;
            return;
        }

        el.classList.remove('is-placeholder');
        let html = '';
        if (type) {
            html += `<span class="tok-type">${escapeHtml(type)}</span>`;
        }
        if (scopeRaw) {
            html += `<span class="tok-scope">${escapeHtml(scopeRaw)}</span>`;
        }
        if (exclamation) {
            html += `<span class="tok-bang">${escapeHtml(exclamation)}</span>`;
        }
        html += `: <span class="tok-subject">${escapeHtml(subject)}</span>`;

        if (body) {
            html += `\n\n<span class="tok-body">${escapeHtml(body)}</span>`;
        }
        if (footer) {
            html += `\n\n<span class="tok-footer">${escapeHtml(footer)}</span>`;
        }

        el.innerHTML = html;
    }

    function updateRuler(lineLen, isEmptyHeader) {
        const counter = document.getElementById('first_line_counter');
        const fill = document.getElementById('subject_ruler_fill');

        if (counter) {
            counter.textContent = `${lineLen} / 50`;
            counter.className = 'counter-readout';
            if (isEmptyHeader || lineLen === 0) {
                counter.classList.add('is-idle');
            } else if (lineLen <= 50) {
                counter.classList.add('is-ok');
            } else if (lineLen <= 72) {
                counter.classList.add('is-warn');
            } else {
                counter.classList.add('is-err');
            }
        }

        if (fill) {
            const pct = Math.min(100, (lineLen / 72) * 100);
            fill.style.width = `${pct}%`;
            fill.className = 'ruler-fill';
            if (lineLen > 72) {
                fill.classList.add('is-err');
            } else if (lineLen > 50) {
                fill.classList.add('is-warn');
            }
        }
    }

    function isFormPristine() {
        const type = document.getElementById("commit_type")?.value || "";
        const scope = document.getElementById("commit_scope")?.value.trim() || "";
        const excl = document.getElementById("commit_exclamation")?.value || "";
        const subj = document.getElementById("commit_subject")?.value || "";
        const body = document.getElementById("commit_body")?.value || "";
        const foot = document.getElementById("commit_footer")?.value || "";
        return !type && !scope && !excl && !subj && !body && !foot;
    }

    class lint_warning_messages {
        get type_must() { return t("lint_type_must"); }
        get subject_must() { return t("lint_subject_must"); }
        get message_length() { return t("lint_message_length"); }
        get backslash_never() { return t("lint_backslash_never"); }
        get scope_no_whitespace() { return t("lint_scope_no_whitespace"); }
        get period_never() { return t("lint_period_never"); }
        get format_invalid() { return t("lint_format_invalid"); }

        reasons = [];

        display_lint_message(msg) {
            const cleanMsg = typeof msg === "string" ? msg.replace(/^•\s*/, '').trim() : "";
            if (cleanMsg && !this.reasons.includes(cleanMsg)) {
                this.reasons.push(cleanMsg);
            }
        }

        clear_lint_message() {
            this.reasons = [];
            const commit_message_warning = document.getElementById('commit_message_warning');
            if (commit_message_warning) {
                commit_message_warning.innerHTML = "";
            }
        }

        get_reasons() {
            return [...this.reasons];
        }
    }
    const lwm = new lint_warning_messages();

    class conventional_lint {
        conventional(msg) {
            const pattern = /^(build|chore|ci|docs|feat|fix|perf|refactor|revert|style|test)(\([\w\-\.\p{L}]+\))?(!)?: (.+)([\s\S]*)/u;
            const is_conventional_bool = pattern.test(msg);
            const copy_button = document.getElementById("copy_to_clipboard");
            const copy_git_btn = document.getElementById("copy_git_cmd");
            const copy_btn_wrapper = document.getElementById("copy_to_clipboard_wrapper");
            const copy_git_wrapper = document.getElementById("copy_git_cmd_wrapper");
            const commit_message_container = document.getElementById("commit_message_container");
            const commit_message_warning = document.getElementById("commit_message_warning");
            const commit_icon = document.getElementById("commit_message_icon");
            const status_badge = document.getElementById("lint_status_badge");

            let reasons = lwm.get_reasons();

            if (!is_conventional_bool && reasons.length === 0) {
                lwm.display_lint_message(lwm.format_invalid);
                reasons = lwm.get_reasons();
            }

            if (reasons.length === 0 && is_conventional_bool) {
                if (copy_button) {
                    copy_button.removeAttribute("disabled");
                    copy_button.classList.remove("disabled");
                    copy_button.setAttribute("title", t("copy_msg_title", { shortcut: shortcutLabel }));
                }
                if (copy_git_btn) {
                    copy_git_btn.removeAttribute("disabled");
                    copy_git_btn.classList.remove("disabled");
                    copy_git_btn.setAttribute("title", t("copy_git_title", { shortcut: gitShortcutLabel }));
                }
                if (copy_btn_wrapper) {
                    copy_btn_wrapper.classList.remove("is-disabled");
                    copy_btn_wrapper.removeAttribute("title");
                }
                if (copy_git_wrapper) {
                    copy_git_wrapper.classList.remove("is-disabled");
                    copy_git_wrapper.removeAttribute("title");
                }
                if (commit_message_container) {
                    commit_message_container.className = "diagnostics-strip is-success";
                }
                if (commit_icon) {
                    commit_icon.className = "bi bi-check-circle diagnostics-icon";
                }
                if (commit_message_warning) {
                    commit_message_warning.innerHTML = `
                        <div class="diagnostics-title">${escapeHtml(t("lint_valid_title"))}</div>
                        <div class="diagnostics-desc">${escapeHtml(t("lint_valid_desc"))}</div>
                    `;
                }
                if (status_badge) {
                    status_badge.className = "status-pill is-valid";
                    status_badge.innerHTML = `<span class="status-dot" aria-hidden="true"></span><span>${escapeHtml(t("status_valid"))}</span>`;
                }
                return;
            }

            // Disabled state
            if (copy_button) {
                copy_button.setAttribute("disabled", "disabled");
                copy_button.classList.add("disabled");
            }
            if (copy_git_btn) {
                copy_git_btn.setAttribute("disabled", "disabled");
                copy_git_btn.classList.add("disabled");
            }

            const reasonsTooltip = `${t("feedback_cannot_create")}:\n` + reasons.map(r => `• ${r}`).join("\n");
            if (copy_button) copy_button.setAttribute("title", reasonsTooltip);
            if (copy_git_btn) copy_git_btn.setAttribute("title", reasonsTooltip);
            if (copy_btn_wrapper) {
                copy_btn_wrapper.classList.add("is-disabled");
                copy_btn_wrapper.setAttribute("title", reasonsTooltip);
            }
            if (copy_git_wrapper) {
                copy_git_wrapper.classList.add("is-disabled");
                copy_git_wrapper.setAttribute("title", reasonsTooltip);
            }

            // Quiet neutral state when form is completely empty and untouched
            if (isFormPristine() && !hasInteracted) {
                if (commit_message_container) {
                    commit_message_container.className = "diagnostics-strip is-empty";
                }
                if (commit_icon) {
                    commit_icon.className = "bi bi-circle diagnostics-icon";
                }
                if (commit_message_warning) {
                    commit_message_warning.innerHTML = `
                        <div class="diagnostics-title">${escapeHtml(t("lint_empty_title"))}</div>
                        <div class="diagnostics-desc">${escapeHtml(t("lint_empty_desc"))}</div>
                    `;
                }
                if (status_badge) {
                    status_badge.className = "status-pill is-empty";
                    status_badge.innerHTML = `<span class="status-dot" aria-hidden="true"></span><span>${escapeHtml(t("status_waiting"))}</span>`;
                }
                return;
            }

            // Actionable warning state
            if (commit_message_container) {
                commit_message_container.className = "diagnostics-strip is-warning";
            }
            if (commit_icon) {
                commit_icon.className = "bi bi-exclamation-circle diagnostics-icon";
            }
            if (commit_message_warning) {
                const countHeader = reasons.length === 1
                    ? t("lint_reasons_single")
                    : t("lint_reasons_plural");
                commit_message_warning.innerHTML = `
                    <div class="diagnostics-title">${escapeHtml(countHeader)}</div>
                    <ul>
                        ${reasons.map(r => `<li>${escapeHtml(r)}</li>`).join('')}
                    </ul>
                `;
            }
            if (status_badge) {
                status_badge.className = "status-pill is-invalid";
                status_badge.innerHTML = `<span class="status-dot" aria-hidden="true"></span><span>${escapeHtml(t("status_invalid"))}</span>`;
            }
        }

        type_must(msg) {
            if (!msg || msg.trim().length === 0) {
                lwm.display_lint_message(lwm.type_must);
            }
        }

        subject_must(msg) {
            if (!msg || msg.trim().length === 0) {
                lwm.display_lint_message(lwm.subject_must);
            }
        }

        commit_msg_first_line_length(msg) {
            if (msg && msg.length > 50) {
                lwm.display_lint_message(t("lint_line_len_dynamic", { len: msg.length }));
            }
        }

        backslash_never(index_of) {
            let there_was_a_backslash = false;
            if (index_of >= 0) {
                lwm.display_lint_message(lwm.backslash_never);
                there_was_a_backslash = true;
            }
            return there_was_a_backslash;
        }

        backslash_remove(msg) {
            return msg ? msg.replace(/\\/g, "") : "";
        }

        period_never(msg) {
            const pattern = /\.$/;
            if (pattern.test(msg)) {
                lwm.display_lint_message(lwm.period_never);
            }
            return msg ? msg.replace(pattern, '') : "";
        }
    }
    const cl = new conventional_lint();

    // Interactive Type Chip Selector -> syncs #commit_type
    document.querySelectorAll('.type-chip[data-type]').forEach((chip) => {
        chip.addEventListener('click', () => {
            hasInteracted = true;
            const select = document.getElementById('commit_type');
            if (!select) return;
            const val = chip.getAttribute('data-type');
            select.value = select.value === val ? '' : val;
            update_commit_message();
        });
    });

    // Clickable Reference Ledger Rows -> select type and scroll back to editor
    document.querySelectorAll('[data-select-type]').forEach((row) => {
        row.addEventListener('click', () => {
            hasInteracted = true;
            const select = document.getElementById('commit_type');
            if (!select) return;
            select.value = row.getAttribute('data-select-type');
            update_commit_message();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            const subj = document.getElementById('commit_subject');
            if (subj) {
                setTimeout(() => subj.focus({ preventScroll: true }), 260);
            }
        });
    });

    // Quick footer checkboxes only mutate the textarea on checkbox toggle (never strip manually typed tokens!)
    const footerTokens = {
        footer_breaking_changes: "BREAKING CHANGE:",
        footer_fixes: "Fixes: #",
        footer_deprecated: "Deprecated:",
        footer_closes: "Closes: #",
        footer_reviewed: "Reviewed-by:"
    };

    Object.entries(footerTokens).forEach(([id, token]) => {
        const cb = document.getElementById(id);
        if (cb) {
            cb.addEventListener("change", () => {
                hasInteracted = true;
                const footerTextarea = document.getElementById("commit_footer");
                if (footerTextarea) {
                    footer_toggle(cb.checked, token, footerTextarea.value);
                }
                update_commit_message();
            });
        }
    });

    // Event listeners for inputs
    const inputElements = [
        "#commit_type",
        "#commit_scope",
        "#commit_exclamation",
        "#commit_subject",
        "#commit_body",
        "#commit_footer"
    ];

    inputElements.forEach((selector) => {
        const el = document.querySelector(selector);
        if (el) {
            el.addEventListener("input", () => {
                hasInteracted = true;
                update_commit_message();
            });
            el.addEventListener("change", () => {
                hasInteracted = true;
                update_commit_message();
            });
        }
    });

    // Copy to clipboard listener
    const copyBtn = document.getElementById("copy_to_clipboard");
    if (copyBtn) {
        copyBtn.addEventListener("click", function () {
            copyToClipboard("commit_message");
        });
    }

    const copyBtnWrapper = document.getElementById("copy_to_clipboard_wrapper");
    if (copyBtnWrapper) {
        copyBtnWrapper.addEventListener("click", function (e) {
            const reasons = lwm.get_reasons();
            if (reasons.length > 0) {
                hasInteracted = true;
                e.preventDefault();
                e.stopPropagation();
                update_commit_message();
                triggerIncompleteFeedback(reasons);
            }
        });
    }

    // Copy as Git Command listener
    const copyGitCmd = document.getElementById("copy_git_cmd");
    if (copyGitCmd) {
        copyGitCmd.addEventListener("click", function () {
            const commitEl = document.getElementById("commit_message");
            const commitText = br2nl(commitEl ? commitEl.innerText : "");
            const lines = commitText.split('\n').filter(line => line.trim() !== '');
            let gitCmd = '';

            if (lines.length <= 1) {
                gitCmd = `git commit -m "${(lines[0] || '').replace(/"/g, '\\"')}"`;
            } else {
                const flags = lines.map(line => `-m "${line.replace(/"/g, '\\"')}"`).join(' ');
                gitCmd = `git commit ${flags}`;
            }

            copyGitCommand(gitCmd);
        });
    }

    const copyGitWrapper = document.getElementById("copy_git_cmd_wrapper");
    if (copyGitWrapper) {
        copyGitWrapper.addEventListener("click", function (e) {
            const reasons = lwm.get_reasons();
            if (reasons.length > 0) {
                hasInteracted = true;
                e.preventDefault();
                e.stopPropagation();
                update_commit_message();
                triggerIncompleteFeedback(reasons);
            }
        });
    }

    // Storage configuration
    const STORAGE_KEY = "commitlint_last_data";
    const STORAGE_KEY_FALLBACK = "commitlint_form_data";
    const HISTORY_KEY = "commitlint_history";
    let isRestoring = false;

    function saveFormData(compiledMessage = "") {
        try {
            const type = document.getElementById("commit_type")?.value || "";
            const scope = document.getElementById("commit_scope")?.value || "";
            const exclamation = document.getElementById("commit_exclamation")?.value || "";
            const subject = document.getElementById("commit_subject")?.value || "";
            const body = document.getElementById("commit_body")?.value || "";
            const footer = document.getElementById("commit_footer")?.value || "";

            const footers = {
                footer_breaking_changes: Boolean(document.getElementById("footer_breaking_changes")?.checked),
                footer_fixes: Boolean(document.getElementById("footer_fixes")?.checked),
                footer_closes: Boolean(document.getElementById("footer_closes")?.checked),
                footer_deprecated: Boolean(document.getElementById("footer_deprecated")?.checked),
                footer_reviewed: Boolean(document.getElementById("footer_reviewed")?.checked),
            };

            const isEmpty = !type && !scope && !exclamation && !subject && !body && !footer && !Object.values(footers).some(Boolean);

            if (isEmpty) {
                localStorage.removeItem(STORAGE_KEY);
                localStorage.removeItem(STORAGE_KEY_FALLBACK);
            } else {
                const data = {
                    commit_type: type,
                    commit_scope: scope,
                    commit_exclamation: exclamation,
                    commit_subject: subject,
                    commit_body: body,
                    commit_footer: footer,
                    footers,
                    message: compiledMessage || "",
                    timestamp: Date.now()
                };
                const serialized = JSON.stringify(data);
                localStorage.setItem(STORAGE_KEY, serialized);
                localStorage.setItem(STORAGE_KEY_FALLBACK, serialized);
            }
        } catch (e) {
            console.warn("No se pudo guardar los datos en localStorage: ", e);
        }
    }

    function loadFormData() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(STORAGE_KEY_FALLBACK);
            if (!raw) return false;

            const data = JSON.parse(raw);
            if (!data || typeof data !== "object") return false;

            const elType = document.getElementById("commit_type");
            const elScope = document.getElementById("commit_scope");
            const elExcl = document.getElementById("commit_exclamation");
            const elSubj = document.getElementById("commit_subject");
            const elBody = document.getElementById("commit_body");
            const elFoot = document.getElementById("commit_footer");

            if (elType && data.commit_type !== undefined) elType.value = data.commit_type;
            if (elScope && data.commit_scope !== undefined) elScope.value = data.commit_scope;
            if (elExcl && data.commit_exclamation !== undefined) elExcl.value = data.commit_exclamation;
            if (elSubj && data.commit_subject !== undefined) elSubj.value = data.commit_subject;
            if (elBody && data.commit_body !== undefined) elBody.value = data.commit_body;
            if (elFoot && data.commit_footer !== undefined) elFoot.value = data.commit_footer;

            if (data.footers && typeof data.footers === "object") {
                let anyChecked = false;
                for (const [id, checked] of Object.entries(data.footers)) {
                    const cb = document.getElementById(id);
                    if (cb) {
                        cb.checked = Boolean(checked);
                        if (checked) anyChecked = true;
                    }
                }
                if (anyChecked) {
                    const collapseEl = document.getElementById("collapseOne");
                    const collapseBtn = document.querySelector('button[data-bs-target="#collapseOne"]');
                    if (collapseEl) collapseEl.classList.add("show");
                    if (collapseBtn) {
                        collapseBtn.classList.remove("collapsed");
                        collapseBtn.setAttribute("aria-expanded", "true");
                    }
                }
            }
            return true;
        } catch (e) {
            console.warn("No se pudo cargar los datos desde localStorage: ", e);
            return false;
        }
    }

    function clearSavedFormData() {
        try {
            localStorage.removeItem(STORAGE_KEY);
            localStorage.removeItem(STORAGE_KEY_FALLBACK);
        } catch (e) {
            console.warn("No se pudo limpiar los datos en localStorage: ", e);
        }
    }

    function recordCommitHistory() {
        try {
            const commitEl = document.getElementById("commit_message");
            const commitMsg = commitEl ? br2nl(commitEl.innerText).trim() : "";
            if (!commitMsg || commitEl?.classList.contains('is-placeholder')) {
                return;
            }

            const entry = {
                type: document.getElementById("commit_type")?.value || "",
                scope: document.getElementById("commit_scope")?.value || "",
                exclamation: document.getElementById("commit_exclamation")?.value || "",
                subject: document.getElementById("commit_subject")?.value || "",
                body: document.getElementById("commit_body")?.value || "",
                footer: document.getElementById("commit_footer")?.value || "",
                message: commitMsg,
                timestamp: Date.now()
            };

            const raw = localStorage.getItem(HISTORY_KEY);
            let history = [];
            if (raw) {
                try {
                    const parsed = JSON.parse(raw);
                    if (Array.isArray(parsed)) history = parsed;
                } catch {
                    history = [];
                }
            }

            if (history.length > 0 && history[0].message === entry.message) {
                history[0].timestamp = entry.timestamp;
            } else {
                history.unshift(entry);
                if (history.length > 20) {
                    history = history.slice(0, 20);
                }
            }

            localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
        } catch (e) {
            console.warn("No se pudo guardar en el historial: ", e);
        }
    }

    if (typeof window !== "undefined") {
        window.commitlintStorage = {
            getLastData: () => {
                try {
                    return JSON.parse(localStorage.getItem(STORAGE_KEY) || localStorage.getItem(STORAGE_KEY_FALLBACK));
                } catch { return null; }
            },
            getHistory: () => {
                try {
                    return JSON.parse(localStorage.getItem(HISTORY_KEY));
                } catch { return []; }
            },
            clear: () => {
                clearSavedFormData();
            }
        };
    }

    // Clear form button listener
    const btnClear = document.getElementById("btn_clear_form");
    if (btnClear) {
        btnClear.addEventListener("click", function () {
            ["commit_type", "commit_scope", "commit_exclamation", "commit_subject", "commit_body", "commit_footer"].forEach((id) => {
                const el = document.getElementById(id);
                if (el) el.value = "";
            });

            ["footer_breaking_changes", "footer_fixes", "footer_deprecated", "footer_closes", "footer_reviewed"].forEach(id => {
                const cb = document.getElementById(id);
                if (cb) cb.checked = false;
            });

            const collapseEl = document.getElementById("collapseOne");
            const collapseBtn = document.querySelector('button[data-bs-target="#collapseOne"]');
            if (collapseEl) collapseEl.classList.remove("show");
            if (collapseBtn) {
                collapseBtn.classList.add("collapsed");
                collapseBtn.setAttribute("aria-expanded", "false");
            }

            hasInteracted = false;
            clearSavedFormData();
            update_commit_message();
        });
    }

    // MutationObserver for compatibility
    const wip_msg_observer = new MutationObserver(function (mutations) {
        mutations.forEach(function (mutation) {
            cl.conventional(mutation.target.innerHTML);
        });
    });

    const targetNode = document.getElementById("wip_message_to_be_linted");
    if (targetNode) {
        wip_msg_observer.observe(targetNode, { attributes: true, childList: true, characterData: true });
    }

    function update_commit_message() {
        const commit_type = document.getElementById("commit_type")?.value || "";
        const commit_exclamation = document.getElementById("commit_exclamation")?.value || "";
        let commit_scope = (document.getElementById("commit_scope")?.value || "").trim();
        let commit_subject = document.getElementById("commit_subject")?.value || "";
        let commit_body = document.getElementById("commit_body")?.value || "";
        let commit_footer = document.getElementById("commit_footer")?.value || "";

        syncTypeChips(commit_type);

        const footer_breaking_cb = document.getElementById("footer_breaking_changes");
        if (commit_exclamation === "!" && footer_breaking_cb && !footer_breaking_cb.checked) {
            footer_breaking_cb.checked = true;
            const footerTextarea = document.getElementById("commit_footer");
            if (footerTextarea) {
                commit_footer = footer_toggle(true, footerTokens.footer_breaking_changes, commit_footer);
            }
        }

        lwm.clear_lint_message();
        cl.type_must(commit_type);

        if (commit_scope !== "") {
            commit_scope = "(" + commit_scope + ")";
        }

        if (hasWhiteSpace(commit_scope)) {
            lwm.display_lint_message(lwm.scope_no_whitespace);
        }

        cl.subject_must(commit_subject);
        commit_subject = cl.period_never(commit_subject);

        const msg_first_line_to_be_linted = commit_type + commit_scope + commit_exclamation + ": " + commit_subject;
        cl.commit_msg_first_line_length(msg_first_line_to_be_linted);

        const isEmptyHeader = msg_first_line_to_be_linted.trim() === ":";
        const lineLen = isEmptyHeader ? 0 : msg_first_line_to_be_linted.length;
        updateRuler(lineLen, isEmptyHeader);

        let message_to_be_linted = msg_first_line_to_be_linted;
        if (cl.backslash_never(msg_first_line_to_be_linted.indexOf("\\"))) {
            message_to_be_linted = cl.backslash_remove(msg_first_line_to_be_linted);
        }

        let displaySubject = commit_subject;
        if (displaySubject.includes("\\")) {
            displaySubject = cl.backslash_remove(displaySubject);
        }
        let displayScope = commit_scope;
        if (displayScope.includes("\\")) {
            displayScope = cl.backslash_remove(displayScope);
        }

        if (cl.backslash_never(commit_body.indexOf("\\"))) {
            commit_body = cl.backslash_remove(commit_body);
        }
        if (cl.backslash_never(commit_footer.indexOf("\\"))) {
            commit_footer = cl.backslash_remove(commit_footer);
        }

        if (commit_body !== "") {
            const wrapped = wrapText(commit_body, 70);
            commit_body = addHangingIndent(wrapped);
            message_to_be_linted += "\n\n" + commit_body;
        }

        const footerTokens = {
            footer_breaking_changes: "BREAKING CHANGE:",
            footer_fixes: "Fixes: #",
            footer_deprecated: "Deprecated:",
            footer_closes: "Closes: #",
            footer_reviewed: "Reviewed-by:"
        };

        if (commit_footer !== "") {
            commit_footer = wrapText(commit_footer, 72);
            message_to_be_linted += "\n\n" + commit_footer;
        }

        const lint_this_message = document.getElementById('wip_message_to_be_linted');
        if (lint_this_message) {
            lint_this_message.innerText = message_to_be_linted;
        }

        renderHighlightedCommit({
            type: commit_type,
            scopeRaw: displayScope,
            exclamation: commit_exclamation,
            subject: displaySubject,
            body: commit_body,
            footer: commit_footer,
            isPlaceholder: !commit_type && !commit_subject && !commit_scope && !commit_body && !commit_footer
        });

        cl.conventional(message_to_be_linted);

        if (!isRestoring) {
            saveFormData(message_to_be_linted);
        }
    }

    function updateShortcutBadges() {
        const copyBadge = document.getElementById("copy_shortcut_kbd");
        if (copyBadge) copyBadge.textContent = shortcutLabel;

        const gitBadge = document.getElementById("git_shortcut_kbd");
        if (gitBadge) gitBadge.textContent = gitShortcutLabel;

        document.querySelectorAll(".shortcut-primary").forEach(el => el.textContent = shortcutLabel);
        document.querySelectorAll(".shortcut-git").forEach(el => el.textContent = gitShortcutLabel);
        document.querySelectorAll(".shortcut-alt").forEach(el => el.textContent = isMac ? "⌥C" : "Alt+C");
    }

    function showToast(message, type = "success") {
        const toastEl = document.getElementById("copy_toast");
        const toastBody = document.getElementById("copy_toast_body");
        if (!toastEl || typeof bootstrap === "undefined" || !bootstrap.Toast) return;

        if (toastBody) {
            const iconClass = type === "success" ? "bi-check2-circle text-success" : "bi-exclamation-circle text-warning";
            toastBody.className = "toast-body d-flex align-items-start gap-2";
            toastBody.innerHTML = `<i class="bi ${iconClass} flex-shrink-0"></i><div>${message}</div>`;
        }

        const delay = type === "warning" ? 3800 : 2200;
        const toastInstance = bootstrap.Toast.getOrCreateInstance(toastEl, { delay });
        toastInstance.show();
    }

    function triggerIncompleteFeedback(reasons = null) {
        if (!reasons || !Array.isArray(reasons) || reasons.length === 0) {
            reasons = lwm.get_reasons();
        }

        const warningBox = document.getElementById("commit_message_container");
        const copyBtnWrapper = document.getElementById("copy_to_clipboard_wrapper");

        [copyBtnWrapper, warningBox].forEach(target => {
            if (target) {
                target.classList.remove("shake-element");
                void target.offsetWidth;
                target.classList.add("shake-element");
                setTimeout(() => target.classList.remove("shake-element"), 360);
            }
        });

        let toastMsg = "";
        if (reasons && reasons.length > 0) {
            if (reasons.length === 1) {
                toastMsg = `<strong>${escapeHtml(t("feedback_cannot_create"))}:</strong><br>${escapeHtml(reasons[0])}`;
            } else {
                toastMsg = `<strong>${escapeHtml(t("feedback_cannot_create"))} (${reasons.length}):</strong><br>${reasons.map(r => `• ${escapeHtml(r)}`).join('<br>')}`;
            }
        } else {
            toastMsg = `<strong>${escapeHtml(t("feedback_cannot_create"))}:</strong> ${escapeHtml(t("feedback_fill_required"))}`;
        }

        showToast(toastMsg, "warning");

        if (warningBox && typeof warningBox.scrollIntoView === "function") {
            const rect = warningBox.getBoundingClientRect();
            if (rect.top < 0 || rect.bottom > window.innerHeight) {
                warningBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }
        }
    }

    function copyStringToClipboard(str, buttonEl, defaultHtml, successHtml, toastMsg) {
        function showFeedback() {
            if (buttonEl) {
                buttonEl.innerHTML = successHtml;
                buttonEl.classList.add("is-copied");
                setTimeout(() => {
                    buttonEl.innerHTML = defaultHtml;
                    buttonEl.classList.remove("is-copied");
                }, 1900);
            }
            if (toastMsg) {
                showToast(toastMsg, "success");
            }
            recordCommitHistory();
        }

        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(str)
                .then(showFeedback)
                .catch(() => fallbackCopy(str, showFeedback));
        } else {
            fallbackCopy(str, showFeedback);
        }
    }

    function copyToClipboard(div_id) {
        const copyText = document.getElementById(div_id);
        const copyBtn = document.getElementById("copy_to_clipboard");
        const copyText_with_newlines = copyText ? br2nl(copyText.innerText) : "";
        const defaultHtml = `<i class="bi bi-clipboard" aria-hidden="true"></i><span data-i18n="btn_copy_msg">${escapeHtml(t("btn_copy_msg"))}</span><kbd class="kbd-key shortcut-primary" id="copy_shortcut_kbd">${shortcutLabel}</kbd>`;
        const successHtml = `<i class="bi bi-check2" aria-hidden="true"></i><span>${escapeHtml(t("btn_copied"))}</span>`;

        copyStringToClipboard(copyText_with_newlines, copyBtn, defaultHtml, successHtml, t("toast_copied_msg"));
    }

    function copyGitCommand(gitCmd) {
        const copyGitBtn = document.getElementById("copy_git_cmd");
        const defaultGitHtml = `<i class="bi bi-terminal" aria-hidden="true"></i><span data-i18n="btn_copy_git">${escapeHtml(t("btn_copy_git"))}</span><kbd class="kbd-key shortcut-git" id="git_shortcut_kbd">${gitShortcutLabel}</kbd>`;
        const successGitHtml = `<i class="bi bi-check2" aria-hidden="true"></i><span>${escapeHtml(t("btn_git_copied"))}</span>`;

        copyStringToClipboard(gitCmd, copyGitBtn, defaultGitHtml, successGitHtml, t("toast_copied_git"));
    }

    function initKeyboardShortcuts() {
        updateShortcutBadges();

        document.addEventListener("keydown", function (e) {
            const isCmdOrCtrl = e.metaKey || e.ctrlKey;
            const isEnter = e.key === "Enter" || e.keyCode === 13;
            const isAltC = e.altKey && (e.key === "c" || e.key === "C" || e.keyCode === 67);

            if (isCmdOrCtrl && isEnter) {
                e.preventDefault();
                hasInteracted = true;
                const targetId = e.shiftKey ? "copy_git_cmd" : "copy_to_clipboard";
                const btn = document.getElementById(targetId);
                if (btn && !btn.disabled && !btn.hasAttribute("disabled")) {
                    btn.click();
                } else {
                    update_commit_message();
                    triggerIncompleteFeedback();
                }
            } else if (isAltC && !e.ctrlKey && !e.metaKey) {
                e.preventDefault();
                hasInteracted = true;
                const copyBtnEl = document.getElementById("copy_to_clipboard");
                if (copyBtnEl && !copyBtnEl.disabled && !copyBtnEl.hasAttribute("disabled")) {
                    copyBtnEl.click();
                } else {
                    update_commit_message();
                    triggerIncompleteFeedback();
                }
            }
        });
    }

    function fallbackCopy(text, callback) {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
            document.execCommand('copy');
            if (callback) callback();
        } catch (err) {
            console.error('Fallback copy failed: ', err);
        }
        document.body.removeChild(textArea);
    }

    function br2nl(str) {
        return str ? str.replace(/<\s*\/?br\s*[\/]?>/gi, "\n") : "";
    }

    function hasWhiteSpace(s) {
        return s.indexOf(' ') >= 0;
    }

    function wrapText(text, maxLineLength) {
        if (!text) return "";
        const lines = [];
        const segments = text.split('\n');
        segments.forEach((segment) => {
            if (segment.length <= maxLineLength) {
                lines.push(segment);
            } else {
                for (let start = 0; start < segment.length; start += maxLineLength) {
                    lines.push(segment.substring(start, start + maxLineLength));
                }
            }
        });
        return lines.join('\n');
    }

    function deleteValue(textAreaObj, textToFind) {
        if (!textAreaObj) return "";
        const pattern = new RegExp(textToFind, "g");
        textAreaObj.value = textAreaObj.value.replace(pattern, "");
        return textAreaObj.value;
    }

    function footer_toggle(selected_bool, token, commit_footer) {
        const footerTextarea = document.getElementById("commit_footer");
        if (!footerTextarea || !token) return commit_footer;

        if (selected_bool === true) {
            const escapedToken = token.replace(/([.*+?^=!:${}()|\[\]\/\\])/g, "\\$1");
            const pattern = new RegExp(escapedToken, "g");
            const is_text_in_footer = pattern.test(footerTextarea.value);
            if (!is_text_in_footer) {
                footerTextarea.value = token + (commit_footer ? " " + commit_footer : "");
                commit_footer = footerTextarea.value;
            } else {
                footerTextarea.value = commit_footer;
            }
        } else {
            commit_footer = deleteValue(footerTextarea, token);
        }
        return commit_footer;
    }

    function add_current_version_zip_file_link_to_button(semver) {
        const zip_file_button = document.getElementById("zip_file_button");
        if (zip_file_button) {
            zip_file_button.setAttribute("href", `https://commitlint.online/commitlint_d-oh-v${semver}.zip`);
        }
    }

    function addHangingIndent(text) {
        const indent = '  ';
        const lines = text.split('\n');
        const result = [];
        let isIndented = false;

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            if (line.trim().startsWith('- ')) {
                isIndented = true;
                result.push(line);
            } else if (isIndented && line.trim() !== '') {
                result.push(indent + line);
            } else {
                isIndented = false;
                result.push(line);
            }
        }
        return result.join('\n');
    }

    function initLanguageToggle() {
        const langBtn = document.getElementById("lang_toggle_btn");
        if (langBtn) {
            langBtn.addEventListener("click", () => {
                toggleLanguage();
            });
        }
        onLanguageChange(() => {
            update_commit_message();
            const activeTheme = document.documentElement.getAttribute("data-bs-theme") || "light";
            const themeText = document.getElementById("theme_toggle_text");
            const themeBtn = document.getElementById("theme_toggle_btn");
            if (themeText) {
                themeText.textContent = activeTheme === "dark" ? t("theme_light") : t("theme_dark");
            }
            if (themeBtn) {
                themeBtn.setAttribute("title", activeTheme === "dark" ? t("theme_title_light") : t("theme_title_dark"));
            }
        });
        applyLanguage(getSavedLanguage());
    }

    function initThemeToggle() {
        const themeBtn = document.getElementById("theme_toggle_btn");
        const themeIcon = document.getElementById("theme_toggle_icon");
        const themeText = document.getElementById("theme_toggle_text");

        function getPreferredTheme() {
            const stored = localStorage.getItem("commitlint_theme");
            if (stored) return stored;
            return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
        }

        function applyTheme(theme) {
            document.documentElement.setAttribute("data-bs-theme", theme);
            localStorage.setItem("commitlint_theme", theme);

            const themeMeta = document.querySelector('meta[name="theme-color"]');
            if (themeMeta) {
                themeMeta.setAttribute("content", theme === "dark" ? "#121715" : "#F4F5F2");
            }

            if (themeIcon) {
                if (theme === "dark") {
                    themeIcon.className = "bi bi-sun";
                    if (themeText) themeText.textContent = t("theme_light");
                    if (themeBtn) themeBtn.setAttribute("title", t("theme_title_light"));
                } else {
                    themeIcon.className = "bi bi-moon-stars";
                    if (themeText) themeText.textContent = t("theme_dark");
                    if (themeBtn) themeBtn.setAttribute("title", t("theme_title_dark"));
                }
            }
        }

        const currentTheme = document.documentElement.getAttribute("data-bs-theme") || getPreferredTheme();
        applyTheme(currentTheme);

        if (themeBtn) {
            themeBtn.addEventListener("click", () => {
                const activeTheme = document.documentElement.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
                applyTheme(activeTheme);
            });
        }

        if (window.matchMedia) {
            window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
                if (!localStorage.getItem("commitlint_theme")) {
                    applyTheme(e.matches ? "dark" : "light");
                }
            });
        }
    }

    initLanguageToggle();
    initThemeToggle();
    initKeyboardShortcuts();
    add_current_version_zip_file_link_to_button(get_version());

    // Restore last draft from localStorage
    isRestoring = true;
    const restored = loadFormData();
    isRestoring = false;
    if (restored) {
        hasInteracted = true;
    }

    update_commit_message();
}

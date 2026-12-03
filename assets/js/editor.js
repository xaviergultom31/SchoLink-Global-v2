/* =========================================================================
   SchoLink — In-browser visual editor
   Mode: add ?edit=<secret> to any URL (default secret: scholink-edit)
   Edits are saved to localStorage and applied on every subsequent visit
   in this browser. Export produces a JSON file of overrides.
   ========================================================================= */
(function (global) {
  "use strict";

  var EDIT_KEY = "scholink.edit.overrides.v1";
  var SESSION_KEY = "scholink.edit.on";
  var ALLOWED_SECRETS = ["scholink-edit", "xavier123"];

  /* ------------------------------------------------------------- storage */
  function loadOverrides() {
    try { return JSON.parse(localStorage.getItem(EDIT_KEY) || "{}"); } catch (e) { return {}; }
  }
  function saveOverrides(o) {
    try { localStorage.setItem(EDIT_KEY, JSON.stringify(o)); } catch (e) {}
  }

  var overrides = loadOverrides();

  /* --------------------------------------------------- apply saved edits */
  function applyOverrides() {
    var css = overrides.__css;
    if (css && !document.getElementById("user-css-override")) {
      var st = document.createElement("style");
      st.id = "user-css-override";
      st.textContent = css;
      document.head.appendChild(st);
    }
    var text = overrides.__text || {};
    Object.keys(text).forEach(function (sel) {
      try {
        var el = document.querySelector(sel);
        if (el) el.innerHTML = text[sel];
      } catch (e) {}
    });
  }

  /* ------------------------------------------------------ edit-mode state */
  var editing = false;
  var selected = null;

  function hasAccess() {
    var q = new URLSearchParams(location.search);
    var key = q.get("edit");
    if (key && ALLOWED_SECRETS.indexOf(key) >= 0) return true;
    try { return localStorage.getItem(SESSION_KEY) === "1"; } catch (e) { return false; }
  }

  /* ------------------------------------------------------------- the UI */
  var CSS = [
    "body.scedit-on [data-sc-id]{outline:1px dashed rgba(110,33,49,.35);outline-offset:2px}",
    "body.scedit-on [data-sc-id]:hover{outline:2px solid #6E2131;outline-offset:2px;cursor:pointer}",
    "body.scedit-on [data-sc-id].sc-selected{outline:2px solid #FFEEB5;outline-offset:3px;box-shadow:0 0 0 4px rgba(110,33,49,.28)}",
    "#sc-badge{position:fixed;left:16px;bottom:16px;z-index:200;display:flex;gap:8px;align-items:center;padding:10px 14px;border-radius:999px;background:#6E2131;color:#FFEEB5;font:600 12.5px 'Plus Jakarta Sans',system-ui,sans-serif;box-shadow:0 16px 40px -16px rgba(20,10,16,.6)}",
    "#sc-badge b{color:#fff}",
    "#sc-panel{position:fixed;right:16px;bottom:16px;z-index:200;width:min(360px,calc(100vw - 32px));max-height:min(640px,calc(100vh - 32px));overflow:auto;background:#fff;border:1px solid #EAE3E6;border-radius:18px;box-shadow:0 30px 80px -30px rgba(20,10,16,.5);font:13px 'Plus Jakarta Sans',system-ui,sans-serif;color:#1A1320}",
    "#sc-panel header{display:flex;align-items:center;gap:10px;padding:16px 18px;border-bottom:1px solid #EAE3E6;position:sticky;top:0;background:#fff}",
    "#sc-panel header h4{margin:0;flex:1;font-size:14px;font-weight:800;color:#6E2131}",
    "#sc-panel .sc-body{padding:16px 18px 20px}",
    "#sc-panel label{display:block;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#928791;margin:14px 0 6px}",
    "#sc-panel textarea,#sc-panel input,#sc-panel select{width:100%;border:1px solid #DCCFD4;border-radius:10px;padding:9px 11px;font:13px 'Plus Jakarta Sans',system-ui,sans-serif;color:#1A1320;outline:none}",
    "#sc-panel textarea:focus,#sc-panel input:focus,#sc-panel select:focus{border-color:#6E2131;box-shadow:0 0 0 3px rgba(110,33,49,.12)}",
    "#sc-panel textarea{min-height:84px;resize:vertical;line-height:1.5}",
    "#sc-panel .sc-row{display:flex;gap:6px;margin-top:16px;flex-wrap:wrap}",
    "#sc-panel button{flex:1;min-width:96px;height:36px;border-radius:10px;border:1px solid #DCCFD4;background:#fff;color:#3A2F38;font:700 12.5px 'Plus Jakarta Sans',system-ui,sans-serif;cursor:pointer}",
    "#sc-panel button:hover{border-color:#6E2131;color:#6E2131}",
    "#sc-panel button.primary{background:#6E2131;border-color:#6E2131;color:#fff}",
    "#sc-panel button.primary:hover{background:#551826;color:#fff}",
    "#sc-panel .sc-hint{margin-top:14px;padding:10px 12px;border-radius:10px;background:#F3E7E9;color:#6E2131;font-size:11.5px;line-height:1.5}",
    "#sc-panel .sc-empty{padding:20px 0;color:#928791;font-size:12.5px;text-align:center}",
    "#sc-panel .sc-close{border:0;background:transparent;flex:0 0 auto;min-width:0;width:28px;height:28px;font-size:16px;color:#928791;cursor:pointer}",
    "#sc-panel .sc-close:hover{color:#6E2131}",
    "#sc-panel .sc-sep{height:1px;background:#EAE3E6;margin:18px 0}",
  ].join("\n");

  function injectStyles() {
    if (document.getElementById("sc-edit-css")) return;
    var st = document.createElement("style");
    st.id = "sc-edit-css";
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  /* --------------------------------------------------- tag editable nodes */
  var SKIP = /^(SCRIPT|STYLE|NOSCRIPT|svg|path|circle|ellipse|rect)$/i;
  var TEXT_TAGS = /^(H1|H2|H3|H4|H5|P|SPAN|A|LI|BUTTON|DIV|SUMMARY|LABEL|SMALL|EM|STRONG|B|TD|TH|DT|DD|OPTION)$/i;

  function tagNodes() {
    var root = document.getElementById("app");
    if (!root) return;
    var i = 0;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT, {
      acceptNode: function (node) {
        if (SKIP.test(node.tagName)) return NodeFilter.FILTER_REJECT;
        if (node.id === "sc-panel" || node.id === "sc-badge") return NodeFilter.FILTER_REJECT;
        if (node.closest && node.closest("#sc-panel")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    var n;
    while ((n = walker.nextNode())) {
      if (n.hasAttribute("data-sc-id")) continue;
      n.setAttribute("data-sc-id", "n" + (i++));
    }
  }

  /* ----------------------------------------------- record selector of node */
  function selectorFor(el) {
    var id = el.getAttribute("data-sc-id");
    if (id) return '[data-sc-id="' + id + '"]';
    // fallback: nth-of-type path
    var parts = [];
    var cur = el;
    while (cur && cur !== document.body && parts.length < 6) {
      var tag = cur.tagName.toLowerCase();
      var parent = cur.parentElement;
      if (!parent) { parts.unshift(tag); break; }
      var idx = Array.prototype.indexOf.call(parent.children, cur) + 1;
      parts.unshift(tag + ":nth-child(" + idx + ")");
      cur = parent;
    }
    return parts.join(" > ");
  }

  /* ------------------------------------------------------------ inspector */
  function renderPanel() {
    var old = document.getElementById("sc-panel");
    if (old) old.remove();

    var panel = document.createElement("div");
    panel.id = "sc-panel";

    var head = document.createElement("header");
    head.innerHTML = '<h4>Visual editor</h4><button class="sc-close" aria-label="Close">✕</button>';
    head.querySelector(".sc-close").addEventListener("click", toggleOff);
    panel.appendChild(head);

    var body = document.createElement("div");
    body.className = "sc-body";
    panel.appendChild(body);

    if (!selected) {
      body.innerHTML = '<div class="sc-empty">Click any element on the page to edit its text, colour, or spacing.</div>' +
        '<div class="sc-row"><button class="primary" id="sc-export">Export JSON</button><button id="sc-reset">Reset all</button></div>' +
        '<div class="sc-hint">Changes save automatically to this browser. Append <b>?edit=scholink-edit</b> to any URL to re-enter edit mode, or use <b>Export JSON</b> to hand the overrides to a developer.</div>';
    } else {
      var el = selected;
      var tag = el.tagName.toLowerCase();
      var hasText = TEXT_TAGS.test(el.tagName) && el.children.length === 0;

      body.innerHTML =
        '<label>Selected</label>' +
        '<input id="sc-sel" readonly value="&lt;' + tag + (el.className && typeof el.className === "string" ? ' class="' + el.className.split(" ").slice(0, 3).join(" ") + '"' : "") + '&gt;">' +
        (hasText ?
          '<label>Text content</label><textarea id="sc-text">' + escHtml(el.textContent.trim()) + '</textarea>' : '') +
        '<label>Background colour</label><input id="sc-bg" type="color" value="' + toHex(getComputedStyle(el).backgroundColor) + '">' +
        '<label>Text colour</label><input id="sc-color" type="color" value="' + toHex(getComputedStyle(el).color) + '">' +
        '<label>Font size (px)</label><input id="sc-fs" type="number" min="8" max="96" value="' + Math.round(parseFloat(getComputedStyle(el).fontSize) || 15) + '">' +
        '<label>Border radius (px)</label><input id="sc-r" type="number" min="0" max="80" value="' + Math.round(parseFloat(getComputedStyle(el).borderRadius) || 0) + '">' +
        '<label>Padding (px)</label><input id="sc-p" type="number" min="0" max="80" value="' + Math.round(parseFloat(getComputedStyle(el).paddingTop) || 0) + '">' +
        '<div class="sc-row"><button class="primary" id="sc-apply">Apply</button><button id="sc-clear">Clear this</button></div>' +
        '<div class="sc-sep"></div>' +
        '<div class="sc-row"><button id="sc-export">Export JSON</button><button id="sc-reset">Reset all</button></div>' +
        '<div class="sc-hint">Edits are stored in this browser only.</div>';

      if (hasText) {
        body.querySelector("#sc-text").addEventListener("input", function () {
          var sel = selectorFor(el);
          overrides.__text = overrides.__text || {};
          overrides.__text[sel] = this.value;
          el.innerHTML = this.value;
          saveOverrides(overrides);
        });
      }
      body.querySelector("#sc-apply").addEventListener("click", function () {
        applyStyles(el, body);
      });
      ["sc-bg", "sc-color", "sc-fs", "sc-r", "sc-p"].forEach(function (id) {
        body.querySelector("#" + id).addEventListener("input", function () { applyStyles(el, body); });
      });
      body.querySelector("#sc-clear").addEventListener("click", function () {
        var sel = selectorFor(el);
        if (overrides.__css) {
          overrides.__css = stripRule(overrides.__css, sel);
          saveOverrides(overrides);
        }
        if (overrides.__text) { delete overrides.__text[sel]; saveOverrides(overrides); }
        el.removeAttribute("style");
        renderPanel();
      });
    }

    var ex = body.querySelector("#sc-export");
    if (ex) ex.addEventListener("click", exportJson);
    var rs = body.querySelector("#sc-reset");
    if (rs) rs.addEventListener("click", resetAll);

    document.body.appendChild(panel);
  }

  function applyStyles(el, body) {
    var sel = selectorFor(el);
    var bg = body.querySelector("#sc-bg").value;
    var color = body.querySelector("#sc-color").value;
    var fs = body.querySelector("#sc-fs").value;
    var r = body.querySelector("#sc-r").value;
    var p = body.querySelector("#sc-p").value;

    var rule = sel + "{background:" + bg + " !important;color:" + color + " !important;font-size:" + fs + "px !important;border-radius:" + r + "px !important;padding:" + p + "px !important}";
    var css = overrides.__css || "";
    css = stripRule(css, sel) + rule;
    overrides.__css = css;
    saveOverrides(overrides);

    el.style.background = bg;
    el.style.color = color;
    el.style.fontSize = fs + "px";
    el.style.borderRadius = r + "px";
    el.style.padding = p + "px";
    toast("Saved");
  }

  function stripRule(css, sel) {
    var esc = sel.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return css.replace(new RegExp(esc + "\\{[^}]*\\}", "g"), "");
  }

  function toHex(c) {
    if (!c || c === "transparent" || c.indexOf("rgba(0, 0, 0, 0)") === 0) return "#ffffff";
    var m = c.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (!m) return "#ffffff";
    return "#" + [1, 2, 3].map(function (i) {
      return ("0" + parseInt(m[i], 10).toString(16)).slice(-2);
    }).join("");
  }

  function escHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function exportJson() {
    var blob = new Blob([JSON.stringify(overrides, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "scholink-edits.json";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 800);
    toast("Exported scholink-edits.json");
  }

  function resetAll() {
    overrides = { __text: {}, __css: "" };
    saveOverrides(overrides);
    var st = document.getElementById("user-css-override");
    if (st) st.textContent = "";
    location.reload();
  }

  function toast(msg) {
    var t = document.createElement("div");
    t.textContent = msg;
    t.style.cssText = "position:fixed;left:50%;bottom:80px;transform:translateX(-50%);z-index:300;padding:9px 16px;border-radius:999px;background:#1A1320;color:#fff;font:600 12.5px 'Plus Jakarta Sans',system-ui,sans-serif;opacity:0;transition:opacity .18s";
    document.body.appendChild(t);
    requestAnimationFrame(function () { t.style.opacity = "1"; });
    setTimeout(function () { t.style.opacity = "0"; setTimeout(function () { t.remove(); }, 250); }, 1400);
  }

  /* ---------------------------------------------------------- activation */
  function badge() {
    var b = document.createElement("div");
    b.id = "sc-badge";
    b.innerHTML = "Editing · click to inspect <b>·</b> <span style='cursor:pointer;text-decoration:underline'>exit</span>";
    b.querySelector("span").addEventListener("click", toggleOff);
    document.body.appendChild(b);
  }

  function onClick(ev) {
    if (!editing) return;
    if (ev.target.closest("#sc-panel") || ev.target.closest("#sc-badge")) return;
    var el = ev.target.closest("[data-sc-id]");
    if (!el) return;
    ev.preventDefault();
    ev.stopPropagation();
    if (selected) selected.classList.remove("sc-selected");
    selected = el;
    el.classList.add("sc-selected");
    renderPanel();
  }

  function enable() {
    editing = true;
    document.body.classList.add("scedit-on");
    injectStyles();
    tagNodes();
    badge();
    renderPanel();
    document.addEventListener("click", onClick, true);
    try { localStorage.setItem(SESSION_KEY, "1"); } catch (e) {}
    // re-tag after each re-render of the SPA
    setInterval(tagNodes, 700);
  }

  function toggleOff() {
    editing = false;
    document.body.classList.remove("scedit-on");
    try { localStorage.removeItem(SESSION_KEY); } catch (e) {}
    var b = document.getElementById("sc-badge"); if (b) b.remove();
    var p = document.getElementById("sc-panel"); if (p) p.remove();
    if (selected) selected.classList.remove("sc-selected");
    document.removeEventListener("click", onClick, true);
    var url = new URL(location.href);
    url.searchParams.delete("edit");
    history.replaceState(null, "", url.pathname + url.search + url.hash);
  }

  /* ---------------------------------------------------------------- boot */
  function boot() {
    applyOverrides();
    if (hasAccess()) {
      // wait for the SPA to paint before tagging
      var tries = 0;
      var iv = setInterval(function () {
        if (document.querySelector("#app .site-head") || document.querySelector("#app main") || ++tries > 40) {
          clearInterval(iv);
          enable();
        }
      }, 120);
    }
    // keep re-applying overrides across SPA re-renders
    setInterval(applyOverrides, 900);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  global.SchoEditor = { enable: enable, disable: toggleOff, exportJson: exportJson, overrides: overrides };
})(window);

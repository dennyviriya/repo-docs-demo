"use strict";
(() => {
  // src/js/host.ts
  var provide = () => null;
  function setHost(fn) {
    provide = fn;
  }
  function host() {
    return provide();
  }

  // src/js/dom.ts
  var P = {
    chevR: '<path d="m9 18 6-6-6-6"/>',
    chevD: '<path d="m6 9 6 6 6-6"/>',
    up: '<path d="m18 15-6-6-6 6"/>',
    folder: '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8M16 17H8M10 9H8"/>',
    book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
    branch: '<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    wide: '<path d="m18 8 4 4-4 4"/><path d="M2 12h20"/><path d="m6 8-4 4 4 4"/>',
    narrow: '<path d="M2 12h6M22 12h-6M12 2v4M12 10v4M12 18v4"/><path d="m19 9-3 3 3 3"/><path d="m5 15 3-3-3-3"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    ext: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
    warn: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4M12 17h.01"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    list: '<path d="M3 6h18M3 12h12M3 18h15"/>',
    panelClose: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m16 15-3-3 3-3"/>',
    panelOpen: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m14 9 3 3-3 3"/>',
    plug: '<path d="M12 22v-5M9 8V2M15 8V2M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
    diagram: '<rect x="3" y="3" width="7" height="5" rx="1"/><rect x="14" y="16" width="7" height="5" rx="1"/><path d="M6.5 8v4.5a2 2 0 0 0 2 2h7a2 2 0 0 1 2 2V16"/>',
    image: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    chevL: '<path d="m15 18-6-6 6-6"/>',
    hash: '<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>',
    filter: '<path d="M3 6h18M7 12h10M10 18h4"/>',
    zoomIn: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/>',
    zoomOut: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3M8 11h6"/>',
    expand: '<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    present: '<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M12 17v4M8 21h8"/><path d="m10 7 4 3-4 3Z"/>',
    pr: '<circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7M6 9v12"/>',
    rule: '<circle cx="5" cy="12" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 12h4m0 0V6.5A1.5 1.5 0 0 1 12.5 5H17M11 12v5.5a1.5 1.5 0 0 0 1.5 1.5H17"/>',
    code: '<path d="m8 6-6 6 6 6M16 6l6 6-6 6"/>'
  };
  function svg(name, size, stroke) {
    const s = size || 16;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (stroke || 1.75) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + P[name] + "</svg>";
  }
  function h(tag, props, kids2) {
    const el2 = document.createElement(tag);
    if (props) {
      for (const k of Object.keys(props)) {
        const v = props[k];
        if (v == null) continue;
        if (v === false && !k.startsWith("aria-")) continue;
        if (k === "class") el2.className = String(v);
        else if (k === "text") el2.textContent = String(v);
        else if (k === "html") el2.innerHTML = String(v);
        else if (typeof v === "function") {
          if (k.startsWith("on")) el2.addEventListener(k.slice(2).toLowerCase(), v);
        } else if (v === true) el2.setAttribute(k, "");
        else el2.setAttribute(k, String(v));
      }
    }
    if (kids2 != null) {
      for (const c of Array.isArray(kids2) ? kids2 : [kids2]) {
        if (c == null || c === false) continue;
        el2.append(c instanceof Node ? c : String(c));
      }
    }
    return el2;
  }
  function iconEl(name, size, cls) {
    return h("span", { class: cls || "ico", "aria-hidden": "true", html: svg(name, size) });
  }
  var ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ESCAPES[c] ?? c);
  }
  var $ = (id) => document.getElementById(id);
  var findEls = () => ({
    app: $("app"),
    banner: $("banner"),
    bannerText: $("bannerText"),
    bannerClose: $("bannerClose"),
    menuBtn: $("menuBtn"),
    repoBtn: $("repoBtn"),
    repoWs: $("repoWs"),
    repoSlug: $("repoSlug"),
    pickerWs: $("pickerWs"),
    branchChip: $("branchChip"),
    branchName: $("branchName"),
    filter: $("filter"),
    sizeBtn: $("sizeBtn"),
    widthBtn: $("widthBtn"),
    themeBtn: $("themeBtn"),
    avatar: $("avatar"),
    side: $("side"),
    sideHide: $("sideHide"),
    sideResizer: $("sideResizer"),
    tree: $("tree"),
    docCount: $("docCount"),
    sideStatus: $("sideStatus"),
    sideFoot: $("sideFoot"),
    scrim: $("scrim"),
    main: $("main"),
    doc: $("doc"),
    toc: $("toc"),
    progress: $("progress"),
    picker: $("picker"),
    pickerInput: $("pickerInput"),
    pickerList: $("pickerList"),
    pickerCount: $("pickerCount"),
    search: $("search"),
    searchInput: $("searchInput"),
    searchList: $("searchList"),
    searchBtn: $("searchBtn"),
    viewer: $("viewer"),
    viewerStage: $("viewerStage"),
    viewerInner: $("viewerInner"),
    viewerTitle: $("viewerTitle"),
    viewerScale: $("vScale"),
    viewerExtra: $("viewerExtra"),
    branchMenu: $("branchMenu"),
    branchList: $("branchList"),
    branchInput: $("branchInput"),
    branchErr: $("branchErr"),
    linkStatus: $("linkStatus"),
    slides: $("slides"),
    slidesStage: $("slidesStage"),
    slidesPrev: $("slidesPrev"),
    slidesNext: $("slidesNext"),
    slidesClose: $("slidesClose"),
    slidesCount: $("slidesCount"),
    slidesTitle: $("slidesTitle"),
    slidesProgress: $("slidesProgress"),
    toasts: $("toasts")
  });
  var found = null;
  var els = new Proxy({}, {
    get: (_, key) => (found ??= findEls())[key]
  });
  var SIZES = ["s", "m", "l"];
  var SIDE_MIN = 200;
  var SIDE_MAX = 560;
  var SIDE_DEFAULT = 296;
  var SIZE_NAMES = { s: "Small", m: "Medium", l: "Large" };
  function clampSide(w) {
    return Math.round(Math.min(SIDE_MAX, Math.max(SIDE_MIN, w)));
  }
  function clamp(v, lo, hi) {
    return Math.min(hi, Math.max(lo, v));
  }
  function trapFocus(container, e) {
    const items = Array.from(container.querySelectorAll("button:not([disabled]), input, [tabindex='0']")).filter((el2) => el2.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (!first || !last) return;
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    } else if (!container.contains(document.activeElement)) {
      e.preventDefault();
      first.focus();
    }
  }
  function isDesktop() {
    return !window.matchMedia("(max-width: 760px)").matches;
  }
  function isTyping(el2) {
    return el2 instanceof HTMLElement && (el2.tagName === "INPUT" || el2.tagName === "TEXTAREA" || el2.isContentEditable);
  }
  function cssEscape(s) {
    return window.CSS && CSS.escape ? CSS.escape(s) : s.replace(/["\\]/g, "\\$&");
  }

  // src/js/state.ts
  var writable = {
    prefs: { theme: "light", width: "narrow", textSize: "m", sideWidth: SIDE_DEFAULT, sideCollapsed: false, recent: [], lastRepo: null, lastDoc: {}, lastRef: {}, roots: {}, recentDocs: [], linkHelp: false, loop: true, fmt: "curl", servers: {}, mode: "docs", diff: false, rail: "toc" },
    hist: { back: [], fwd: [] },
    otherOpen: /* @__PURE__ */ new Map(),
    progress: { key: "", total: 0, done: 0 },
    prs: /* @__PURE__ */ new Map(),
    repos: [],
    reposLoading: false,
    reposError: null,
    repo: null,
    ref: null,
    rev: null,
    repoKey: "",
    seq: 0,
    indexed: null,
    docPaths: null,
    nodes: /* @__PURE__ */ new Map(),
    open: /* @__PURE__ */ new Set(),
    mode: "docs",
    filter: "",
    current: null,
    currentRaw: null,
    version: null,
    lastFocus: null
  };
  var state = writable;

  // src/js/nav.ts
  function isMainRef() {
    return !state.repo || state.ref === (state.repo.mainbranch || "master");
  }
  var wired = null;
  function wireNavigation(n) {
    const port = { openDoc, openRepo, leaveRepo, recordNav, goBack, goForward, restart, reloadRepos, showDoc };
    for (const [name, fn] of Object.entries(n)) {
      if (port[name] === fn) throw new Error("nav." + name + " is wired to itself; wire it to the module that does the work.");
    }
    wired = n;
  }
  function navigation() {
    if (!wired) throw new Error("Navigation is used before main.ts wired it.");
    return wired;
  }
  var openDoc = (path, opts) => navigation().openDoc(path, opts);
  var openRepo = (slug, opts) => navigation().openRepo(slug, opts);
  var leaveRepo = () => navigation().leaveRepo();
  var recordNav = () => navigation().recordNav();
  var goBack = () => navigation().goBack();
  var goForward = () => navigation().goForward();
  var restart = () => navigation().restart();
  var reloadRepos = () => navigation().reloadRepos();
  var showDoc = (path, raw, opts) => navigation().showDoc(path, raw, opts);

  // src/js/doc-session.ts
  var seq = 0;
  var active = 0;
  var cleanups = /* @__PURE__ */ new Set();
  function next() {
    const ending = cleanups;
    cleanups = /* @__PURE__ */ new Set();
    active = ++seq;
    for (const fn of ending) {
      try {
        fn();
      } catch {
        continue;
      }
    }
    return docSession();
  }
  function docSession() {
    const id = active;
    return {
      live: () => id === active,
      onEnd: (cleanup) => {
        if (id === active) cleanups.add(cleanup);
      }
    };
  }
  function startDoc(path) {
    writable.current = path;
    writable.currentRaw = null;
    writable.version = null;
    return next();
  }
  function docShown(path, raw, version) {
    writable.current = path;
    writable.currentRaw = raw;
    writable.version = version;
    return next();
  }
  function endDoc() {
    next();
  }

  // src/js/paths.ts
  function dirname(p) {
    const i = p.lastIndexOf("/");
    return i < 0 ? "" : p.slice(0, i);
  }
  function basename(p) {
    const i = p.lastIndexOf("/");
    return i < 0 ? p : p.slice(i + 1);
  }
  function resolvePath(base, rel) {
    let r;
    try {
      r = decodeURIComponent(rel);
    } catch (e) {
      r = rel;
    }
    let parts;
    if (r.startsWith("/")) {
      parts = [];
      r = r.slice(1);
    } else parts = base ? base.split("/") : [];
    for (const seg of r.split("/")) {
      if (seg === "" || seg === ".") continue;
      if (seg === "..") parts.pop();
      else parts.push(seg);
    }
    return parts.join("/");
  }
  function splitHref(href) {
    const hashAt = href.indexOf("#");
    const hash = hashAt >= 0 ? href.slice(hashAt + 1) : "";
    let path = hashAt >= 0 ? href.slice(0, hashAt) : href;
    const q2 = path.indexOf("?");
    if (q2 >= 0) path = path.slice(0, q2);
    return { path, hash };
  }
  function slugify(text3) {
    return String(text3).toLowerCase().trim().replace(/[^\p{L}\p{N}\s_-]/gu, "").replace(/\s/g, "-") || "section";
  }
  function relativeTime(iso) {
    const t = iso ? Date.parse(iso) : NaN;
    if (!t) return "";
    const days = Math.floor((Date.now() - t) / 864e5);
    if (days <= 0) return "Updated today";
    if (days === 1) return "Updated yesterday";
    if (days < 14) return "Updated " + days + " days ago";
    if (days < 60) return "Updated " + Math.round(days / 7) + " weeks ago";
    if (days < 365) return "Updated " + Math.round(days / 30) + " months ago";
    const y = Math.round(days / 365);
    return "Updated " + y + (y === 1 ? " year ago" : " years ago");
  }
  function friendly(e) {
    switch (e && e.code) {
      case "NOT_CONNECTED":
        return "Bitbucket isn't connected to your Workbench account.";
      case "RATE_LIMITED":
        return "Workbench limits how many calls a Space can make each minute. Wait a moment, then try again.";
      case "BB_RATE_LIMITED":
        return "Bitbucket's API limit for your account is used up for now. Bitbucket counts calls per hour across everything you do through Workbench, so try again in a few minutes.";
      case "NOT_FOUND":
        return "This file doesn't exist on " + (state.ref || "this branch") + ".";
      case "TIMEOUT":
        return "Workbench didn't answer in time.";
      case "DENIED":
        return "The request was declined.";
      case "CONSENT_REQUIRED":
        return "Approve this Space's tools in Workbench, then try again.";
      case "TOOL_NOT_DECLARED":
      case "TOOL_UNAVAILABLE":
        return "This Space isn't allowed to call that tool.";
      case "TOO_LARGE":
        return "The file is too large to load through Workbench.";
      case "NO_SDK":
        return "The Workbench SDK didn't load. Open this page inside Workbench.";
      default:
        return e && e.message || "Something went wrong.";
    }
  }
  function isExternal(href) {
    return /^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith("//");
  }

  // src/js/overlays.ts
  var closers = /* @__PURE__ */ new Map();
  function registerOverlay(name, close2) {
    closers.set(name, close2);
  }
  function closeOverlays(...names2) {
    for (const n of names2) closers.get(n)?.();
  }
  var searcher = null;
  function registerSearch(open2) {
    searcher = open2;
  }
  function searchFor(text3) {
    searcher?.(text3);
  }

  // src/js/json.ts
  function isRecord(v) {
    return typeof v === "object" && v !== null && !Array.isArray(v);
  }
  function describe(v) {
    if (typeof v === "string") return v;
    if (typeof v === "number" || typeof v === "boolean" || typeof v === "bigint") return String(v);
    if (v instanceof Error) return v.message;
    try {
      return JSON.stringify(v) ?? "";
    } catch {
      return "";
    }
  }
  function arrayAt(v, key) {
    const x = isRecord(v) ? v[key] : void 0;
    return Array.isArray(x) ? x : [];
  }
  function stringAt(v, key) {
    const x = isRecord(v) ? v[key] : void 0;
    return typeof x === "string" ? x : void 0;
  }

  // src/js/prefs.ts
  var prefsTimer;
  function savePrefs() {
    clearTimeout(prefsTimer);
    prefsTimer = setTimeout(() => {
      const h2 = host();
      if (!h2) return;
      const p = {
        theme: writable.prefs.theme,
        width: writable.prefs.width,
        textSize: writable.prefs.textSize,
        sideWidth: writable.prefs.sideWidth,
        sideCollapsed: !!writable.prefs.sideCollapsed,
        recent: writable.prefs.recent.slice(0, 5),
        lastRepo: writable.prefs.lastRepo,
        lastDoc: writable.prefs.lastDoc,
        lastRef: writable.prefs.lastRef,
        roots: writable.prefs.roots,
        recentDocs: writable.prefs.recentDocs.slice(0, 8),
        linkHelp: !!writable.prefs.linkHelp,
        loop: writable.prefs.loop,
        fmt: writable.prefs.fmt,
        servers: writable.prefs.servers,
        mode: writable.prefs.mode,
        diff: writable.prefs.diff,
        rail: writable.prefs.rail
      };
      h2.store.set("prefs", p).catch(() => {
      });
    }, 400);
  }
  function setPref(key, value) {
    writable.prefs[key] = value;
    savePrefs();
  }
  function rememberRepo(slug, ref, main) {
    writable.prefs.lastRepo = slug;
    setLastRef(slug, ref, main);
    writable.prefs.recent = [slug].concat(writable.prefs.recent.filter((s) => s !== slug)).slice(0, 5);
    savePrefs();
  }
  function forgetRef(slug) {
    delete writable.prefs.lastRef[slug];
    savePrefs();
  }
  function serverKey(slug, path, title) {
    return slug + ":" + path + "#" + title;
  }
  function setServer(key, url) {
    const map = writable.prefs.servers;
    delete map[key];
    map[key] = url;
    const keys = Object.keys(map);
    for (const old of keys.slice(0, Math.max(0, keys.length - 30))) delete map[old];
    savePrefs();
  }
  function refKey(slug, ref) {
    return slug + "@" + ref;
  }
  function setLastDoc(slug, ref, path) {
    const map = writable.prefs.lastDoc;
    const k = refKey(slug, ref);
    delete map[k];
    map[k] = path;
    const keys = Object.keys(map);
    for (const old of keys.slice(0, Math.max(0, keys.length - 30))) delete map[old];
  }
  function setLastRef(slug, ref, main) {
    const map = writable.prefs.lastRef;
    delete map[slug];
    if (!main) map[slug] = ref;
    const keys = Object.keys(map);
    for (const old of keys.slice(0, Math.max(0, keys.length - 20))) delete map[old];
  }
  function pushRecentDoc(slug, ref, path, title) {
    const list2 = writable.prefs.recentDocs.filter((d) => !(d.slug === slug && d.ref === ref && d.path === path));
    list2.unshift({ slug, ref, path, title: String(title || "").slice(0, 120) });
    writable.prefs.recentDocs = list2.slice(0, 8);
  }
  function isSize(v) {
    return SIZES.some((s) => s === v);
  }
  function isRecentDoc(d) {
    return isRecord(d) && typeof d.slug === "string" && typeof d.ref === "string" && typeof d.path === "string";
  }
  async function loadPrefs() {
    const h2 = host();
    if (!h2) return;
    let p;
    try {
      p = await h2.store.get("prefs");
    } catch {
      return;
    }
    if (!isRecord(p)) return;
    if (p.theme === "dark" || p.theme === "light") writable.prefs.theme = p.theme;
    if (p.width === "wide" || p.width === "narrow") writable.prefs.width = p.width;
    if (Array.isArray(p.recent)) writable.prefs.recent = p.recent.filter((s) => typeof s === "string").slice(0, 5);
    if (typeof p.lastRepo === "string") writable.prefs.lastRepo = p.lastRepo;
    if (isSize(p.textSize)) writable.prefs.textSize = p.textSize;
    if (typeof p.sideWidth === "number" && isFinite(p.sideWidth)) writable.prefs.sideWidth = clampSide(p.sideWidth);
    writable.prefs.sideCollapsed = !!p.sideCollapsed;
    const lastDoc = p.lastDoc;
    if (isRecord(lastDoc)) {
      for (const [k, v] of Object.entries(lastDoc)) if (typeof v === "string") writable.prefs.lastDoc[k] = v;
    }
    const lastRef = p.lastRef;
    if (isRecord(lastRef)) {
      for (const [k, v] of Object.entries(lastRef)) if (typeof v === "string" && v) writable.prefs.lastRef[k] = v;
    }
    const roots = p.roots;
    if (isRecord(roots)) {
      for (const [k, v] of Object.entries(roots)) if (typeof v === "string" && /^[0-9a-f]{40}$/i.test(v)) writable.prefs.roots[k] = v;
    }
    if (Array.isArray(p.recentDocs)) writable.prefs.recentDocs = p.recentDocs.filter(isRecentDoc).slice(0, 8);
    writable.prefs.linkHelp = !!p.linkHelp;
    writable.prefs.loop = p.loop !== false;
    if (p.fmt === "curl" || p.fmt === "http") writable.prefs.fmt = p.fmt;
    const servers = p.servers;
    if (isRecord(servers)) {
      for (const [k, v] of Object.entries(servers)) if (typeof v === "string" && v) writable.prefs.servers[k] = v;
    }
    if (p.mode === "docs" || p.mode === "all") writable.prefs.mode = p.mode;
    writable.prefs.diff = p.diff === true;
    if (p.rail === "toc" || p.rail === "comments") writable.prefs.rail = p.rail;
  }

  // src/js/notify.ts
  function toast(opts) {
    const t = h("div", { class: "toast", role: "status" });
    const close2 = h("button", { type: "button", class: "icon-btn ghost sm", "aria-label": "Dismiss", html: svg("x", 14) });
    t.append(h("div", { class: "t-head" }, [h("span", { text: opts.title }), close2]));
    if (opts.note) t.append(h("div", { class: "t-note", text: opts.note }));
    if (opts.url) {
      t.append(h("div", { class: "t-url", text: opts.url }));
      const copy = h("button", { type: "button", class: "btn sm", html: svg("copy", 14) + "<span>Copy</span>" });
      const url = opts.url;
      copy.addEventListener("click", async () => {
        const ok = await copyText(url);
        if (copy.lastChild) copy.lastChild.textContent = ok ? "Copied" : "Select and copy";
      });
      t.append(h("div", { class: "t-actions" }, [copy]));
    }
    let timer;
    const remove = () => {
      clearTimeout(timer);
      t.remove();
    };
    const arm = () => {
      clearTimeout(timer);
      timer = setTimeout(remove, opts.url || opts.long ? 12e3 : 4e3);
    };
    close2.addEventListener("click", remove);
    t.addEventListener("mouseenter", () => clearTimeout(timer));
    t.addEventListener("focusin", () => clearTimeout(timer));
    t.addEventListener("mouseleave", arm);
    els.toasts.append(t);
    while (els.toasts.children.length > 3) els.toasts.firstElementChild?.remove();
    arm();
  }
  function toastLink(title, url) {
    toast({ title, url, note: "Spaces can't open links in a new tab. Copy the address instead." });
  }
  async function copyText(text3) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text3);
        return true;
      }
    } catch (e) {
      text3 = String(text3);
    }
    try {
      const ta = h("textarea", { class: "sr-copy", readonly: true, "aria-hidden": "true" });
      ta.value = text3;
      document.body.append(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch (e) {
      return false;
    }
  }
  function showBanner(msg) {
    if (!msg || /ResizeObserver loop/i.test(msg)) return;
    els.bannerText.textContent = "Something went wrong: " + msg;
    els.banner.hidden = false;
  }
  async function copyLink(url) {
    const ok = await copyText(url);
    if (!ok) {
      toastLink("Copy this link", url);
      return;
    }
    if (!state.prefs.linkHelp) {
      setPref("linkHelp", true);
      savePrefs();
      toast({ title: "Link copied", note: "Workbench Spaces can’t open new tabs — links are copied instead. Paste it into your browser.", url });
      return;
    }
    toast({ title: "Link copied", note: url });
  }

  // src/js/picker.ts
  var picker = { items: [], active: 0 };
  function openPicker() {
    if (!els.picker.hidden) return;
    writable.lastFocus = document.activeElement;
    els.picker.hidden = false;
    els.pickerInput.value = "";
    picker.active = 0;
    renderPicker();
    els.pickerInput.focus();
  }
  function closePicker() {
    if (els.picker.hidden) return;
    els.picker.hidden = true;
    const back = state.lastFocus && document.contains(state.lastFocus) ? state.lastFocus : els.repoBtn;
    back.focus();
  }
  function choose(slug) {
    closePicker();
    if (!state.repo || state.repo.slug !== slug) {
      recordNav();
      openRepo(slug);
    }
  }
  function chooseDoc(d) {
    closePicker();
    closeOverlays("search");
    if (state.repo && state.repo.slug === d.slug && state.ref === d.ref) {
      void openDoc(d.path);
      return;
    }
    if (!state.repos.find((r) => r.slug === d.slug)) {
      toast({ title: "Repository not available", note: d.slug + " isn’t in your Bitbucket list any more." });
      return;
    }
    recordNav();
    openRepo(d.slug, { ref: d.ref, path: d.path });
  }
  function docPickerRow(d, i, q2) {
    const active3 = i === picker.active;
    const sub = d.slug + (d.ref ? " @ " + d.ref : "") + " · " + d.path;
    const btn2 = h("button", {
      type: "button",
      class: "pk-row" + (active3 ? " active" : ""),
      id: "pk-" + i,
      role: "option",
      "aria-selected": String(active3),
      tabindex: "-1"
    }, [
      h("span", { class: "pk-ico", "aria-hidden": "true", html: svg("file", 16) }),
      h("span", { class: "pk-text" }, [highlightName(d.title || basename(d.path), q2), h("span", { class: "pk-sub", text: sub })]),
      active3 ? h("kbd", { text: "↵" }) : null
    ]);
    btn2.addEventListener("click", () => chooseDoc(d));
    btn2.addEventListener("mousemove", () => {
      if (picker.active !== i) {
        picker.active = i;
        renderPicker(true);
      }
    });
    return btn2;
  }
  function highlightName(name, q2) {
    const span = h("span", { class: "pk-name" });
    const i = q2 ? name.toLowerCase().indexOf(q2) : -1;
    if (i < 0) {
      span.textContent = name;
      return span;
    }
    span.append(name.slice(0, i), h("mark", { text: name.slice(i, i + q2.length) }), name.slice(i + q2.length));
    return span;
  }
  function pickerRow(r, i, q2) {
    const active3 = i === picker.active;
    const sub = r.description ? r.description : relativeTime(r.updated_on);
    const btn2 = h("button", {
      type: "button",
      class: "pk-row" + (active3 ? " active" : ""),
      id: "pk-" + i,
      role: "option",
      "aria-selected": String(active3),
      tabindex: "-1"
    }, [
      h("span", { class: "pk-ico", "aria-hidden": "true", html: svg("book", 16) }),
      h("span", { class: "pk-text" }, [highlightName(r.slug, q2), h("span", { class: "pk-sub", text: sub || " " })]),
      h("span", { class: "chip mono", text: r.mainbranch || "" }),
      active3 ? h("kbd", { text: "↵" }) : null
    ]);
    btn2.addEventListener("click", () => choose(r.slug));
    btn2.addEventListener("mousemove", () => {
      if (picker.active !== i) {
        picker.active = i;
        renderPicker(true);
      }
    });
    return btn2;
  }
  function renderPicker(keepScroll) {
    const list2 = els.pickerList;
    const scroll = list2.scrollTop;
    list2.textContent = "";
    els.pickerCount.textContent = state.repos.length ? state.repos.length + " repositories you can read" : "";
    if (state.reposLoading) {
      list2.append(h("div", { class: "pk-note", text: "Loading repositories…" }));
      return;
    }
    if (state.reposError) {
      const retry = h("button", { type: "button", class: "btn sm", text: "Try again" });
      retry.addEventListener("click", () => reloadRepos());
      list2.append(h("div", { class: "pk-note", role: "alert" }, [h("div", { text: friendly(state.reposError) }), h("div", { style: null }, [retry])]));
      return;
    }
    const q2 = els.pickerInput.value.trim().toLowerCase();
    const all3 = state.repos;
    const groups = [];
    const docs = state.prefs.recentDocs.filter((d) => !q2 || (d.title || "").toLowerCase().includes(q2) || d.path.toLowerCase().includes(q2) || d.slug.toLowerCase().includes(q2));
    if (docs.length) groups.push(["Recent docs", docs.map((d) => ({ kind: "doc", doc: d }))]);
    if (!q2) {
      const recent = state.prefs.recent.map((s) => all3.find((r) => r.slug === s)).filter((r) => !!r);
      if (recent.length) groups.push(["Recent repositories", recent.map((r) => ({ kind: "repo", repo: r }))]);
      groups.push(["All repositories", all3.filter((r) => !recent.includes(r)).map((r) => ({ kind: "repo", repo: r }))]);
    } else {
      const m = all3.filter((r) => r.slug.toLowerCase().includes(q2) || (r.description || "").toLowerCase().includes(q2));
      groups.push([m.length + (m.length === 1 ? " repository" : " repositories"), m.map((r) => ({ kind: "repo", repo: r }))]);
    }
    picker.items = [];
    groups.forEach((g) => {
      picker.items = picker.items.concat(g[1]);
    });
    if (picker.active >= picker.items.length) picker.active = Math.max(0, picker.items.length - 1);
    let i = 0;
    for (const g of groups) {
      if (!g[1].length && q2) continue;
      list2.append(h("div", { class: "pk-group", role: "presentation", text: g[0] }));
      for (const it of g[1]) list2.append(it.kind === "doc" ? docPickerRow(it.doc, i++, q2) : pickerRow(it.repo, i++, q2));
    }
    if (q2 && !picker.items.length) {
      list2.append(h("div", { class: "pk-note" }, [
        h("div", { text: "No repository matches “" + els.pickerInput.value.trim() + "”" }),
        h("div", { text: "Only repositories your Bitbucket account can read are listed." })
      ]));
    }
    els.pickerInput.setAttribute("aria-activedescendant", picker.items.length ? "pk-" + picker.active : "");
    if (keepScroll) list2.scrollTop = scroll;
  }
  function movePicker(delta) {
    if (!picker.items.length) return;
    picker.active = (picker.active + delta + picker.items.length) % picker.items.length;
    renderPicker(true);
    const el2 = $("pk-" + picker.active);
    if (el2) el2.scrollIntoView({ block: "nearest" });
  }
  function onPickerKey(e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      movePicker(1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      movePicker(-1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const it = picker.items[picker.active];
      if (it && it.kind === "doc") chooseDoc(it.doc);
      else if (it && it.kind === "repo") choose(it.repo.slug);
    } else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      closePicker();
    } else if (e.key === "Tab") {
      e.preventDefault();
    }
  }

  // src/js/doc-states.ts
  function renderDocLoading() {
    const a = els.doc;
    a.textContent = "";
    a.setAttribute("aria-busy", "true");
    const bar = (w, ht, r) => {
      const s = h("span", { class: "sk", "aria-hidden": "true" });
      s.style.width = w;
      s.style.height = ht + "px";
      if (r) s.style.borderRadius = r + "px";
      return s;
    };
    a.append(h("div", { class: "doc-sk" }, [
      bar("180px", 10),
      bar("62%", 34),
      bar("84%", 12),
      bar("76%", 12),
      bar("100%", 96, 10),
      bar("70%", 12),
      bar("88%", 12),
      h("span", { class: "sr-only", text: "Loading document" })
    ]));
  }
  function renderDocError(e, label, retry) {
    const a = els.doc;
    a.textContent = "";
    a.removeAttribute("aria-busy");
    endDoc();
    const retryBtn = h("button", { type: "button", class: "btn", text: "Try again" });
    retryBtn.addEventListener("click", retry);
    const backBtn = state.hist.back.length ? h("button", { type: "button", class: "btn", text: "Go back" }) : null;
    if (backBtn) backBtn.addEventListener("click", goBack);
    a.append(h("div", { class: "alert", role: "alert" }, [
      iconEl("alert", 20),
      h("div", null, [
        h("h2", { text: "Couldn’t load " + basename(label || "this page") }),
        h("p", { text: friendly(e) }),
        h("div", { class: "row-actions" }, [retryBtn, backBtn, h("span", { class: "code-chip", text: e.code || "" })])
      ])
    ]));
  }
  function stateBlock(iconName, title, text3, actions) {
    return h("div", { class: "state" }, [
      h("span", { class: "badge", "aria-hidden": "true", html: svg(iconName, 22) }),
      h("h2", { text: title }),
      h("p", { text: text3 }),
      actions ? h("div", { class: "row-actions" }, actions) : null
    ]);
  }
  function renderNotConnected() {
    endDoc();
    els.doc.textContent = "";
    els.doc.removeAttribute("aria-busy");
    const retry = h("button", { type: "button", class: "btn primary", text: "Try again" });
    retry.addEventListener("click", () => restart());
    els.doc.append(stateBlock(
      "plug",
      "Connect Bitbucket to browse docs",
      "This Space reads repositories with your own Bitbucket access, so you only see what your account can already open. Connect Bitbucket in Workbench, then try again.",
      [retry]
    ));
    els.tree.textContent = "";
  }
  function renderBranchGone(ref, main, openMain) {
    els.doc.textContent = "";
    els.doc.removeAttribute("aria-busy");
    endDoc();
    const open2 = h("button", { type: "button", class: "btn primary", text: "Open " + main });
    open2.addEventListener("click", openMain);
    els.doc.append(stateBlock(
      "branch",
      "Branch " + ref + " isn’t here any more",
      "It was probably merged or deleted. Its docs now live on " + main + ", or on another branch from the branch menu.",
      [open2]
    ));
  }
  function renderEmptyDoc(showFiles) {
    els.doc.textContent = "";
    els.doc.removeAttribute("aria-busy");
    endDoc();
    const browse = h("button", { type: "button", class: "btn", text: "Browse files" });
    browse.addEventListener("click", () => showFiles());
    els.doc.append(stateBlock(
      "book",
      "No README in " + (state.repo?.slug ?? "this repository"),
      "Pick a document from the tree. Docs linked from the files you open are added to the tree as you go.",
      [browse]
    ));
  }
  function renderWelcome() {
    els.doc.textContent = "";
    els.doc.removeAttribute("aria-busy");
    endDoc();
    els.tree.textContent = "";
    const pick = h("button", { type: "button", class: "btn primary", text: "Choose a repository" });
    pick.addEventListener("click", openPicker);
    els.doc.append(stateBlock(
      "book",
      "Read the docs in your repositories",
      "Pick one of the Bitbucket repositories you can access. Its Markdown docs open here, with diagrams rendered.",
      [pick]
    ));
  }

  // src/js/layout.ts
  function applyTheme() {
    const dark = state.prefs.theme === "dark";
    els.app.classList.toggle("dark", dark);
    document.body.classList.toggle("dark", dark);
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
    els.themeBtn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    els.themeBtn.innerHTML = svg(dark ? "sun" : "moon", 16);
  }
  function applyWidth() {
    const wide = state.prefs.width === "wide";
    els.app.classList.toggle("wide", wide);
    els.widthBtn.setAttribute("aria-pressed", wide ? "true" : "false");
    els.widthBtn.setAttribute("aria-label", wide ? "Use narrow reading width (W)" : "Use wide reading width (W)");
    els.widthBtn.title = wide ? "Narrow reading width (W)" : "Wide reading width (W)";
    els.widthBtn.innerHTML = svg(wide ? "narrow" : "wide", 16);
  }
  function applySide() {
    const w = clampSide(state.prefs.sideWidth);
    const collapsed = !!state.prefs.sideCollapsed;
    els.app.style.setProperty("--side-w", w + "px");
    els.app.classList.toggle("side-collapsed", collapsed);
    els.sideResizer.setAttribute("aria-valuenow", String(w));
    els.sideResizer.setAttribute("aria-valuemin", String(SIDE_MIN));
    els.sideResizer.setAttribute("aria-valuemax", String(SIDE_MAX));
    els.sideHide.innerHTML = svg("panelClose", 16);
    if (isDesktop()) {
      els.menuBtn.innerHTML = svg("panelOpen", 18);
      els.menuBtn.setAttribute("aria-label", "Show sidebar ([)");
      els.menuBtn.title = "Show sidebar ([)";
      els.menuBtn.setAttribute("aria-expanded", collapsed ? "false" : "true");
    } else {
      els.menuBtn.innerHTML = svg("menu", 18);
      els.menuBtn.title = "";
      els.menuBtn.setAttribute("aria-label", els.app.classList.contains("side-open") ? "Hide file tree" : "Show file tree");
    }
    syncDrawer();
  }
  function setSideCollapsed(collapsed, focus) {
    setPref("sideCollapsed", collapsed);
    applySide();
    if (focus) (collapsed ? els.menuBtn : els.sideHide).focus();
  }
  function toggleSide(focus) {
    if (!isDesktop()) {
      if (els.app.classList.contains("side-open")) closeDrawer();
      else openDrawer();
      return;
    }
    setSideCollapsed(!state.prefs.sideCollapsed, focus);
  }
  function bindResizer() {
    const r = els.sideResizer;
    let startX = 0;
    let startW = 0;
    let raw = 0;
    let dragging = false;
    r.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      dragging = true;
      startX = e.clientX;
      startW = clampSide(state.prefs.sideWidth);
      raw = startW;
      r.setPointerCapture(e.pointerId);
      els.app.classList.add("resizing");
    });
    r.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      raw = startW + (e.clientX - startX);
      setPref("sideWidth", clampSide(raw));
      applySide();
    });
    const end = (e) => {
      if (!dragging) return;
      dragging = false;
      els.app.classList.remove("resizing");
      try {
        r.releasePointerCapture(e.pointerId);
      } catch {
        return;
      }
      if (raw < SIDE_MIN - 80) {
        setPref("sideWidth", startW);
        setSideCollapsed(true, false);
        return;
      }
      savePrefs();
    };
    r.addEventListener("pointerup", end);
    r.addEventListener("pointercancel", end);
    r.addEventListener("dblclick", () => {
      setPref("sideWidth", SIDE_DEFAULT);
      applySide();
    });
    r.addEventListener("keydown", (e) => {
      const step2 = e.shiftKey ? 48 : 16;
      let w = state.prefs.sideWidth;
      if (e.key === "ArrowLeft") w -= step2;
      else if (e.key === "ArrowRight") w += step2;
      else if (e.key === "Home") w = SIDE_MIN;
      else if (e.key === "End") w = SIDE_MAX;
      else if (e.key === "Enter") {
        e.preventDefault();
        setSideCollapsed(true, true);
        return;
      } else return;
      e.preventDefault();
      setPref("sideWidth", clampSide(w));
      applySide();
    });
  }
  function toggleWidth() {
    setPref("width", state.prefs.width === "wide" ? "narrow" : "wide");
    applyWidth();
  }
  function nextSize(s) {
    return SIZES[(SIZES.indexOf(s) + 1) % SIZES.length] ?? "m";
  }
  function applySize() {
    const s = state.prefs.textSize;
    for (const k of SIZES) els.app.classList.toggle("size-" + k, k === s);
    const next2 = nextSize(s);
    els.sizeBtn.textContent = "";
    els.sizeBtn.append(h("span", { class: "size-glyph", "aria-hidden": "true", text: "Aa" }), h("span", { class: "size-lvl", "aria-hidden": "true", text: s.toUpperCase() }));
    els.sizeBtn.setAttribute("aria-label", "Text size: " + SIZE_NAMES[s] + ". Switch to " + SIZE_NAMES[next2]);
    els.sizeBtn.title = "Text size: " + SIZE_NAMES[s];
  }
  function syncDrawer() {
    const mobile = isMobile();
    const open2 = els.app.classList.contains("side-open");
    els.side.inert = mobile && !open2;
    if (mobile) els.menuBtn.setAttribute("aria-expanded", String(open2));
    els.scrim.hidden = !(mobile && open2);
  }
  function openDrawer() {
    if (!isMobile()) return;
    els.app.classList.add("side-open");
    els.menuBtn.setAttribute("aria-label", "Hide file tree");
    syncDrawer();
  }
  function closeDrawer() {
    els.app.classList.remove("side-open");
    if (isMobile()) els.menuBtn.setAttribute("aria-label", "Show file tree");
    syncDrawer();
  }
  function isMobile() {
    return window.matchMedia("(max-width: 760px)").matches;
  }

  // src/js/errors.ts
  function wbError(e) {
    const rec3 = isRecord(e) || e instanceof Error ? e : null;
    if (rec3 && rec3.code && rec3.__normalized) return rec3;
    const err = new Error(rec3 && rec3.message || describe(e) || "Unknown error");
    err.code = rec3 && typeof rec3.code === "string" && rec3.code || "UPSTREAM_ERROR";
    err.__normalized = true;
    return err;
  }

  // src/js/source.ts
  var current = null;
  function setSource(s) {
    current = s;
  }
  function source() {
    if (!current) throw wbError({ code: "NO_SOURCE", message: "No repository source is set up." });
    return current;
  }
  function openRepo2() {
    if (!state.repo) throw wbError({ code: "NO_REPO", message: "No repository is open." });
    return { slug: state.repo.slug, rev: state.rev || state.ref || "" };
  }
  function getFile(path, low) {
    try {
      const r = openRepo2();
      return source().read(r.slug, r.rev, path, low);
    } catch (e) {
      return Promise.reject(wbError(e));
    }
  }
  function listDir(path, low) {
    try {
      const r = openRepo2();
      return source().list(r.slug, r.rev, path, low);
    } catch (e) {
      return Promise.reject(wbError(e));
    }
  }
  function webUrl(path, folder) {
    return source().webUrl(state.repo?.slug ?? "", state.ref ?? "", path, folder);
  }

  // src/js/config.ts
  var DOC_RE = /\.(md|mdx|markdown)$/i;
  var DIAGRAM_RE = /\.(puml|plantuml|mmd|mermaid|c4|likec4)$/i;
  var SPEC_RE = /(?:^|\/)(?:swagger|openapi)\.(?:ya?ml|json)$|\.openapi\.(?:ya?ml|json)$/i;
  function opensInApp(path) {
    return DOC_RE.test(path) || DIAGRAM_RE.test(path) || SPEC_RE.test(path);
  }
  var FIRST_DOCS = ["README.md", "docs/README.md", "docs/index.md", "readme.md"];
  var PROBE_DIRS = ["docs", "doc", "documentation", "wiki", "adr", "adrs", "decisions", "rfcs", "rfc", "design", "guides", "runbooks", "handbook", "specs", ".github"];
  var CRAWL_BUDGET = 10;
  var CRAWL_DEPTH = 2;
  var PROBE_BUDGET = 8;
  var PROBE_ORDER = [
    ["docs", "dir"],
    ["README.md", "file"],
    ["AGENTS.md", "file"],
    ["CLAUDE.md", "file"],
    ["doc", "dir"],
    ["wiki", "dir"],
    ["CONTRIBUTING.md", "file"],
    ["CHANGELOG.md", "file"],
    ["documentation", "dir"],
    ["adr", "dir"],
    ["ARCHITECTURE.md", "file"],
    ["adrs", "dir"],
    ["rfcs", "dir"],
    ["design", "dir"],
    ["guides", "dir"],
    ["runbooks", "dir"],
    ["handbook", "dir"],
    ["specs", "dir"],
    ["decisions", "dir"],
    ["rfc", "dir"],
    [".github", "dir"],
    ["SECURITY.md", "file"],
    ["GEMINI.md", "file"]
  ];
  var PURIFY = {
    FORBID_TAGS: ["style", "form", "input", "button", "textarea", "select", "iframe", "object", "embed", "meta", "base", "link"],
    FORBID_ATTR: ["style", "id", "name"],
    ALLOW_DATA_ATTR: true
  };
  var reducedMotion = typeof window !== "undefined" && !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // src/js/docs-index.ts
  var indexOff = false;
  function disableIndex() {
    indexOff = true;
  }
  async function indexDocs(key) {
    const repo2 = state.repo;
    const rev = state.rev;
    if (indexOff || !repo2 || !rev) return null;
    const src = source();
    if (!src.index) return null;
    const got = await src.index(repo2.slug, rev, () => key === state.repoKey);
    if (!got || got.hard) return got;
    const paths = [];
    const specs = [];
    const sizes = /* @__PURE__ */ new Map();
    for (const f of got.files) {
      if (SPEC_RE.test(f.path)) {
        specs.push(f.path);
        continue;
      }
      if (!DOC_RE.test(f.path)) continue;
      paths.push(f.path);
      if (f.size !== void 0) sizes.set(f.path, f.size);
    }
    return { paths, specs, sizes, complete: got.complete };
  }
  function applyIndex(key, idx) {
    if (key !== state.repoKey) return false;
    sizeOf = idx.sizes;
    sizesKey = key;
    writable.indexed = idx.complete ? key : null;
    writable.docPaths = idx.complete ? new Set(idx.paths) : null;
    return true;
  }
  var sizeOf = /* @__PURE__ */ new Map();
  var sizesKey = "";
  function docSize(path) {
    return sizesKey === state.repoKey ? sizeOf.get(path) : void 0;
  }
  function indexComplete() {
    return state.mode === "docs" && state.indexed === state.repoKey;
  }
  function resetIndex() {
    writable.indexed = null;
    writable.docPaths = null;
  }
  function knownDocs() {
    if (state.docPaths) return { paths: Array.from(state.docPaths), complete: true };
    return { paths: Array.from(state.nodes.values()).filter((n) => n.type === "file" && DOC_RE.test(n.path)).map((n) => n.path), complete: false };
  }
  function missingByListing(target2) {
    const parts = target2.split("/");
    for (let i = 0; i < parts.length; i++) {
      const node = state.nodes.get(parts.slice(0, i).join("/"));
      if (!node || !node.loaded || node.truncated || !node.children) return false;
      if (!node.children.includes(parts.slice(0, i + 1).join("/"))) return true;
    }
    return false;
  }
  function isMissingDoc(target2) {
    if (state.docPaths) return !state.docPaths.has(target2);
    return missingByListing(target2);
  }

  // src/js/status.ts
  var statusFade;
  var statusTick;
  function track(p) {
    const pr = writable.progress;
    pr.total++;
    renderStatus();
    return p.finally(() => {
      if (state.progress !== pr) return;
      pr.done++;
      renderStatus();
    });
  }
  function renderStatus() {
    const el2 = els.sideStatus;
    if (!el2) return;
    const s = source().status();
    const now = Date.now();
    const pr = state.progress;
    const busy = pr.total > pr.done;
    let text3 = "";
    let kind = "";
    if (s.limitUntil > now) {
      text3 = "Bitbucket's API limit reached. Finding docs is paused for " + Math.ceil((s.limitUntil - now) / 1e3) + "s";
      kind = "warn";
      if (!statusTick) statusTick = setInterval(renderStatus, 1e3);
    } else if (s.rateUntil > now) {
      text3 = "Workbench rate limit hit — retrying in " + Math.ceil((s.rateUntil - now) / 1e3) + "s";
      kind = "warn";
      if (!statusTick) statusTick = setInterval(renderStatus, 1e3);
    } else {
      if (statusTick) {
        clearInterval(statusTick);
        statusTick = void 0;
      }
      if (s.pressure && (s.queued || busy)) text3 = "Pacing calls to stay under Workbench’s limit";
      else if (busy) text3 = "Finding docs… " + pr.done + "/" + pr.total;
    }
    if (text3) {
      clearTimeout(statusFade);
      statusFade = void 0;
      el2.hidden = false;
      el2.className = "side-status" + (kind ? " " + kind : "");
      el2.textContent = "";
      el2.append(kind ? iconEl("warn", 13) : h("span", { class: "st-spin", "aria-hidden": "true" }), h("span", { text: text3 }));
      return;
    }
    if (el2.hidden || statusFade) return;
    el2.className = "side-status fading";
    if (pr.total) {
      el2.textContent = "";
      el2.append(iconEl("check", 13), h("span", { text: "Docs ready" }));
    }
    statusFade = setTimeout(() => {
      el2.hidden = true;
      el2.className = "side-status";
      statusFade = void 0;
    }, 1400);
  }
  function resetProgress(key) {
    writable.progress = { key, total: 0, done: 0 };
  }

  // src/js/tree-model.ts
  var nameOf = (path) => path.slice(path.lastIndexOf("/") + 1);
  var parentOf = (path) => {
    const i = path.lastIndexOf("/");
    return i < 0 ? "" : path.slice(0, i);
  };
  function makeNode(path, type) {
    return { path, name: path ? nameOf(path) : "", type, children: null, extra: /* @__PURE__ */ new Set(), loaded: false, loading: false, error: null, truncated: false, linked: false, promise: null };
  }
  function ensureNode(nodes2, path, type) {
    let n = nodes2.get(path);
    if (!n) {
      n = makeNode(path, type);
      nodes2.set(path, n);
    } else if (type === "dir" && n.type !== "dir") {
      n.type = "dir";
    }
    return n;
  }
  function attach(nodes2, parentPath, childPath) {
    const parent = nodes2.get(parentPath);
    if (!parent) return;
    if (parent.children && parent.children.includes(childPath)) return;
    parent.extra.add(childPath);
    const child = nodes2.get(childPath);
    if (child && !child.indexed && (parent.loaded || parent.truncated)) child.linked = true;
  }
  function addKnown(nodes2, path, type, indexed) {
    if (!path) return;
    const parts = path.split("/");
    let parent = "";
    const mark = (n) => {
      if (indexed) {
        n.indexed = true;
        n.linked = false;
      }
    };
    for (let i = 0; i < parts.length - 1; i++) {
      const p = parts.slice(0, i + 1).join("/");
      mark(ensureNode(nodes2, p, "dir"));
      attach(nodes2, parent, p);
      parent = p;
    }
    mark(ensureNode(nodes2, path, type));
    attach(nodes2, parent, path);
  }
  function applyListing(nodes2, n, entries, truncated) {
    const children = [];
    for (const e of entries) {
      const c = ensureNode(nodes2, e.path, e.type);
      c.linked = false;
      c.found = false;
      children.push(c.path);
    }
    n.children = children;
    n.truncated = truncated;
    n.loaded = true;
    n.error = null;
    for (const p of n.extra) {
      const c = nodes2.get(p);
      if (c && !c.indexed && !children.includes(p)) c.linked = true;
    }
  }
  function ancestors(path) {
    const parts = path.split("/");
    const out = [];
    for (let i = 0; i < parts.length - 1; i++) out.push(parts.slice(0, i + 1).join("/"));
    return out;
  }
  function addIndexed(nodes2, paths) {
    const root = nodes2.get("");
    const listed2 = new Set(root && root.children || []);
    for (const p of paths) {
      addKnown(nodes2, p, "file", true);
      const top = nodes2.get(p.split("/")[0] ?? "");
      if (top && !listed2.has(top.path)) top.found = true;
    }
    return PROBE_DIRS.filter((p) => {
      const n = nodes2.get(p);
      return !!n && n.type === "dir" && !!n.indexed;
    });
  }
  function byTypeName(a, b) {
    if (a.type !== b.type) return a.type === "dir" ? -1 : 1;
    return a.path < b.path ? -1 : a.path > b.path ? 1 : 0;
  }
  function childrenOf(nodes2, node) {
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    if (node.children) {
      for (const p of node.children) {
        seen.add(p);
        const n = nodes2.get(p);
        if (n) out.push(n);
      }
    }
    const extra = [];
    for (const p of node.extra) {
      if (seen.has(p)) continue;
      const n = nodes2.get(p);
      if (n) extra.push(n);
    }
    extra.sort(byTypeName);
    return out.concat(extra);
  }
  function specTwin(nodes2, path) {
    if (!/\.json$/i.test(path) || !SPEC_RE.test(path)) return false;
    const stem = path.replace(/\.json$/i, "");
    return nodes2.has(stem + ".yaml") || nodes2.has(stem + ".yml");
  }
  function listedDoc(nodes2, n) {
    return DOC_RE.test(n.name) || SPEC_RE.test(n.path) && !specTwin(nodes2, n.path);
  }
  function shownInMode(nodes2, n, mode) {
    return n.type === "dir" || mode === "all" || listedDoc(nodes2, n);
  }
  function matches(nodes2, n, view) {
    if (!view.filter) return true;
    if (treeFilterHit(n.name, n.path, view.filter) || underMatchedFolder(n.path, view.filter)) return true;
    if (n.type === "dir") return childrenOf(nodes2, n).some((c) => shownInMode(nodes2, c, view.mode) && matches(nodes2, c, view));
    return false;
  }
  function countDocs(nodes2) {
    let n = 0;
    for (const node of nodes2.values()) if (node.type === "file" && DOC_RE.test(node.name)) n++;
    return n;
  }
  function docDirSet(nodes2) {
    const set = /* @__PURE__ */ new Set();
    for (const n of nodes2.values()) {
      if (n.type !== "file" || !listedDoc(nodes2, n)) continue;
      let p = parentOf(n.path);
      while (p) {
        if (set.has(p)) break;
        set.add(p);
        p = parentOf(p);
      }
    }
    return set;
  }
  function visibleChildren(nodes2, dir, view) {
    return childrenOf(nodes2, dir).filter((n) => shownInMode(nodes2, n, view.mode) && matches(nodes2, n, view));
  }
  function groupsRoot(dir, view) {
    return dir.path === "" && view.mode === "docs" && !view.filter;
  }
  function rootGroups(nodes2, kids2, indexComplete2) {
    const withDocs = docDirSet(nodes2);
    const isDocDir = (n) => withDocs.has(n.path) || !indexComplete2 && PROBE_DIRS.includes(n.name);
    return {
      docDirs: kids2.filter((n) => n.type === "dir" && isDocDir(n)),
      files: kids2.filter((n) => n.type !== "dir"),
      others: kids2.filter((n) => n.type === "dir" && !isDocDir(n))
    };
  }
  function showsMore(dir, view) {
    return dir.truncated && !view.filter && !view.indexComplete;
  }
  function treeFilterHit(name, path, filter) {
    const f = filter.trim().toLowerCase();
    if (!f) return true;
    if (f.includes("/")) return path.toLowerCase().includes(f.replace(/^\/+/, ""));
    return name.toLowerCase().includes(f);
  }
  function underMatchedFolder(path, filter) {
    const f = filter.trim().toLowerCase().replace(/^\/+|\/+$/g, "");
    if (!f) return false;
    const parts = path.toLowerCase().split("/");
    parts.pop();
    if (f.includes("/")) {
      const dirs = parts.join("/");
      return dirs.includes(f);
    }
    return parts.some((p) => p.includes(f));
  }

  // src/js/tree-view.ts
  function skeletonRows(count, depth) {
    const frag = document.createDocumentFragment();
    const widths = [62, 78, 54, 70, 46, 66];
    for (let i = 0; i < count; i++) {
      const bar = h("span", { class: "sk" });
      const li = h("li", { class: "sk-row", "aria-hidden": "true" }, [bar]);
      li.style.setProperty("--depth", String(depth || 0));
      bar.style.width = (widths[i % widths.length] ?? 60) + "%";
      bar.style.height = "10px";
      frag.append(li);
    }
    return frag;
  }
  function extraNote(n) {
    if (!n.linked) return "";
    return n.found ? " — not in Bitbucket’s first 10 entries; found by checking common doc paths" : " — not in the folder listing; found through a link in another doc";
  }
  function dirRow(s, n, depth) {
    const open2 = s.filter ? true : s.open.has(n.path);
    const btn2 = h("button", {
      type: "button",
      class: "row dir" + (n.linked ? " extra" : ""),
      "aria-expanded": String(!!open2),
      "data-path": n.path,
      title: n.path + extraNote(n)
    }, [
      iconEl("chevR", 14, "chev"),
      iconEl("folder", 16),
      h("span", { class: "nm", text: n.name }),
      n.linked ? h("span", { class: "xdot", "aria-hidden": "true" }) : null,
      n.loading ? h("span", { class: "spin", "aria-label": "Loading" }) : null
    ]);
    btn2.style.setProperty("--depth", String(depth));
    btn2.addEventListener("click", () => s.onToggle(n.path));
    const li = h("li", null, [btn2]);
    if (open2) {
      const sub = h("ul", { class: "tree-sub", role: "list" });
      if (n.loading && !n.children) sub.append(skeletonRows(2, depth + 1));
      else if (n.error && !n.children) sub.append(errorRow(s, n, depth + 1));
      else appendRows(s, sub, n, depth + 1);
      if (!sub.children.length && n.loaded) {
        const note2 = h("li", { class: "tree-note", text: s.mode === "docs" ? "No docs here" : "Empty folder" });
        note2.style.setProperty("--depth", String(depth + 1));
        sub.append(note2);
      }
      li.append(sub);
    }
    return li;
  }
  function fileRow(s, n, depth) {
    const dot = n.name.lastIndexOf(".");
    const base = dot > 0 ? n.name.slice(0, dot) : n.name;
    const ext = dot > 0 ? n.name.slice(dot) : "";
    const current4 = s.current === n.path;
    const btn2 = h("button", {
      type: "button",
      class: "row file" + (n.linked ? " extra" : ""),
      "data-path": n.path,
      title: n.path + extraNote(n),
      "aria-current": current4 ? "page" : null
    }, [
      iconEl("file", 16),
      h("span", { class: "nm" }, [base, ext ? h("span", { class: "ext", text: ext }) : null]),
      SPEC_RE.test(n.path) ? h("span", { class: "api-b", title: "Opens as an API reference", text: "API" }) : null,
      n.linked ? h("span", { class: "xdot", "aria-hidden": "true" }) : null
    ]);
    btn2.style.setProperty("--depth", String(depth));
    btn2.addEventListener("click", () => s.onFile(n));
    return h("li", null, [btn2]);
  }
  var moreSeq = 0;
  function truncRow(dir, depth) {
    const url = webUrl(dir.path, true);
    const id = "more-" + ++moreSeq;
    const li = h("li", { class: "more" });
    const btn2 = h("button", {
      type: "button",
      class: "row more-row",
      "aria-expanded": "false",
      "aria-controls": id
    }, [iconEl("ext", 14), h("span", { class: "nm", text: "More in Bitbucket" }), iconEl("info", 14, "ico more-i")]);
    btn2.style.setProperty("--depth", String(depth));
    const copyLabel = h("span", { text: "Copy folder URL" });
    const copy = h("button", { type: "button", class: "btn sm", html: svg("copy", 13) }, [copyLabel]);
    copy.addEventListener("click", async () => {
      const ok = await copyText(url);
      copyLabel.textContent = ok ? "Copied" : "Select the URL to copy";
    });
    const pop = h("div", { class: "more-pop", id, role: "note" }, [
      h("p", { text: "Workbench lists only the first 10 entries of a folder. Common doc folders and docs linked from other docs are still added to the tree." }),
      h("span", { class: "url", text: url }),
      copy
    ]);
    pop.style.setProperty("--depth", String(depth));
    btn2.addEventListener("click", () => {
      const open2 = !li.classList.contains("open");
      li.classList.toggle("open", open2);
      btn2.setAttribute("aria-expanded", String(open2));
    });
    li.append(btn2, pop);
    return li;
  }
  function otherGroup(s, others, depth) {
    const open2 = s.othersOpen;
    const btn2 = h("button", { type: "button", class: "row dir group", "aria-expanded": String(open2) }, [
      iconEl("chevR", 14, "chev"),
      iconEl("folder", 16),
      h("span", { class: "nm", text: "Other folders (" + others.length + ")" })
    ]);
    btn2.style.setProperty("--depth", String(depth));
    btn2.addEventListener("click", () => s.onToggleOthers());
    const li = h("li", null, [btn2]);
    if (open2) {
      const sub = h("ul", { class: "tree-sub", role: "list" });
      for (const n of others) sub.append(dirRow(s, n, depth + 1));
      li.append(sub);
    }
    return li;
  }
  function errorRow(s, n, depth) {
    const retry = h("button", { type: "button", class: "btn sm", text: "Retry" });
    retry.addEventListener("click", () => s.onRetry(n.path));
    const li = h("li", { class: "tree-err", role: "alert" }, [h("span", { text: friendly(n.error) }), retry]);
    li.style.setProperty("--depth", String(depth));
    return li;
  }
  function appendRows(s, ul, dir, depth) {
    const kids2 = visibleChildren(s.nodes, dir, s);
    if (groupsRoot(dir, s)) {
      const g = rootGroups(s.nodes, kids2, s.indexComplete);
      for (const n of g.docDirs) ul.append(dirRow(s, n, depth));
      for (const n of g.files) ul.append(fileRow(s, n, depth));
      if (g.others.length) ul.append(otherGroup(s, g.others, depth));
    } else {
      for (const n of kids2) ul.append(n.type === "dir" ? dirRow(s, n, depth) : fileRow(s, n, depth));
    }
    if (showsMore(dir, s)) ul.append(truncRow(dir, depth));
  }
  function drawTree(ul, s) {
    ul.textContent = "";
    const root = s.nodes.get("");
    if (!root) return false;
    if (root.loading && !root.children && !root.extra.size) {
      ul.append(skeletonRows(7, 0));
      return false;
    }
    if (root.error && !root.children && !root.extra.size) {
      ul.append(errorRow(s, root, 0));
      return false;
    }
    appendRows(s, ul, root, 0);
    if (s.filter && !ul.children.length) {
      const inside2 = h("button", { type: "button", class: "btn sm", text: "Search inside docs" });
      inside2.addEventListener("click", () => s.onSearchInside());
      ul.append(h("li", { class: "tree-note", text: "No loaded file matches “" + s.filter + "”" }), h("li", { class: "tree-act" }, [inside2]));
    }
    return true;
  }

  // src/js/tree.ts
  function ensureNode2(path, type) {
    return ensureNode(writable.nodes, path, type);
  }
  function addKnown2(path, type, indexed) {
    addKnown(writable.nodes, path, type, indexed);
  }
  function applyListing2(n, listing) {
    applyListing(writable.nodes, n, listing.entries, listing.truncated);
  }
  async function probeHidden(key) {
    const root = writable.nodes.get("");
    if (!root || key !== state.repoKey || !root.truncated) return;
    const listed2 = new Set(root.children || []);
    const markFound = (path, type) => {
      const n = ensureNode2(path, type);
      if (!listed2.has(path)) n.found = true;
      attach(writable.nodes, "", path);
      return n;
    };
    const probeDir = async (p) => {
      const listing = await listDir(p, true);
      if (key !== state.repoKey) return;
      const n = markFound(p, "dir");
      if (!n.loaded) applyListing2(n, listing);
      renderTree();
    };
    const probeFile = async (p) => {
      await getFile(p, true);
      if (key !== state.repoKey) return;
      markFound(p, "file");
      renderTree();
    };
    let budget = PROBE_BUDGET;
    const jobs = [];
    for (const [p, type] of PROBE_ORDER) {
      if (listed2.has(p)) continue;
      const known = writable.nodes.get(p);
      if (known && (type === "file" || known.loaded)) {
        markFound(p, type);
        continue;
      }
      if (budget <= 0 || source().status().limitUntil > Date.now()) break;
      budget--;
      jobs.push(track(type === "dir" ? probeDir(p) : probeFile(p)));
    }
    renderTree();
    await Promise.allSettled(jobs);
  }
  async function loadDir(path, low) {
    const n = writable.nodes.get(path);
    if (!n) return;
    if (n.loading && n.promise) return n.promise;
    const key = state.repoKey;
    n.loading = true;
    n.error = null;
    renderTree();
    n.promise = (async () => {
      try {
        const listing = await listDir(path, low);
        if (key !== state.repoKey) return;
        applyListing2(n, listing);
      } catch (caught) {
        const e = wbError(caught);
        if (key !== state.repoKey) return;
        n.error = e;
        if (e.code === "NOT_CONNECTED") renderNotConnected();
      } finally {
        if (key === state.repoKey) {
          n.loading = false;
          renderTree();
        }
      }
    })();
    return n.promise;
  }
  async function crawlDocDirs(key) {
    const root = writable.nodes.get("");
    if (!root || key !== state.repoKey) return;
    const top = new Set((root.children || []).concat([...root.extra]));
    const roots = PROBE_DIRS.filter((p) => top.has(p) && writable.nodes.get(p)?.type === "dir");
    if (!roots.length) return;
    for (const p of roots) writable.open.add(p);
    renderTree();
    let budget = CRAWL_BUDGET;
    let level = roots;
    for (let depth = 0; depth < CRAWL_DEPTH && level.length && budget > 0 && source().status().limitUntil <= Date.now(); depth++) {
      const batch = level.slice(0, budget);
      budget -= batch.filter((p) => !writable.nodes.get(p)?.loaded).length;
      await Promise.allSettled(batch.map((p) => {
        return writable.nodes.get(p)?.loaded ? Promise.resolve() : track(loadDir(p, true));
      }));
      if (key !== state.repoKey) return;
      const next2 = [];
      for (const p of batch) {
        const n = writable.nodes.get(p);
        if (!n) continue;
        for (const c of childrenOf(writable.nodes, n)) if (c.type === "dir") next2.push(c.path);
      }
      level = next2;
    }
    renderTree();
  }
  function toggleDir(path) {
    if (writable.open.has(path)) writable.open.delete(path);
    else {
      writable.open.add(path);
      const n = writable.nodes.get(path);
      if (n && !n.loaded && !n.loading && !(n.indexed && indexComplete())) void loadDir(path);
    }
    renderTree();
  }
  function loadOpenDirs() {
    for (const p of writable.open) {
      const n = writable.nodes.get(p);
      if (n && n.type === "dir" && !n.loaded && !n.loading && !n.error) void loadDir(p, true);
    }
  }
  function revealPath(path) {
    for (const p of ancestors(path)) {
      writable.open.add(p);
      const n = writable.nodes.get(p);
      if (n && !n.loaded && !n.loading && !n.error) void loadDir(p, true);
    }
  }
  function revealFolder(path) {
    if (!state.repo) return;
    if (path) {
      addKnown2(path, "dir");
      revealPath(path + "/x");
    }
    if (isDesktop()) {
      if (state.prefs.sideCollapsed) setSideCollapsed(false, false);
    } else openDrawer();
    renderTree();
    const row = els.tree.querySelector('[data-path="' + cssEscape(path) + '"]');
    if (row) {
      row.scrollIntoView({ block: "nearest", behavior: reducedMotion ? "auto" : "smooth" });
      row.focus({ preventScroll: true });
    } else if (!path) {
      els.side.scrollTop = 0;
    }
  }
  function otherKey() {
    return state.repoKey.split("#")[0] ?? "";
  }
  function renderTree() {
    const drawn = drawTree(els.tree, {
      nodes: state.nodes,
      open: state.open,
      othersOpen: !!state.otherOpen.get(otherKey()),
      current: state.current,
      mode: state.mode,
      filter: state.filter,
      indexComplete: indexComplete(),
      onToggle: toggleDir,
      onFile: (n) => {
        if (opensInApp(n.path)) void openDoc(n.path);
        else void copyLink(webUrl(n.path));
      },
      onRetry: (path) => void loadDir(path),
      onToggleOthers: () => {
        writable.otherOpen.set(otherKey(), !state.otherOpen.get(otherKey()));
        renderTree();
      },
      onSearchInside: () => searchFor(els.filter.value.trim())
    });
    if (!state.nodes.has("")) els.docCount.textContent = "";
    else if (drawn) {
      const n = countDocs(state.nodes);
      els.docCount.textContent = n + (n === 1 ? " doc" : " docs");
    }
  }
  function resetTree() {
    writable.nodes = /* @__PURE__ */ new Map();
    writable.open = /* @__PURE__ */ new Set();
    writable.filter = "";
  }
  function setFilter(text3) {
    writable.filter = text3;
  }
  function setMode(mode, save = true) {
    writable.mode = mode;
    for (const b of els.side.querySelectorAll(".seg button")) b.setAttribute("aria-pressed", String(b.getAttribute("data-mode") === mode));
    if (save) setPref("mode", mode);
  }
  function showIndexed(paths) {
    for (const p of addIndexed(writable.nodes, paths)) writable.open.add(p);
    if (state.mode === "all") loadOpenDirs();
    renderTree();
  }

  // src/js/repos.ts
  async function loadRepos() {
    writable.reposLoading = true;
    writable.reposError = null;
    if (!els.picker.hidden) renderPicker();
    try {
      writable.repos = await source().repos();
      writable.reposLoading = false;
      if (!els.picker.hidden) renderPicker();
      const last = state.prefs.lastRepo && state.repos.find((r) => r.slug === state.prefs.lastRepo);
      if (!state.repo) {
        const lastRef = last ? state.prefs.lastRef[last.slug] : void 0;
        if (last) openRepo(last.slug, lastRef ? { ref: lastRef } : {});
        else {
          renderWelcome();
          openPicker();
        }
      }
    } catch (caught) {
      const e = wbError(caught);
      writable.reposLoading = false;
      writable.reposError = e;
      if (!els.picker.hidden) renderPicker();
      if (e.code === "NOT_CONNECTED") renderNotConnected();
      else renderDocError(e, "repositories", () => loadRepos());
    }
  }
  async function start() {
    const h2 = host();
    if (!h2) {
      renderDocError(wbError({ code: "NO_SDK", message: "" }), "the Workbench SDK", () => start());
      return;
    }
    renderDocLoading();
    els.tree.textContent = "";
    els.tree.append(skeletonRows(7, 0));
    h2.me().then((me) => {
      const email = me && typeof me.email === "string" ? me.email : "";
      els.avatar.textContent = email ? email.charAt(0).toUpperCase() : "";
      els.avatar.title = email;
    }).catch(() => {
    });
    await loadPrefs();
    setMode(state.prefs.mode, false);
    applyTheme();
    applyWidth();
    applySize();
    applySide();
    leaveRepo();
    await loadRepos();
  }

  // src/js/history-model.ts
  var HASH_RE = /^[0-9a-f]{7,64}$/i;
  function readsOf(v) {
    const out = {};
    if (isRecord(v)) {
      for (const [k, x] of Object.entries(v)) if (typeof x === "string" && HASH_RE.test(x)) out[k] = x;
    }
    return out;
  }
  function rememberRead(map, key, hash, max) {
    if (map[key] === hash) return false;
    delete map[key];
    map[key] = hash;
    const keys = Object.keys(map);
    for (const old of keys.slice(0, Math.max(0, keys.length - max))) delete map[old];
    return true;
  }

  // src/js/patch.ts
  var B85 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!#$%&()*+-;<=>?@^_`{|}~";
  var B85_MAP = new Map(Array.from(B85).map((c, i) => [c, i]));

  // src/js/source-lines.ts
  var NESTED = /* @__PURE__ */ new Set(["list_item", "blockquote"]);
  function firstLine(raw) {
    for (const l of raw.split("\n")) {
      const t = l.trim();
      if (t) return t;
    }
    return "";
  }
  function linesBetween(text3, from, to) {
    let n = 0;
    for (let i = text3.indexOf("\n", from); i !== -1 && i < to; i = text3.indexOf("\n", i + 1)) n++;
    return n;
  }
  function annotateLines(tokens2, src, base) {
    let cursor = 0;
    let counted = 0;
    let lines2 = 0;
    for (const t of tokens2) {
      const needle = firstLine(t.raw ?? "");
      if (!needle) continue;
      const at = src.indexOf(needle, cursor);
      if (at < 0) continue;
      lines2 += linesBetween(src, counted, at);
      counted = at;
      const line = base + lines2;
      t.line = line;
      const rest = src.slice(src.lastIndexOf("\n", at) + 1);
      if (t.items) annotateLines(t.items, rest, line);
      if (t.tokens && NESTED.has(t.type ?? "")) annotateLines(t.tokens, rest, line);
      cursor = at + needle.length;
    }
  }
  function withLine(html, line) {
    if (!line) return html;
    return html.replace(/^(\s*<[A-Za-z][A-Za-z0-9-]*)/, '$1 data-line="' + line + '"');
  }
  function tableWithLines(html, line) {
    if (!line) return html;
    let row = 0;
    return withLine(html, line).replace(/<tr>/g, () => {
      const n = row === 0 ? line : line + row + 1;
      row++;
      return '<tr data-line="' + n + '">';
    });
  }
  function looseText(s) {
    return s.toLowerCase().replace(/[*_`~[\]()>#|\\]/g, "").replace(/\s+/g, " ").trim();
  }
  function refineLine(lines2, start2, quote) {
    const words2 = looseText(quote).split(" ").slice(0, 4).join(" ");
    if (!words2) return start2;
    for (let n = start2; n <= lines2.length && n < start2 + 200; n++) {
      const text3 = lines2[n - 1] ?? "";
      if (n > start2 && !text3.trim()) break;
      if (looseText(text3).includes(words2)) return n;
    }
    return start2;
  }
  var QUOTE_MAX = 160;
  function quoteOf(selection) {
    const one = selection.replace(/\s+/g, " ").trim();
    return one.length > QUOTE_MAX ? one.slice(0, QUOTE_MAX - 1).trimEnd() + "…" : one;
  }
  function composeComment(quote, body, fallback) {
    const head2 = fallback ? "On `" + fallback.path + "` line " + fallback.line + ":\n" : "";
    return head2 + (quote ? "> " + quote + "\n\n" : "") + body.trim();
  }
  function parseComment(text3) {
    let rest = text3.replace(/[\u200b\u200c]/g, "").replace(/\r\n?/g, "\n").trim();
    const out = { quote: "", body: "" };
    const on = /^On `([^`\n]+)` line (\d+):\n/.exec(rest);
    if (on) {
      out.path = on[1] ?? "";
      out.line = Number(on[2]);
      rest = rest.slice(on[0].length);
    }
    const q2 = /^> ([^\n]+)\n\n?/.exec(rest);
    if (q2) {
      out.quote = (q2[1] ?? "").trim();
      rest = rest.slice(q2[0].length);
    }
    out.body = rest.trim();
    return out;
  }
  function quoteMatches(blockText, quote) {
    const q2 = looseText(quote.replace(/…$/, ""));
    return !!q2 && looseText(blockText).includes(q2);
  }

  // src/js/review-model.ts
  function commentOf(v) {
    if (!isRecord(v) || typeof v.id !== "number") return null;
    const text3 = stringAt(v, "text") ?? "";
    const parsed = parseComment(text3);
    const inline = isRecord(v.inline) ? v.inline : null;
    const line = inline && typeof inline.line === "number" ? inline.line : parsed.line ?? 0;
    return {
      id: v.id,
      author: stringAt(v, "author") ?? "Someone",
      created: stringAt(v, "created_on") ?? "",
      text: text3,
      path: (inline ? stringAt(inline, "path") : void 0) ?? parsed.path ?? "",
      line,
      quote: parsed.quote,
      body: parsed.body
    };
  }
  function oldestFirst(list2) {
    return [...list2].sort((a, b) => a.created.localeCompare(b.created));
  }
  function groupComments(comments, path, anchorOf) {
    const out = { groups: /* @__PURE__ */ new Map(), lost: [], general: [] };
    for (const c of comments) {
      if (!c.path) {
        out.general.push(c);
        continue;
      }
      if (c.path !== path) continue;
      const anchor = anchorOf(c);
      if (anchor === null) {
        out.lost.push(c);
        continue;
      }
      out.groups.set(anchor, [...out.groups.get(anchor) ?? [], c]);
    }
    return out;
  }
  function commentsOn(comments, path) {
    return comments.filter((c) => c.path === path).length;
  }
  function approvals(pr) {
    if (!pr.reviewers.length) return "No reviewers";
    return pr.reviewers.filter((x) => x.approved).length + " of " + pr.reviewers.length + " approved";
  }
  function plainMarkdown(text3) {
    return text3.split("\n").filter((line) => !/^\s*(```|~~~)/.test(line) && !/^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(line) && !/^\s*([-*_])(\s*\1){2,}\s*$/.test(line)).map((line) => {
      let s = line.replace(/^\s*#{1,6}\s+/, "").replace(/^\s*(>\s?)+/, "").replace(/^\s*[-*+]\s+(\[[ xX]\]\s+)?/, "");
      if (/^\s*\|.*\|\s*$/.test(s)) s = s.trim().slice(1, -1).split("|").map((c) => c.trim()).filter(Boolean).join(" · ");
      return s;
    }).join("\n").replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/(\*\*|__)(.+?)\1/g, "$2").replace(/`([^`]+)`/g, "$1");
  }
  function excerpt(text3, max) {
    const one = text3.replace(/\s+/g, " ").trim();
    return one.length > max ? one.slice(0, max - 1).trimEnd() + "…" : one;
  }

  // src/js/search-core.ts
  var MIN_QUERY = 2;
  function fold(ch) {
    const lower = ch.toLowerCase();
    return lower.length === 1 ? lower : ch;
  }
  function normalizeQuery(q2) {
    const t = q2.trim();
    let out = "";
    for (let i = 0; i < t.length; i++) {
      const ch = t.charAt(i);
      if (!/\s/.test(ch)) out += fold(ch);
      else if (!out.endsWith(" ")) out += " ";
    }
    return out;
  }
  function docTitle(path, text3) {
    const fm = /^\uFEFF?---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(text3);
    const fromMeta = fm ? /^title\s*:\s*(.+)$/m.exec(fm[1] ?? "") : null;
    if (fromMeta) return (fromMeta[1] ?? "").trim().replace(/^["']|["']$/g, "");
    const body = fm ? text3.slice(fm[0].length) : text3;
    const h1 = /^#\s+(.+?)\s*#*\s*$/m.exec(body.replace(/^```[\s\S]*?^```/gm, ""));
    if (h1) return (h1[1] ?? "").replace(/[*_`]/g, "").trim();
    return path.slice(path.lastIndexOf("/") + 1);
  }
  function prepareDoc(path, text3) {
    const map = new Uint32Array(text3.length);
    const lineStarts = [0];
    let norm = "";
    let n = 0;
    let i = 0;
    while (i < text3.length) {
      const ch = text3.charAt(i);
      if (!/\s/.test(ch)) {
        norm += fold(ch);
        map[n++] = i++;
        continue;
      }
      const from = i;
      let breaks = 0;
      for (; i < text3.length && /\s/.test(text3.charAt(i)); i++) {
        if (text3.charAt(i) === "\n") {
          breaks++;
          lineStarts.push(i + 1);
        }
      }
      if (!n || i >= text3.length) continue;
      norm += breaks > 1 ? "\n" : " ";
      map[n++] = from;
    }
    return { path, text: text3, title: docTitle(path, text3), norm, map: map.subarray(0, n), lineStarts };
  }
  function lineAt(doc, offset) {
    let lo = 0;
    let hi = doc.lineStarts.length - 1;
    while (lo < hi) {
      const mid = lo + hi + 1 >> 1;
      if ((doc.lineStarts[mid] ?? 0) <= offset) lo = mid;
      else hi = mid - 1;
    }
    return lo + 1;
  }
  function squash(s) {
    return s.replace(/\s+/g, " ");
  }
  function hitAt(doc, at, length) {
    const start2 = doc.map[at] ?? 0;
    const end = (doc.map[at + length - 1] ?? start2) + 1;
    const line = lineAt(doc, start2);
    const lineStart = doc.lineStarts[line - 1] ?? 0;
    const endLine = lineAt(doc, end - 1);
    const nextStart = doc.lineStarts[endLine];
    const lineEnd = nextStart === void 0 ? doc.text.length : nextStart - 1;
    const from = Math.max(lineStart, start2 - 70);
    const to = Math.min(lineEnd, end + 100);
    return {
      line,
      before: (from > lineStart ? "…" : "") + squash(doc.text.slice(from, start2)).replace(/^\s+/, ""),
      match: squash(doc.text.slice(start2, end)),
      after: squash(doc.text.slice(end, to)).replace(/\s+$/, "") + (to < lineEnd ? "…" : "")
    };
  }
  function positions(norm, needle, cap) {
    const out = [];
    let at = norm.indexOf(needle);
    while (at >= 0 && out.length < cap) {
      out.push(at);
      at = norm.indexOf(needle, at + needle.length);
    }
    return out;
  }
  function countOf(norm, needle) {
    let n = 0;
    let at = norm.indexOf(needle);
    while (at >= 0) {
      n++;
      at = norm.indexOf(needle, at + needle.length);
    }
    return n;
  }
  function score(doc, q2, hits, count) {
    const name = doc.path.slice(doc.path.lastIndexOf("/") + 1).toLowerCase();
    let s = Math.min(count, 20);
    if (normalizeQuery(doc.title).includes(q2)) s += 100;
    if (hits.some((h2) => /^\s*#{1,6}\s/.test(h2.before + h2.match))) s += 40;
    if (name.includes(q2)) s += 30;
    if (/^(changelog|history|releases?)\b/.test(name)) s -= 200;
    return s;
  }
  function searchDocs(docs, rawQuery, perDoc = 3) {
    const q2 = normalizeQuery(rawQuery);
    const out = { query: q2, tooShort: q2.length < MIN_QUERY, matches: 0, exact: [], words: [] };
    if (out.tooShort) return out;
    const words2 = Array.from(new Set(q2.split(" ").filter(Boolean)));
    const ranked = [];
    const loose = [];
    for (const doc of docs) {
      const count = countOf(doc.norm, q2);
      if (count) {
        const hits2 = positions(doc.norm, q2, perDoc).map((at) => hitAt(doc, at, q2.length));
        out.matches += count;
        ranked.push({ d: { path: doc.path, title: doc.title, count, exact: true, hits: hits2 }, s: score(doc, q2, hits2, count) });
        continue;
      }
      if (words2.length < 2 || !words2.every((w) => doc.norm.includes(w))) continue;
      const hits = words2.slice(0, perDoc).map((w) => hitAt(doc, doc.norm.indexOf(w), w.length)).sort((a, b) => a.line - b.line);
      loose.push({ d: { path: doc.path, title: doc.title, count: words2.length, exact: false, hits }, s: score(doc, q2, hits, 0) });
    }
    const order = (a, b) => b.s - a.s || (a.d.path < b.d.path ? -1 : 1);
    out.exact = ranked.sort(order).map((r) => r.d);
    out.words = loose.sort(order).map((r) => r.d);
    return out;
  }
  function moreLine(total, shown2, noun) {
    const more = total - shown2;
    if (more <= 0) return null;
    return "and " + more + " more " + (more === 1 ? noun : noun + "s") + ". Keep typing to narrow it down.";
  }

  // src/js/bitbucket.ts
  function decode(s) {
    try {
      return decodeURIComponent(s);
    } catch {
      return s;
    }
  }
  function parseBitbucketUrl(href) {
    const m = /^(?:https?:)?\/\/(?:www\.)?bitbucket\.org\/([^/?#]+)\/([^/?#]+)\/(src|raw)\/([^/?#]+)\/?([^?#]*)(\?[^#]*)?(?:#(.*))?$/i.exec(href.trim());
    if (!m) return null;
    const query2 = new URLSearchParams(m[6] ?? "");
    const at = query2.get("at");
    return {
      workspace: decode(m[1] ?? ""),
      slug: decode(m[2] ?? ""),
      kind: (m[3] ?? "").toLowerCase() === "raw" ? "raw" : "src",
      ref: at ? decode(at) : decode(m[4] ?? ""),
      path: (m[5] ?? "").split("/").filter(Boolean).map(decode).join("/") + ((m[5] ?? "").endsWith("/") ? "/" : ""),
      hash: decode(m[7] ?? "")
    };
  }

  // src/js/branches.ts
  function placeBranchMenu() {
    const r = els.branchChip.getBoundingClientRect();
    const m = els.branchMenu;
    const w = Math.min(360, window.innerWidth - 16);
    m.style.width = w + "px";
    m.style.left = Math.max(8, Math.min(r.left, window.innerWidth - w - 8)) + "px";
    m.style.top = r.bottom + 6 + "px";
  }
  function branchItem(name, sub, current4, onPick) {
    const b = h("button", { type: "button", class: "menu-item" + (current4 ? " current" : ""), role: "menuitemradio", "aria-checked": String(!!current4) }, [
      h("span", { class: "mi-ico", "aria-hidden": "true", html: svg(current4 ? "check" : "branch", 14) }),
      h("span", { class: "mi-text" }, [h("span", { class: "mi-name mono", text: name }), sub ? h("span", { class: "mi-sub", text: sub }) : null])
    ]);
    b.addEventListener("click", onPick);
    return b;
  }
  function renderBranchMenu() {
    const list2 = els.branchList;
    list2.textContent = "";
    if (!state.repo) return;
    const main = state.repo.mainbranch || "master";
    list2.append(h("div", { class: "menu-group", text: "Main branch" }));
    list2.append(branchItem(main, null, state.ref === main, () => switchRef(main)));
    const cached = state.prs.get(state.repo.slug);
    if (cached === "hidden") return;
    list2.append(h("div", { class: "menu-group", text: "Open pull requests" }));
    if (!cached || cached === "loading") {
      list2.append(h("div", { class: "menu-note" }, [h("span", { class: "st-spin", "aria-hidden": "true" }), h("span", { text: "Loading pull requests…" })]));
      return;
    }
    if (cached.error) {
      list2.append(h("div", { class: "menu-note", text: "Couldn’t load pull requests." }));
      return;
    }
    const seen = /* @__PURE__ */ new Set([main]);
    let shown2 = 0;
    for (const pr of cached.prs) {
      if (!pr || !pr.source || seen.has(pr.source)) continue;
      seen.add(pr.source);
      shown2++;
      list2.append(branchItem(pr.source, "#" + pr.id + " " + (pr.title || ""), state.ref === pr.source, () => switchRef(pr.source)));
    }
    if (!shown2) list2.append(h("div", { class: "menu-note", text: "No open pull requests." }));
  }
  var prLoads = /* @__PURE__ */ new Map();
  function loadPrs() {
    const slug = state.repo && state.repo.slug;
    if (!slug) return Promise.resolve();
    const running = prLoads.get(slug);
    if (running) return running;
    const have = state.prs.get(slug);
    if (have === "hidden" || typeof have === "object" && !have.error) return Promise.resolve();
    writable.prs.set(slug, "loading");
    const load = (async () => {
      try {
        const prs2 = source().prs;
        if (!prs2) throw wbError({ code: "PRS_UNSUPPORTED", message: "This source has no pull requests." });
        writable.prs.set(slug, { prs: await prs2.list(slug) });
      } catch (caught) {
        const e = wbError(caught);
        writable.prs.set(slug, e.code === "TOOL_NOT_DECLARED" || e.code === "TOOL_UNAVAILABLE" || e.code === "PRS_UNSUPPORTED" ? "hidden" : { error: e, prs: [] });
      }
      prLoads.delete(slug);
      if (!els.branchMenu.hidden && state.repo && state.repo.slug === slug) renderBranchMenu();
    })();
    prLoads.set(slug, load);
    return load;
  }
  function openBranchMenu() {
    if (!state.repo) return;
    closeOverlays("search");
    els.branchErr.textContent = "";
    els.branchInput.value = "";
    els.branchMenu.hidden = false;
    els.branchChip.setAttribute("aria-expanded", "true");
    placeBranchMenu();
    renderBranchMenu();
    void loadPrs();
    const first = els.branchList.querySelector(".menu-item.current") || els.branchList.querySelector(".menu-item");
    if (first) first.focus();
  }
  function closeBranchMenu(refocus) {
    if (!els.branchMenu || els.branchMenu.hidden) return;
    els.branchMenu.hidden = true;
    els.branchChip.setAttribute("aria-expanded", "false");
    if (refocus) els.branchChip.focus();
  }
  function switchRef(ref) {
    closeBranchMenu();
    if (!state.repo || ref === state.ref) return;
    recordNav();
    openRepo(state.repo.slug, { ref });
  }
  async function applyOtherRef() {
    const ref = els.branchInput.value.trim();
    if (!ref || !state.repo) return;
    els.branchErr.textContent = "Checking…";
    try {
      const rev = await source().resolveRev(state.repo.slug, ref);
      await source().list(state.repo.slug, rev, "");
      els.branchErr.textContent = "";
      switchRef(ref);
    } catch (caught) {
      const e = wbError(caught);
      els.branchErr.textContent = e.code === "NOT_FOUND" || e.code === "NOT_A_FOLDER" ? "Branch not found" : friendly(e);
    }
  }
  function onBranchMenuKey(e) {
    if (els.branchMenu.hidden) return false;
    if (e.key === "Escape") {
      e.preventDefault();
      closeBranchMenu(true);
      return true;
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (isTyping(e.target)) return false;
      const items = Array.from(els.branchList.querySelectorAll(".menu-item")).concat([els.branchInput]);
      const i = items.indexOf(document.activeElement);
      const next2 = items[(i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length];
      e.preventDefault();
      if (next2) next2.focus();
      return true;
    }
    return false;
  }

  // src/js/diagram-viewer.ts
  var viewer = { enh: null, s: 1, x: 0, y: 0, w: 0, h: 0, opener: null, pointers: /* @__PURE__ */ new Map(), pinch: null, drag: null, owner: null, onClose: null };
  function stageRect() {
    return els.viewerStage.getBoundingClientRect();
  }
  function applyViewer() {
    els.viewerInner.style.transform = "translate(" + viewer.x + "px," + viewer.y + "px) scale(" + viewer.s + ")";
    els.viewerScale.textContent = Math.round(viewer.s * 100) + "%";
  }
  function centerViewer() {
    const r = stageRect();
    viewer.x = (r.width - viewer.w * viewer.s) / 2;
    viewer.y = Math.max(16, (r.height - viewer.h * viewer.s) / 2);
    applyViewer();
  }
  function fitViewer() {
    const r = stageRect();
    viewer.s = clamp(Math.min((r.width - 48) / viewer.w, (r.height - 48) / viewer.h), 0.05, 8);
    centerViewer();
  }
  function actualViewer() {
    viewer.s = 1;
    centerViewer();
  }
  function zoomAt(factor, cx, cy) {
    const s2 = clamp(viewer.s * factor, 0.05, 8);
    const k = s2 / viewer.s;
    viewer.x = cx - (cx - viewer.x) * k;
    viewer.y = cy - (cy - viewer.y) * k;
    viewer.s = s2;
    applyViewer();
  }
  function zoomCenter(factor) {
    const r = stageRect();
    zoomAt(factor, r.width / 2, r.height / 2);
  }
  function place(srcSvg) {
    const box2 = srcSvg.getBoundingClientRect();
    const vb = srcSvg.viewBox && srcSvg.viewBox.baseVal;
    viewer.w = vb && vb.width ? vb.width : box2.width || 800;
    viewer.h = vb && vb.height ? vb.height : box2.height || 600;
    const clone = srcSvg.cloneNode(true);
    clone.removeAttribute("style");
    clone.setAttribute("width", String(viewer.w));
    clone.setAttribute("height", String(viewer.h));
    clone.style.maxWidth = "none";
    els.viewerInner.textContent = "";
    els.viewerInner.append(clone);
    return clone;
  }
  function extras(enhance2, clone, extra) {
    viewer.enh?.destroy();
    viewer.enh = enhance2 ? enhance2(clone) : null;
    els.viewerExtra.textContent = "";
    if (extra) els.viewerExtra.append(extra);
    if (viewer.enh?.controls) els.viewerExtra.append(viewer.enh.controls);
  }
  function showViewer(srcSvg, title, mode, opener2, enhance2, extra, owner, onClose) {
    closeOverlays("branchMenu");
    viewer.opener = opener2 || document.activeElement;
    const clone = place(srcSvg);
    els.viewerTitle.textContent = title || "Diagram";
    els.viewer.hidden = false;
    viewer.owner = owner ?? null;
    viewer.onClose = onClose ?? null;
    extras(enhance2, clone, extra);
    requestAnimationFrame(() => {
      if (mode === "fit") fitViewer();
      else actualViewer();
    });
    $("vClose").focus();
    return clone;
  }
  function viewerOwner() {
    return els.viewer.hidden ? null : viewer.owner;
  }
  function swapViewer(srcSvg, enhance2, extra) {
    const clone = place(srcSvg);
    extras(enhance2, clone, extra);
    centerViewer();
    return clone;
  }
  function closeViewer() {
    if (els.viewer.hidden) return;
    els.viewer.hidden = true;
    viewer.owner = null;
    const after = viewer.onClose;
    viewer.onClose = null;
    const was = viewer.enh;
    viewer.enh = null;
    was?.destroy();
    els.viewerExtra.textContent = "";
    els.viewerInner.textContent = "";
    viewer.pointers.clear();
    viewer.drag = null;
    viewer.pinch = null;
    const o = viewer.opener;
    if (o instanceof HTMLElement && document.contains(o)) o.focus();
    was?.closed?.();
    after?.();
  }
  var DRAG_START = 4;
  var PAN = { ArrowLeft: [40, 0], ArrowRight: [-40, 0], ArrowUp: [0, 40], ArrowDown: [0, -40] };
  function onViewerKey(e) {
    if (els.viewer.hidden) return false;
    if (e.key === "Escape") {
      e.preventDefault();
      if (!viewer.enh?.reset()) closeViewer();
      return true;
    }
    if (e.key === "Tab") {
      trapFocus(els.viewer, e);
      return true;
    }
    if (e.key === "+" || e.key === "=") {
      e.preventDefault();
      zoomCenter(1.25);
      return true;
    }
    if (e.key === "-" || e.key === "_") {
      e.preventDefault();
      zoomCenter(0.8);
      return true;
    }
    if (e.key === "0") {
      e.preventDefault();
      fitViewer();
      return true;
    }
    if (e.key === "1") {
      e.preventDefault();
      actualViewer();
      return true;
    }
    const pan = PAN[e.key];
    if (pan) {
      e.preventDefault();
      viewer.x += pan[0];
      viewer.y += pan[1];
      applyViewer();
      return true;
    }
    return true;
  }
  function bindViewer() {
    const stage = els.viewerStage;
    $("vZoomIn").innerHTML = svg("zoomIn", 16);
    $("vZoomOut").innerHTML = svg("zoomOut", 16);
    $("vClose").innerHTML = svg("x", 16);
    $("vZoomIn").addEventListener("click", () => zoomCenter(1.25));
    $("vZoomOut").addEventListener("click", () => zoomCenter(0.8));
    $("vFit").addEventListener("click", fitViewer);
    $("v100").addEventListener("click", actualViewer);
    $("vClose").addEventListener("click", closeViewer);
    stage.addEventListener("wheel", (e) => {
      e.preventDefault();
      const r = stageRect();
      zoomAt(Math.exp(-e.deltaY * 15e-4), e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });
    const hold = (id) => {
      try {
        stage.setPointerCapture(id);
      } catch {
        return;
      }
      stage.classList.add("grabbing");
    };
    stage.addEventListener("pointerdown", (e) => {
      viewer.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const [a, b] = Array.from(viewer.pointers.values());
      if (a && b && viewer.pointers.size === 2) {
        viewer.pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1 };
        viewer.drag = null;
        for (const id of viewer.pointers.keys()) hold(id);
      } else {
        viewer.drag = { x: e.clientX, y: e.clientY, ox: viewer.x, oy: viewer.y, held: false };
      }
    });
    stage.addEventListener("pointermove", (e) => {
      if (!viewer.pointers.has(e.pointerId)) return;
      viewer.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const [a, b] = Array.from(viewer.pointers.values());
      if (a && b && viewer.pinch) {
        const d = Math.hypot(a.x - b.x, a.y - b.y) || 1;
        const r = stageRect();
        zoomAt(d / viewer.pinch.d, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
        viewer.pinch.d = d;
      } else if (viewer.drag) {
        if (!viewer.drag.held) {
          if (Math.hypot(e.clientX - viewer.drag.x, e.clientY - viewer.drag.y) < DRAG_START) return;
          viewer.drag.held = true;
          hold(e.pointerId);
        }
        viewer.x = viewer.drag.ox + (e.clientX - viewer.drag.x);
        viewer.y = viewer.drag.oy + (e.clientY - viewer.drag.y);
        applyViewer();
      }
    });
    const end = (e) => {
      viewer.pointers.delete(e.pointerId);
      if (viewer.pointers.size < 2) viewer.pinch = null;
      if (!viewer.pointers.size) {
        viewer.drag = null;
        stage.classList.remove("grabbing");
      } else {
        const p = Array.from(viewer.pointers.values())[0];
        if (p && viewer.pointers.size === 1) viewer.drag = { x: p.x, y: p.y, ox: viewer.x, oy: viewer.y, held: true };
      }
    };
    stage.addEventListener("pointerup", end);
    stage.addEventListener("pointercancel", end);
    stage.addEventListener("pointerleave", end);
    stage.addEventListener("dblclick", fitViewer);
    window.addEventListener("resize", () => {
      if (!els.viewer.hidden) applyViewer();
    });
  }

  // src/js/diagram-repair.ts
  var MERMAID_TYPES = /^(sequenceDiagram|graph|flowchart|classDiagram(-v2)?|stateDiagram(-v2)?|erDiagram|journey|gantt|pie|quadrantChart|requirementDiagram|gitGraph|C4Context|C4Container|C4Component|C4Dynamic|C4Deployment|mindmap|timeline|zenuml|sankey(-beta)?|xychart(-beta)?|block(-beta)?|packet(-beta)?|kanban|architecture(-beta)?|radar(-beta)?|treemap(-beta)?)(\s|$|;)/;
  var MERMAID_BARE = /^(sequenceDiagram|classDiagram(-v2)?|stateDiagram(-v2)?|erDiagram|gantt|gitGraph|journey|mindmap|timeline)\s*$|^(graph|flowchart)\s+(TD|TB|BT|RL|LR)\s*;?\s*$/;
  var ARROW = "(?:<<-->>|<<->>|-->>|->>|--x|-x|--\\)|-\\)|-->|->)";
  var MESSAGE_RE = new RegExp("^(\\s*[^:%\\n]*?" + ARROW + "[^:\\n]*?:)(.*)$");
  var NOTE_RE = /^(\s*note\s+(?:over|left of|right of)\s+[^:\n]+:)(.*)$/i;
  var LABEL_RE = /(^|[\s;&>|-])([A-Za-z0-9_][\w-]*)\[(?![["(/\\])([^\]\n"]*?[(){}<>;#|:][^\]\n"]*?)\](?!\])/g;
  var SEMI_RE = /(#\w+)?;(?=\s*\S)/g;
  var SEQ_LABEL_RE = /^(\s*(?:alt|else|opt|loop|par|and|critical|option|break|participant|actor|title)\b)(.*)$/i;
  var SEQ_LINK_RE = /^\s*(?:links?|properties|details)\b/i;
  var HASH_RE2 = /#(?!\w+;)/g;
  var CONTROL_RE = /#(0*(?:[0-2]?\d|3[01]));/g;
  var TAG_RE = /<(?=[A-Za-z!?/])/g;
  var HTML_TAG_RE = /^<\/?(?:br|b|i|u|s|em|strong|small|big|sub|sup|code|tt|kbd|samp|var|span|div|p|font|center|hr|img|a|ul|ol|li|dl|dt|dd|h[1-6]|pre|mark|del|ins|strike|abbr|q|cite|blockquote|label|table|thead|tbody|tfoot|caption|tr|td|th|wbr|nobr)(?:[\s/][^<>]*)?>/i;
  var STATE_ARROW_RE = /^(\s*.*?-->[^:\n]*:)(.*)$/;
  var EDGE_LABEL_RE = /((?:-{2,}|={2,}|-\.+-)[>ox]?)\|([^|"\n]*[(){}[\]][^|"\n]*)\|/g;
  var ER_LABEL_RE = /^(\s*[\w"-]+\s+\S*(?:--|\.\.)\S*\s+[\w"-]+\s*:\s*)(.+?)\s*$/;
  var SLASH_LABEL_RE = /(^|[\s;&>|-])([A-Za-z0-9_][\w-]*)\[([/\\][^\]\n"]*[^\]\n"/\\])\](?!\])/g;
  var END_RE = /(^|[\s>&-])end(?=\s*($|[[({>;&-]|\s-))/g;
  function headerLine(src) {
    const body = src.replace(/^\uFEFF/, "").replace(/^\s*---\r?\n[\s\S]*?\r?\n---\s*(\r?\n|$)/, "");
    for (const line of body.split(/\r?\n/)) {
      const t = line.trim();
      if (!t || t.startsWith("%%")) continue;
      return t;
    }
    return "";
  }
  var TYPE_NAMES = {
    mindmap: "Mindmap",
    architecture: "Architecture",
    zenuml: "ZenUML",
    kanban: "Kanban",
    packet: "Packet",
    radar: "Radar",
    treemap: "Treemap",
    sankey: "Sankey",
    xychart: "XY chart",
    block: "Block",
    requirementdiagram: "Requirement"
  };
  function unsupportedMermaid(src, error) {
    if (!/no diagram type detected|unknowndiagramerror|diagram type .* not (found|supported)/i.test(error)) return null;
    const word = (headerLine(src).split(/[\s:;{]/)[0] ?? "").replace(/-beta$/i, "");
    if (!word) return null;
    const name = TYPE_NAMES[word.toLowerCase()] ?? word;
    return name + " diagrams aren't included in this viewer's Mermaid build, so the source is shown instead. Bitbucket shows it as code too.";
  }
  var STRIP_RATIO = 4;
  function readableWidth(naturalWidth, naturalHeight, available, minScale) {
    if (!(naturalWidth > 0) || !(naturalHeight > 0) || !(available > 0)) return null;
    if (naturalWidth / naturalHeight < STRIP_RATIO) return null;
    return naturalWidth * minScale > available ? Math.round(naturalWidth * minScale) : null;
  }
  function looksMermaid(src) {
    return MERMAID_TYPES.test(headerLine(src));
  }
  var C4_HEADER = /^C4(Context|Container|Component|Dynamic|Deployment)\b/;
  var C4_INCLUDE = /^\s*!include(url)?\s+\S*C4[_/-]?(Context|Container|Component|Dynamic|Deployment|Sequence)?/im;
  function isC4Macro(text3) {
    if (C4_INCLUDE.test(text3)) return true;
    return /^\s*(Person|System|Container|Component)(Db|Queue)?(_Ext)?\s*\(/m.test(text3) && /^\s*(Bi)?Rel(_\w+)?\s*\(/m.test(text3);
  }
  function isC4Header(line) {
    return C4_HEADER.test(line.trim());
  }
  function isLikeC4(text3) {
    return /(^|\n)\s*(specification|model|views)\s*\{/.test(text3);
  }
  function detectDiagram(text3, lang, drawn = []) {
    if (/^\s*@start[a-z]+/i.test(text3)) return isC4Macro(text3) ? { kind: "plantuml", c4: "macro" } : { kind: "plantuml" };
    if (lang === "likec4" || lang === "c4") {
      if (isLikeC4(text3)) return { kind: "mermaid", c4: "likec4" };
      return isC4Macro(text3) ? { kind: "mermaid", c4: "macro" } : null;
    }
    const fenced = lang === "mermaid" ? "mermaid" : lang === "plantuml" || lang === "puml" || lang === "uml" || lang === "c4plantuml" ? "plantuml" : null;
    if (fenced === "plantuml" && isC4Header(headerLine(text3))) return { kind: "mermaid", c4: "macro" };
    if (fenced === "plantuml" && looksMermaid(text3)) return { kind: "mermaid", note: "Fenced as " + lang + " but written in Mermaid, so Mermaid drew it" };
    if (fenced === "mermaid" && isC4Header(headerLine(text3))) return { kind: "mermaid", c4: "macro" };
    if (fenced === "plantuml" && isC4Macro(text3)) return { kind: "plantuml", c4: "macro" };
    if (fenced) return { kind: fenced };
    if (!lang && MERMAID_BARE.test(headerLine(text3)) && !drawn.some((d) => d.trim() === text3.trim())) return { kind: "mermaid" };
    return null;
  }
  function bodyLines(src, fn) {
    const head2 = /^\uFEFF?\s*---\r?\n[\s\S]*?\r?\n---[^\n]*(?:\n|$)/.exec(src)?.[0] ?? "";
    let directive = false;
    return head2 + src.slice(head2.length).split("\n").map((line) => {
      if (directive) {
        if (line.includes("}%%")) directive = false;
        return line;
      }
      if (/^\s*%%\{/.test(line) && !line.includes("}%%")) directive = true;
      return /^\s*(%%|#)/.test(line) ? line : fn(line);
    }).join("\n");
  }
  function mapLines(src, fn) {
    let count = 0;
    const out = src.split("\n").map((line) => {
      const next2 = fn(line);
      if (next2 !== line) count++;
      return next2;
    });
    return { src: out.join("\n"), count };
  }
  var RULES = [
    {
      applies: () => true,
      run: (src) => {
        let count = 0;
        const out = src.replace(/^\uFEFF/, () => {
          count++;
          return "";
        }).replace(/\r\n?/g, "\n").replace(/[\u00A0\u2007\u202F]/g, () => {
          count++;
          return " ";
        }).replace(/[\u200B-\u200D\u2060]/g, () => {
          count++;
          return "";
        }).replace(/^\t+/gm, (t) => {
          count++;
          return "  ".repeat(t.length);
        });
        return { src: out, count };
      },
      note: (n) => "Removed " + n + " invisible or non-breaking character" + (n === 1 ? "" : "s")
    },
    {
      applies: (type) => type === "sequenceDiagram",
      run: (src) => {
        let semis = 0;
        const r = mapLines(src, (line) => {
          const m = NOTE_RE.exec(line) ?? MESSAGE_RE.exec(line) ?? SEQ_LABEL_RE.exec(line);
          const text3 = m?.[2] ?? "";
          if (!m) return line;
          return (m[1] ?? "") + text3.replace(SEMI_RE, (all3, code) => {
            if (code) return all3;
            semis++;
            return "#59;";
          });
        });
        return { src: r.src, count: semis };
      },
      note: (n) => "Escaped " + n + " semicolon" + (n === 1 ? "" : "s") + " in message text (Mermaid reads ; as the end of a statement)"
    },
    {
      applies: (type) => type === "graph" || type === "flowchart",
      run: (src) => {
        let quoted = 0;
        const r = mapLines(src, (line) => line.replace(LABEL_RE, (_all, pre, id, text3) => {
          quoted++;
          return pre + id + '["' + text3 + '"]';
        }));
        return { src: r.src, count: quoted };
      },
      note: (n) => "Quoted " + n + " flowchart label" + (n === 1 ? "" : "s") + " that contain brackets or punctuation"
    },
    {
      applies: (type) => type === "graph" || type === "flowchart",
      run: (src) => {
        let renamed = 0;
        const r = mapLines(src, (line) => {
          if (/^\s*end\s*;?\s*$/.test(line) || /^\s*%%/.test(line)) return line;
          return line.replace(END_RE, (_all, pre) => {
            renamed++;
            return pre + "End";
          });
        });
        return { src: r.src, count: renamed };
      },
      note: () => "Renamed the node end to End (end is a Mermaid keyword)"
    },
    {
      silent: true,
      applies: (type) => type === "sequenceDiagram",
      run: (src) => {
        let kept = 0;
        const out = bodyLines(src, (line) => SEQ_LINK_RE.test(line) ? line : line.replace(HASH_RE2, () => {
          kept++;
          return "#35;";
        }));
        return { src: out, count: kept };
      },
      note: (n) => "Kept the text after " + n + " # sign" + (n === 1 ? "" : "s") + " (Mermaid drops the rest of a line after # in a sequence diagram)"
    },
    {
      silent: true,
      applies: (type) => type === "graph" || type === "flowchart" || type.startsWith("stateDiagram") || type === "erDiagram",
      run: (src) => {
        let kept = 0;
        const out = bodyLines(src, (line) => line.replace(TAG_RE, (all3, at) => {
          const rest = line.slice(at);
          if (HTML_TAG_RE.test(rest) || /^<<\w+>>/.test(rest) || line.charAt(at - 1) === "<" && /^<\w+>>/.test(rest)) return all3;
          kept++;
          return "#lt;";
        }));
        return { src: out, count: kept };
      },
      note: (n) => "Kept " + n + " piece" + (n === 1 ? "" : "s") + " of text that start" + (n === 1 ? "s" : "") + " with < (Mermaid reads <word as an HTML tag and drops it)"
    },
    {
      silent: true,
      applies: (type) => type.startsWith("stateDiagram"),
      run: (src) => {
        let semis = 0;
        const out = bodyLines(src, (line) => {
          const m = STATE_ARROW_RE.exec(line);
          if (!m) return line;
          return (m[1] ?? "") + (m[2] ?? "").replace(SEMI_RE, (all3, code) => {
            if (code) return all3;
            semis++;
            return "#59;";
          });
        });
        return { src: out, count: semis };
      },
      note: (n) => "Escaped " + n + " semicolon" + (n === 1 ? "" : "s") + " in a transition label (Mermaid reads ; as the end of a statement)"
    },
    {
      applies: (type) => type === "graph" || type === "flowchart",
      run: (src) => {
        let quoted = 0;
        const out = bodyLines(src, (line) => line.replace(EDGE_LABEL_RE, (_all, arrow, text3) => {
          quoted++;
          return arrow + '|"' + text3 + '"|';
        }));
        return { src: out, count: quoted };
      },
      note: (n) => "Quoted " + n + " arrow label" + (n === 1 ? "" : "s") + " that contain brackets"
    },
    {
      applies: (type) => type === "erDiagram",
      run: (src) => {
        let quoted = 0;
        const out = bodyLines(src, (line) => {
          const m = ER_LABEL_RE.exec(line);
          const text3 = m?.[2] ?? "";
          if (!m || text3.includes('"') || /^[\w-]+$/.test(text3)) return line;
          quoted++;
          return (m[1] ?? "") + '"' + text3 + '"';
        });
        return { src: out, count: quoted };
      },
      note: (n) => "Quoted " + n + " relationship label" + (n === 1 ? "" : "s") + " (a label of more than one word needs quotes)"
    },
    {
      silent: true,
      applies: (type) => type === "sequenceDiagram" || type === "graph" || type === "flowchart" || type.startsWith("stateDiagram") || type === "erDiagram",
      run: (src) => {
        let kept = 0;
        const out = bodyLines(src, (line) => line.replace(CONTROL_RE, (_all, digits) => {
          kept++;
          return "#35;" + digits + "#59;";
        }));
        return { src: out, count: kept };
      },
      note: (n) => "Kept " + n + " number" + (n === 1 ? "" : "s") + " written like #12; (Mermaid reads that as a character code and draws nothing)"
    },
    {
      applies: (type) => type === "graph" || type === "flowchart",
      run: (src) => {
        let quoted = 0;
        const out = bodyLines(src, (line) => line.replace(SLASH_LABEL_RE, (_all, pre, id, text3) => {
          quoted++;
          return pre + id + '["' + text3 + '"]';
        }));
        return { src: out, count: quoted };
      },
      note: (n) => "Quoted " + n + " flowchart label" + (n === 1 ? "" : "s") + " that start" + (n === 1 ? "s" : "") + " with a slash (Mermaid reads [/ as the start of a slanted box)"
    },
    {
      silent: true,
      applies: (type) => type === "sequenceDiagram",
      run: (src) => {
        let breaks = 0;
        const out = bodyLines(src, (line) => {
          const m = NOTE_RE.exec(line) ?? MESSAGE_RE.exec(line);
          if (!m) return line;
          return (m[1] ?? "") + (m[2] ?? "").replace(/\\n/g, () => {
            breaks++;
            return "<br/>";
          });
        });
        return { src: out, count: breaks };
      },
      note: (n) => "Turned " + n + " \\n into a line break (Mermaid draws \\n in a sequence diagram as two characters)"
    }
  ];
  function diagramType(src) {
    return headerLine(src).split(/[\s;{]/)[0] ?? "";
  }
  async function settle(start2, type, parse) {
    if (await parse(start2)) return { src: start2, fixes: [] };
    let cur = start2;
    const fixes = [];
    for (const rule of RULES) {
      if (rule.silent || !rule.applies(type)) continue;
      const r = rule.run(cur);
      if (!r.count || r.src === cur) continue;
      cur = r.src;
      fixes.push(rule.note(r.count));
      if (await parse(cur)) return { src: cur, fixes };
    }
    return null;
  }
  async function repairMermaid(src, parse) {
    const type = diagramType(src);
    let best = await settle(src, type, parse);
    for (const rule of RULES) {
      if (!rule.silent || !rule.applies(type)) continue;
      const from = best ? best.src : src;
      const r = rule.run(from);
      if (!r.count || r.src === from) continue;
      const next2 = await settle(r.src, type, parse);
      if (next2) best = { src: next2.src, fixes: (best ? best.fixes : []).concat(rule.note(r.count), next2.fixes) };
    }
    return best;
  }
  function plantUmlProblem(svgText2) {
    const text3 = svgText2.replace(/\s+/g, " ");
    if (!/Syntax Error\?|\[From [^\]]*\(line \d+\)|Some diagram description contains errors/i.test(text3)) return null;
    const line = /\(line (\d+)\)/.exec(text3)?.[1];
    const assumed = /Assumed diagram type: (\w+)/i.exec(text3)?.[1];
    const what = /Syntax Error\?/i.test(text3) ? "PlantUML syntax error" : "PlantUML found errors in this diagram";
    return { line: line ? Number(line) : null, message: what + (assumed ? " (read as a " + assumed + " diagram)" : "") };
  }

  // src/js/swagger-model.ts
  var METHODS = ["get", "post", "put", "patch", "delete", "head", "options", "trace"];
  var SCALAR = ["type", "format", "enum", "items", "default", "minimum", "maximum", "minLength", "maxLength", "pattern", "example", "x-enum-varnames", "x-nullable"];
  var str = (v) => typeof v === "string" ? v : "";
  var rec = (v) => isRecord(v) ? v : {};
  var arr = (v) => Array.isArray(v) ? v : [];
  var strs = (v) => Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  function scalar(p) {
    const s = {};
    for (const k of SCALAR) if (p[k] !== void 0) s[k] = p[k];
    return s;
  }
  function scheme(s) {
    if (s.type === "basic") return { type: "http", scheme: "basic", description: s.description };
    return s;
  }
  function swaggerServers(doc) {
    const host2 = str(doc.host);
    const base = str(doc.basePath);
    const proto = strs(doc.schemes)[0] ?? "https";
    if (host2) return [{ url: proto + "://" + host2 + base, description: /^(localhost|127\.)/.test(host2) ? "Local" : "" }];
    return [];
  }
  function normalizeSwagger(input) {
    if (!input.swagger) return input;
    const defs = rec(input.parameters);
    const param = (v) => {
      const r = rec(v);
      const ref = str(r.$ref);
      return ref.startsWith("#/parameters/") ? rec(defs[ref.slice(13)]) : r;
    };
    const shared = rec(input.responses);
    const response = (v) => {
      const r = rec(v);
      const ref = str(r.$ref);
      return ref.startsWith("#/responses/") ? rec(shared[ref.slice(12)]) : r;
    };
    const paths = {};
    for (const [path, itemRaw] of Object.entries(rec(input.paths))) {
      const item = rec(itemRaw);
      const out = {};
      for (const m of Object.keys(item).filter((k) => METHODS.includes(k))) {
        const op = rec(item[m]);
        const all3 = [...arr(item.parameters), ...arr(op.parameters)].map(param);
        const body = all3.find((p) => p.in === "body");
        const form = all3.filter((p) => p.in === "formData");
        const consumes = strs(op.consumes ?? input.consumes);
        const produces = strs(op.produces ?? input.produces);
        let requestBody;
        if (body) requestBody = { description: body.description, required: body.required, content: { [consumes.find((c) => /json/.test(c)) ?? "application/json"]: { schema: body.schema } } };
        else if (form.length) {
          const props = {};
          for (const f of form) props[str(f.name)] = f.type === "file" ? { type: "string", format: "binary", description: f.description } : { ...scalar(f), description: f.description };
          const ct2 = consumes.find((c) => /form/.test(c)) ?? "multipart/form-data";
          requestBody = { content: { [ct2]: { schema: { type: "object", required: form.filter((f) => f.required === true).map((f) => str(f.name)), properties: props } } } };
        }
        const responses = {};
        const ct = produces.find((x) => /json/.test(x)) ?? produces[0] ?? "application/json";
        for (const [code, rRaw] of Object.entries(rec(op.responses))) {
          const r = response(rRaw);
          responses[code] = r.$ref ? r : { description: r.description, ...r.schema ? { content: { [ct]: { schema: r.schema } } } : {} };
        }
        const params = all3.filter((p) => p.in !== "body" && p.in !== "formData").map((p) => ({ name: p.name, in: p.in, required: p.required, description: p.description, schema: p.schema ?? scalar(p) }));
        out[m] = { ...op, parameters: params, requestBody, responses };
      }
      paths[path] = out;
    }
    const schemes = {};
    for (const [k, v] of Object.entries(rec(input.securityDefinitions))) schemes[k] = scheme(rec(v));
    return { ...input, paths, servers: swaggerServers(input), components: { schemas: rec(input.definitions), securitySchemes: schemes } };
  }
  var HOST = /(?:github_com|bitbucket_org|gitlab_com)_[^_]+_[^_.]+_/g;
  function goNames(keys) {
    const out = /* @__PURE__ */ new Map();
    for (const k of keys) {
      const s = k.replace(HOST, "");
      const dot = s.indexOf(".");
      const rest = s.slice(dot + 1);
      const [base = "", ...args] = rest.split("-");
      if (dot < 1 || base.includes(".") || !/^[A-Za-z_]\w*$/.test(base) || !/^[A-Za-z0-9_]+$/.test(s.slice(0, dot))) {
        out.set(k, { disp: k, pkg: "", go: "" });
        continue;
      }
      const pkgPath = s.slice(0, dot);
      const disp = args.length ? base + "[" + args.map((a) => (a.startsWith("array_") ? "[]" : "") + (a.replace(/^array_/, "").split("_").pop() ?? a)).join(", ") + "]" : base;
      out.set(k, { disp, pkg: pkgPath.replace(/^internal_/, "").replace(/_/g, "/"), go: pkgPath.replace(/_/g, "/") + "." + disp });
    }
    const count = /* @__PURE__ */ new Map();
    for (const n of out.values()) count.set(n.disp, (count.get(n.disp) ?? 0) + 1);
    for (const n of out.values()) if ((count.get(n.disp) ?? 0) > 1 && n.pkg) n.disp = (n.pkg.split("/").pop() ?? n.pkg) + "." + n.disp;
    return out;
  }

  // src/js/openapi-model.ts
  var METHODS2 = ["get", "post", "put", "patch", "delete", "head", "options", "trace"];
  var LANGS = ["yaml", "yml", "json"];
  var METHOD_ALT = METHODS2.join("|");
  function looksLikeOpenApi(text3, lang) {
    if (lang === "openapi" || lang === "swagger") return true;
    if (!LANGS.includes(lang)) return false;
    if (/^(openapi|swagger)[ \t]*:[ \t]*["']?\d/m.test(text3)) return true;
    if (/^\s*\{[\s\S]*"(openapi|swagger)"\s*:\s*"\d/.test(text3)) return true;
    if (/^paths[ \t]*:[ \t]*$/m.test(text3) && new RegExp("^[ \\t]+(" + METHOD_ALT + ")[ \\t]*:[ \\t]*$", "m").test(text3)) return true;
    return /"paths"\s*:\s*\{/.test(text3) && new RegExp('"(' + METHOD_ALT + ')"\\s*:\\s*\\{').test(text3);
  }
  var str2 = (v) => typeof v === "string" ? v : typeof v === "number" ? String(v) : "";
  var rec2 = (v) => isRecord(v) ? v : {};
  var list = (v) => Array.isArray(v) ? v : [];
  var strs2 = (v) => list(v).map(str2).filter(Boolean);
  function refName(ref) {
    return ref.split("/").pop() ?? ref;
  }
  function schemaName(s) {
    return str2(s.__name) || null;
  }
  function external(s) {
    return str2(s.__ext) || null;
  }
  function contentSchema(content) {
    const c = rec2(content);
    const key = Object.keys(c).find((k) => /json/.test(k)) ?? Object.keys(c)[0];
    if (!key) return [null, ""];
    const s = rec2(c[key]).schema;
    return [isRecord(s) ? s : null, key];
  }
  function secretVar(name) {
    return "$" + name.toUpperCase().replace(/[^A-Z0-9]+/g, "_").replace(/^_|_$/g, "");
  }
  function schemeLabel(s) {
    if (s.type === "apiKey") return str2(s.name) + " " + (s.in === "query" ? "query parameter" : str2(s.in));
    if (s.type === "http" && str2(s.scheme).toLowerCase() === "basic") return "Basic auth";
    if (s.type === "http") return "Bearer " + (str2(s.bearerFormat) || "token");
    if (s.type === "oauth2") return "OAuth 2 token";
    return str2(s.type);
  }
  function opAuthOf(schemes, reqs) {
    const first = reqs.flatMap((r) => Object.keys(rec2(r)))[0];
    const sc = first ? rec2(schemes[first]) : null;
    if (!sc || !sc.type) return null;
    if (sc.type === "apiKey" && (sc.in === "header" || sc.in === "query")) return { at: sc.in, name: str2(sc.name), value: secretVar(str2(sc.name)), label: schemeLabel(sc) };
    if (sc.type === "http" && str2(sc.scheme).toLowerCase() === "basic") return { at: "header", name: "Authorization", value: "Basic $CREDENTIALS", label: "Basic auth" };
    return { at: "header", name: "Authorization", value: "Bearer $TOKEN", label: sc.type === "http" ? schemeLabel(sc) : "Bearer token" };
  }
  function makeSpec(input) {
    if (!isRecord(input)) return null;
    const doc = normalizeSwagger(input);
    const resolve = (v, seen = /* @__PURE__ */ new Set()) => {
      if (!isRecord(v)) return null;
      const ref = str2(v.$ref);
      if (!ref) return v;
      if (!ref.startsWith("#/") || seen.has(ref)) return { __ext: ref, __name: refName(ref) };
      seen.add(ref);
      let hit = doc;
      for (const k of ref.slice(2).split("/")) hit = isRecord(hit) ? hit[k.replace(/~1/g, "/").replace(/~0/g, "~")] : void 0;
      const target2 = resolve(hit, seen);
      if (!target2) return { __ext: ref, __name: refName(ref) };
      return Object.assign({ __name: refName(ref) }, target2);
    };
    const components = rec2(doc.components);
    const schemes = rec2(components.securitySchemes ?? doc.securityDefinitions);
    const paths = Object.entries(rec2(doc.paths));
    const anyOpSecurity = paths.some(([, item]) => Object.values(rec2(item)).some((o) => Array.isArray(rec2(o).security)));
    const ops = [];
    const used = /* @__PURE__ */ new Set();
    for (const [path, itemRaw] of paths) {
      const item = rec2(itemRaw);
      for (const method2 of Object.keys(item).filter((k) => METHODS2.includes(k))) {
        const op = rec2(item[method2]);
        const params = [...list(item.parameters), ...list(op.parameters)].map((p) => resolve(p)).filter((p) => !!p).map((p) => {
          const sch = resolve(p.schema);
          return { name: str2(p.name), at: str2(p.in), required: p.required === true, description: str2(p.description), schema: sch };
        });
        const [body, bodyType] = contentSchema(rec2(resolve(op.requestBody)).content);
        const responses = Object.entries(rec2(op.responses)).map(([code, r]) => {
          const rr = rec2(resolve(r));
          return { code, description: str2(rr.description), schema: contentSchema(rr.content)[0] };
        });
        let id = (str2(op.operationId) || method2 + path).replace(/[^A-Za-z0-9_-]+/g, "-");
        while (used.has(id)) id += "-";
        used.add(id);
        const reqs = Array.isArray(op.security) ? op.security : Array.isArray(doc.security) ? doc.security : anyOpSecurity ? [] : Object.keys(schemes).map((n) => ({ [n]: [] }));
        ops.push({
          id,
          path,
          method: method2,
          responses,
          body,
          bodyType,
          params,
          raw: op,
          summary: str2(op.summary),
          description: str2(op.description),
          operationId: str2(op.operationId),
          deprecated: op.deprecated === true,
          auth: opAuthOf(schemes, reqs),
          tag: str2(list(op.tags)[0]) || "Operations"
        });
      }
    }
    const models = Object.entries(rec2(components.schemas ?? doc.definitions)).filter((e) => isRecord(e[1]));
    if (!ops.length && !models.length) return null;
    const tags = list(doc.tags).map((t) => ({ name: str2(rec2(t).name), description: str2(rec2(t).description) })).filter((t) => t.name);
    for (const o of ops) if (!tags.some((t) => t.name === o.tag)) tags.push({ name: o.tag, description: "" });
    const loose = tags.findIndex((t, i) => t.name === "Operations" && i >= list(doc.tags).length);
    if (loose >= 0) tags.push(...tags.splice(loose, 1));
    const info = rec2(doc.info);
    const names2 = goNames(models.map(([n]) => n));
    const contact = str2(rec2(info.contact).name);
    return {
      doc,
      ops,
      models,
      names: names2,
      resolve: (v) => resolve(v),
      nm: (n) => names2.get(n)?.disp ?? n,
      auth: Object.values(schemes).map(rec2).map(schemeLabel).filter(Boolean),
      everyCall: ops.length > 0 && ops.every((o) => !!o.auth),
      fragment: !doc.openapi && !doc.swagger,
      swagger2: !!doc.swagger,
      version: str2(doc.openapi) || str2(doc.swagger),
      title: str2(info.title),
      infoVersion: str2(info.version),
      description: str2(info.description),
      owner: contact && contact !== "API Support" ? contact : "",
      servers: list(doc.servers).map(rec2).map((s) => ({ url: str2(s.url), label: str2(s.description) })).filter((s) => s.url),
      tags: tags.filter((t) => ops.some((o) => o.tag === t.name))
    };
  }
  function isSet(b) {
    if (!isRecord(b)) return false;
    return !b.$ref && !b.properties && !b.type && !b.allOf && !b.oneOf && !b.anyOf && (b.required !== void 0 || b.not !== void 0);
  }
  function flat(spec, raw, depth = 0) {
    const s = spec.resolve(raw);
    if (!s || depth > 8) return s;
    const one = Array.isArray(s.oneOf) ? s.oneOf : Array.isArray(s.anyOf) ? s.anyOf : null;
    const parts = Array.isArray(s.allOf) ? s.allOf : one && one.length === 1 && !isSet(one[0]) ? one : null;
    if (!parts) return s;
    const out = { ...s };
    delete out.allOf;
    if (!s.allOf) {
      delete out.oneOf;
      delete out.anyOf;
    }
    const props = {};
    const req = new Set(strs2(s.required));
    const extra = [];
    const over = [];
    let base = null;
    for (const p of parts) {
      const r = flat(spec, p, depth + 1);
      if (!r) continue;
      const shared = isRecord(p) && !!p.$ref;
      if (shared && !base) base = r;
      for (const [k, v] of Object.entries(rec2(r.properties))) {
        if (!shared) {
          extra.push(k);
          if (k in props) over.push(k);
        }
        props[k] = v;
      }
      for (const x of strs2(r.required)) req.add(x);
      for (const k of ["type", "format", "enum", "description", "example", "oneOf", "anyOf", "discriminator", "nullable", "items", "x-enum-varnames"]) if (out[k] === void 0 && r[k] !== void 0) out[k] = r[k];
    }
    for (const [k, v] of Object.entries(rec2(s.properties))) {
      extra.push(k);
      if (k in props) over.push(k);
      props[k] = v;
    }
    if (Object.keys(props).length) {
      out.properties = props;
      out.type = out.type ?? "object";
    }
    if (req.size) out.required = [...req];
    const baseName2 = base ? schemaName(base) : null;
    if (baseName2) {
      if (extra.length) Object.assign(out, { __base: baseName2, __extra: extra, __over: over });
      else if (!out.__name) out.__name = baseName2;
    }
    return out;
  }
  function choiceOf(spec, s) {
    const branches = s ? Array.isArray(s.oneOf) ? s.oneOf : Array.isArray(s.anyOf) ? s.anyOf : null : null;
    if (!s || !branches || branches.length < 2) return null;
    const kind = Array.isArray(s.oneOf) ? "one" : "any";
    if (branches.every(isSet)) {
      return {
        kind,
        shapes: null,
        by: "",
        sets: branches.map(rec2).map((b) => {
          const not = rec2(b.not);
          const without = [...strs2(not.required), ...[...list(not.anyOf), ...list(not.oneOf)].flatMap((x) => strs2(rec2(x).required))];
          return { need: strs2(b.required), without: [...new Set(without)] };
        })
      };
    }
    const shapes = branches.map((b, i) => {
      const r = flat(spec, b);
      const name = r ? schemaName(r) : null;
      return { schema: r, ref: str2(rec2(b).$ref), label: name ? spec.nm(name) : r && str2(r.title) || "Shape " + (i + 1), tag: "" };
    });
    const disc = rec2(s.discriminator);
    for (const [k, ref] of Object.entries(rec2(disc.mapping))) {
      const v = shapes.find((x) => x.ref === ref || !!x.ref && refName(x.ref) === str2(ref));
      if (v) v.tag = k;
    }
    return { kind, sets: null, shapes, by: str2(disc.propertyName) };
  }
  function choiceKey(s, c) {
    if (c.sets) return "set:" + (schemaName(s) ?? c.sets.map((x) => x.need.join("+")).join("|"));
    return "var:" + (c.shapes ?? []).map((v) => v.label).join("|");
  }
  function pickOf(picks, s, c) {
    return Math.max(0, Math.min(picks.get(choiceKey(s, c)) ?? 0, (c.sets ?? c.shapes ?? []).length - 1));
  }
  function mergeShape(s, v) {
    const out = { ...s, properties: { ...rec2(s.properties), ...rec2(v?.properties) }, required: [.../* @__PURE__ */ new Set([...strs2(s.required), ...strs2(v?.required)])] };
    delete out.oneOf;
    delete out.anyOf;
    return out;
  }
  var NONE = /* @__PURE__ */ new Map();
  function typeParts(spec, raw, depth = 0) {
    const v = flat(spec, raw);
    if (!v || depth > 6) return [{ text: "any" }];
    const ext = external(v);
    const name = schemaName(v);
    if (ext && name) return [{ text: name }];
    const nul = v.nullable === true || v["x-nullable"] === true ? " · nullable" : "";
    const known = name && spec.models.some(([n]) => n === name);
    if (name && known) return [{ text: spec.nm(name), model: name }, ...Array.isArray(v.enum) || nul ? [{ text: (Array.isArray(v.enum) ? " · enum" : "") + nul }] : []];
    const base = str2(v.__base);
    if (base) return [{ text: spec.nm(base), model: base }, { text: " with " + strs2(v.__extra).join(", "), muted: true }];
    if (Array.isArray(v.enum)) return [{ text: (str2(v.type) || "string") + " · enum" + nul }];
    if (v.type === "array") return [{ text: "array of " }, ...v.items ? typeParts(spec, v.items, depth + 1) : [{ text: "any" }]];
    const c = choiceOf(spec, v);
    if (c?.shapes) {
      const out = [{ text: c.kind === "one" ? "one of " : "any of " }];
      c.shapes.forEach((x, i) => {
        if (i) out.push({ text: " | " });
        const n = x.schema ? schemaName(x.schema) : null;
        out.push(n && spec.models.some(([m]) => m === n) ? { text: spec.nm(n), model: n } : { text: x.label });
      });
      return out;
    }
    if (name && (isRecord(v.properties) || v.type === "object")) return [{ text: spec.nm(name) + nul }];
    return [{ text: [str2(v.type) || (isRecord(v.properties) ? "object" : "any"), str2(v.format)].filter(Boolean).join(" · ") + nul }];
  }
  function num(v) {
    return typeof v === "number" ? v.toLocaleString("id-ID") : str2(v);
  }
  function constraintList(s) {
    const c = [];
    const add = (text3, title = "") => c.push({ text: text3, title });
    if (s.minimum !== void 0) add("min " + num(s.minimum));
    if (s.maximum !== void 0) add("max " + num(s.maximum));
    if (s.minLength !== void 0) add("≥ " + str2(s.minLength) + " chars");
    if (s.maxLength !== void 0) add("≤ " + str2(s.maxLength) + " chars");
    if (s.pattern !== void 0) add("pattern " + str2(s.pattern));
    if (s.default !== void 0) add("default " + JSON.stringify(s.default).replace(/^"|"$/g, ""));
    const names2 = list(s["x-enum-varnames"]);
    list(s.enum).forEach((e, i) => {
      const go = str2(names2[i]);
      add(typeof e === "string" ? e : JSON.stringify(e), go ? "Go constant " + go : "");
    });
    return c;
  }
  function fieldList(spec, raw, picks = NONE) {
    const empty = { rule: null, ext: null, fields: [] };
    const s = flat(spec, raw);
    if (!s) return empty;
    const extOf = (x) => {
      const ext = external(x);
      return ext ? { ...empty, ext: { name: schemaName(x) ?? "", ref: ext } } : null;
    };
    const e1 = extOf(s);
    if (e1) return e1;
    let t = s.type === "array" ? flat(spec, s.items) : s;
    if (!t) return empty;
    const e2 = extOf(t);
    if (e2) return e2;
    let rule = null;
    let inSet = null;
    let outSet = null;
    const c = choiceOf(spec, t);
    if (c) {
      const i = pickOf(picks, t, c);
      rule = { key: choiceKey(t, c), kind: c.kind, sets: c.sets, shapes: c.shapes?.map((x) => ({ label: x.label, tag: x.tag, model: x.schema ? schemaName(x.schema) : null })) ?? null, by: c.by, picked: i };
      const set = c.sets?.[i];
      if (set) {
        inSet = new Set(set.need);
        outSet = new Set(set.without);
      }
      const shape = c.shapes?.[i];
      if (shape) t = mergeShape(t, shape.schema);
    }
    const req = new Set(strs2(t.required));
    const extra = new Set(strs2(t.__extra));
    const over = new Set(strs2(t.__over));
    const base = str2(t.__base);
    const fields2 = Object.entries(rec2(t.properties)).map(([name, p]) => {
      const v = flat(spec, p) ?? {};
      const inner = v.type === "array" ? flat(spec, v.items) ?? {} : v;
      const innerName = schemaName(inner);
      const hasRule = !!choiceOf(spec, inner);
      const hasKids = isRecord(inner.properties) && Object.keys(inner.properties).length > 0 || hasRule;
      const marks = [];
      if (inSet?.has(name)) marks.push("in this set");
      if (outSet?.has(name)) marks.push("leave out");
      if (over.has(name)) marks.push("set here");
      else if (extra.has(name) && base) marks.push("added here");
      const parts = typeParts(spec, p);
      return {
        name,
        required: req.has(name),
        schema: v,
        parts,
        type: parts.map((x) => x.text).join(""),
        model: innerName && !external(inner) ? innerName : null,
        kids: hasKids ? inner : null,
        named: !!innerName && !external(inner),
        rule: hasRule,
        marks,
        base
      };
    });
    return { rule, ext: null, fields: fields2 };
  }
  function fields(spec, raw, picks = NONE) {
    return fieldList(spec, raw, picks).fields;
  }
  function shapeOf(spec, raw) {
    const s = flat(spec, raw);
    if (!s || schemaName(s) || !s.__base) return null;
    const over = strs2(s.__over);
    const props = rec2(s.properties);
    return { base: str2(s.__base), over: over.map((k) => ({ name: k, parts: typeParts(spec, props[k]) })), added: strs2(s.__extra).filter((k) => !over.includes(k)) };
  }
  function sample(spec, raw, picks = NONE, depth = 0) {
    let s = flat(spec, raw);
    if (!s || depth > 6) return null;
    const ext = external(s);
    if (ext) return { "…": "defined in " + (ext.split("#")[0] || ext) };
    if (s.example !== void 0) return s.example;
    if (s.default !== void 0) return s.default;
    if (Array.isArray(s.enum)) return s.enum[0];
    if (s.type === "array") return [sample(spec, s.items, picks, depth + 1)];
    const c = choiceOf(spec, s);
    let tag = null;
    if (c) {
      const i = pickOf(picks, s, c);
      const shape = c.shapes?.[i];
      const set = c.sets?.[i];
      if (shape) {
        if (c.by && shape.tag) tag = [c.by, shape.tag];
        s = mergeShape(s, shape.schema);
      } else if (set && c.sets) {
        const named2 = new Set(c.sets.flatMap((x) => [...x.need, ...x.without]));
        const keep = new Set(set.need);
        s = { ...s, properties: Object.fromEntries(Object.entries(rec2(s.properties)).filter(([k]) => !named2.has(k) || keep.has(k))) };
      }
    }
    if (s.type === "object" || isRecord(s.properties)) {
      const o = {};
      for (const [k, v] of Object.entries(rec2(s.properties))) o[k] = sample(spec, v, picks, depth + 1);
      if (tag) o[tag[0]] = tag[1];
      return o;
    }
    const f = str2(s.format);
    if (f === "uuid") return "3f6c2a8e-5b1d-4c7a-9e2f-8d4b6a1c0e57";
    if (f === "date-time") return "2026-12-02T09:30:00+07:00";
    if (f === "date") return "2026-12-01";
    if (f === "binary") return "file.csv";
    if (s.type === "integer" || s.type === "number") return typeof s.minimum === "number" ? s.minimum : 0;
    if (s.type === "boolean") return true;
    return "string";
  }
  function text(v) {
    return typeof v === "string" ? v : JSON.stringify(v);
  }
  var SECRET = /secret|token|api[-_]?key|auth|password|signature/i;
  function paramValue(spec, p, picks) {
    const s = flat(spec, p.schema) ?? {};
    if (s.example !== void 0) return text(s.example);
    if (p.at === "header" && SECRET.test(p.name)) return secretVar(p.name);
    return text(sample(spec, p.schema, picks));
  }
  function fillPath(spec, op, encode, picks = NONE) {
    return op.path.replace(/\{([^}]+)\}|(?<=\/):([A-Za-z_]\w*)/g, (_m, a, b) => {
      const n = a ?? b ?? "";
      const p = op.params.find((x) => x.name === n && x.at === "path") ?? op.params.find((x) => x.name === n);
      const v = p ? paramValue(spec, p, picks) : n;
      return encode ? encodeURIComponent(v) : v;
    });
  }
  function query(spec, op, encode, picks) {
    const enc = (v) => encode ? encodeURIComponent(v) : v;
    const q2 = op.params.filter((p) => p.at === "query" && p.required).map((p) => enc(p.name) + "=" + enc(paramValue(spec, p, picks)));
    if (op.auth?.at === "query") q2.push(enc(op.auth.name) + "=" + op.auth.value);
    return q2.length ? "?" + q2.join("&") : "";
  }
  function headers(spec, op, picks) {
    const out = op.auth?.at === "header" ? [[op.auth.name, op.auth.value]] : [];
    for (const p of op.params.filter((x) => x.at === "header")) if (!out.some((x) => x[0].toLowerCase() === p.name.toLowerCase())) out.push([p.name, paramValue(spec, p, picks)]);
    return out;
  }
  function formFields(spec, op) {
    return Object.entries(rec2(flat(spec, op.body)?.properties)).map(([k, v]) => [k, flat(spec, v) ?? {}, v]);
  }
  var isJson = (ct) => !ct || /json/.test(ct);
  function curl(spec, op, server, picks = NONE) {
    const base = (server || "https://api.example.com").replace(/\/$/, "");
    const lines2 = ["curl -X " + op.method.toUpperCase() + " '" + base + fillPath(spec, op, false, picks) + query(spec, op, false, picks) + "'"];
    for (const [k, v] of headers(spec, op, picks)) lines2.push("  -H '" + k + ": " + v + "'");
    if (op.body && isJson(op.bodyType)) {
      lines2.push("  -H 'Content-Type: " + (op.bodyType || "application/json") + "'");
      lines2.push("  -d '" + JSON.stringify(sample(spec, op.body, picks), null, 2).replace(/'/g, "'\\''").replace(/\n/g, "\n  ") + "'");
    } else if (op.body) {
      const multi = /multipart/.test(op.bodyType);
      for (const [k, f, raw] of formFields(spec, op)) lines2.push(f.format === "binary" ? "  -F '" + k + "=@file.csv'" : "  " + (multi ? "-F" : "--data-urlencode") + " '" + k + "=" + text(sample(spec, raw, picks)) + "'");
    }
    return lines2.join(" \\\n");
  }
  function httpRequest(spec, op, server, picks = NONE) {
    let url;
    try {
      url = new URL(server || "https://api.example.com");
    } catch {
      url = new URL("https://api.example.com");
    }
    const base = url.pathname.replace(/\/$/, "");
    const lines2 = [op.method.toUpperCase() + " " + base + fillPath(spec, op, true, picks) + query(spec, op, true, picks) + " HTTP/1.1", "Host: " + url.host];
    for (const [k, v] of headers(spec, op, picks)) lines2.push(k + ": " + v);
    if (!op.body) return lines2.join("\n");
    let ct = op.bodyType || "application/json";
    let body;
    if (isJson(op.bodyType)) body = JSON.stringify(sample(spec, op.body, picks), null, 2);
    else if (/multipart/.test(ct)) {
      ct += "; boundary=repo-docs";
      body = formFields(spec, op).map(([k, f, raw]) => '--repo-docs\nContent-Disposition: form-data; name="' + k + '"' + (f.format === "binary" ? '; filename="file.csv"\nContent-Type: text/csv\n\n<file contents>' : "\n\n" + text(sample(spec, raw, picks)))).join("\n") + "\n--repo-docs--";
    } else body = formFields(spec, op).map(([k, , raw]) => k + "=" + encodeURIComponent(text(sample(spec, raw, picks)))).join("&");
    lines2.push("Content-Type: " + ct, "Content-Length: " + new TextEncoder().encode(body).length, "", body);
    return lines2.join("\n");
  }
  function plural(n, word) {
    return n + " " + word + (n === 1 ? "" : "s");
  }
  function gaps(spec) {
    const out = [];
    const show = (p) => ({ text: "show", ...p });
    const gin = [...new Set(spec.ops.filter((o) => /\/:[A-Za-z_]/.test(o.path)).map((o) => o.path))];
    if (gin.length) {
      const parts = [{ text: plural(gin.length, "path"), bold: true }, { text: (gin.length === 1 ? " uses" : " use") + " Gin's " }, { text: ":name", code: true }, { text: " form, which OpenAPI tools and code generators read as plain text: " }];
      gin.forEach((p, i) => {
        if (i) parts.push({ text: ", " });
        parts.push({ text: p, op: spec.ops.find((o) => o.path === p)?.id ?? "" });
      });
      out.push({ parts });
    }
    const twins = /* @__PURE__ */ new Map();
    for (const o of spec.ops) {
      const k = o.path.replace(/\/+$/, "") || "/";
      const seen = twins.get(k) ?? [];
      if (!seen.includes(o.path)) seen.push(o.path);
      twins.set(k, seen);
    }
    for (const [a, b] of twins.values()) {
      if (!a || !b) continue;
      out.push({ parts: [{ text: a, bold: true }, { text: " and " }, { text: b, bold: true }, { text: " differ only by a trailing slash · " }, show({ op: spec.ops.find((o) => o.path === b)?.id ?? "" })] });
    }
    const tagTwins = /* @__PURE__ */ new Map();
    for (const t of spec.tags) {
      const k = t.name.toLowerCase().replace(/s$/, "");
      tagTwins.set(k, [...tagTwins.get(k) ?? [], t.name]);
    }
    for (const names2 of tagTwins.values()) {
      if (names2.length < 2) continue;
      const parts = [{ text: "Tags " }];
      names2.forEach((n, i) => {
        if (i) parts.push({ text: " and " });
        parts.push({ text: n, tag: n });
      });
      parts.push({ text: " look like one group split in two" });
      out.push({ parts });
    }
    for (const o of spec.ops) {
      const lead = o.method.toUpperCase() + " " + o.path;
      if (o.method !== "get" && !o.responses.some((r) => /^([45]|default$)/i.test(r.code))) out.push({ parts: [{ text: lead, bold: true }, { text: " lists no error responses · " }, show({ op: o.id })] });
      if (spec.fragment) continue;
      for (const r of o.responses) if (!/^[23]/.test(r.code) && !r.schema) out.push({ parts: [{ text: r.code + " of " + lead, bold: true }, { text: " has no body · " }, show({ op: o.id })] });
    }
    for (const [name, s] of spec.models) {
      for (const [k, v] of Object.entries(rec2(s.properties))) {
        const p = rec2(v);
        if (!p.$ref && !p.description && (p.nullable === true || p["x-nullable"] === true)) out.push({ parts: [{ text: spec.nm(name) + "." + k, bold: true }, { text: " can be null but says nothing about when · " }, show({ model: name })] });
      }
    }
    return out;
  }
  function refsIn(v) {
    const out = [];
    for (const m of JSON.stringify(v).matchAll(/"\$ref":"#\/(?:components\/schemas|definitions)\/([^"]+)"/g)) if (m[1]) out.push(m[1]);
    return out;
  }
  var reachCache = /* @__PURE__ */ new WeakMap();
  function reachable(spec, op) {
    let cache = reachCache.get(spec);
    if (!cache) {
      cache = /* @__PURE__ */ new Map();
      reachCache.set(spec, cache);
    }
    const hit = cache.get(op.id);
    if (hit) return hit;
    const seen = /* @__PURE__ */ new Set();
    const defs = new Map(spec.models);
    const todo = [...refsIn(op.raw), ...op.params.flatMap((p) => refsIn(p.schema))];
    while (todo.length) {
      const name = todo.pop();
      if (name === void 0 || seen.has(name)) continue;
      seen.add(name);
      const def = defs.get(name);
      if (def) todo.push(...refsIn(def));
    }
    cache.set(op.id, seen);
    return seen;
  }
  function usedBy(spec, model) {
    return spec.ops.filter((o) => reachable(spec, o).has(model));
  }
  function fieldNames(spec, raw, out, depth = 0) {
    const s = flat(spec, raw);
    if (!s || depth > 5 || external(s)) return;
    if (s.type === "array") {
      fieldNames(spec, s.items, out, depth + 1);
      return;
    }
    const props = { ...rec2(s.properties) };
    for (const b of [...list(s.oneOf), ...list(s.anyOf)]) Object.assign(props, rec2(flat(spec, b)?.properties));
    for (const [k, v] of Object.entries(props)) {
      out.push(k);
      fieldNames(spec, v, out, depth + 1);
    }
  }
  function matchOp(spec, op, q0) {
    const q2 = q0.trim().toLowerCase();
    if (!q2) return "";
    const hay = [op.path, op.method, op.summary, op.operationId, op.tag, ...op.params.map((p) => p.name)].join(" ").toLowerCase();
    if (hay.includes(q2)) return "";
    const names2 = [];
    fieldNames(spec, op.body, names2);
    for (const r of op.responses) fieldNames(spec, r.schema, names2);
    return names2.find((n) => n.toLowerCase().includes(q2)) ?? null;
  }
  function holds(spec, raw, q0, depth = 0) {
    const q2 = q0.trim().toLowerCase();
    if (!q2) return false;
    const names2 = [];
    fieldNames(spec, raw, names2, depth);
    return names2.some((n) => n.toLowerCase().includes(q2));
  }
  function pathParts(path) {
    return path.split(/(\{[^}]+\}|(?<=\/):[A-Za-z_]\w*)/).filter(Boolean).map((t) => /^\{.*\}$/.test(t) ? { text: t, param: true } : /^:[A-Za-z_]/.test(t) ? { text: t, param: true, gin: true } : { text: t, param: false });
  }
  function codeParts(t) {
    return t.split(/(`[^`]+`)/).filter(Boolean).map((x) => /^`.*`$/.test(x) ? { text: x.slice(1, -1), code: true } : { text: x, code: false });
  }
  function serverLabel(s) {
    const host2 = s.url.replace(/^https?:\/\//, "");
    return s.label ? s.label + " · " + host2 : host2;
  }
  function commonHeaders(spec) {
    const n = /* @__PURE__ */ new Map();
    for (const o of spec.ops) for (const p of o.params) if (p.at === "header") n.set(p.name, (n.get(p.name) ?? 0) + 1);
    return [...n].filter(([, c]) => c >= 2 && c >= spec.ops.length * 0.3).sort((a, b) => b[1] - a[1]);
  }
  function modelGroups(spec) {
    const keys = spec.models.map(([n]) => n);
    if (!keys.some((k) => spec.names.get(k)?.pkg)) return keys.length ? [{ pkg: "", names: keys }] : [];
    const by = /* @__PURE__ */ new Map();
    for (const k of keys) {
      const p = spec.names.get(k)?.pkg ?? "";
      by.set(p, [...by.get(p) ?? [], k]);
    }
    return [...by].sort((a, b) => b[1].length - a[1].length).map(([pkg, names2]) => ({ pkg, names: names2.sort((a, b) => spec.nm(a).localeCompare(spec.nm(b))) }));
  }
  function modelShape(spec, name) {
    const s = spec.models.find(([n]) => n === name)?.[1] ?? {};
    return flat(spec, Object.assign({ __name: name }, s)) ?? {};
  }
  function ruleText(spec, raw) {
    const r = fieldList(spec, raw).rule;
    if (!r) return "";
    if (r.sets) return (r.kind === "one" ? "Send exactly one of: " : "Send at least one of: ") + r.sets.map((x) => x.need.join(" + ")).join(" · ");
    return (r.kind === "one" ? "One of: " : "Any of: ") + (r.shapes ?? []).map((x) => x.label).join(" · ");
  }

  // src/js/vendor.ts
  function purifier() {
    const p = window.DOMPurify;
    if (!p) throw new Error("DOMPurify did not load.");
    return p;
  }
  function markedLib() {
    const m = window.marked;
    if (!m) throw new Error("marked did not load.");
    return m;
  }

  // src/js/rendered-doc.ts
  function unquote(v) {
    const s = String(v).trim();
    if (s.startsWith('"') && s.endsWith('"') || s.startsWith("'") && s.endsWith("'")) return s.slice(1, -1);
    return s;
  }
  function parseYamlLite(src) {
    const meta = {};
    let listKey = null;
    for (const line of src.split(/\r?\n/)) {
      if (!line.trim() || /^\s*#/.test(line)) continue;
      const item = /^\s*-\s+(.*)$/.exec(line);
      const list2 = listKey ? meta[listKey] : void 0;
      if (item && Array.isArray(list2)) {
        list2.push(unquote(item[1] ?? ""));
        continue;
      }
      const kv = /^([A-Za-z0-9_.-]+)\s*:\s*(.*)$/.exec(line);
      if (!kv) {
        listKey = null;
        continue;
      }
      const key = kv[1] ?? "";
      const val = (kv[2] ?? "").trim();
      if (val === "") {
        meta[key] = [];
        listKey = key;
        continue;
      }
      listKey = null;
      if (/^\[.*\]$/.test(val)) meta[key] = val.slice(1, -1).split(",").map((s) => unquote(s)).filter(Boolean);
      else meta[key] = unquote(val);
    }
    return meta;
  }
  function splitFrontMatter(raw) {
    const m = /^\uFEFF?---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(raw);
    if (!m) return { meta: {}, body: raw, line: 1 };
    return { meta: parseYamlLite(m[1] ?? ""), body: raw.slice(m[0].length), line: m[0].split("\n").length };
  }
  function renderMarkdown(src, sink, nonce, firstLine2 = 1) {
    const lib = markedLib();
    const md = new lib.Marked({ gfm: true });
    const base = lib.Renderer.prototype;
    md.use({
      renderer: {
        paragraph(token) {
          return withLine(base.paragraph.call(this, token), token.line);
        },
        heading(token) {
          return withLine(base.heading.call(this, token), token.line);
        },
        listitem(token) {
          return withLine(base.listitem.call(this, token), token.line);
        },
        blockquote(token) {
          return withLine(base.blockquote.call(this, token), token.line);
        },
        hr(token) {
          return withLine(base.hr.call(this, token), token.line);
        },
        table(token) {
          return tableWithLines(base.table.call(this, token), token.line);
        },
        code(token) {
          const text3 = token && typeof token === "object" ? token.text ?? "" : String(token);
          const lang = (String((token && typeof token === "object" ? token.lang : "") || "").trim().split(/\s+/)[0] ?? "").toLowerCase();
          const line = token && typeof token === "object" ? token.line : void 0;
          const found2 = detectDiagram(text3, lang, sink.map((d) => d.src));
          if (found2) {
            const item = { kind: found2.kind, src: text3 };
            if (found2.note) item.note = found2.note;
            if (found2.c4) item.c4 = found2.c4;
            sink.push(item);
            return withLine('<div class="mm-slot" data-mm="' + nonce + "-" + (sink.length - 1) + '"></div>\n', line);
          }
          const api2 = looksLikeOpenApi(text3, lang);
          const cls = api2 && (lang === "openapi" || lang === "swagger") ? /^\s*\{/.test(text3) ? "json" : "yaml" : lang.replace(/[^a-z0-9+#_-]/g, "");
          return withLine("<pre" + (api2 ? " data-api" : "") + "><code" + (cls ? ' class="language-' + cls + '"' : "") + ">" + esc(text3) + "</code></pre>\n", line);
        },
        html(token) {
          return keepHtmlAnchors(token && typeof token === "object" ? token.text ?? "" : String(token));
        },
        checkbox(token) {
          const checked = token && typeof token === "object" ? !!token.checked : !!token;
          return '<span class="task' + (checked ? " done" : "") + '" role="img" aria-label="' + (checked ? "Done" : "Not done") + '"></span>';
        }
      }
    });
    const tokens2 = md.lexer(src);
    annotateLines(tokens2, src, firstLine2);
    return deferMedia(md.parser(tokens2));
  }
  function statusClass(v) {
    const s = String(v).toLowerCase();
    if (/^(stable|active|approved|agreed|done|current|live)$/.test(s)) return "ok";
    if (/^(draft|wip|discuss|review|proposed|experimental)$/.test(s)) return "warn";
    if (/^(deprecated|abandoned|obsolete|archived|retired)$/.test(s)) return "err";
    return "";
  }
  function propsStrip(meta) {
    const items = [];
    const add = (label, value) => items.push(h("div", null, [h("dt", { text: label }), h("dd", null, value)]));
    const str3 = (v) => Array.isArray(v) ? v.join(", ") : String(v);
    if (meta.type) add("Type", str3(meta.type));
    if (meta.status) add("Status", h("span", { class: "pill " + statusClass(meta.status), text: str3(meta.status) }));
    const tags = Array.isArray(meta.tags) ? meta.tags : meta.tags ? String(meta.tags).split(/\s*,\s*/) : [];
    if (tags.length) add("Tags", tags.slice(0, 8).map((t) => h("span", { class: "tagchip", text: t })));
    const owner = meta.owner || meta.owners || meta.author;
    if (owner && (!Array.isArray(owner) || owner.length)) add("Owner", str3(owner));
    if (meta.service) add("Service", str3(meta.service));
    const reviewed = meta.last_reviewed || meta.reviewed;
    if (reviewed) {
      const commit = meta.reviewed_commit ? String(meta.reviewed_commit).slice(0, 7) : "";
      add("Reviewed", [str3(reviewed), commit ? h("span", { class: "muted", text: "at" }) : null, commit ? h("span", { class: "mono", text: commit }) : null]);
    }
    if (meta.modified) add("Modified", str3(meta.modified));
    if (!items.length) return null;
    return h("dl", { class: "props" }, items);
  }
  function titleFromPath(path) {
    const b = basename(path).replace(DOC_RE, "").replace(DIAGRAM_RE, "").replace(/\.(ya?ml|json)$/i, "");
    if (/^readme$/i.test(b)) return state.repo ? state.repo.slug : "README";
    return b.replace(/[-_]+/g, " ").replace(/^\w/, (c) => c.toUpperCase());
  }
  function assignHeadingIds(root) {
    const used = /* @__PURE__ */ new Map();
    for (const el2 of root.querySelectorAll("h1, h2, h3, h4, h5, h6")) {
      const base = slugify(el2.textContent);
      const n = used.get(base) || 0;
      used.set(base, n + 1);
      el2.id = "h-" + (n ? base + "-" + n : base);
      el2.setAttribute("tabindex", "-1");
    }
  }
  function wrapTables(root) {
    for (const table of root.querySelectorAll("table")) {
      if (table.parentElement && table.parentElement.classList.contains("table-wrap")) continue;
      const wrap = h("div", { class: "table-wrap" });
      table.replaceWith(wrap);
      wrap.append(table);
      addColumnResizers(table);
    }
  }
  function freezeColumns(table) {
    if (table.classList.contains("cols-fixed")) return;
    const heads = Array.from(table.querySelectorAll("thead th"));
    const widths = heads.map((th) => th.getBoundingClientRect().width);
    heads.forEach((th, i) => {
      th.style.width = Math.round(widths[i] ?? 0) + "px";
    });
    table.style.width = Math.round(widths.reduce((a, b) => a + b, 0)) + "px";
    table.classList.add("cols-fixed");
  }
  function resetColumns(table) {
    table.classList.remove("cols-fixed");
    table.style.width = "";
    for (const th of table.querySelectorAll("thead th")) th.style.width = "";
  }
  function resizeColumn(table, th, delta) {
    freezeColumns(table);
    const cur = th.getBoundingClientRect().width;
    const next2 = Math.max(64, Math.round(cur + delta));
    const diff = next2 - cur;
    th.style.width = next2 + "px";
    table.style.width = Math.round(table.getBoundingClientRect().width + diff) + "px";
  }
  function addColumnResizers(table) {
    const heads = Array.from(table.querySelectorAll("thead th"));
    if (heads.length < 2) return;
    heads.forEach((th, i) => {
      if (i === heads.length - 1) return;
      const handle = h("span", {
        class: "col-rs",
        role: "separator",
        "aria-orientation": "vertical",
        tabindex: "0",
        "aria-label": "Resize column " + (th.textContent || "").trim().slice(0, 40),
        title: "Drag to resize, double-click to reset"
      });
      let startX = 0;
      let startW = 0;
      let dragging = false;
      handle.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        e.stopPropagation();
        freezeColumns(table);
        dragging = true;
        startX = e.clientX;
        startW = th.getBoundingClientRect().width;
        handle.setPointerCapture(e.pointerId);
        els.app.classList.add("resizing");
      });
      handle.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        const target2 = Math.max(64, startW + (e.clientX - startX));
        resizeColumn(table, th, target2 - th.getBoundingClientRect().width);
      });
      const end = (e) => {
        if (!dragging) return;
        dragging = false;
        els.app.classList.remove("resizing");
        try {
          handle.releasePointerCapture(e.pointerId);
        } catch {
          return;
        }
      };
      handle.addEventListener("pointerup", end);
      handle.addEventListener("pointercancel", end);
      handle.addEventListener("dblclick", (e) => {
        e.stopPropagation();
        resetColumns(table);
      });
      handle.addEventListener("click", (e) => e.stopPropagation());
      handle.addEventListener("keydown", (e) => {
        const step2 = e.shiftKey ? 64 : 16;
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          resizeColumn(table, th, -step2);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          resizeColumn(table, th, step2);
        } else if (e.key === "Escape" || e.key === "Home") {
          e.preventDefault();
          resetColumns(table);
        }
      });
      th.append(handle);
    });
  }
  function markCallouts(root) {
    for (const bq of root.querySelectorAll("blockquote")) {
      const first = bq.firstElementChild;
      if (!first || first.tagName !== "P") continue;
      const text3 = (first.textContent ?? "").trim();
      const gh = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*/i.exec(text3);
      const opener2 = first.firstChild;
      const lead = opener2 instanceof Element && opener2.tagName === "STRONG" && /[.:]$/.test((opener2.textContent ?? "").trim());
      if (!gh && !lead) continue;
      let kind = "note";
      if (gh) {
        kind = (gh[1] ?? "note").toLowerCase();
        if (opener2 && opener2.nodeType === Node.TEXT_NODE) opener2.textContent = (opener2.textContent ?? "").replace(/^\s*\[![A-Za-z]+\]\s*/, "");
        if (!(first.textContent ?? "").trim()) first.remove();
      }
      const warnish = kind === "warning" || kind === "caution";
      bq.classList.add("callout");
      if (warnish) bq.classList.add("warn");
      const body = h("div");
      while (bq.firstChild) body.append(bq.firstChild);
      if (gh) body.prepend(h("span", { class: "kind", text: kind }));
      bq.append(iconEl(warnish ? "warn" : "info", 18), body);
      bq.setAttribute("role", "note");
    }
  }
  function decorateCode(root) {
    for (const pre of root.querySelectorAll("pre")) {
      if (pre.closest(".code")) continue;
      const code = pre.querySelector("code");
      const m = code && /language-([\w+#-]+)/.exec(code.className);
      const lang = m?.[1] ?? "text";
      const icon2 = h("span", { class: "cc-ico", "aria-hidden": "true", html: svg("copy", 14) });
      const label = h("span", { class: "cc-label", text: "Copy" });
      const copy = h("button", { type: "button", class: "code-copy", "aria-label": "Copy code" }, [icon2, label]);
      copy.addEventListener("click", async () => {
        const ok = await copyText((code || pre).textContent ?? "");
        if (!ok) {
          toast({ title: "Copy blocked", note: "Select the code to copy it." });
          return;
        }
        copy.classList.add("done");
        icon2.innerHTML = svg("check", 14);
        label.textContent = "Copied";
        setTimeout(() => {
          copy.classList.remove("done");
          icon2.innerHTML = svg("copy", 14);
          label.textContent = "Copy";
        }, 1600);
      });
      const box2 = h("div", { class: "code" }, [h("div", { class: "code-head" }, [h("span", { text: lang })])]);
      pre.replaceWith(box2);
      box2.append(pre, copy);
    }
  }
  function addHeadingAnchors(root, path) {
    for (const hd of root.querySelectorAll("h2, h3, h4")) {
      if (!hd.id || hd.querySelector(".hd-anchor")) continue;
      const slug = hd.id.replace(/^h-/, "");
      const label = (hd.textContent ?? "").trim();
      const b = h("button", { type: "button", class: "hd-anchor", "aria-label": "Copy reference to “" + label + "”", title: "Copy reference", html: svg("hash", 15) });
      b.addEventListener("click", async (e) => {
        e.stopPropagation();
        const ref = path + "#" + slug;
        const ok = await copyText(ref);
        toast(ok ? { title: "Copied heading reference", note: ref } : { title: "Copy blocked", note: ref });
      });
      hd.append(b);
    }
  }
  function isBadgeLine(el2) {
    if (el2.tagName !== "P") return false;
    let images = 0;
    for (const n of Array.from(el2.childNodes)) {
      if (n.nodeType === Node.TEXT_NODE && !(n.textContent ?? "").trim()) continue;
      if (!(n instanceof Element)) return false;
      if (n.tagName === "BR") continue;
      const onlyImage = n.tagName === "IMG" || n.classList.contains("img-ph") || n.tagName === "A" && n.children.length === 1 && !!n.querySelector(":scope > img") && !(n.textContent ?? "").trim();
      if (!onlyImage) return false;
      images++;
    }
    return images > 0;
  }
  function leadingTitle(content) {
    for (const el2 of Array.from(content.children)) {
      if (el2.tagName === "H1" && el2 instanceof HTMLElement) return el2;
      const lead = isTocMarker(el2.textContent ?? "") || isBadgeLine(el2) || el2.tagName === "PICTURE" || el2.tagName === "P" && !(el2.textContent ?? "").trim() && !el2.querySelector("img");
      if (!lead) return null;
    }
    return null;
  }
  function expandTocMarkers(content) {
    const markers = Array.from(content.querySelectorAll(":scope > p")).filter((p) => isTocMarker(p.textContent ?? ""));
    if (!markers.length) return 0;
    const heads = Array.from(content.querySelectorAll("h2[id], h3[id]"));
    for (const marker of markers) {
      const top = h("ol");
      let sub = null;
      for (const hd of heads) {
        const label = Array.from(hd.childNodes).filter((n) => !(n instanceof Element && n.classList.contains("hd-anchor"))).map((n) => n.textContent ?? "").join("").trim();
        const li = h("li", null, [h("a", { href: "#" + hd.id.replace(/^h-/, ""), text: label })]);
        if (hd.tagName === "H3" && top.lastElementChild) {
          if (!sub) {
            sub = h("ol");
            top.lastElementChild.append(sub);
          }
          sub.append(li);
        } else {
          sub = null;
          top.append(li);
        }
      }
      marker.replaceWith(h("nav", { class: "inline-toc", "aria-label": "Contents" }, heads.length ? [top] : [h("p", { class: "muted", text: "This doc has no sections to list." })]));
    }
    return markers.length;
  }
  function keepHtmlAnchors(html) {
    return html.replace(TAG_RE2, (whole, tag, attrs, close2) => {
      if (!attrs) return whole;
      let kept = false;
      const next2 = attrs.replace(ANCHOR_ATTR_RE, (_m, lead, _name, eq, value) => {
        if (kept) return "";
        kept = true;
        return lead + "data-anchor" + eq + value;
      });
      return "<" + tag + next2 + close2 + ">";
    });
  }
  function deferMedia(html) {
    return html.replace(MEDIA_RE, (_whole, tag, attrs) => "<" + tag + attrs.replace(MEDIA_ATTR_RE, "$1data-$2$3") + ">");
  }
  function isTocMarker(text3) {
    return TOC_MARKERS.has(text3.trim().toLowerCase());
  }
  function diagramFileDoc(path, raw) {
    const lang = DIAGRAM_FILES.find(([re]) => re.test(path))?.[1] ?? (SPEC_RE.test(path) ? /\.json$/i.test(path) ? "json" : "yaml" : void 0);
    if (!lang) return null;
    const longest = (raw.match(/`+/g) ?? []).reduce((n, run3) => Math.max(n, run3.length), 0);
    const fence = "`".repeat(Math.max(3, longest + 1));
    return fence + lang + "\n" + raw.replace(/\s+$/, "") + "\n" + fence + "\n";
  }
  function sigOf(el2, sources2, nonce) {
    const mm = el2.getAttribute("data-mm");
    if (mm && mm.startsWith(nonce + "-")) return "mm:" + (sources2[Number(mm.slice(nonce.length + 1))]?.src ?? "").trim();
    return el2.tagName + ":" + (el2.textContent ?? "").replace(/\s+/g, " ").trim();
  }
  function blockSigs(root, sources2, nonce) {
    const sigs = [];
    const add = (el2) => {
      el2.setAttribute("data-blk", String(sigs.length));
      sigs.push(sigOf(el2, sources2, nonce));
    };
    for (const el2 of Array.from(root.children)) {
      if (el2.tagName === "UL" || el2.tagName === "OL") {
        for (const li of Array.from(el2.children)) add(li);
      } else if (el2.tagName === "TABLE") {
        for (const tr of Array.from(el2.querySelectorAll("tr"))) add(tr);
      } else add(el2);
    }
    return sigs;
  }
  function markChanged(article, changed2, cls = "chg") {
    const roots = [article, els.slidesStage];
    for (const root of roots) for (const el2 of root.querySelectorAll("." + cls)) el2.classList.remove(cls);
    for (const i of changed2) {
      const sel = '[data-blk="' + i + '"]';
      const el2 = article.querySelector(sel) ?? els.slidesStage.querySelector(sel);
      if (!el2 || el2.tagName === "H1") continue;
      (el2.closest(".oa, .code, .table-wrap tr, figure.mm") ?? el2).classList.add(cls);
    }
  }
  var TAG_RE2 = /<([A-Za-z][A-Za-z0-9-]*)(\s[^<>]*?)?(\/?)>/g;
  var ANCHOR_ATTR_RE = /(^|\s)(id|name)(\s*=\s*)("[^"]*"|'[^']*'|[^\s"'=<>`]+)/gi;
  var TOC_MARKERS = /* @__PURE__ */ new Set(["[toc]", "[[toc]]", "[[_toc_]]", "${toc}", "[_toc_]"]);
  var MEDIA_RE = /<(img|source)\b([^<>]*)>/gi;
  var MEDIA_ATTR_RE = /(\s)(src|srcset)(\s*=)/gi;
  var DIAGRAM_FILES = [[/\.(puml|plantuml)$/i, "plantuml"], [/\.(mmd|mermaid)$/i, "mermaid"], [/\.(c4|likec4)$/i, "likec4"]];
  function draft(raw) {
    const fm = splitFrontMatter(raw);
    const nonce = Math.random().toString(36).slice(2, 10);
    const diagrams = [];
    let html;
    try {
      html = renderMarkdown(fm.body, diagrams, nonce, fm.line);
    } catch {
      html = "<pre><code>" + esc(fm.body) + "</code></pre>";
    }
    const content = h("div", { class: "prose" });
    content.innerHTML = purifier().sanitize(html, PURIFY);
    return { meta: fm.meta, content, diagrams, nonce, signatures: blockSigs(content, diagrams, nonce) };
  }
  function renderDoc(raw, path) {
    const d = draft(raw);
    const head2 = h("header", { class: "doc-head" });
    const lifted = leadingTitle(d.content);
    if (lifted) head2.append(lifted);
    else if (!d.content.querySelector("h1")) head2.append(h("h1", { class: "doc-title", text: d.meta.title ? String(d.meta.title) : titleFromPath(path) }));
    if (d.meta.description) head2.append(h("p", { class: "lead", text: String(d.meta.description) }));
    const props = propsStrip(d.meta);
    if (props) head2.append(props);
    assignHeadingIds(h("div", null, [head2, d.content]));
    expandTocMarkers(d.content);
    wrapTables(d.content);
    markCallouts(d.content);
    decorateCode(d.content);
    if (window.Prism && typeof window.Prism.highlightAllUnder === "function") {
      try {
        window.Prism.highlightAllUnder(d.content);
      } catch (e) {
        showBanner(e instanceof Error ? e.message : String(e));
      }
    }
    addHeadingAnchors(d.content, path);
    return { head: head2, content: d.content, title: head2.querySelector("h1")?.textContent?.trim() || titleFromPath(path), signatures: d.signatures, diagrams: d.diagrams, nonce: d.nonce };
  }
  function signaturesOf(text3, path) {
    return draft(diagramFileDoc(path, text3) ?? text3).signatures;
  }
  var diagramMemo = /* @__PURE__ */ new Map();
  function diagramsOf(text3, path) {
    const raw = diagramFileDoc(path, text3) ?? text3;
    const hit = diagramMemo.get(raw);
    if (hit) return hit;
    const fm = splitFrontMatter(raw);
    const found2 = [];
    try {
      renderMarkdown(fm.body, found2, "", fm.line);
    } catch {
      found2.length = 0;
    }
    if (diagramMemo.size >= 64) diagramMemo.delete(diagramMemo.keys().next().value ?? "");
    diagramMemo.set(raw, found2);
    return found2;
  }
  function renderFragment(markdown) {
    return purifier().sanitize(renderMarkdown(splitFrontMatter(markdown).body, [], "g"), PURIFY);
  }

  // src/js/glossary.ts
  var GLOSS_RE = /(^|\/)glossary\.(md|mdx|markdown)$/i;
  var SKIP_SEL = "code, pre, a, h1, h2, h3, h4, h5, h6, button, figure, svg, kbd, .gloss, .props";
  var MAX_MARKS = 300;
  var glossary = null;
  var glossLoad = null;
  function glossaryPath() {
    const paths = knownDocs().paths;
    const hits = paths.filter((p) => GLOSS_RE.test(p));
    const rank = (p) => p.split("/").length * 2 - (/^docs?\//i.test(p) ? 1 : 0);
    hits.sort((a, b) => rank(a) - rank(b) || (a < b ? -1 : 1));
    return hits[0] ?? null;
  }
  function cleanTerm(text3) {
    return (text3 ?? "").replace(/\s+/g, " ").trim().replace(/[:—–-]+$/, "").trim();
  }
  function termsOf(raw) {
    const t = cleanTerm(raw);
    if (t.length < 2 || t.length > 60 || t.split(" ").length > 6 || /^[\p{L}]$/u.test(t)) return [];
    const alias = /^(.*?)\s*\(([^)]+)\)$/.exec(t);
    if (alias) return [cleanTerm(alias[1] ?? ""), cleanTerm(alias[2] ?? "")].filter((s) => s.length >= 2);
    return [t];
  }
  function htmlOf(nodes2) {
    const box2 = h("div");
    for (const n of nodes2) box2.append(n.cloneNode(true));
    const first = box2.firstChild;
    if (first && first.nodeType === Node.TEXT_NODE) first.textContent = (first.textContent ?? "").replace(/^\s*[:—–-]\s*/, "");
    return box2.innerHTML.trim();
  }
  function parseGlossary(src) {
    const box2 = h("div");
    box2.innerHTML = renderFragment(src);
    const out = /* @__PURE__ */ new Map();
    const add = (raw, html, anchor) => {
      if (!html) return;
      for (const term of termsOf(raw ?? "")) {
        const k = term.toLowerCase();
        if (!out.has(k)) out.set(k, { term, html, anchor });
      }
    };
    for (const table of box2.querySelectorAll("table")) {
      for (const tr of table.querySelectorAll("tbody tr")) {
        const cells = tr.querySelectorAll("td");
        const def = cells[1];
        if (cells[0] && def) add(cells[0].textContent, htmlOf(Array.from(def.childNodes)), "");
      }
    }
    for (const el2 of box2.querySelectorAll("p, li")) {
      const lead = el2.firstElementChild;
      if (!lead || lead.tagName !== "STRONG" || el2.firstChild !== lead) continue;
      const rest = Array.from(el2.childNodes).slice(1).filter((n) => !(n instanceof Element && (n.tagName === "UL" || n.tagName === "OL")));
      if (rest.length && /^\s*[:—–-]/.test(rest[0]?.textContent ?? "")) add(lead.textContent, htmlOf(rest), "");
    }
    for (const hd of box2.querySelectorAll("h2, h3, h4")) {
      const next2 = hd.nextElementSibling;
      if (next2 && next2.tagName === "P") add(hd.textContent, next2.innerHTML.trim(), slugify(hd.textContent));
    }
    return out;
  }
  function escapeRe(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  function termRegex(entries) {
    const terms = Array.from(entries.values()).map((e) => e.term).sort((a, b) => b.length - a.length);
    if (!terms.length) return null;
    return new RegExp("(?<![\\p{L}\\p{N}_])(" + terms.map(escapeRe).join("|") + ")(?:e?s)?(?![\\p{L}\\p{N}_])", "giu");
  }
  function isAcronym(term) {
    return /^[\p{Lu}\p{N}&]{2,}$/u.test(term);
  }
  async function loadGlossary(path) {
    const key = state.repoKey;
    if (glossary && glossary.key === key && glossary.path === path) return glossary;
    if (glossLoad && glossLoad.key === key && glossLoad.path === path) return glossLoad.p;
    const p = getFile(path, true).then((src) => {
      const entries = parseGlossary(src);
      const g = { key, path, entries, re: termRegex(entries) };
      if (key === state.repoKey) glossary = g;
      return g;
    }, (e) => {
      if (wbError(e).code === "NOT_FOUND" && key === state.repoKey) glossary = { key, path, entries: /* @__PURE__ */ new Map(), re: null };
      return null;
    });
    glossLoad = { key, path, p };
    return p;
  }
  function decorateTerms(content, g) {
    if (!g.re || content.querySelector(".gloss")) return 0;
    let marks = 0;
    let seen = /* @__PURE__ */ new Set();
    for (const block2 of Array.from(content.children)) {
      if (block2.tagName === "H2") {
        seen = /* @__PURE__ */ new Set();
        continue;
      }
      if (block2.matches(SKIP_SEL)) continue;
      const walker = document.createTreeWalker(block2, NodeFilter.SHOW_TEXT, {
        acceptNode: (n) => n.parentElement && n.parentElement.closest(SKIP_SEL) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
      });
      const texts = [];
      for (let n = walker.nextNode(); n; n = walker.nextNode()) if (n instanceof Text) texts.push(n);
      for (const t of texts) {
        let node = t;
        const re = new RegExp(g.re.source, g.re.flags);
        let m;
        while (marks < MAX_MARKS && (m = re.exec(node.data))) {
          const base = m[1] ?? "";
          const entry = g.entries.get(base.toLowerCase());
          if (!entry || seen.has(entry.term) || isAcronym(entry.term) && base !== entry.term) continue;
          seen.add(entry.term);
          const hit = node.splitText(m.index);
          const after = hit.splitText(m[0].length);
          const span = h("span", { class: "gloss", tabindex: "0", "data-term": entry.term.toLowerCase(), text: hit.data });
          hit.replaceWith(span);
          marks++;
          node = after;
          re.lastIndex = 0;
        }
      }
    }
    return marks;
  }
  async function applyGlossary(content, path, session) {
    const gp = glossaryPath();
    if (!gp || gp === path) return;
    const g = await loadGlossary(gp);
    if (!g || !session.live() || !content.isConnected) return;
    decorateTerms(content, g);
  }
  var tipFor = null;
  var hideTimer;
  function tipEl() {
    let tip = document.getElementById("glossTip");
    if (!tip) {
      tip = h("div", { class: "gloss-tip", id: "glossTip", role: "tooltip", hidden: true });
      tip.addEventListener("mouseenter", () => clearTimeout(hideTimer));
      tip.addEventListener("mouseleave", () => scheduleHide());
      els.app.append(tip);
    }
    return tip;
  }
  function showTip(span) {
    docSession().onEnd(hideTip);
    const g = glossary;
    const entry = g ? g.entries.get(span.getAttribute("data-term") ?? "") : void 0;
    if (!g || !entry) return;
    clearTimeout(hideTimer);
    const tip = tipEl();
    if (tipFor !== span) {
      tip.textContent = "";
      const def = h("div", { class: "gt-def" });
      def.innerHTML = entry.html;
      def.setAttribute("data-doc", g.path);
      const open2 = h("button", { type: "button", class: "gt-src", text: "From " + basename(g.path) });
      open2.addEventListener("click", () => {
        hideTip();
        void openDoc(g.path, entry.anchor ? { hash: entry.anchor } : {});
      });
      tip.append(h("div", { class: "gt-term", text: entry.term }), def, open2);
      tipFor = span;
      span.setAttribute("aria-describedby", "glossTip");
    }
    tip.hidden = false;
    const r = span.getBoundingClientRect();
    const tw = tip.offsetWidth;
    const th = tip.offsetHeight;
    const left2 = Math.max(8, Math.min(window.innerWidth - tw - 8, r.left + r.width / 2 - tw / 2));
    const below = r.bottom + 8 + th < window.innerHeight;
    tip.style.left = Math.round(left2) + "px";
    tip.style.top = Math.round(below ? r.bottom + 8 : r.top - th - 8) + "px";
  }
  function hideTip() {
    clearTimeout(hideTimer);
    const tip = document.getElementById("glossTip");
    if (tip) tip.hidden = true;
    if (tipFor) tipFor.removeAttribute("aria-describedby");
    tipFor = null;
  }
  function scheduleHide() {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(hideTip, 160);
  }
  function bindGlossary() {
    const termOf = (t) => t instanceof Element ? t.closest(".gloss") : null;
    document.addEventListener("mouseover", (e) => {
      const s = termOf(e.target);
      if (s) showTip(s);
    });
    document.addEventListener("mouseout", (e) => {
      if (termOf(e.target) && !termOf(e.relatedTarget)) scheduleHide();
    });
    document.addEventListener("focusin", (e) => {
      const s = termOf(e.target);
      if (s) showTip(s);
      else if (!(e.target instanceof Node && tipEl().contains(e.target))) hideTip();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && tipFor) hideTip();
    }, true);
    els.main.addEventListener("scroll", hideTip, { passive: true });
  }

  // src/js/local-host.ts
  function localHost(kv, prefix, name, defaults = {}) {
    return {
      store: {
        get(key) {
          const raw = kv.getItem(prefix + key);
          if (raw === null) return Promise.resolve(defaults[key] ?? null);
          try {
            return Promise.resolve(JSON.parse(raw));
          } catch {
            return Promise.resolve(null);
          }
        },
        set(key, value) {
          try {
            kv.setItem(prefix + key, JSON.stringify(value));
          } catch {
            return Promise.resolve();
          }
          return Promise.resolve();
        }
      },
      me: () => Promise.resolve({ name })
    };
  }

  // src/js/demo-boot.ts
  async function loadSnapshot(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error("The demo content didn't load (" + String(res.status) + ").");
    return await res.json();
  }
  function demoStorage() {
    return window.localStorage;
  }

  // src/js/snapshot-source.ts
  var WEB_BASE = "https://example.test/";
  function notFound(what) {
    return wbError({ code: "NOT_FOUND", message: "No such file: " + what });
  }
  function decode2(b64) {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function snapshotSource(snap2, opts = {}) {
    const now = opts.now ?? (() => /* @__PURE__ */ new Date());
    const bySlug = new Map(snap2.repos.map((r) => [r.repo.slug, r]));
    const listeners = [];
    function repoOf(slug) {
      const r = bySlug.get(slug);
      if (!r) throw wbError({ code: "NOT_FOUND", message: "Repository " + slug + " was not found." });
      return r;
    }
    function commitHash(r, rev) {
      const ref = r.refs[rev];
      if (ref) return ref;
      if (/^[0-9a-f]{4,64}$/i.test(rev)) {
        const hit = Object.keys(r.commits).filter((h2) => h2.startsWith(rev.toLowerCase()));
        if (hit.length === 1 && hit[0]) return hit[0];
      }
      throw wbError({ code: "NOT_FOUND", message: "Branch " + rev + " was not found." });
    }
    function treeAt(slug, rev) {
      const r = repoOf(slug);
      const c = r.commits[commitHash(r, rev)];
      if (!c) throw wbError({ code: "NOT_FOUND", message: "Commit " + rev + " was not found." });
      return { r, tree: c.tree };
    }
    function blobAt(slug, rev, path) {
      const { r, tree } = treeAt(slug, rev);
      const id = tree[path];
      const blob = id === void 0 ? void 0 : r.blobs[id];
      if (!blob) throw notFound(path);
      return blob;
    }
    function settled(fn) {
      try {
        return Promise.resolve(fn());
      } catch (e) {
        return Promise.reject(wbError(e));
      }
    }
    function read(repo2, rev, path) {
      return settled(() => {
        const b = blobAt(repo2, rev, path);
        if (b.text !== void 0) return b.text;
        return new TextDecoder().decode(decode2(b.b64 ?? ""));
      });
    }
    function list2(repo2, rev, path) {
      return settled(() => {
        const { tree } = treeAt(repo2, rev);
        const dir = path.replace(/^\/+|\/+$/g, "");
        const prefix = dir ? dir + "/" : "";
        if (dir && tree[dir] !== void 0) throw wbError({ code: "NOT_A_FOLDER", message: path + " is not a folder." });
        const seen = /* @__PURE__ */ new Map();
        for (const p of Object.keys(tree)) {
          if (!p.startsWith(prefix)) continue;
          const rest = p.slice(prefix.length);
          const cut = rest.indexOf("/");
          const name = cut < 0 ? rest : rest.slice(0, cut);
          const full = prefix + name;
          if (!seen.has(full)) seen.set(full, { path: full, type: cut < 0 ? "file" : "dir" });
        }
        if (dir && !seen.size) throw notFound(path);
        return { entries: [...seen.values()].sort((a, b) => a.path.localeCompare(b.path)), truncated: false };
      });
    }
    function index(repo2, rev) {
      return settled(() => {
        const { r, tree } = treeAt(repo2, rev);
        return { files: Object.entries(tree).map(([path, id]) => ({ path, size: r.blobs[id]?.size ?? 0 })), complete: true };
      });
    }
    function reachable2(r, head2) {
      const seen = /* @__PURE__ */ new Set();
      const todo = [head2];
      while (todo.length) {
        const h2 = todo.pop();
        if (h2 === void 0 || seen.has(h2)) continue;
        seen.add(h2);
        todo.push(...r.commits[h2]?.parents ?? []);
      }
      return [...seen].sort((a, b) => (r.commits[b]?.date ?? "").localeCompare(r.commits[a]?.date ?? ""));
    }
    function commits(repo2, rev, path, limit) {
      return settled(() => {
        const r = repoOf(repo2);
        const out = [];
        for (const h2 of reachable2(r, commitHash(r, rev))) {
          const c = r.commits[h2];
          if (!c) continue;
          const parent = c.parents[0] === void 0 ? void 0 : r.commits[c.parents[0]];
          if (c.tree[path] === void 0 || c.tree[path] === parent?.tree[path]) continue;
          out.push({ hash: h2, date: c.date, author: c.author, message: c.message });
          if (out.length >= limit) break;
        }
        return out;
      });
    }
    function readBytes(repo2, rev, path) {
      return settled(() => {
        const b = blobAt(repo2, rev, path);
        return b.b64 !== void 0 ? decode2(b.b64) : new TextEncoder().encode(b.text ?? "");
      });
    }
    function webUrl2(repo2, ref, path, folder) {
      const enc = (s) => s.split("/").map(encodeURIComponent).join("/");
      const tail = path ? enc(path) + (folder ? "/" : "") : "";
      return WEB_BASE + encodeURIComponent(snap2.workspace) + "/" + encodeURIComponent(repo2) + "/src/" + encodeURIComponent(ref) + "/" + tail;
    }
    function parseWebUrl(href) {
      const bb = opts.parseLink ? opts.parseLink(href) : null;
      if (bb) return bb.workspace.toLowerCase() === snap2.workspace.toLowerCase() ? { slug: bb.slug, ref: bb.ref, path: bb.path, hash: bb.hash } : null;
      if (!href.startsWith(WEB_BASE)) return null;
      let url;
      try {
        url = new URL(href);
      } catch {
        return null;
      }
      const parts = url.pathname.split("/").slice(1).map((s) => decodeURIComponent(s));
      const [ws, slug, src, ref, ...rest] = parts;
      if (ws !== snap2.workspace || !slug || src !== "src" || !ref) return null;
      return { slug, ref, path: rest.join("/").replace(/\/$/, ""), hash: url.hash.replace(/^#/, "") };
    }
    function prOf(repo2, id) {
      const pr = repoOf(repo2).prs.find((p) => p.id === id);
      if (!pr) throw wbError({ code: "NOT_FOUND", message: "Pull request #" + id + " was not found." });
      return pr;
    }
    const prs2 = {
      list: (repo2) => settled(() => repoOf(repo2).prs.map((p) => ({ id: p.id, title: p.title, source: p.source, destination: p.destination, author: p.author, updated_on: p.updated_on }))),
      get: (repo2, id) => settled(() => {
        const p = prOf(repo2, id);
        return { id: p.id, title: p.title, source: p.source, destination: p.destination, url: WEB_BASE + snap2.workspace + "/" + repo2 + "/pull-requests/" + id, reviewers: p.reviewers.map((v) => ({ ...v })) };
      }),
      comments: (repo2, id) => settled(() => prOf(repo2, id).comments.map(commentOf).filter((c) => !!c)),
      verdict: (repo2, id, approve) => settled(() => {
        const p = prOf(repo2, id);
        const me = p.reviewers.find((v) => v.name === snap2.viewer);
        if (me) me.approved = approve;
        else p.reviewers.push({ name: snap2.viewer, approved: approve });
      }),
      comment: (repo2, id, text3, inline) => settled(() => {
        const p = prOf(repo2, id);
        const next2 = p.comments.reduce((m, c) => Math.max(m, c.id), 0) + 1;
        p.comments.push(inline ? { id: next2, author: snap2.viewer, created_on: now().toISOString(), text: text3, inline } : { id: next2, author: snap2.viewer, created_on: now().toISOString(), text: text3 });
      })
    };
    return {
      repos: () => Promise.resolve(snap2.repos.map((r) => ({ ...r.repo })).sort((a, b) => a.slug.localeCompare(b.slug))),
      read,
      list: list2,
      resolveRev: (repo2, ref) => settled(() => ref.includes("/") ? commitHash(repoOf(repo2), ref) : ref),
      webUrl: webUrl2,
      parseWebUrl,
      status: () => ({ recent: 0, pressure: false, rateUntil: 0, limitUntil: 0, queued: 0 }),
      subscribe: (fn) => {
        listeners.push(fn);
      },
      index,
      commits,
      readBytes,
      prs: prs2
    };
  }

  // src/js/diagram-loader.ts
  function message(e) {
    return describe(e);
  }
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.async = false;
      s.src = src;
      s.onload = () => resolve();
      s.onerror = () => {
        s.remove();
        reject(new Error("Couldn't load " + src));
      };
      document.head.append(s);
    });
  }
  var packPromises = {};
  function base64Bytes(b64) {
    const native = Uint8Array.fromBase64;
    if (typeof native === "function") return native(b64);
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function runScript(code) {
    let failure = null;
    const onError = (ev) => {
      failure = ev.error || new Error(ev.message);
      ev.preventDefault();
    };
    window.addEventListener("error", onError);
    const s = document.createElement("script");
    s.text = code;
    try {
      document.head.append(s);
    } finally {
      window.removeEventListener("error", onError);
      s.remove();
    }
    if (failure) throw failure instanceof Error ? failure : new Error(describe(failure));
  }
  function loadPack(name) {
    let pending2 = packPromises[name];
    if (!pending2) {
      pending2 = (async () => {
        await loadScript("./vendor/" + name + ".pack.js");
        const packs = window.__packs || {};
        const b64 = packs[name];
        if (typeof b64 !== "string") throw new Error("The " + name + " engine did not load.");
        delete packs[name];
        const stream = new Blob([base64Bytes(b64)]).stream().pipeThrough(new DecompressionStream("gzip"));
        const code = await new Response(stream).text();
        runScript(code);
      })().catch((e) => {
        delete packPromises[name];
        throw e;
      });
      packPromises[name] = pending2;
    }
    return pending2;
  }
  var fontsLoaded = null;
  function diagramFonts() {
    fontsLoaded ??= Promise.all(["13px Inter", "600 13px Inter", "italic 13px Inter", '600 13px "Space Grotesk"', '11px "JetBrains Mono"'].map((f) => document.fonts.load(f))).catch(() => null);
    return fontsLoaded;
  }
  function loadMermaid() {
    if (window.mermaid) return Promise.resolve(window.mermaid);
    return loadPack("mermaid").then(() => {
      const m = window.mermaid;
      if (!m) throw new Error("Mermaid did not start.");
      return m;
    });
  }
  function loadPlantUml() {
    if (window.PlantUML) return Promise.resolve(window.PlantUML);
    return loadPack("plantuml").then(() => {
      const p = window.PlantUML;
      if (!p) throw new Error("PlantUML did not start.");
      return p;
    });
  }
  function loadYaml() {
    if (window.jsyaml) return Promise.resolve(window.jsyaml);
    return loadPack("yaml").then(() => {
      const y = window.jsyaml;
      if (!y) throw new Error("The YAML reader did not start.");
      return y;
    });
  }

  // src/js/graph-model.ts
  function splitEnds(body, known) {
    let hit = null;
    for (let i = body.indexOf("_"); i > 0; i = body.indexOf("_", i + 1)) {
      const a = body.slice(0, i);
      const b = body.slice(i + 1);
      if (!known.has(a) || !known.has(b)) continue;
      if (hit) return null;
      hit = [a, b];
    }
    return hit;
  }
  function makeGraph(all3) {
    const edges = all3.filter((e) => e.dir !== "invisible");
    const at = /* @__PURE__ */ new Map();
    const add = (k, e) => {
      const list2 = at.get(k);
      if (list2) list2.push(e);
      else at.set(k, [e]);
    };
    for (const e of edges) {
      add(e.from, e);
      if (e.to !== e.from) add(e.to, e);
    }
    return { edges, at: (k) => at.get(k) ?? [] };
  }
  function roleOf(e, k) {
    if (e.from === e.to) return "self";
    if (e.dir === "none") return "link";
    if (e.dir === "both") return "both";
    return e.from === k ? "out" : "in";
  }
  function neighbourhood(g, k) {
    const edges = /* @__PURE__ */ new Map();
    const nodes2 = /* @__PURE__ */ new Set();
    for (const e of g.at(k)) {
      edges.set(e.id, roleOf(e, k));
      nodes2.add(e.from === k ? e.to : e.from);
    }
    nodes2.delete(k);
    return { edges, nodes: nodes2 };
  }
  function clusterNeighbourhood(g, k, members) {
    const inside2 = new Set(members);
    inside2.add(k);
    const edges = /* @__PURE__ */ new Map();
    const nodes2 = /* @__PURE__ */ new Set();
    for (const e of g.edges) {
      const a = inside2.has(e.from);
      const b = inside2.has(e.to);
      if (!a && !b) continue;
      if (a && b) {
        edges.set(e.id, "inner");
        continue;
      }
      edges.set(e.id, e.dir === "none" ? "link" : e.dir === "both" ? "both" : a ? "out" : "in");
      nodes2.add(a ? e.to : e.from);
    }
    return { edges, nodes: nodes2 };
  }
  function stepFrom(e, n, dir) {
    if (e.dir === "none" || e.dir === "invisible") return null;
    const fwd = e.from === n;
    const back = e.to === n;
    if (dir === "down") return fwd ? e.to : e.dir === "both" && back ? e.from : null;
    return back ? e.from : e.dir === "both" && fwd ? e.to : null;
  }
  function reach(g, k, dir, stop) {
    const seen = /* @__PURE__ */ new Set([k]);
    const used = /* @__PURE__ */ new Set();
    const layers = [{ nodes: [k], edges: [] }];
    let front = [k];
    while (front.length) {
      const next2 = [];
      const edges = [];
      for (const n of front) {
        if (stop && stop.has(n) && n !== k) continue;
        for (const e of g.at(n)) {
          if (used.has(e.id)) continue;
          const go = stepFrom(e, n, dir);
          if (go === null) continue;
          used.add(e.id);
          edges.push(e.id);
          if (!seen.has(go)) {
            seen.add(go);
            next2.push(go);
          }
        }
      }
      if (!edges.length) break;
      layers.push({ nodes: next2, edges });
      front = next2;
    }
    return layers;
  }
  function descendants(parents2) {
    const out = /* @__PURE__ */ new Map();
    for (const [key, first] of parents2) {
      const chain = /* @__PURE__ */ new Set();
      for (let p = first; p !== null; p = parents2.get(p) ?? null) {
        if (p === key || chain.has(p)) return null;
        chain.add(p);
        const set = out.get(p);
        if (set) set.add(key);
        else out.set(p, /* @__PURE__ */ new Set([key]));
      }
    }
    return out;
  }
  var ARROWS = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] };
  function nearest(items, fromId, key) {
    const d = ARROWS[key];
    const from = items.find((i) => i.id === fromId);
    if (!d || !from) return null;
    let best = null;
    let score2 = Infinity;
    for (const it of items) {
      if (it.id === fromId) continue;
      const dx = it.x - from.x;
      const dy = it.y - from.y;
      const along2 = dx * d[0] + dy * d[1];
      if (along2 < 4) continue;
      const s = along2 + 2.5 * Math.abs(dx * d[1] - dy * d[0]);
      if (s < score2) {
        score2 = s;
        best = it.id;
      }
    }
    return best;
  }
  var NAMED = { lt: "<", gt: ">", amp: "&", quot: '"', apos: "'", nbsp: String.fromCharCode(160) };
  function htmlEntity(name) {
    const num3 = /^#(\d+)$/.exec(name);
    const hex = /^#x([\da-f]+)$/i.exec(name);
    if (num3 || hex) {
      const n = num3 ? Number(num3[1]) : parseInt(hex?.[1] ?? "", 16);
      return Number.isInteger(n) && n >= 0 && n <= 1114111 ? String.fromCodePoint(n) : null;
    }
    return NAMED[name] ?? null;
  }
  var MERMAID_CODE = /\uFB02\u00B0\u00B0(\d+)\u00B6\u00DF|\uFB02\u00B0(\w+)\u00B6\u00DF|#(\d+);|#([a-z]\w*);/gi;
  var ENTITY = /&(#x[\da-f]+|#\d+|\w+);/gi;
  function decodeEntities(text3) {
    return text3.replace(ENTITY, (m, name) => htmlEntity(name) ?? m);
  }
  function textSignature(text3) {
    return text3.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
  }
  function signature(label, decode5 = decodeEntities) {
    const marked = label.replace(MERMAID_CODE, (_m, a, b, c, d) => {
      const num3 = a ?? c;
      return "&" + (num3 === void 0 ? b ?? d ?? "" : "#" + num3) + ";";
    });
    const html = marked.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]*>/g, "").replace(/\bfa[bklrs]?:fa-[\w-]+/g, "");
    return textSignature(decode5(html).replace(/\\n/g, " "));
  }
  var MAX_LAPS = 12;
  var isEnd = (key) => /(^|_)end$/.test(key);
  function stateLaps(edges) {
    const fwd = edges.filter((e) => e.dir === "fwd");
    const entered = new Set(fwd.filter((e) => e.from !== e.to).map((e) => e.to));
    const starts = [...new Set(fwd.map((e) => e.from))].filter((n) => !entered.has(n));
    const laps = [];
    const walk2 = (at, used, taken) => {
      if (laps.length >= MAX_LAPS) return;
      const next2 = fwd.filter((e) => e.from === at && !used.has(e.index));
      if (!next2.length) {
        if (taken.length) laps.push(taken);
        return;
      }
      for (const e of next2) walk2(e.to, new Set(used).add(e.index), [...taken, e.index]);
    };
    for (const s of starts) walk2(s, /* @__PURE__ */ new Set(), []);
    const endsWell = (lap) => {
      const last = fwd.find((e) => e.index === lap[lap.length - 1]);
      return last && isEnd(last.to) ? 0 : 1;
    };
    return laps.sort((a, b) => endsWell(a) - endsWell(b) || a.length - b.length);
  }
  var MAX_COMETS_PER_STEP = 8;
  var capped = (steps) => steps.flatMap((step2) => {
    if (step2.edges.length <= MAX_COMETS_PER_STEP) return [step2];
    const parts = [];
    for (let i = 0; i < step2.edges.length; i += MAX_COMETS_PER_STEP) parts.push({ ...step2, edges: step2.edges.slice(i, i + MAX_COMETS_PER_STEP), ring: i ? [] : step2.ring });
    return parts;
  });
  var forward = (edges) => edges.filter((e) => e.dir === "fwd");
  var sources = (fwd) => {
    const entered = new Set(fwd.filter((e) => e.from !== e.to).map((e) => e.to));
    return [...new Set(fwd.map((e) => e.from))].filter((n) => !entered.has(n));
  };
  function tokenPlan(edges) {
    const fwd = forward(edges);
    const entered = new Set(fwd.filter((e) => e.from !== e.to).map((e) => e.to));
    const byIndex = new Map(fwd.map((e) => [e.index, e]));
    return stateLaps(edges).map((lap) => lap.map((i) => {
      const from = byIndex.get(i)?.from ?? "";
      const exits2 = fwd.filter((e) => e.from === from && (e.from !== e.to || e.index === i)).map((e) => e.index);
      return { edges: [i], ring: entered.has(from) ? [from] : [], pulse: false, preview: exits2.length > 1 ? exits2 : [] };
    }));
  }
  function forkPlan(edges) {
    const fwd = forward(edges);
    const used = /* @__PURE__ */ new Set();
    const seen = new Set(sources(fwd));
    let front = [...seen];
    const steps = [];
    while (front.length) {
      const here = front;
      const leaving = here.flatMap((n) => fwd.filter((e) => e.from === n && !used.has(e.index)));
      if (!leaving.length) break;
      for (const e of leaving) used.add(e.index);
      const ring = here.filter((n) => fwd.filter((e) => e.from === n).length > 1);
      steps.push({ edges: leaving.map((e) => e.index), ring, pulse: true, preview: [] });
      front = [...new Set(leaving.map((e) => e.to))].filter((n) => !seen.has(n));
      for (const n of front) seen.add(n);
    }
    return steps.length ? [capped(steps)] : [];
  }
  function wavePlan(edges) {
    const fwd = forward(edges);
    const starts = sources(fwd);
    const back = /* @__PURE__ */ new Set();
    const state2 = /* @__PURE__ */ new Map();
    const visit = (n) => {
      state2.set(n, 1);
      for (const e of fwd) {
        if (e.from !== n) continue;
        const s = state2.get(e.to);
        if (s === 1) back.add(e.index);
        else if (!s) visit(e.to);
      }
      state2.set(n, 2);
    };
    for (const s of starts) if (!state2.has(s)) visit(s);
    const depth = new Map(starts.map((s) => [s, 0]));
    for (let pass = 0; pass <= fwd.length; pass++) {
      let moved = false;
      for (const e of fwd) {
        const d = depth.get(e.from);
        if (back.has(e.index) || d === void 0) continue;
        const t = depth.get(e.to);
        if (t === void 0 || t < d + 1) {
          depth.set(e.to, d + 1);
          moved = true;
        }
      }
      if (!moved) break;
    }
    for (const s of starts) {
      const later = fwd.filter((e) => e.from === s).map((e) => depth.get(e.to)).filter((d) => d !== void 0);
      if (later.length) depth.set(s, Math.max(depth.get(s) ?? 0, Math.min(...later) - 1));
    }
    const waves = [];
    for (const e of fwd) {
      const d = depth.get(e.from);
      if (back.has(e.index) || d === void 0 || depth.get(e.to) === void 0) continue;
      (waves[d] ??= []).push(e.index);
    }
    const steps = waves.filter((w) => w.length).map((w) => ({ edges: w, ring: [], pulse: false, preview: [] }));
    return steps.length ? [capped(steps)] : [];
  }

  // src/js/graph-enhance.ts
  var NS = "http://www.w3.org/2000/svg";
  var TOL = 14;
  var T = { fade: 180, draw: 320, step: 170, traceMax: 2e3, hoverIn: 90, hoverOut: 140 };
  var EASE = "cubic-bezier(.2,0,0,1)";
  var OWN_CLASS = /^gx(-|$)/;
  var live = /* @__PURE__ */ new WeakMap();
  function hasFromText(v) {
    return isRecord(v) && typeof v.getDiagramFromText === "function";
  }
  function hasData(v) {
    return isRecord(v) && typeof v.getData === "function";
  }
  function parsedNode(v) {
    const id = stringAt(v, "id");
    if (!isRecord(v) || id === void 0) return null;
    return { id, parentId: stringAt(v, "parentId") || null, isGroup: v.isGroup === true, label: stringAt(v, "label") ?? "", shape: stringAt(v, "shape") ?? "", domId: stringAt(v, "domId") ?? "", alias: stringAt(v, "alias") ?? "" };
  }
  function parsedEdge(v) {
    const id = stringAt(v, "id");
    const start2 = stringAt(v, "start");
    const end = stringAt(v, "end");
    if (id === void 0 || start2 === void 0 || end === void 0) return null;
    const invisible = ["thickness", "pattern", "stroke"].some((k) => stringAt(v, k) === "invisible");
    return { id, start: start2, end, label: stringAt(v, "label") ?? "", invisible };
  }
  async function parsedGraph(mermaid, renderedText) {
    try {
      const api2 = isRecord(mermaid) ? mermaid.mermaidAPI : void 0;
      if (!hasFromText(api2)) return null;
      const diagram = await api2.getDiagramFromText(renderedText);
      const db = isRecord(diagram) ? diagram.db : void 0;
      if (!hasData(db)) return null;
      const data = db.getData();
      const nodes2 = arrayAt(data, "nodes").map(parsedNode);
      const edges = arrayAt(data, "edges").map(parsedEdge);
      const goodNodes = nodes2.filter((n) => n !== null);
      const goodEdges = edges.filter((e) => e !== null);
      if (goodNodes.length !== nodes2.length || goodEdges.length !== edges.length) return null;
      return { nodes: goodNodes, edges: goodEdges };
    } catch {
      return null;
    }
  }
  var refuse = (reason) => ({ ok: false, reason });
  var own = (el2) => !el2.closest("foreignObject");
  var all = (root, sel) => Array.from(root.querySelectorAll(sel)).filter(own);
  var textOf = (el2) => (el2?.textContent ?? "").replace(/\s+/g, " ").trim();
  var tokens = (el2) => (el2.getAttribute("class") ?? "").split(/\s+/);
  var hasToken = (el2, t) => tokens(el2).includes(t);
  var errorText = (err) => err instanceof Error ? err.message : String(err);
  var pad = null;
  function domDecode(html) {
    pad ??= document.createElement("textarea");
    pad.innerHTML = html.replace(/</g, "&lt;");
    return pad.value;
  }
  var labelSignature = (label) => signature(label, domDecode);
  function typeOf(svg2) {
    const r = svg2.getAttribute("aria-roledescription") ?? "";
    return /^flowchart/.test(r) ? "flow" : r === "stateDiagram" ? "state" : r === "er" ? "er" : null;
  }
  function shortLabel(el2, key, type, kind) {
    if (type === "er") return key;
    const empty = !textOf(el2);
    if (/(^|_)start$/.test(key) && empty) return key === "root_start" ? "start" : "start of " + key.replace(/_start$/, "");
    if (/(^|_)end$/.test(key) && empty) return key === "root_end" ? "end" : "end of " + key.replace(/_end$/, "");
    const lab = kind === "cluster" ? el2.querySelector(".cluster-label") ?? el2.querySelector(".label") : el2.querySelector(".label");
    const bold = lab?.querySelector("b");
    const from = bold && textOf(bold) ? bold : lab ?? el2;
    const walk2 = document.createTreeWalker(from, NodeFilter.SHOW_TEXT);
    const parts = [];
    while (walk2.nextNode()) parts.push(walk2.currentNode.nodeValue ?? "");
    return parts.join(" ").replace(/\s+/g, " ").trim();
  }
  function readStamp(stamp) {
    let v;
    try {
      v = JSON.parse(stamp);
    } catch {
      return null;
    }
    if (!Array.isArray(v) || v.length !== 2) return null;
    const a = v[0];
    const b = v[1];
    return typeof a === "string" && typeof b === "string" ? [a, b] : null;
  }
  function readGraph(svg2, graph) {
    const type = typeOf(svg2);
    if (!type) return "not a flowchart, state or ER diagram";
    const sid = svg2.id;
    if (!sid) return "the svg has no id, so node ids cannot be read";
    const items = /* @__PURE__ */ new Map();
    const put = (key, el2, kind, label) => {
      if (!(el2 instanceof SVGGraphicsElement)) return key + " is not drawn as an SVG shape";
      if (items.has(key)) return "two elements map to the id " + key;
      items.set(key, { key, el: el2, kind, label: label || shortLabel(el2, key, type, kind), parent: null });
      return null;
    };
    const parsedById = new Map((graph?.nodes ?? []).map((n) => [n.id, n]));
    const names2 = /* @__PURE__ */ new Map();
    const rename = (raw) => names2.get(raw) ?? raw;
    const byDom = /* @__PURE__ */ new Map();
    const noteIds = /* @__PURE__ */ new Set();
    for (const n of graph?.nodes ?? []) {
      if (n.shape === "note") {
        noteIds.add(n.id);
        if (n.domId) byDom.set(sid + "-" + n.domId, n);
      } else if (n.isGroup && type === "flow") byDom.set(sid + "-" + n.id, n);
    }
    const notes = /* @__PURE__ */ new Map();
    const pre = sid + "-" + (type === "flow" ? "flowchart-" : type === "state" ? "state-" : "");
    for (const el2 of all(svg2, "g.node")) {
      const parsed = byDom.get(el2.id);
      if (parsed && parsed.shape === "note") {
        if (!hasToken(el2, "statediagram-note") || !(el2 instanceof SVGGraphicsElement)) return "the note " + parsed.id + " is not drawn as a note";
        notes.set(parsed.id, el2);
        continue;
      }
      if (hasToken(el2, "statediagram-note")) return "a note is drawn that the parsed graph does not have";
      if (parsed) {
        const err2 = put(parsed.id, el2, "cluster");
        if (err2) return err2;
        continue;
      }
      if (!el2.id.startsWith(pre)) continue;
      const rest = el2.id.slice(pre.length);
      if (type === "er") {
        const parsedEntity = parsedById.get(rest);
        const name = parsedEntity?.label || rest.replace(/^entity-/, "").replace(/-\d+$/, "");
        names2.set(rest, name);
        const err2 = put(name, el2, "node", parsedEntity?.alias || name);
        if (err2) return err2;
        continue;
      }
      const err = put(rest.replace(/-\d+$/, ""), el2, "node");
      if (err) return err;
    }
    for (const el2 of all(svg2, "g.cluster, g.statediagram-cluster")) {
      const key = el2.getAttribute("data-id") || (el2.id.startsWith(sid + "-") ? el2.id.slice(sid.length + 1) : "");
      if (!key) return "a subgraph has no readable id";
      const err = put(key, el2, "cluster");
      if (err) return err;
    }
    if (!items.size) return "no nodes found";
    const known = new Set(items.keys());
    const fromGraph = /* @__PURE__ */ new Map();
    const order = /* @__PURE__ */ new Map();
    if (graph) {
      graph.edges.forEach((e, i) => {
        fromGraph.set(e.id, e);
        order.set(e.id, i);
      });
      if (fromGraph.size !== graph.edges.length) return "the parsed graph repeats an edge id";
      for (const n of graph.nodes) {
        const it = items.get(rename(n.id));
        if (it && n.parentId) it.parent = rename(n.parentId);
      }
    }
    const labels = /* @__PURE__ */ new Map();
    for (const l of all(svg2, "g.edgeLabel > g.label[data-id]")) {
      const id = l.getAttribute("data-id") ?? "";
      const box2 = l.parentElement;
      if (labels.has(id)) return "two edge labels claim the edge " + id;
      if (!(box2 instanceof SVGGraphicsElement)) return "the label of " + id + " is not an SVG group";
      labels.set(id, box2);
    }
    const edges = [];
    const noteLinks = [];
    const bad = [];
    const seen = /* @__PURE__ */ new Set();
    const paths = all(svg2, "g.edgePaths > path");
    for (const p of paths) {
      const id = p.getAttribute("data-id");
      if (!id) return "an edge has no data-id";
      if (!(p instanceof SVGPathElement)) return "the edge " + id + " is not a path";
      if (seen.has(id)) return "two edges share the id " + id;
      seen.add(id);
      const given = fromGraph.get(id);
      if (graph && !given) {
        bad.push(id + " is not in the parsed graph");
        continue;
      }
      const toNote = given ? noteIds.has(given.end) || noteIds.has(given.start) : false;
      if (toNote !== hasToken(p, "note-edge")) {
        bad.push(id + ": the parsed graph and the SVG disagree on whether it links a note");
        continue;
      }
      if (given && toNote) {
        const noteKey = noteIds.has(given.end) ? given.end : given.start;
        const owner = noteKey === given.end ? given.start : given.end;
        const noteEl = notes.get(noteKey);
        if (!noteEl || !known.has(owner)) {
          bad.push(id + " links a note to something that is not drawn");
          continue;
        }
        noteLinks.push({ id, owner, el: p, note: noteEl, label: labels.get(id) ?? null });
        continue;
      }
      let split = null;
      if (type === "flow" && /^L_.+_\d+$/.test(id)) split = splitEnds(id.slice(2).replace(/_\d+$/, ""), known);
      if (type === "er" && /^id_.+_\d+$/.test(id)) {
        const raw = splitEnds(id.slice(3).replace(/_\d+$/, ""), new Set(names2.keys()));
        split = raw ? [rename(raw[0]), rename(raw[1])] : null;
      }
      const parsedEnds = given ? [rename(given.start), rename(given.end)] : null;
      if (parsedEnds && split && (parsedEnds[0] !== split[0] || parsedEnds[1] !== split[1])) {
        bad.push(id + ": parsed graph and SVG disagree on its ends");
        continue;
      }
      const stamp = p.getAttribute("data-gx-ends");
      const ends = parsedEnds ?? (stamp ? readStamp(stamp) : split);
      if (!ends) {
        bad.push(id + " cannot be tied to two nodes" + (type === "state" ? " (state edges need the parsed graph)" : ""));
        continue;
      }
      if (!known.has(ends[0]) || !known.has(ends[1])) {
        bad.push(id + " points at a node that is not drawn");
        continue;
      }
      const invisible = hasToken(p, "edge-thickness-invisible");
      if (given && given.invisible !== invisible) {
        bad.push(id + ": the parsed graph and the SVG disagree on whether it is drawn");
        continue;
      }
      const ms = p.hasAttribute("marker-start");
      const me = p.hasAttribute("marker-end");
      const dir = invisible ? "invisible" : type === "er" ? "none" : ms && me ? "both" : me ? "fwd" : ms ? "back" : "none";
      const [a, b] = ends;
      const from = dir === "back" ? b : a;
      const to = dir === "back" ? a : b;
      edges.push({ id, from, to, dir: dir === "back" ? "fwd" : dir, el: p, label: labels.get(id) ?? null, ends, want: given ? given.label : null, index: graph ? order.get(id) ?? edges.length : edges.length });
    }
    if (bad.length) return (bad.length > 1 ? bad.length + " of " + paths.length + " edges unresolved; first: " : "edge ") + (bad[0] ?? "");
    if (graph && graph.edges.length !== edges.length + noteLinks.length) return "the parsed graph has " + graph.edges.length + " edges, the SVG " + (edges.length + noteLinks.length);
    for (const id of labels.keys()) if (!seen.has(id)) return "an edge label belongs to no drawn edge (" + id + ")";
    edges.sort((x, y) => x.index - y.index);
    for (const it of items.values()) {
      const stamp = it.el.getAttribute("data-gx-parent");
      if (!it.parent && stamp) it.parent = stamp;
    }
    if (type === "state") {
      for (const it of items.values()) {
        if (it.kind !== "cluster") continue;
        const root = it.el.closest("g.root");
        if (!root || !root.parentElement?.closest("g.root")) continue;
        for (const n of all(root, ":scope > g.nodes > g.node, :scope > g.nodes > g.root > g.clusters > g.statediagram-cluster")) {
          for (const o of items.values()) if (o.el === n && !o.parent) o.parent = it.key;
        }
      }
    }
    for (const it of items.values()) {
      if (!it.parent) continue;
      if (items.get(it.parent)?.kind !== "cluster") return it.key + " sits in " + it.parent + ", which is not a drawn subgraph";
    }
    if (!descendants(new Map([...items.values()].map((it) => [it.key, it.parent])))) return "the subgraphs nest in a loop";
    const graphNodes = new Map((graph?.nodes ?? []).map((n) => [rename(n.id), n]));
    const membership = !!graph || type === "state" || [...items.values()].some((i) => i.el.hasAttribute("data-gx-parent"));
    return { type, items, edges, notes: noteLinks, graphNodes, membership };
  }
  function toRoot(svg2, el2) {
    const a = svg2.getScreenCTM();
    const b = el2.getScreenCTM();
    return a && b ? a.inverse().multiply(b) : null;
  }
  function atOriginal(els2, fn) {
    const moved = els2.filter((el2) => el2.hasAttribute("data-dg-transform"));
    const now = moved.map((el2) => el2.getAttribute("transform"));
    for (const el2 of moved) {
      const was = el2.getAttribute("data-dg-transform") ?? "";
      if (was) el2.setAttribute("transform", was);
      else el2.removeAttribute("transform");
    }
    try {
      return fn();
    } finally {
      moved.forEach((el2, i) => {
        const v = now[i];
        if (typeof v === "string") el2.setAttribute("transform", v);
        else el2.removeAttribute("transform");
      });
    }
  }
  function laidOutAt(svg2, label) {
    return atOriginal([label, ...Array.from(label.querySelectorAll(":scope > g.label"))], () => {
      const m = toRoot(svg2, label);
      if (!m) return null;
      const b = label.getBBox();
      return new DOMPoint(b.x + b.width / 2, b.y + b.height / 2).matrixTransform(m);
    });
  }
  function shapeOf2(el2) {
    if (!hasToken(el2, "cluster")) return el2;
    const rect = el2.querySelector(":scope > rect");
    return rect instanceof SVGGraphicsElement ? rect : el2;
  }
  function boxOf(svg2, item) {
    const el2 = shapeOf2(item);
    const m = toRoot(svg2, el2);
    if (!m) return null;
    const b = el2.getBBox();
    const pts = [[b.x, b.y], [b.x + b.width, b.y], [b.x, b.y + b.height], [b.x + b.width, b.y + b.height]].map(([x = 0, y = 0]) => new DOMPoint(x, y).matrixTransform(m));
    const xs = pts.map((p) => p.x);
    const ys = pts.map((p) => p.y);
    return { x: Math.min(...xs), y: Math.min(...ys), r: Math.max(...xs), b: Math.max(...ys) };
  }
  var gap = (p, r) => Math.hypot(Math.max(r.x - p.x, 0, p.x - r.r), Math.max(r.y - p.y, 0, p.y - r.b));
  var inside = (p, r) => p.x > r.x && p.x < r.r && p.y > r.y && p.y < r.b;
  var reachOf = (p, r, cluster) => cluster && inside(p, r) ? Math.min(p.x - r.x, r.r - p.x, p.y - r.y, r.b - p.y) : gap(p, r);
  var within = (a, b) => a.x >= b.x - 1 && a.r <= b.r + 1 && a.y >= b.y - 1 && a.b <= b.b + 1;
  var distTo = (p, pts) => pts.reduce((d, q2) => Math.min(d, Math.hypot(p.x - q2.x, p.y - q2.y)), Infinity);
  function endsOf(svg2, path) {
    const m = toRoot(svg2, path);
    if (!m) return null;
    const len = path.getTotalLength();
    return [path.getPointAtLength(0).matrixTransform(m), path.getPointAtLength(len).matrixTransform(m)];
  }
  function layoutPoint(q2, m) {
    if (!isRecord(q2) || typeof q2.x !== "number" || typeof q2.y !== "number") return null;
    return new DOMPoint(q2.x, q2.y).matrixTransform(m);
  }
  function layoutPoints(svg2, path) {
    const raw = path.getAttribute("data-points");
    const m = toRoot(svg2, path);
    if (!raw || !m) return null;
    let v;
    try {
      v = JSON.parse(atob(raw));
    } catch {
      return null;
    }
    if (!Array.isArray(v) || !v.length) return null;
    const out = [];
    for (const q2 of v) {
      const p = layoutPoint(q2, m);
      if (!p) return null;
      out.push(p);
    }
    return out;
  }
  function verify(svg2, model) {
    if (!svg2.getScreenCTM() || !svg2.getClientRects().length) return "the diagram is not laid out (hidden?), so it cannot be checked; enhance it once it is shown";
    const { items, edges, type, graphNodes } = model;
    const box2 = /* @__PURE__ */ new Map();
    for (const it of items.values()) {
      const b = boxOf(svg2, it.el);
      if (!b) return "the diagram is not laid out, so " + it.key + " cannot be measured";
      box2.set(it.key, b);
    }
    const anchors = /* @__PURE__ */ new Map();
    let anchored = true;
    for (const e of edges) {
      const pts = layoutPoints(svg2, e.el);
      if (pts) anchors.set(e.id, pts);
      else anchored = false;
    }
    let worst = 0;
    const said = /* @__PURE__ */ new Map();
    const spot = /* @__PURE__ */ new Map();
    for (const e of edges) {
      const pts = endsOf(svg2, e.el);
      const [a, b] = e.ends;
      const ba = box2.get(a);
      const bb = box2.get(b);
      if (!pts || !ba || !bb) return "edge " + e.id + " cannot be measured";
      const [p0, p1] = pts;
      const ca = items.get(a)?.kind === "cluster";
      const cb = items.get(b)?.kind === "cluster";
      const d0 = reachOf(p0, ba, ca);
      const d1 = reachOf(p1, bb, cb);
      if (!(Math.max(d0, d1) <= TOL)) return "edge " + e.id + " does not start at " + a + " and end at " + b + " (" + Math.round(Math.max(d0, d1)) + " off)";
      if (a !== b && !(d0 + d1 < reachOf(p0, bb, cb) + reachOf(p1, ba, ca))) return "edge " + e.id + " fits its ends swapped at least as well";
      worst = Math.max(worst, d0, d1);
      const text3 = textSignature(textOf(e.label));
      said.set(e.id, text3);
      if (e.want !== null && labelSignature(e.want) !== text3) return "edge " + e.id + `'s label reads "` + textOf(e.label) + '", the parsed graph says otherwise';
      const mine = anchors.get(e.id);
      if (!e.label || !text3 || !anchored || !mine) continue;
      const c = laidOutAt(svg2, e.label);
      if (!c) return "the label of " + e.id + " cannot be measured";
      const near = distTo(c, mine);
      let other = Infinity;
      for (const o of edges) if (o !== e) other = Math.min(other, distTo(c, anchors.get(o.id) ?? []));
      spot.set(e.id, { ok: e.from === e.to ? near < other : near <= 1.5 && other > 1.5, other });
    }
    for (const e of edges) {
      const s = spot.get(e.id);
      if (!s || s.ok) continue;
      const text3 = said.get(e.id);
      const twins = edges.filter((o) => o !== e && said.get(o.id) === text3);
      const sure = e.want !== null && s.other > 1.5 && twins.every((o) => spot.get(o.id)?.ok === true);
      if (!sure) return "edge " + e.id + "'s label is not anchored on that edge";
    }
    for (const n of model.notes) {
      const pts = endsOf(svg2, n.el);
      const ob = box2.get(n.owner);
      const nb = boxOf(svg2, n.note);
      if (!pts || !ob || !nb) return "the note link " + n.id + " cannot be measured";
      const [p0, p1] = pts;
      if (Math.min(Math.max(gap(p0, ob), gap(p1, nb)), Math.max(gap(p0, nb), gap(p1, ob))) > TOL) return "the note link " + n.id + " does not join " + n.owner + " and its note";
    }
    for (const it of items.values()) {
      const parsedItem = graphNodes.get(it.key);
      const want = parsedItem && type === "er" && parsedItem.alias ? { label: parsedItem.alias } : parsedItem;
      const lab = it.kind === "cluster" ? it.el.querySelector(".cluster-label") ?? (hasToken(it.el, "node") ? it.el.querySelector(".label") : null) : it.el.querySelector(".label") ?? it.el;
      const got = textSignature(textOf(lab));
      if (want && want.label && got) {
        const w = labelSignature(want.label);
        if (type === "er" ? !got.startsWith(w) : got !== w) return (it.kind === "cluster" ? "subgraph " : "node ") + it.key + ' reads "' + textOf(lab) + '", the parsed graph says otherwise';
      }
      if (it.kind !== "cluster" || !model.membership) continue;
      const cb = box2.get(it.key);
      if (!cb) continue;
      for (const o of items.values()) {
        if (o === it) continue;
        let up = o.parent;
        while (up && up !== it.key) up = items.get(up)?.parent ?? null;
        const ob = box2.get(o.key);
        if (!ob) continue;
        const centre3 = { x: (ob.x + ob.r) / 2, y: (ob.y + ob.b) / 2 };
        if (up && !within(ob, cb)) return o.key + " should be inside the subgraph " + it.key + " but is drawn outside it";
        if (!up && o.kind === "node" && inside(centre3, cb)) return o.key + " is drawn inside the subgraph " + it.key + " but is not a member";
      }
    }
    const how = [edges.some((e) => e.want !== null) ? "text" : "", anchored && edges.length ? "anchor" : ""].filter(Boolean);
    return { worst, labels: how.join(" and ") || "unchecked" };
  }
  function withTokens(el2, add) {
    const cur = el2.getAttribute("class");
    const have = (cur ?? "").split(/\s+/);
    const missing = add.filter((c) => !have.includes(c));
    if (!missing.length) return cur ?? "";
    return (cur ? cur + " " : "") + missing.join(" ");
  }
  function remember(saved, el2, name) {
    let j = saved.get(el2);
    if (!j) {
      j = /* @__PURE__ */ new Map();
      saved.set(el2, j);
    }
    if (!j.has(name)) j.set(name, el2.getAttribute(name));
  }
  function putBack(saved) {
    for (const [el2, j] of saved) {
      for (const [name, v] of j) {
        if (v === null) el2.removeAttribute(name);
        else if (el2.getAttribute(name) !== v) el2.setAttribute(name, v);
      }
    }
    saved.clear();
  }
  function strip(svg2) {
    for (const el2 of all(svg2, ".gx-ov, .gx-ring, .gx-mk")) el2.remove();
    for (const el2 of all(svg2, "[data-gx-item]")) for (const a of ["tabindex", "role", "aria-label", "data-gx-item"]) el2.removeAttribute(a);
    for (const el2 of [svg2, ...all(svg2, "[class]")]) {
      const cls = el2.getAttribute("class");
      if (cls === null) continue;
      const kept = cls.split(" ").filter((t) => !OWN_CLASS.test(t)).join(" ");
      if (kept === cls) continue;
      if (kept.trim()) el2.setAttribute("class", kept);
      else el2.removeAttribute("class");
    }
    if (svg2.hasAttribute("data-gx-tab")) {
      svg2.removeAttribute("tabindex");
      svg2.removeAttribute("data-gx-tab");
    }
  }
  function enhanceGraph(svg2, opts = {}) {
    live.get(svg2)?.destroy();
    if (hasToken(svg2, "gx")) strip(svg2);
    if (all(svg2, "[class]").some((el2) => tokens(el2).some((t) => OWN_CLASS.test(t)))) return refuse("the diagram uses a class name starting with gx, which the highlight needs for itself");
    let model;
    let check;
    try {
      model = readGraph(svg2, opts.graph ?? null);
      if (typeof model === "string") return refuse(model);
      check = verify(svg2, model);
      if (typeof check === "string") return refuse(check);
    } catch (err) {
      return refuse("could not read the diagram: " + errorText(err));
    }
    const base = /* @__PURE__ */ new Map();
    const offs = [];
    try {
      return wire(svg2, opts, model, check, base, offs);
    } catch (err) {
      for (const off of offs) off();
      putBack(base);
      live.delete(svg2);
      return refuse("could not enhance the diagram: " + errorText(err));
    }
  }
  function wire(svg2, opts, model, check, base, offs) {
    const { items, edges, type } = model;
    const g = makeGraph(edges);
    const byId = new Map(edges.map((e) => [e.id, e]));
    const members = descendants(new Map([...items.values()].map((it) => [it.key, it.parent]))) ?? /* @__PURE__ */ new Map();
    const focusable = [...items.values()].filter((it) => it.kind === "node" || members.has(it.key));
    const clusterIds = new Set([...items.values()].filter((i) => i.kind === "cluster").map((i) => i.key));
    const attached = /* @__PURE__ */ new Map();
    for (const n of model.notes) {
      const list2 = attached.get(n.owner) ?? [];
      list2.push(n.note, n.el);
      if (n.label) list2.push(n.label);
      attached.set(n.owner, list2);
    }
    const itemOf = (key) => {
      const it = items.get(key);
      if (!it) throw new Error("unknown item " + key);
      return it;
    };
    const setBase = (el2, name, value) => {
      remember(base, el2, name);
      el2.setAttribute(name, value);
    };
    const idle = /* @__PURE__ */ new Map();
    const fleeting = /* @__PURE__ */ new Set();
    offs.push(() => reset());
    const setNow = (el2, name, value) => {
      if (el2.getAttribute(name) === value) return;
      remember(idle, el2, name);
      el2.setAttribute(name, value);
    };
    const markNow = (el2, ...cls) => setNow(el2, "class", withTokens(el2, cls));
    const make = (tag, after) => {
      const el2 = document.createElementNS(NS, tag);
      if (!(el2 instanceof SVGGraphicsElement)) throw new Error("cannot draw a " + tag);
      after.after(el2);
      fleeting.add(el2);
      return el2;
    };
    for (const e of edges) setBase(e.el, "data-gx-ends", JSON.stringify(e.ends));
    for (const it of items.values()) if (it.parent) setBase(it.el, "data-gx-parent", it.parent);
    setBase(svg2, "class", withTokens(svg2, opts.motion === false ? ["gx", "gx-still"] : ["gx"]));
    if (!svg2.hasAttribute("tabindex")) {
      setBase(svg2, "tabindex", "-1");
      setBase(svg2, "data-gx-tab", "");
    }
    const elOf = /* @__PURE__ */ new Map();
    for (const it of focusable) {
      const lab = it.kind === "cluster" ? it.el.querySelector(".cluster-label") : null;
      const el2 = lab instanceof SVGGraphicsElement ? lab : it.el;
      setBase(el2, "data-gx-item", it.key);
      setBase(el2, "tabindex", "-1");
      setBase(el2, "role", "button");
      setBase(el2, "aria-label", it.label || it.key);
      elOf.set(it.key, el2);
    }
    let spots = null;
    const positions2 = () => spots ?? (spots = focusable.map((it, i) => {
      const b = boxOf(svg2, it.el);
      return b ? { id: it.key, x: (b.x + b.r) / 2, y: it.kind === "cluster" ? b.y + 12 : (b.y + b.b) / 2 } : { id: it.key, x: i, y: 0 };
    }));
    const firstKey = [...positions2()].sort((a, b) => a.y - b.y || a.x - b.x)[0]?.id ?? null;
    const firstEl = firstKey === null ? null : elOf.get(firstKey) ?? null;
    if (firstEl) setBase(firstEl, "tabindex", "0");
    const reduced6 = () => opts.motion === false || typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = opts.root && opts.root.contains(svg2) ? opts.root : svg2;
    let sel = null;
    let timers = [];
    let anims = [];
    const markers = /* @__PURE__ */ new Map();
    let traceDone = null;
    let dead = false;
    const finishTrace = (done) => {
      const f = traceDone;
      traceDone = null;
      if (f) f(done);
    };
    const unit = () => {
      const m = svg2.getScreenCTM();
      const s = m ? Math.hypot(m.a, m.b) : 1;
      return 1 / (s || 1);
    };
    function marker(url, role, width) {
      const m = /^url\(#(.+)\)$/.exec(url ?? "");
      const ref = m?.[1];
      if (!ref) return null;
      const k = ref + "--gx-" + role + "-" + Math.round(width * 100);
      const known = markers.get(k);
      if (known) return known;
      const src = all(svg2, "marker").find((x) => x.id === ref);
      if (!src) return null;
      const c = src.cloneNode(true);
      if (!(c instanceof SVGMarkerElement)) return null;
      c.id = k;
      c.setAttribute("class", "gx-mk");
      if (c.getAttribute("markerUnits") !== "userSpaceOnUse") {
        const mw = parseFloat(c.getAttribute("markerWidth") ?? "3");
        const mh = parseFloat(c.getAttribute("markerHeight") ?? "3");
        if (!c.hasAttribute("viewBox")) c.setAttribute("viewBox", "0 0 " + mw + " " + mh);
        c.setAttribute("markerUnits", "userSpaceOnUse");
        c.setAttribute("markerWidth", String(mw * width));
        c.setAttribute("markerHeight", String(mh * width));
      }
      const col = role === "in" ? "var(--gx-in)" : "var(--gx-out)";
      for (const s of c.querySelectorAll("path,circle,polygon,line,rect")) {
        const fill3 = s.getAttribute("fill");
        s.style.setProperty("stroke", col);
        if (type !== "er") s.style.setProperty("fill", col);
        else if (!fill3 || fill3 === "none") s.style.setProperty("fill", "none");
      }
      src.after(c);
      fleeting.add(c);
      const ref2 = "url(#" + k + ")";
      markers.set(k, ref2);
      return ref2;
    }
    function keep(el2, ...cls) {
      if (el2) markNow(el2, "gx-k", ...cls);
    }
    function keepItem(key, ...cls) {
      keep(itemOf(key).el, ...cls);
      for (const el2 of attached.get(key) ?? []) keep(el2);
    }
    function drawEdge(e, role, fromKey, u) {
      keep(e.el);
      keep(e.label);
      if (role === "inner") return;
      const col = role === "in" ? "in" : "out";
      const o = make("path", e.el);
      if (!(o instanceof SVGPathElement)) return;
      o.setAttribute("d", e.el.getAttribute("d") ?? "");
      o.setAttribute("class", "gx-ov gx-" + col);
      o.style.strokeWidth = Math.max(1.9, 1.15 * u) + "px";
      const tr = e.el.getAttribute("transform");
      if (tr) o.setAttribute("transform", tr);
      const pattern = e.el.style.strokeDasharray || "";
      const patterned = /edge-pattern-(dotted|dashed)/.test(e.el.getAttribute("class") ?? "");
      if (patterned) o.style.strokeDasharray = pattern;
      const drawn = parseFloat(getComputedStyle(e.el).strokeWidth);
      const width = Number.isFinite(drawn) && drawn > 0 ? drawn : 1;
      const ms = marker(e.el.getAttribute("marker-start"), col, width);
      const me = marker(e.el.getAttribute("marker-end"), col, width);
      const finish = () => {
        if (!o.isConnected) return;
        if (!patterned) o.style.strokeDasharray = pattern;
        if (ms) o.setAttribute("marker-start", ms);
        if (me) o.setAttribute("marker-end", me);
      };
      if (reduced6() || typeof o.animate !== "function") {
        finish();
        return;
      }
      const len = o.getTotalLength();
      let a;
      if (patterned || !len) a = o.animate([{ opacity: 0 }, { opacity: 1 }], { duration: T.fade, easing: EASE });
      else {
        const back = e.dir === "none" && e.to === fromKey && e.from !== fromKey;
        o.style.strokeDasharray = len + " " + len;
        a = o.animate([{ strokeDashoffset: back ? -len : len }, { strokeDashoffset: 0 }], { duration: T.draw, easing: EASE });
      }
      anims.push(a);
      a.onfinish = finish;
    }
    function ring(it, u) {
      const b = it.el.getBBox();
      if (!b.width) return;
      const cl = it.kind === "cluster" && !hasToken(it.el, "node");
      const p = cl ? 0 : 4 * u;
      const rad = cl ? 12 : 9;
      const x = b.x - p;
      const y = b.y - p;
      const w = b.width + 2 * p;
      const h2 = b.height + 2 * p;
      const q2 = Math.min(rad, w / 2, h2 / 2);
      const r = make("path", it.el);
      const tr = it.el.getAttribute("transform");
      if (tr) r.setAttribute("transform", tr);
      r.setAttribute("class", "gx-ring");
      r.setAttribute("d", `M${x + q2} ${y}h${w - 2 * q2}a${q2} ${q2} 0 0 1 ${q2} ${q2}v${h2 - 2 * q2}a${q2} ${q2} 0 0 1 ${-q2} ${q2}h${2 * q2 - w}a${q2} ${q2} 0 0 1 ${-q2} ${-q2}v${2 * q2 - h2}a${q2} ${q2} 0 0 1 ${q2} ${-q2}z`);
      r.setAttribute("style", "fill:none;stroke:var(--gx-out);filter:none;stroke-dasharray:none;stroke-width:" + Math.max(1.5, 1.25 * u) + "px");
    }
    function reset() {
      for (const t of timers) clearTimeout(t);
      timers = [];
      for (const a of anims) a.cancel();
      anims = [];
      for (const el2 of fleeting) el2.remove();
      fleeting.clear();
      markers.clear();
      putBack(idle);
      finishTrace(false);
    }
    function info() {
      if (!sel) return null;
      const it = itemOf(sel.key);
      const out = [];
      const inc = [];
      const link = [];
      const group = it.kind === "cluster" ? members.get(sel.key) ?? /* @__PURE__ */ new Set() : null;
      const inner = new Set(group ?? []);
      inner.add(sel.key);
      const nb = group ? clusterNeighbourhood(g, sel.key, group) : neighbourhood(g, sel.key);
      for (const [id, role] of nb.edges) {
        const e = byId.get(id);
        if (!e || role === "inner") continue;
        const far = items.get(inner.has(e.from) ? e.to : e.from);
        const name = far ? far.label || far.key : "";
        if (role === "self" && type === "er") link.push("itself");
        else if (role === "out" || role === "self" || role === "both") out.push(name);
        if (role === "in" || role === "both") inc.push(name);
        if (role === "link") link.push(name);
      }
      const res = { id: sel.key, kind: it.kind, label: it.label || it.key, type, out, in: inc, link, pinned: sel.pinned };
      if (group) res.members = [...group].filter((k) => items.get(k)?.kind === "node").length;
      if (sel.mode === "trace") res.trace = { dir: sel.dir, reached: sel.reached, steps: sel.steps };
      return res;
    }
    let booting = true;
    const changed2 = () => {
      if (!booting && !dead && opts.onChange) opts.onChange(info());
    };
    function tabStop(key) {
      const el2 = elOf.get(key);
      if (!el2 || el2 === firstEl) return;
      if (firstEl) setNow(firstEl, "tabindex", "-1");
      setNow(el2, "tabindex", "0");
    }
    function show() {
      reset();
      if (!sel) {
        changed2();
        return null;
      }
      const s = sel;
      const u = unit();
      const it = itemOf(s.key);
      if (s.pinned) tabStop(s.key);
      markNow(svg2, "gx-dim");
      keepItem(s.key, "gx-focus");
      ring(it, u);
      if (s.mode === "trace") {
        const layers = reach(g, s.key, s.dir, clusterIds);
        s.reached = layers.reduce((n, l) => n + l.nodes.length, 0) - 1;
        s.steps = layers.reduce((m, l, i) => l.nodes.length ? i : m, 0);
        const quick = reduced6();
        const step2 = Math.min(T.step, T.traceMax / Math.max(1, layers.length - 1));
        const done = new Promise((ok) => {
          traceDone = ok;
        });
        layers.forEach((l, i) => {
          if (!i) return;
          const run3 = () => {
            for (const id of l.edges) {
              const e = byId.get(id);
              if (e) drawEdge(e, "out", null, u);
            }
            for (const k of l.nodes) keepItem(k);
            if (i === layers.length - 1) finishTrace(true);
          };
          if (quick) run3();
          else timers.push(window.setTimeout(run3, (i - 1) * step2));
        });
        if (layers.length < 2) finishTrace(true);
        changed2();
        return done;
      }
      const group = it.kind === "cluster" ? members.get(s.key) ?? /* @__PURE__ */ new Set() : null;
      const nb = group ? clusterNeighbourhood(g, s.key, group) : neighbourhood(g, s.key);
      for (const k of group ?? []) keepItem(k);
      for (const k of nb.nodes) keepItem(k);
      for (let p = it.parent; p; p = items.get(p)?.parent ?? null) keepItem(p);
      for (const [id, role] of nb.edges) {
        const e = byId.get(id);
        if (e) drawEdge(e, role, s.key, u);
      }
      changed2();
      return null;
    }
    function select2(key, pinned) {
      if (sel && key !== null && sel.key === key && sel.mode === "focus") {
        if (pinned && !sel.pinned) {
          sel.pinned = true;
          tabStop(key);
        }
        return;
      }
      sel = key === null ? null : { key, mode: "focus", dir: "down", pinned, reached: 0, steps: 0 };
      void show();
    }
    function toggleTrace(dir) {
      if (!sel || type === "er" || itemOf(sel.key).kind === "cluster") return;
      const again = sel.mode === "trace" && sel.dir === dir;
      sel = { key: sel.key, mode: again ? "focus" : "trace", dir, pinned: sel.pinned, reached: 0, steps: 0 };
      void show();
    }
    function clear() {
      if (dead) return;
      sel = null;
      void show();
    }
    function pin(k) {
      const el2 = elOf.get(k);
      const active3 = document.activeElement;
      if (el2 && !(active3 && el2.contains(active3)) && svg2.isConnected) el2.focus({ preventScroll: true });
    }
    const keyOf2 = new Map([...elOf].map(([k, el2]) => [el2, k]));
    const itemAt = (t) => {
      for (let n = t instanceof Node ? t : null; n && n !== svg2; n = n.parentNode) {
        const k = n instanceof Element ? keyOf2.get(n) : void 0;
        if (k !== void 0) return k;
      }
      return null;
    };
    let down = null;
    let hoverT = 0;
    const listen = (el2, ev, fn) => {
      el2.addEventListener(ev, fn);
      offs.push(() => el2.removeEventListener(ev, fn));
    };
    listen(svg2, "pointerdown", (e) => {
      down = { x: e.clientX, y: e.clientY };
      clearTimeout(hoverT);
    });
    listen(svg2, "mousedown", (e) => {
      if (itemAt(e.target)) e.preventDefault();
    });
    listen(svg2, "click", (e) => {
      const moved = down !== null && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 4;
      down = null;
      if (moved) return;
      const k = itemAt(e.target);
      if (k) {
        pin(k);
        select2(k, true);
      } else if (sel) {
        const active3 = document.activeElement;
        if (active3 instanceof SVGElement && svg2.contains(active3)) active3.blur();
        clear();
      }
    });
    listen(svg2, "pointermove", (e) => {
      if (e.pointerType !== "mouse" || e.buttons || sel?.pinned) return;
      if (!e.movementX && !e.movementY) return;
      const k = itemAt(e.target);
      clearTimeout(hoverT);
      if (sel && k === sel.key) return;
      hoverT = window.setTimeout(() => {
        if (k) select2(k, false);
        else if (sel) clear();
      }, k ? T.hoverIn : T.hoverOut);
    });
    listen(svg2, "pointerleave", () => {
      clearTimeout(hoverT);
      if (sel && !sel.pinned) hoverT = window.setTimeout(clear, T.hoverOut);
    });
    listen(svg2, "focusin", (e) => {
      const k = itemAt(e.target);
      if (k) select2(k, true);
    });
    listen(root, "focusout", (e) => {
      if (e.relatedTarget instanceof Node && root.contains(e.relatedTarget)) return;
      if (sel?.pinned) clear();
    });
    listen(svg2, "keydown", (e) => {
      const k = itemAt(e.target);
      if (!k || e.altKey || e.ctrlKey || e.metaKey) return;
      if (ARROWS[e.key]) {
        const n = nearest(positions2(), k, e.key);
        e.preventDefault();
        if (n) elOf.get(n)?.focus();
      } else if (e.key === "Escape") {
        if (!sel) return;
        e.stopPropagation();
        e.preventDefault();
        clear();
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (!sel) select2(k, true);
      } else if (/^[du]$/i.test(e.key) && !e.shiftKey) {
        if (!sel) select2(k, true);
        toggleTrace(e.key.toLowerCase() === "d" ? "down" : "up");
      }
    });
    const start2 = opts.state;
    if (start2 && items.has(start2.id) && elOf.has(start2.id)) {
      sel = { key: start2.id, mode: start2.trace && itemOf(start2.id).kind === "node" && type !== "er" ? "trace" : "focus", dir: start2.trace ? start2.trace.dir : "down", pinned: true, reached: 0, steps: 0 };
      void show();
      queueMicrotask(changed2);
    }
    booting = false;
    const nodeOf = (it) => ({ id: it.key, label: it.label, cluster: it.parent });
    const modelOut = {
      nodes: [...items.values()].filter((i) => i.kind === "node").map(nodeOf),
      edges: edges.map((e) => ({ index: e.index, id: e.id, from: e.from, to: e.to, dir: e.dir, label: textOf(e.label) })),
      clusters: [...items.values()].filter((i) => i.kind === "cluster").map((it) => ({
        id: it.key,
        label: it.label,
        parent: it.parent,
        nodes: [...members.get(it.key) ?? []].filter((k) => items.get(k)?.kind === "node"),
        focusable: members.has(it.key)
      }))
    };
    const focusOn = (k, kind) => {
      if (dead) return false;
      if (k === null) {
        clear();
        return true;
      }
      const it = items.get(k);
      if (!it || it.kind !== kind || !elOf.has(k)) return false;
      pin(k);
      select2(k, true);
      return true;
    };
    const handle = {
      ok: true,
      type,
      model: modelOut,
      verified: check,
      elementsOf(kind, key) {
        if (kind === "edge") {
          const e = edges.find((x) => x.index === key || x.id === key);
          return e ? [e.el, e.label].filter((x) => x !== null) : [];
        }
        const it = typeof key === "string" ? items.get(key) : void 0;
        return it && kind === "cluster" === (it.kind === "cluster") ? [it.el] : [];
      },
      focus: (k) => focusOn(k, "node"),
      focusCluster: (k) => focusOn(k, "cluster"),
      trace(k, dir) {
        if (!focusOn(k, "node") || type === "er" || dir !== "down" && dir !== "up") return Promise.resolve(false);
        sel = { key: k, mode: "trace", dir, pinned: true, reached: 0, steps: 0 };
        return show() ?? Promise.resolve(false);
      },
      focused: () => {
        if (!sel || dead) return null;
        return { kind: itemOf(sel.key).kind, id: sel.key, trace: sel.mode === "trace" ? sel.dir : null, pinned: sel.pinned };
      },
      emphasised() {
        const dim = hasToken(svg2, "gx-dim");
        const on = (el2) => !dim || hasToken(el2, "gx-k");
        return {
          nodes: [...items.values()].filter((i) => i.kind === "node" && on(i.el)).map((i) => i.key),
          edges: edges.filter((e) => on(e.el)).map((e) => e.index),
          clusters: [...items.values()].filter((i) => i.kind === "cluster" && on(i.el)).map((i) => i.key)
        };
      },
      clear,
      state: () => sel && !dead ? { id: sel.key, trace: sel.mode === "trace" ? { dir: sel.dir } : null } : null,
      destroy() {
        if (dead) return;
        clearTimeout(hoverT);
        sel = null;
        reset();
        dead = true;
        for (const off of offs) off();
        offs.length = 0;
        const active3 = document.activeElement;
        if (active3 instanceof SVGElement && svg2.contains(active3)) active3.blur();
        putBack(base);
        if (live.get(svg2) === entry) live.delete(svg2);
      }
    };
    const entry = { destroy: () => handle.destroy() };
    live.set(svg2, entry);
    return handle;
  }

  // src/js/diagram-comet.ts
  var COMET = { pxPerMs: 0.3, minMs: 840, maxMs: 1900, tailPx: 64, nextAtShare: 0.92, ringMs: 1040, labelInMs: 320, labelHoldMs: 160, labelOutMs: 680, restMs: 1800 };
  var COMET_EASE = "cubic-bezier(.45,.05,.3,1)";
  var RING_EASE = "cubic-bezier(.2,.7,.3,1)";
  var ARROW_BASE = 8.9;
  var cometMs = (px) => Math.min(COMET.maxMs, Math.max(COMET.minMs, px / COMET.pxPerMs));
  var pathLength = (e) => {
    try {
      return e.getTotalLength();
    } catch {
      return 0;
    }
  };
  var pt = (x, y, m) => {
    const p = new DOMPoint(x, y).matrixTransform(m);
    return [p.x, p.y];
  };
  var fadeEdges = (p, lo, hi) => p < lo ? p / lo : p > hi ? (1 - p) / (1 - hi) : 1;
  function overlayLayer(svg2, side, cls) {
    const layer2 = svg2.ownerDocument.createElement("div");
    layer2.className = cls;
    layer2.setAttribute("data-sq-x", "");
    layer2.setAttribute("aria-hidden", "true");
    if (side === "before") svg2.before(layer2);
    else svg2.after(layer2);
    return layer2;
  }
  function player() {
    const live4 = /* @__PURE__ */ new Set();
    return {
      play(el2, kf, o, gone) {
        if (typeof el2.animate !== "function") {
          gone?.remove();
          return;
        }
        const a = el2.animate(kf, o);
        live4.add(a);
        a.finished.then(() => {
          live4.delete(a);
          gone?.remove();
        }, () => {
          live4.delete(a);
        });
      },
      cancel() {
        for (const a of [...live4]) a.cancel();
        live4.clear();
      }
    };
  }
  function frameOf(layer2) {
    const home = layer2.offsetParent;
    if (!(home instanceof HTMLElement) || !home.offsetWidth || !home.offsetHeight) return null;
    const frame = home.getBoundingClientRect();
    const sx = frame.width / home.offsetWidth || 1;
    const sy = frame.height / home.offsetHeight || 1;
    const local = (x, y) => [(x - frame.left) / sx - home.clientLeft + home.scrollLeft, (y - frame.top) / sy - home.clientTop + home.scrollTop];
    return {
      local,
      box(el2) {
        const r = el2.getBoundingClientRect();
        if (r.width < 1 || r.height < 1) return null;
        const [x0, y0] = local(r.left, r.top);
        const [x1, y1] = local(r.right, r.bottom);
        return [x0, y0, x1 - x0, y1 - y0];
      }
    };
  }
  function routeOf(line, f, samples, share = 1) {
    const m = line.getScreenCTM();
    const total = pathLength(line);
    if (!m || !total) return null;
    const reach3 = Math.max(0, total - ARROW_BASE) * share;
    const pts = [];
    for (let j = 0; j <= samples; j++) {
      const q2 = line.getPointAtLength(reach3 * j / samples);
      pts.push(f.local(...pt(q2.x, q2.y, m)));
    }
    let length = 0;
    for (let j = 1; j < pts.length; j++) length += Math.hypot((pts[j]?.[0] ?? 0) - (pts[j - 1]?.[0] ?? 0), (pts[j]?.[1] ?? 0) - (pts[j - 1]?.[1] ?? 0));
    if (!(length >= 4) || !pts.every(([x, y]) => Number.isFinite(x) && Number.isFinite(y))) return null;
    const e = line.getPointAtLength(total);
    return { pts, length, end: f.local(...pt(e.x, e.y, m)) };
  }
  var along = (pts, opacity) => pts.map(([x, y], j) => ({ offset: j / (pts.length - 1), transform: "translate(" + x + "px," + y + "px)", opacity: opacity(j / (pts.length - 1)) }));
  function cometAlong(layer2, p, pts, dur, delay, headClass) {
    const doc = layer2.ownerDocument;
    for (let s = 3; s >= 1; s--) {
      const spark = doc.createElement("i");
      spark.className = "sq-sp";
      spark.style.setProperty("--s", 8 - s * 1.5 + "px");
      layer2.appendChild(spark);
      p.play(spark, along(pts, (q2) => fadeEdges(q2, 0.1, 0.9) * (0.55 - s * 0.12)), { duration: dur, delay: delay + s * 90, easing: COMET_EASE, fill: "both" }, spark);
    }
    const head2 = doc.createElement("i");
    head2.className = headClass;
    layer2.appendChild(head2);
    p.play(head2, along(pts, (q2) => fadeEdges(q2, 0.08, 0.92)), { duration: dur, delay, easing: COMET_EASE, fill: "both" }, head2);
  }
  function previewAlong(layer2, p, pts, dur, opacity) {
    const ghost = layer2.ownerDocument.createElement("i");
    ghost.className = "sq-gh";
    layer2.appendChild(ghost);
    p.play(ghost, along(pts, (q2) => fadeEdges(q2, 0.15, 0.5) * opacity), { duration: dur, easing: "cubic-bezier(.2,.6,.3,1)", fill: "both" }, ghost);
  }
  function landingRing(layer2, p, at, delay) {
    const ring = layer2.ownerDocument.createElement("div");
    ring.className = "sq-ring";
    ring.style.left = at[0] + "px";
    ring.style.top = at[1] + "px";
    layer2.appendChild(ring);
    p.play(ring, [{ opacity: 0.75, transform: "scale(.3)" }, { opacity: 0, transform: "scale(1.4)" }], { duration: COMET.ringMs, delay, easing: RING_EASE }, ring);
  }
  function oneShot(svg2, layerClass) {
    if (!svg2.parentElement) return null;
    const layer2 = overlayLayer(svg2, "after", layerClass);
    const frame = frameOf(layer2);
    if (!frame) {
      layer2.remove();
      return null;
    }
    const motion = player();
    return { layer: layer2, under: null, frame, motion, done: () => {
      motion.cancel();
      layer2.remove();
    } };
  }
  function loopRunner(svg2, opts) {
    const doc = svg2.ownerDocument;
    const win = doc.defaultView;
    const gates = { on: opts.on, held: false, paused: false };
    const motion = player();
    let seen = true;
    let dead = false;
    let layer2 = null;
    let under = null;
    let timer = 0;
    let generation = 0;
    const stop = () => {
      generation++;
      if (win) win.clearTimeout(timer);
      motion.cancel();
      layer2?.remove();
      under?.remove();
      layer2 = null;
      under = null;
    };
    const start2 = () => {
      stop();
      if (dead || !win || !gates.on || gates.held || gates.paused || !seen || opts.reduce() || doc.visibilityState === "hidden" || !svg2.parentElement) return;
      const lap = opts.prepare();
      if (!lap) return;
      under = opts.under ? overlayLayer(svg2, "before", opts.layerClass + " sq-fu") : null;
      const top = overlayLayer(svg2, "after", opts.layerClass);
      layer2 = top;
      const below = under;
      const token = generation;
      const tick = () => {
        if (token !== generation) return;
        const frame = frameOf(top);
        const wait = frame ? lap.step({ layer: top, under: below, frame, motion }) : null;
        timer = win.setTimeout(tick, wait ?? COMET.restMs);
      };
      tick();
    };
    const io = win && typeof win.IntersectionObserver === "function" ? new win.IntersectionObserver((list2) => {
      const last = list2[list2.length - 1];
      if (!last || last.isIntersecting === seen) return;
      seen = last.isIntersecting;
      start2();
    }) : null;
    io?.observe(svg2);
    doc.addEventListener("visibilitychange", start2);
    start2();
    return {
      set: (gate, value) => {
        if (!dead && gates[gate] !== value) {
          gates[gate] = value;
          start2();
        }
      },
      refresh: () => {
        if (!dead) start2();
      },
      destroy: () => {
        dead = true;
        stop();
        io?.disconnect();
        doc.removeEventListener("visibilitychange", start2);
      }
    };
  }

  // src/js/seq-model.ts
  var OPEN = /* @__PURE__ */ new Map([
    ["LOOP_START", "loop"],
    ["ALT_START", "alt"],
    ["OPT_START", "opt"],
    ["PAR_START", "par"],
    ["PAR_OVER_START", "par"],
    ["CRITICAL_START", "critical"],
    ["BREAK_START", "break"],
    ["RECT_START", "rect"]
  ]);
  var SPLIT = /* @__PURE__ */ new Map([["ALT_ELSE", "alt"], ["PAR_AND", "par"], ["CRITICAL_OPTION", "critical"]]);
  var CLOSE = /* @__PURE__ */ new Map([
    ["LOOP_END", "loop"],
    ["ALT_END", "alt"],
    ["OPT_END", "opt"],
    ["PAR_END", "par"],
    ["CRITICAL_END", "critical"],
    ["BREAK_END", "break"],
    ["RECT_END", "rect"]
  ]);
  var SPLIT_WORD = /* @__PURE__ */ new Map([["alt", "else"], ["par", "and"], ["critical", "option"]]);
  var PLACES = ["left of ", "right of ", "over "];
  var DWELL_MIN = 1100;
  var DWELL_MAX = 2800;
  var DWELL_PER_CHAR = 24;
  function toRecord(name, x) {
    const text3 = typeof x.message === "string" ? x.message : "";
    if (name === "NOTE") {
      return x.from === void 0 || x.to === void 0 || x.placement === void 0 ? { t: "skip" } : { t: "note", from: x.from, to: x.to, place: x.placement, text: text3 };
    }
    if (name === "ACTIVE_START" || name === "ACTIVE_END") return x.from === void 0 ? { t: "skip" } : { t: name === "ACTIVE_END" ? "off" : "on", actor: x.from };
    const open2 = OPEN.get(name);
    if (open2) return { t: "open", kind: open2, text: text3 };
    const split = SPLIT.get(name);
    if (split) return { t: "split", kind: split, text: text3 };
    const close2 = CLOSE.get(name);
    if (close2) return { t: "close", kind: close2 };
    if (name !== "AUTONUMBER" && x.from !== void 0 && x.to !== void 0) return { t: "msg", from: x.from, to: x.to, text: text3 };
    return { t: "skip" };
  }
  function toRecords(messages, lineTypes) {
    const names2 = /* @__PURE__ */ new Map();
    for (const [name, code] of Object.entries(lineTypes)) names2.set(code, name);
    return messages.map((x) => toRecord(x.type === void 0 ? "" : names2.get(x.type) ?? "", x));
  }
  function buildModel(recs) {
    const items = [];
    const blocks2 = [];
    const acts = [];
    const lists = /* @__PURE__ */ new Map();
    const pending2 = /* @__PURE__ */ new Map();
    const stack = [];
    const top = [];
    let cur = top;
    const path = () => stack.flatMap((f) => f.block ? [{ block: f.block.id, branch: f.block.secs.length - 1 }] : []);
    const fail = (reason) => ({ ok: false, reason });
    for (let i = 0; i < recs.length; i++) {
      const r = recs[i];
      if (!r) continue;
      if (r.t === "msg" || r.t === "note") {
        const it = { i, t: r.t, from: r.from, to: r.to, place: r.t === "note" ? r.place : -1, text: r.text, path: path(), step: -1 };
        items.push(it);
        cur.push({ item: it });
      } else if (r.t === "open") {
        if (r.kind === "rect") {
          stack.push({ block: null, outer: cur });
          continue;
        }
        const b = { id: blocks2.length, kind: r.kind, open: i, close: -1, path: path(), secs: [{ text: r.text, from: i, to: -1 }], first: 0, last: 0 };
        const first = [];
        blocks2.push(b);
        lists.set(b, [first]);
        cur.push({ block: b });
        stack.push({ block: b, outer: cur });
        cur = first;
      } else if (r.t === "split") {
        const b = stack[stack.length - 1]?.block;
        const secLists = b ? lists.get(b) : void 0;
        const last = b?.secs[b.secs.length - 1];
        if (!b || b.kind !== r.kind || !secLists || !last) return fail("else/and/option outside alt, par or critical at " + i);
        last.to = i;
        b.secs.push({ text: r.text, from: i, to: -1 });
        const next2 = [];
        secLists.push(next2);
        cur = next2;
      } else if (r.t === "close") {
        const f = stack.pop();
        if (!f || (f.block ? f.block.kind : "rect") !== r.kind) return fail("unbalanced end at " + i);
        if (f.block) {
          f.block.close = i;
          const last = f.block.secs[f.block.secs.length - 1];
          if (last) last.to = i;
        }
        cur = f.outer;
      } else if (r.t === "on") {
        const open2 = pending2.get(r.actor) ?? [];
        open2.push(i);
        pending2.set(r.actor, open2);
      } else if (r.t === "off") {
        const on = pending2.get(r.actor)?.pop();
        if (on === void 0) return fail("deactivate without activate at " + i);
        acts.push({ actor: r.actor, on, off: i, first: 0, last: 0 });
      }
    }
    if (stack.length) return fail("unclosed block");
    const flat2 = (list2) => list2.flatMap((e) => {
      if ("item" in e) return [[e.item.i]];
      const lanes = (lists.get(e.block) ?? []).map(flat2);
      if (e.block.kind !== "par") return lanes.flat(1);
      const n = Math.max(0, ...lanes.map((l) => l.length));
      return Array.from({ length: n }, (_, j) => lanes.flatMap((l) => l[j] ?? []));
    });
    const steps = flat2(top);
    const byRecord = /* @__PURE__ */ new Map();
    for (const it of items) byRecord.set(it.i, it);
    steps.forEach((st, s) => {
      for (const k of st) {
        const it = byRecord.get(k);
        if (it) it.step = s;
      }
    });
    const before = (k) => {
      let s = null;
      for (const it of items) if (it.i < k) s = it.step;
      return s;
    };
    const after = (k) => items.find((it) => it.i > k)?.step ?? steps.length;
    for (const b of blocks2) {
      const inside2 = items.filter((it) => it.i > b.open && it.i < b.close).map((it) => it.step);
      b.first = inside2.length ? Math.min(...inside2) : after(b.close) - 0.5;
      b.last = inside2.length ? Math.max(...inside2) : b.first;
    }
    for (const a of acts) {
      a.first = before(a.on) ?? Math.min(after(a.on), steps.length - 1);
      a.last = before(a.off) ?? a.first;
    }
    return { ok: true, model: { items, byRecord, blocks: blocks2, acts, steps, msgCount: items.filter((it) => it.t === "msg").length } };
  }
  function positionsWhere(model, keep) {
    const out = [];
    model.steps.forEach((st, s) => {
      if (st.some((k) => {
        const it = model.byRecord.get(k);
        return !!it && keep(it);
      })) out.push(s);
    });
    return out;
  }
  function landing(list2, step2) {
    if (list2.includes(step2)) return step2;
    return list2.find((s) => s > step2) ?? list2[list2.length - 1] ?? null;
  }
  function dwellMs(lengths) {
    return Math.min(DWELL_MAX, DWELL_MIN + DWELL_PER_CHAR * Math.max(0, ...lengths));
  }
  function branchName(b, k, labels) {
    const label = labels.branch(b.id, k);
    return (k ? SPLIT_WORD.get(b.kind) ?? b.kind : b.kind) + (label ? ": " + label : "");
  }
  function itemText(it, labels) {
    if (it.t === "note") {
      return "Note " + (PLACES[it.place] ?? "over ") + labels.actor(it.from) + (it.to !== it.from ? ", " + labels.actor(it.to) : "") + ": " + labels.item(it.i);
    }
    return labels.actor(it.from) + " → " + labels.actor(it.to) + ": " + (labels.item(it.i) || "(no text)");
  }
  function trail(model, path, skipPar, labels) {
    return path.flatMap((r) => {
      const b = model.blocks[r.block];
      return b && !(skipPar && b.kind === "par") ? [branchName(b, r.branch, labels)] : [];
    }).join(" › ");
  }
  function laneName(model, it, labels) {
    const lane = it.path.filter((r) => model.blocks[r.block]?.kind === "par").pop();
    return lane ? (labels.branch(lane.block, lane.branch) || "branch " + (lane.branch + 1)) + ": " : "";
  }
  function idleCaption(model) {
    const n = model.steps.length;
    return { context: "", body: n ? "Press Play or L to go through the " + n + " step" + (n === 1 ? "" : "s") + ", or pick a block or participant." : "No messages to step through." };
  }
  function playCaption(model, step2, list2, keep, labels) {
    const its = (model.steps[step2] ?? []).flatMap((k) => {
      const it = model.byRecord.get(k);
      return it && keep(it) ? [it] : [];
    });
    const lead = its[0];
    if (!lead) return null;
    const par = its.length > 1;
    const where = trail(model, lead.path, par, labels);
    return {
      context: "Step " + (list2.indexOf(step2) + 1) + " of " + list2.length + (par ? ", " + its.length + " at the same time" : "") + (where ? " · " + where : ""),
      body: its.map((it) => (par ? laneName(model, it, labels) : "") + itemText(it, labels)).join(", while ")
    };
  }
  function blockCaption(model, b, sec, labels) {
    const sc = b.secs[sec];
    const lo = sc ? sc.from : b.open;
    const hi = sc ? sc.to : b.close;
    const n = model.items.filter((it) => it.t === "msg" && it.i > lo && it.i < hi).length;
    const what = sc ? branchName(b, sec, labels) : b.kind + " block, " + b.secs.length + (b.kind === "par" ? " branches that run at the same time" : " branches");
    return { context: trail(model, b.path, false, labels), body: what + " · " + n + " message" + (n === 1 ? "" : "s") };
  }
  function filterCaption(model, actor, keep, labels) {
    const shown2 = model.items.filter((it) => it.t === "msg" && keep(it)).length;
    const any = model.items.some(keep);
    return {
      context: "",
      body: any ? labels.actor(actor) + " sends or receives " + shown2 + " of " + model.msgCount + " messages. Play steps through only these." : labels.actor(actor) + " has no messages or notes in this diagram."
    };
  }
  function modelView(model, participants, line) {
    const order = /* @__PURE__ */ new Map();
    model.items.forEach((it, n) => order.set(it.i, n));
    const stepOf = (k) => {
      const n = order.get(k);
      return n === void 0 ? [] : [n];
    };
    return {
      participants: participants.map((p) => ({ id: p.id, label: line(p.label) })),
      steps: model.items.map((it, n) => ({ index: n, kind: it.t === "msg" ? "message" : "note", from: it.from, to: it.to, text: line(it.text), blocks: it.path.map((r) => r.block) })),
      blocks: model.blocks.map((b) => ({
        index: b.id,
        type: b.kind,
        label: line(b.secs[0]?.text ?? ""),
        parent: b.path[b.path.length - 1]?.block ?? null,
        branches: b.secs.map((sc) => ({ label: line(sc.text), steps: model.items.filter((it) => it.i > sc.from && it.i < sc.to).flatMap((it) => stepOf(it.i)) }))
      })),
      playback: model.steps.map((st) => st.flatMap(stepOf))
    };
  }

  // src/js/seq-rules.ts
  function involves(it, actor) {
    return it.from === actor || it.to === actor;
  }
  function insideBlock(i, lo, hi) {
    return i > lo && i < hi;
  }
  function playMark(step2, at, kept, elsewhere) {
    if (!kept) return "off";
    if (step2 === at) return "cur";
    if (elsewhere()) return "alt";
    return step2 < at ? "past" : "fut";
  }

  // src/js/seq-enhance.ts
  var NS2 = "http://www.w3.org/2000/svg";
  var FRONT = /^-{3}\s*[\n\r](.*?)[\n\r]-{3}\s*[\n\r]+/s;
  var ICON = {
    play: "M5 3.5v9l7.5-4.5z",
    pause: "M4.5 3.5H7v9H4.5zM9 3.5h2.5v9H9z",
    prev: "M4 3.5h1.6v9H4zM13 3.5v9L6.6 8z",
    next: "M10.4 3.5H12v9h-1.6zM3 3.5v9L9.4 8z",
    clear: "M4.2 3 3 4.2 6.8 8 3 11.8 4.2 13 8 9.2l3.8 3.8 1.2-1.2L9.2 8 13 4.2 11.8 3 8 6.8z",
    loop: "M11 2.2 13.8 5 11 7.8V5.8H5.2A1.7 1.7 0 0 0 3.5 7.5V8H2v-.5a3.2 3.2 0 0 1 3.2-3.2H11zM5 13.8 2.2 11 5 8.2v2h5.8a1.7 1.7 0 0 0 1.7-1.7V8H14v.5a3.2 3.2 0 0 1-3.2 3.2H5z"
  };
  var OWN = ["id", "data-et", "data-id", "data-from", "data-to", "data-sq"];
  var MERMAID_BOX_MARGIN = 10;
  var live2 = /* @__PURE__ */ new WeakMap();
  var uid = 0;
  var isFn = (v) => typeof v === "function";
  var method = (obj, name) => {
    if (!isRecord(obj)) return null;
    const f = obj[name];
    return isFn(f) ? (...args) => f.apply(obj, args) : null;
  };
  var numberAt = (v, key) => {
    const x = isRecord(v) ? v[key] : void 0;
    return typeof x === "number" ? x : void 0;
  };
  var refuse2 = (reason) => ({ ok: false, reason });
  var attr = (e, k) => e.getAttribute(k) ?? "";
  var num2 = (e, k) => {
    const v = e.getAttribute(k);
    return v === null ? NaN : Number.parseFloat(v);
  };
  var finite = (...xs) => xs.every((x) => Number.isFinite(x));
  var kids = (e, sel) => Array.from(e.children).filter((c) => c.matches(sel));
  var all2 = (e, sel) => Array.from(e.querySelectorAll(sel));
  var txt = (els2) => els2.map((e) => (e.textContent ?? "").replace(/\u200B/g, "").trim()).join(" ").trim();
  var recordOf = (e) => {
    const m = /^i(\d+)$/.exec(attr(e, "data-id"));
    return m ? Number(m[1]) : NaN;
  };
  var squash2 = (s) => s.replace(/[\s\u200B-\u200D\u2060\uFEFF]+/g, "");
  var box = (list2) => {
    if (!list2.length || list2.length % 2 || !finite(...list2)) return null;
    const xs = list2.filter((_, k) => !(k % 2));
    const ys = list2.filter((_, k) => k % 2);
    return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  };
  function strip2(svg2) {
    for (const e of all2(svg2, "[data-sq-x]")) e.remove();
    for (const e of all2(svg2, "[data-sq]")) e.removeAttribute("data-sq");
    svg2.removeAttribute("data-sq-on");
  }
  function decode3(doc, s) {
    const ta = doc.createElement("textarea");
    return s.replace(/\uFB02\u00B0\u00B0(\d+)\u00B6\u00DF/g, (all3, n) => {
      const c = Number(n);
      return c <= 1114111 ? String.fromCodePoint(c) : all3;
    }).replace(/\uFB02\u00B0(\w+)\u00B6\u00DF/g, (_all, n) => {
      ta.innerHTML = "&" + n + ";";
      return ta.value;
    }).replace(/<br\s*\/?>/gi, "\n");
  }
  function yamlScalar(v) {
    if (!v) return null;
    const dq = /^"([^"\\]*)"\s*(?:#.*)?$/.exec(v);
    if (dq) return dq[1] ?? null;
    const sq = /^'((?:[^']|'')*)'\s*(?:#.*)?$/.exec(v);
    if (sq) return (sq[1] ?? "").replace(/''/g, "'");
    if (/^["'[\]{}>|*&!%@`#,?:-]/.test(v) || /:\s|\s#/.test(v) || /^(?:null|true|false|~|[-+]?\.?\d|[-+]?\.(?:inf|nan))/i.test(v)) return null;
    return v;
  }
  function frontTitle(src) {
    const body = FRONT.exec(src)?.[1];
    if (body === void 0) return null;
    const lines2 = body.split(/\r?\n/);
    const at = lines2.findIndex((l) => /^title\s*:/.test(l));
    if (at < 0 || lines2.filter((l) => /^title\s*:/.test(l)).length > 1) return null;
    const next2 = lines2[at + 1];
    if (next2 !== void 0 && /^\s+\S/.test(next2)) return null;
    return yamlScalar((lines2[at] ?? "").replace(/^title\s*:/, "").trim());
  }
  async function readSequence(mermaid, source2) {
    const api2 = isRecord(mermaid) ? mermaid["mermaidAPI"] : void 0;
    const fromText = method(api2, "getDiagramFromText");
    if (!fromText) return null;
    const title = frontTitle(source2);
    let d;
    try {
      d = await fromText(source2, title === null ? {} : { title });
    } catch {
      return null;
    }
    if (!isRecord(d) || d["type"] !== "sequence") return null;
    const db = d["db"];
    const drawnTitle = method(db, "getDiagramTitle")?.();
    const keys = method(db, "getActorKeys")?.();
    const getActor = method(db, "getActor");
    const messages = method(db, "getMessages")?.();
    const lineTypes = isRecord(db) ? db["LINETYPE"] : void 0;
    const conf = method(api2, "getConfig")?.();
    const margin = numberAt(isRecord(conf) ? conf["sequence"] : void 0, "boxMargin");
    if (!Array.isArray(keys) || !getActor || !Array.isArray(messages) || !isRecord(lineTypes)) return null;
    const ids = keys.filter((k) => typeof k === "string");
    if (ids.length !== keys.length) return null;
    const codes = {};
    for (const [k, v] of Object.entries(lineTypes)) if (typeof v === "number") codes[k] = v;
    const dbMessages = messages.map((m) => ({
      type: numberAt(m, "type"),
      from: stringAt(m, "from"),
      to: stringAt(m, "to"),
      message: isRecord(m) ? m["message"] : void 0,
      placement: numberAt(m, "placement")
    }));
    return {
      source: source2,
      title: typeof drawnTitle === "string" ? drawnTitle : "",
      participants: ids.map((id) => ({ id, label: stringAt(getActor(id), "description") ?? id })),
      records: toRecords(dbMessages, codes),
      boxMargin: margin !== void 0 && Number.isFinite(margin) && margin >= 0 ? margin : MERMAID_BOX_MARGIN
    };
  }
  function match(svg2, P2) {
    const built = buildModel(P2.records);
    if (!built.ok) return refuse2("source: " + built.reason);
    const M = built.model;
    const U = { msg: /* @__PURE__ */ new Map(), note: /* @__PURE__ */ new Map(), blk: /* @__PURE__ */ new Map(), act: /* @__PURE__ */ new Map(), actor: /* @__PURE__ */ new Map(), bg: [] };
    const claimed = /* @__PURE__ */ new Set();
    const doc = svg2.ownerDocument;
    let fail = null;
    let actorFail = null;
    const claim = (e) => {
      claimed.add(e);
      return e;
    };
    const no = (why) => {
      fail ??= why;
    };
    const same2 = (what, model, drawn) => {
      if (squash2(decode3(doc, model)) !== squash2(drawn)) no(what + " reads “" + drawn + "” in the SVG but “" + decode3(doc, model) + "” in the source");
    };
    const count = (what, a, b) => {
      if (a !== b) no(a + " " + what + " in source, " + b + " in the SVG");
    };
    const mEls = all2(svg2, "[data-et=message]");
    count("messages", M.msgCount, mEls.length);
    for (const el2 of mEls) {
      const it = M.byRecord.get(recordOf(el2));
      if (!it || it.t !== "msg" || U.msg.has(it.i) || attr(el2, "data-from") !== it.from || attr(el2, "data-to") !== it.to) {
        no("message " + attr(el2, "data-id") + " does not match the source");
        continue;
      }
      const texts = [];
      const seq2 = [];
      let p = el2.previousElementSibling;
      let n = el2.nextElementSibling;
      while (p && p.tagName === "text" && p.classList.contains("messageText") && !claimed.has(p)) {
        texts.unshift(claim(p));
        p = p.previousElementSibling;
      }
      if (n && n.tagName === "line" && attr(n, "marker-start").includes("sequencenumber")) {
        seq2.push(claim(n));
        n = n.nextElementSibling;
        if (n && n.classList.contains("sequenceNumber")) seq2.push(claim(n));
      }
      if (!texts.length) no("no text for message " + attr(el2, "data-id"));
      let y;
      let y1;
      if (el2.tagName === "path") {
        const d = attr(el2, "d");
        const m = /M\s*[-\d.]+[ ,]\s*([-\d.]+)/.exec(d);
        y = m ? Number(m[1]) : NaN;
        y1 = Math.max(...d.split(/[^-\d.]+/).filter((v, k) => v && k % 2 === 0).map(Number));
      } else {
        y = num2(el2, "y1");
        y1 = y;
      }
      if (!finite(y, y1)) no("message " + attr(el2, "data-id") + " has no usable position in the SVG");
      U.msg.set(it.i, { line: claim(el2), texts, seq: seq2, y, y1, label: txt(texts) });
      same2("message " + attr(el2, "data-id"), it.text, txt(texts));
    }
    const nEls = all2(svg2, "[data-et=note]");
    count("notes", M.items.length - M.msgCount, nEls.length);
    for (const el2 of nEls) {
      const it = M.byRecord.get(recordOf(el2));
      const r = el2.querySelector("rect");
      if (!it || it.t !== "note" || U.note.has(it.i) || !r) {
        no("note " + attr(el2, "data-id") + " does not match the source");
        continue;
      }
      const y = num2(r, "y");
      const y1 = y + num2(r, "height");
      if (!finite(y, y1)) no("note " + attr(el2, "data-id") + " has no usable position in the SVG");
      const label = txt(all2(el2, ".noteText"));
      U.note.set(it.i, { g: claim(el2), y, y1, label });
      same2("note " + attr(el2, "data-id"), it.text, label);
    }
    const fEls = all2(svg2, "[data-et=control-structure]");
    count("blocks", M.blocks.length, fEls.length);
    for (const b of M.blocks) {
      const g = fEls.find((e) => recordOf(e) === b.close);
      if (!g) {
        no(b.kind + " block ending at " + b.close + " has no frame");
        continue;
      }
      const lines2 = kids(g, "line.loopLine");
      const divs = lines2.filter((l) => attr(l, "style").includes("dasharray"));
      const edge = lines2.filter((l) => !divs.includes(l));
      const tabEl = kids(g, "polygon.labelBox")[0];
      if (edge.length !== 4 || divs.length !== b.secs.length - 1 || !tabEl) {
        no(b.kind + " frame " + attr(g, "data-id") + " has " + divs.length + " dividers for " + b.secs.length + " branches");
        continue;
      }
      const bx = box(edge.flatMap((l) => [num2(l, "x1"), num2(l, "y1"), num2(l, "x2"), num2(l, "y2")]));
      const divYs = divs.map((l) => num2(l, "y1")).sort((a, c) => a - c);
      const tab = box(attr(tabEl, "points").split(/[\s,]+/).filter(Boolean).map(Number));
      if (!bx || !tab || !finite(...divYs)) {
        no(b.kind + " frame " + attr(g, "data-id") + " has no usable geometry in the SVG");
        continue;
      }
      const ys = [bx[1], ...divYs, bx[3]];
      const bands = ys.slice(1).map((y, k) => [ys[k] ?? y, y]);
      const titles = b.secs.map((_, k) => k ? [] : kids(g, "text.loopText"));
      for (const t of kids(g, "text.sectionTitle")) {
        const ty = num2(t, "y");
        const k = bands.findIndex((bd, j) => j > 0 && ty > bd[0] && ty < bd[1]);
        const list2 = titles[k];
        if (k > 0 && list2) list2.push(t);
        else no("branch title outside its branch in " + attr(g, "data-id"));
      }
      const labels = titles.map((ts) => txt(ts).replace(/^\[([\s\S]*)\]$/, "$1"));
      b.secs.forEach((s, k) => same2(b.kind + " label " + k + " of " + attr(g, "data-id"), s.text, labels[k] ?? ""));
      U.blk.set(b.id, { g: claim(g), titles, labels, box: bx, bands, tab });
    }
    if (fail) return refuse2(fail);
    const yOf = (it) => (U.msg.get(it.i) ?? U.note.get(it.i))?.y ?? NaN;
    M.items.forEach((it, n) => {
      const y = yOf(it);
      const prev = M.items[n - 1];
      if (prev && !(y > yOf(prev))) no("item " + it.i + " is drawn above the one before it");
      for (const r of it.path) {
        const bd = U.blk.get(r.block)?.bands[r.branch];
        if (!bd || !(y >= bd[0] - 2 && y <= bd[1] + 2)) no("item " + it.i + " is outside its branch");
      }
    });
    for (const b of M.blocks) {
      const bx = U.blk.get(b.id)?.box;
      if (!bx) continue;
      const inFrame = M.items.filter((it) => yOf(it) > bx[1] && yOf(it) < bx[3]).map((it) => it.i).join();
      const inSource = M.items.filter((it) => it.i > b.open && it.i < b.close).map((it) => it.i).join();
      if (inFrame !== inSource) no(b.kind + " frame encloses items " + inFrame + " but the source puts " + inSource + " inside");
    }
    const parts = P2.participants;
    const life = all2(svg2, "[data-et=life-line]");
    const tops = all2(svg2, "[data-et=participant]");
    const bots = all2(svg2, "[name]").filter((e) => e.classList.contains("actor-bottom"));
    for (const p of parts) {
      const l = life.filter((e) => attr(e, "data-id") === p.id);
      const t = tops.filter((e) => attr(e, "data-id") === p.id);
      const bt = bots.filter((e) => attr(e, "name") === p.id);
      const l0 = l[0];
      const t0 = t[0];
      const b0 = bt[0];
      const bot = b0 ? b0.tagName === "g" ? b0 : b0.parentElement : null;
      if (l.length !== 1 || t.length !== 1 || bt.length !== 1 || !l0 || !t0 || !bot) {
        actorFail ??= "participant " + p.id + " has " + t.length + " top boxes, " + bt.length + " bottom boxes and " + l.length + " lifelines";
        continue;
      }
      const x = num2(l0, "x1");
      if (!finite(x)) no("participant " + p.id + " has no usable lifeline in the SVG");
      const name = txt(all2(t0, "text")) || p.id;
      U.actor.set(p.id, { life: claim(l0), top: claim(t0), bot: claim(bot), x, name });
      if (squash2(decode3(doc, p.label)) !== squash2(name)) actorFail ??= "participant " + p.id + " reads “" + name + "” in the SVG but “" + decode3(doc, p.label) + "” in the source";
    }
    if (life.length !== parts.length || tops.length !== parts.length || bots.length !== parts.length) actorFail ??= parts.length + " participants in source, " + tops.length + " actor boxes in the SVG";
    for (const it of M.items) for (const a of [it.from, it.to]) if (!U.actor.has(a)) no("no lifeline for " + a);
    const rects = all2(svg2, "rect").filter((e) => /^activation\d+$/.test(attr(e, "class")));
    const per = /* @__PURE__ */ new Map();
    count("activations", M.acts.length, rects.length);
    for (const r of rects) {
      const w = num2(r, "width");
      if (!finite(num2(r, "x"), num2(r, "y"), w, num2(r, "height"))) {
        no("an activation has no usable geometry in the SVG");
        continue;
      }
      const cx = num2(r, "x") + w / 2;
      const best = Array.from(U.actor.keys()).sort((a, c) => Math.abs((U.actor.get(a)?.x ?? NaN) - cx) - Math.abs((U.actor.get(c)?.x ?? NaN) - cx))[0];
      const bx = best === void 0 ? void 0 : U.actor.get(best)?.x;
      if (best === void 0 || bx === void 0 || Math.abs(bx - cx) > 4 * w) {
        no("activation at x=" + cx + " is on no lifeline");
        continue;
      }
      const list2 = per.get(best) ?? [];
      list2.push(claim(r));
      per.set(best, list2);
    }
    const ends = [
      ...Array.from(U.msg, ([j, u]) => [j, u.y1]),
      ...Array.from(U.note, ([j, u]) => [j, u.y1]),
      ...M.blocks.map((b) => [b.close, U.blk.get(b.id)?.box[3] ?? NaN])
    ];
    const slack = Number.isFinite(P2.boxMargin) && P2.boxMargin >= 0 ? P2.boxMargin : MERMAID_BOX_MARGIN;
    const yBefore = (k) => ends.reduce((y, e) => e[0] < k && !(y !== null && e[1] <= y) ? e[1] : y, null);
    M.acts.map((a, j) => [a, j]).sort((p, q2) => p[0].on - q2[0].on).forEach(([a, j]) => {
      const r = (per.get(a.actor) ?? []).sort((p, q2) => num2(p, "y") - num2(q2, "y") || num2(q2, "height") - num2(p, "height")).shift();
      if (!r) {
        no("activation of " + a.actor + " not found");
        return;
      }
      const y0 = yBefore(a.on);
      const y1 = yBefore(a.off);
      if (y0 !== null && Math.abs(num2(r, "y") - y0) > slack || y1 !== null && Math.abs(num2(r, "y") + num2(r, "height") - y1) > slack) no("activation of " + a.actor + " does not line up with its messages");
      U.act.set(j, r);
    });
    if (P2.title) {
      for (const t of kids(svg2, "text")) if (!attr(t, "class") && squash2(t.textContent ?? "") === squash2(decode3(doc, P2.title))) U.bg.push(claim(t));
    }
    for (const r of all2(svg2, "rect.rect")) {
      U.bg.push(claim(r));
      const t = r.nextElementSibling;
      if (t && t.classList.contains("text")) U.bg.push(claim(t));
    }
    for (const e of all2(svg2, "line,path,rect,text,polygon,polyline,circle,ellipse,use,image,foreignObject")) {
      if (e.closest("defs,marker,symbol,mask")) continue;
      let mine = false;
      for (let p = e; p && p !== svg2; p = p.parentElement) if (claimed.has(p)) {
        mine = true;
        break;
      }
      if (!mine) no("unrecognised " + e.tagName + "." + attr(e, "class"));
    }
    return fail ? refuse2(fail) : { M, U, actorFail };
  }
  var icon = (k) => '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="' + ICON[k] + '"/></svg>';
  function enhance(svg2, source2, opts, bin) {
    if (attr(svg2, "aria-roledescription") !== "sequence") return refuse2("not a Mermaid sequence SVG");
    const parsedIn = opts.parsed;
    if (!isRecord(parsedIn) || parsedIn["source"] !== source2) return refuse2("parsed records are missing or were read from a different source");
    const P2 = opts.parsed;
    live2.get(svg2)?.();
    strip2(svg2);
    const R = match(svg2, P2);
    if ("ok" in R) {
      strip2(svg2);
      return R;
    }
    const { M, U } = R;
    let actorFail = R.actorFail;
    const doc = svg2.ownerDocument;
    const win = doc.defaultView;
    const id = "sq" + String(++uid);
    const vb = svg2.viewBox.baseVal;
    const items = M.items;
    const reduce = () => opts.reducedMotion ?? !!win?.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const S = { mode: "idle", step: -1, playing: false, block: null, sec: -1, pin: false, actor: null };
    let timer = 0;
    let leave = 0;
    let anims = [];
    let dead = false;
    const mk = (tag, attrs) => {
      const e = doc.createElementNS(NS2, tag);
      for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
      return e;
    };
    const defs = svg2.appendChild(mk("defs", { "data-sq-x": "" }));
    const mark = /* @__PURE__ */ new Map();
    for (const l of all2(svg2, "[data-et=message],line[marker-start]")) {
      for (const k of ["marker-start", "marker-end"]) {
        const ref = /url\(#(.+)\)/.exec(attr(l, k))?.[1];
        if (!ref || mark.has(ref)) continue;
        const src = svg2.querySelector("marker[id='" + CSS.escape(ref) + "']");
        const c = src?.cloneNode(true);
        if (!(c instanceof Element)) continue;
        c.id = id + "-" + String(mark.size);
        c.setAttribute("class", "sq-mk");
        defs.appendChild(c);
        mark.set(ref, c.id);
      }
    }
    const btn2 = (a, label, text3) => h("button", { type: "button", class: "sq-b", "data-a": a, "aria-label": label, title: label, html: icon(a) }, text3 ?? null);
    const playText = h("span", { text: "Play" });
    const cap = h("div", { class: "sq-cap", "aria-live": "polite" });
    const bPlay = btn2("play", "Play steps (K)", playText);
    const bPrev = btn2("prev", "Previous step (J)");
    const bNext = btn2("next", "Next step (L)");
    const counter = h("span", { class: "sq-n" });
    const chip2 = h("span", { class: "sq-st" });
    const bClear = btn2("clear", "Show the whole diagram (Esc)", h("span", { text: "Clear" }));
    const bFlow = btn2("loop", "Loop the arrows in order", h("span", { text: "Loop" }));
    let flowing = opts.flow === true;
    let runner = null;
    bFlow.setAttribute("aria-pressed", String(flowing));
    bFlow.hidden = reduce();
    const bar = h("div", { class: "sq-bar", role: "group", "aria-label": "Diagram steps" }, opts.flow === void 0 ? [bPlay, bPrev, bNext, counter, chip2, bClear] : [bPlay, bPrev, bNext, counter, chip2, bFlow, bClear]);
    const ctl = h("div", { class: "sq-ctl" }, [cap, bar]);
    const hits = mk("g", { "data-sq-x": "", class: "sq-hits" });
    const hit = (b, label, data) => {
      if (!finite(...b)) return null;
      const r = mk("rect", { x: b[0], y: b[1], width: Math.max(1, b[2] - b[0]), height: Math.max(1, b[3] - b[1]), rx: 3, class: "sq-h", tabindex: 0, role: "button", "aria-label": label });
      for (const [k, v] of Object.entries(data)) r.setAttribute("data-" + k, String(v));
      hits.appendChild(r);
      return r;
    };
    const name = (k) => U.actor.get(k)?.name ?? k;
    const labels = {
      actor: name,
      item: (k) => (U.msg.get(k) ?? U.note.get(k))?.label ?? "",
      branch: (b, k) => U.blk.get(b)?.labels[k] ?? ""
    };
    if (!actorFail) {
      for (const [k, u] of U.actor) {
        [u.top, u.bot].forEach((g, n) => {
          let b;
          try {
            b = g instanceof SVGGraphicsElement ? g.getBBox() : null;
          } catch {
            b = null;
          }
          if (!b || !(b.width > 0) || !finite(b.x, b.y, b.width, b.height)) {
            actorFail ??= "actor boxes have no layout (the SVG was not displayed)";
            return;
          }
          const r = hit([b.x - 2, b.y - 2, b.x + b.width + 2, b.y + b.height + 2], "Show only messages of " + name(k), { actor: k });
          r?.setAttribute("aria-pressed", "false");
          if (n) r?.setAttribute("tabindex", "-1");
        });
      }
    }
    if (actorFail) for (const e of all2(hits, "[data-actor]")) e.remove();
    const bname = (b, k) => branchName(b, k, labels);
    for (const b of M.blocks) {
      const u = U.blk.get(b.id);
      if (!u) continue;
      const t = u.tab;
      const row = t[3] - t[1];
      const many = b.secs.length > 1;
      const head2 = u.bands[0];
      hit([t[0], t[1], many ? t[2] : u.box[2], Math.min(t[1] + row, head2 ? head2[1] : t[3])], "Focus " + (many ? b.kind + " block" : bname(b, 0)), { b: b.id, sec: -1 });
      if (many) u.bands.forEach((bd, k) => hit([k ? u.box[0] : t[2], bd[0], u.box[2], Math.min(bd[0] + row, bd[1])], "Focus branch " + bname(b, k), { b: b.id, sec: k }));
    }
    svg2.appendChild(hits);
    svg2.setAttribute("data-sq-on", "");
    const set = (e, v) => {
      if (v) e.setAttribute("data-sq", v);
      else e.removeAttribute("data-sq");
    };
    const keep = (it) => S.actor === null || involves(it, S.actor);
    const list2 = () => positionsWhere(M, keep);
    const anim = (e, kf, ms, ease) => {
      if (typeof e.animate === "function" && !reduce()) anims.push(e.animate(kf, { duration: ms, easing: ease ?? "cubic-bezier(.2,.7,.2,1)" }));
    };
    const tint = (b, k) => {
      const u = U.blk.get(b.id);
      const band = u ? k < 0 ? [u.box[1], u.box[3]] : u.bands[k] : void 0;
      if (!u || !band) return;
      const [y0, y1] = band;
      if (y0 === void 0 || y1 === void 0 || !finite(y0, y1)) return;
      const r = mk("rect", { "data-sq-x": "", class: "sq-tint", x: u.box[0], y: y0, width: u.box[2] - u.box[0], height: y1 - y0 });
      u.g.insertBefore(r, u.g.firstChild);
      anim(r, [{ opacity: 0, transform: "scaleY(.97)" }, { opacity: 1, transform: "none" }], 220);
    };
    const draw = (el2) => {
      const c = el2.cloneNode(false);
      if (!(c instanceof Element)) return;
      for (const k of OWN) c.removeAttribute(k);
      c.setAttribute("data-sq-x", "");
      c.setAttribute("class", attr(el2, "class") + " sq-ov");
      for (const k of ["marker-start", "marker-end"]) {
        const ref = /url\(#(.+)\)/.exec(attr(el2, k))?.[1];
        const to = ref ? mark.get(ref) : void 0;
        if (to) c.setAttribute(k, "url(#" + to + ")");
      }
      el2.after(c);
      if (reduce() || typeof c.animate !== "function" || !(vb.width > 0) || !(vb.height > 0)) return;
      const g = el2.cloneNode(false);
      if (!(g instanceof Element)) return;
      const mid = id + "-m" + String(anims.length);
      for (const k of OWN.concat("class", "marker-start", "marker-end")) g.removeAttribute(k);
      g.setAttribute("style", "stroke:#fff;stroke-width:18;fill:none;stroke-linecap:square;stroke-dasharray:1 1");
      g.setAttribute("pathLength", "1");
      defs.appendChild(mk("mask", { id: mid, "data-sq-x": "", maskUnits: "userSpaceOnUse", x: vb.x - 50, y: vb.y - 50, width: vb.width + 100, height: vb.height + 100 })).appendChild(g);
      c.setAttribute("mask", "url(#" + mid + ")");
      anim(g, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], 460, "cubic-bezier(.3,.6,.2,1)");
    };
    const each = (p) => {
      for (const [k, u] of U.msg) {
        const it = M.byRecord.get(k);
        const v = it ? p.item(it) : null;
        set(u.line, v === "cur" ? "curl" : v);
        for (const e of u.texts.concat(u.seq)) set(e, v);
        if (v === "cur") [u.line, ...u.seq.filter((e) => e.tagName === "line")].forEach(draw);
      }
      for (const [k, u] of U.note) {
        const it = M.byRecord.get(k);
        set(u.g, it ? p.item(it) : null);
      }
      for (const b of M.blocks) {
        const u = U.blk.get(b.id);
        if (!u) continue;
        set(u.g, p.block(b));
        u.titles.forEach((ts, k) => {
          for (const t of ts) set(t, p.title(b, k));
        });
      }
      M.acts.forEach((a, j) => {
        const r = U.act.get(j);
        if (r) set(r, p.act(a));
      });
      for (const [k, u] of U.actor) {
        const v = p.actor(k);
        set(u.top, v);
        set(u.bot, v);
        set(u.life, v === "hi" ? "hil" : v);
      }
      for (const e of U.bg) set(e, p.bg());
    };
    const caption = (c) => {
      cap.textContent = "";
      if (c.context) cap.append(h("span", { class: "sq-ctx", text: c.context }));
      cap.append(c.body);
    };
    const stop = () => {
      clearTimeout(timer);
      S.playing = false;
    };
    const flowSteps = () => {
      const L = list2();
      const b = S.mode === "block" && S.block !== null ? M.blocks[S.block] : void 0;
      if (!b) return L;
      const sc = b.secs[S.sec];
      const lo = sc ? sc.from : b.open;
      const hi = sc ? sc.to : b.close;
      return L.filter((s) => (M.steps[s] ?? []).some((k) => {
        const it = M.byRecord.get(k);
        return !!it && it.i > lo && it.i < hi;
      }));
    };
    const flow = () => runner?.refresh();
    const prepareFlow = () => {
      if (S.mode === "play") return null;
      const lanes = flowSteps().map((s) => (M.steps[s] ?? []).flatMap((k) => {
        const it = M.byRecord.get(k);
        const u = U.msg.get(k);
        return it && u && keep(it) ? [u] : [];
      })).filter((l) => l.length);
      if (!lanes.length) return null;
      let n = 0;
      const lane = ({ layer: layer2, under, frame: f, motion }) => {
        const units = lanes[n];
        if (!units || !under) {
          n = 0;
          return null;
        }
        const run3 = motion.play;
        n++;
        const local = f.local;
        let longest = 0;
        for (const u of units) {
          const line2 = u.line;
          const m = line2 instanceof SVGGraphicsElement ? line2.getScreenCTM() : null;
          if (!m) continue;
          const rp = line2.classList.contains("messageLine1") ? " sq-rp" : "";
          let dur = 0;
          if (line2 instanceof SVGLineElement) {
            const [x1, y1, x2, y2] = [line2.x1.baseVal.value, line2.y1.baseVal.value, line2.x2.baseVal.value, line2.y2.baseVal.value];
            const [ax, ay] = local(...pt(x1, y1, m));
            const [bx, by] = local(...pt(x2, y2, m));
            const length = Math.hypot(bx - ax, by - ay);
            if (!finite(ax, ay, length) || length < 4) continue;
            const k = length / (Math.hypot(x2 - x1, y2 - y1) || 1);
            const ang = Math.atan2(by - ay, bx - ax);
            const stop2 = Math.max(0, length - ARROW_BASE * k);
            const T2 = Math.min(COMET.tailPx, length * 0.45);
            dur = cometMs(length);
            const tail = h("b", { class: "sq-tl" + rp, style: "left:" + -T2 + "px;width:" + T2 + "px" });
            const dot = h("i", { class: rp.trim() || null });
            const track2 = h("div", { class: "sq-fl", style: "left:" + ax + "px;top:" + ay + "px;width:" + length + "px;transform:rotate(" + ang + "rad)" }, [tail, dot]);
            layer2.appendChild(track2);
            const at = (f2, s) => "translateX(" + stop2 * f2 + "px) scaleX(" + s + ")";
            run3(tail, [{ transform: at(0, 0) }, { transform: at(0.3, 1), offset: 0.3 }, { transform: at(0.82, 1), offset: 0.82 }, { transform: at(1, 0) }], { duration: dur, easing: COMET_EASE, fill: "forwards" });
            run3(dot, [{ transform: "translateX(0) scale(.6)", opacity: 0 }, { transform: "translateX(" + stop2 * 0.08 + "px) scale(1)", opacity: 1, offset: 0.08 }, { transform: "translateX(" + stop2 * 0.94 + "px) scale(1)", opacity: 1, offset: 0.94 }, { transform: "translateX(" + stop2 + "px) scale(.7)", opacity: 0 }], { duration: dur, easing: COMET_EASE, fill: "forwards" }, track2);
            landingRing(layer2, motion, [ax + Math.cos(ang) * (length - 2 * k), ay + Math.sin(ang) * (length - 2 * k)], dur * 0.9);
          } else if (line2 instanceof SVGGeometryElement) {
            const route = routeOf(line2, f, 24);
            if (!route) continue;
            dur = cometMs(route.length);
            cometAlong(layer2, motion, route.pts, dur, 0, "sq-hd" + rp);
            landingRing(layer2, motion, route.end, dur * 0.9);
          }
          if (!dur) continue;
          longest = Math.max(longest, dur);
          const total = COMET.labelInMs + dur + COMET.labelHoldMs + COMET.labelOutMs;
          for (const t of u.texts) {
            const b = f.box(t);
            if (!b) continue;
            const lit = h("div", { class: "sq-lit", style: "left:" + (b[0] - 5) + "px;top:" + (b[1] - 2) + "px;width:" + (b[2] + 10) + "px;height:" + (b[3] + 4) + "px" });
            under.appendChild(lit);
            run3(lit, [{ opacity: 0 }, { opacity: 1, offset: COMET.labelInMs / total }, { opacity: 1, offset: (COMET.labelInMs + dur + COMET.labelHoldMs) / total }, { opacity: 0 }], { duration: total, easing: "linear" }, lit);
          }
        }
        return longest ? longest * COMET.nextAtShare : COMET.minMs;
      };
      return { step: lane };
    };
    const repaint = () => {
      for (const a2 of anims) a2.cancel();
      anims = [];
      for (const e of all2(svg2, ".sq-ov,.sq-tint,mask[data-sq-x]")) e.remove();
      let L = list2();
      if (S.mode === "play" && !L.includes(S.step)) {
        stop();
        S.mode = "idle";
        S.step = -1;
      }
      L = list2();
      for (const e of all2(hits, "[data-actor]")) e.setAttribute("aria-pressed", String(e.getAttribute("data-actor") === S.actor));
      const pos = L.indexOf(S.step);
      const a = S.actor;
      playText.textContent = S.playing ? "Pause" : pos >= 0 && pos === L.length - 1 ? "Replay" : "Play";
      bPlay.querySelector("path")?.setAttribute("d", ICON[S.playing ? "pause" : "play"]);
      bPlay.setAttribute("aria-label", (S.playing ? "Pause" : "Play") + " steps (K)");
      const held = [bPrev, bNext, bPlay, bClear].find((b2) => b2 === document.activeElement);
      bPrev.disabled = pos <= 0;
      bNext.disabled = !L.length || pos === L.length - 1;
      bPlay.disabled = !L.length;
      bClear.disabled = S.mode === "idle" && a === null;
      if (held?.disabled) [bPrev, bPlay, bNext, bClear].find((b2) => !b2.disabled)?.focus({ preventScroll: true });
      counter.textContent = S.mode === "play" ? String(pos + 1) + " / " + String(L.length) : String(L.length) + (L.length === 1 ? " step" : " steps");
      chip2.textContent = a !== null ? "Only " + name(a) : "";
      if (S.mode === "idle" && a === null) {
        each({ item: () => null, block: () => null, title: () => null, act: () => null, actor: () => null, bg: () => null });
        caption(idleCaption(M));
        return;
      }
      const partners = /* @__PURE__ */ new Set();
      if (a !== null) {
        for (const it of items) if (involves(it, a)) {
          partners.add(it.from);
          partners.add(it.to);
        }
      }
      const b = S.block === null ? void 0 : M.blocks[S.block];
      if (S.mode === "block" && b) {
        const sc = b.secs[S.sec];
        const lo = sc ? sc.from : b.open;
        const hi = sc ? sc.to : b.close;
        const inR = (i) => insideBlock(i, lo, hi);
        const act = /* @__PURE__ */ new Set();
        for (const it of items) if (inR(it.i)) {
          act.add(it.from);
          act.add(it.to);
        }
        each({
          item: (x) => inR(x.i) ? "on" : "off",
          block: (x) => x === b ? "bon" : x.open > lo && x.close < hi ? "on" : "off",
          title: (x, k) => x === b && sc ? k === S.sec ? "lbl" : "off" : null,
          act: (x) => act.has(x.actor) && x.on < hi && x.off > lo ? "on" : "off",
          actor: (x) => act.has(x) ? "on" : "off",
          bg: () => "off"
        });
        tint(b, sc ? S.sec : -1);
        caption(blockCaption(M, b, S.sec, labels));
        return;
      }
      if (S.mode !== "play" && a !== null) {
        each({
          item: (x) => keep(x) ? "on" : "off",
          block: (x) => items.some((it) => it.i > x.open && it.i < x.close && keep(it)) ? "on" : "off",
          title: () => null,
          act: (x) => x.actor === a ? "on" : "off",
          actor: (x) => x === a ? "hi" : partners.has(x) ? "on" : "off",
          bg: () => "off"
        });
        caption(filterCaption(M, a, keep, labels));
        return;
      }
      const s = S.step;
      const its = (M.steps[s] ?? []).flatMap((k) => {
        const it = M.byRecord.get(k);
        return it && keep(it) ? [it] : [];
      });
      const curSec = /* @__PURE__ */ new Map();
      const who = /* @__PURE__ */ new Set();
      for (const it of its) {
        who.add(it.from);
        who.add(it.to);
        for (const r of it.path) {
          const c2 = curSec.get(r.block) ?? /* @__PURE__ */ new Set();
          c2.add(r.branch);
          curSec.set(r.block, c2);
        }
      }
      const other = (it) => it.path.some((r) => {
        const c2 = curSec.get(r.block);
        return !!c2 && M.blocks[r.block]?.kind !== "par" && !c2.has(r.branch);
      });
      const when2 = (x) => s < x.first ? "fut" : s > x.last ? "past" : null;
      each({
        item: (x) => playMark(x.step, s, keep(x), () => other(x)),
        block: when2,
        title: (x, k) => {
          const c2 = curSec.get(x.id);
          return c2 && x.kind !== "par" && x.secs.length > 1 ? c2.has(k) ? "lbl" : "alt" : null;
        },
        act: when2,
        actor: (x) => who.has(x) ? "hi" : a !== null && !partners.has(x) ? "off" : null,
        bg: () => null
      });
      for (const blk of M.blocks) {
        const c2 = curSec.get(blk.id);
        if (!c2 || blk.secs.length < 2) continue;
        if (blk.kind === "par") tint(blk, -1);
        else for (const k of c2) tint(blk, k);
      }
      const c = playCaption(M, s, L, keep, labels);
      if (c) caption(c);
      const lead = its[0];
      const el2 = svg2.querySelector(".sq-ov") ?? (lead ? U.note.get(lead.i)?.g : void 0);
      if (opts.scroll === false || !el2 || !win) return;
      const rc = el2.getBoundingClientRect();
      if (rc.top < 0 || rc.bottom > win.innerHeight) el2.scrollIntoView({ block: "center", inline: "nearest", behavior: reduce() ? "auto" : "smooth" });
    };
    const paint2 = () => {
      repaint();
      flow();
    };
    const setFlow = (on) => {
      flowing = on;
      bFlow.setAttribute("aria-pressed", String(on));
      runner?.set("on", on);
    };
    const go = (s) => {
      if (dead || !list2().includes(s)) return;
      stop();
      Object.assign(S, { mode: "play", step: s, block: null, pin: false });
      paint2();
    };
    const rel = (d) => {
      const L = list2();
      const first = L[0];
      const last = L[L.length - 1];
      if (first === void 0 || last === void 0) return;
      if (S.mode !== "play") {
        go(d > 0 ? first : last);
        return;
      }
      const n = L[L.indexOf(S.step) + d];
      if (n !== void 0) go(n);
    };
    const dwell = () => dwellMs((M.steps[S.step] ?? []).map((k) => labels.item(k).length));
    const tick = () => {
      if (dead) return;
      const L = list2();
      const pos = L.indexOf(S.step);
      const next2 = pos >= 0 ? L[pos + 1] : void 0;
      if (next2 === void 0) {
        S.playing = false;
        paint2();
        return;
      }
      S.step = next2;
      paint2();
      timer = window.setTimeout(tick, dwell());
    };
    const play = () => {
      if (dead) return;
      const L = list2();
      const first = L[0];
      if (S.playing || first === void 0) {
        stop();
        paint2();
        return;
      }
      const pos = L.indexOf(S.step);
      const fresh = S.mode !== "play" || pos < 0 || pos >= L.length - 1;
      Object.assign(S, { mode: "play", block: null, pin: false, playing: true });
      if (!fresh) {
        tick();
        return;
      }
      S.step = first;
      paint2();
      timer = window.setTimeout(tick, dwell());
    };
    const clear = () => {
      if (dead) return;
      stop();
      Object.assign(S, { mode: "idle", step: -1, block: null, sec: -1, pin: false, actor: null });
      paint2();
    };
    const focusBlock = (b, sec, pin) => {
      if (dead || !M.blocks[b] || !pin && (S.mode === "play" || S.pin)) return;
      if (pin && S.pin && S.block === b && S.sec === sec) {
        clear();
        return;
      }
      stop();
      Object.assign(S, { mode: "block", block: b, sec, actor: null, step: -1, pin });
      paint2();
    };
    const unfocus = () => {
      if (!dead && S.mode === "block" && !S.pin) {
        S.mode = "idle";
        paint2();
      }
    };
    const pickActor = (k) => {
      if (dead || k !== null && !U.actor.has(k)) return;
      S.actor = S.actor === k ? null : k;
      if (S.mode === "block") Object.assign(S, { mode: "idle", pin: false });
      if (S.mode === "play") {
        const n = landing(list2(), S.step);
        if (n === null) {
          stop();
          S.mode = "idle";
          S.step = -1;
        } else S.step = n;
      }
      paint2();
    };
    const target2 = (e) => e.target instanceof Element ? e.target.closest(".sq-h") : null;
    const press = (t) => {
      const actor = t.getAttribute("data-actor");
      if (actor !== null) {
        if (!actorFail) pickActor(actor);
        return;
      }
      focusBlock(Number(t.getAttribute("data-b")), Number(t.getAttribute("data-sec")), true);
    };
    const hover2 = (t) => {
      if (t?.hasAttribute("data-b")) focusBlock(Number(t.getAttribute("data-b")), Number(t.getAttribute("data-sec")), false);
    };
    const offs = [];
    const listen = (el2, type, f) => {
      el2.addEventListener(type, f);
      const off = () => el2.removeEventListener(type, f);
      offs.push(off);
      bin.push(off);
    };
    listen(hits, "pointerover", (e) => {
      clearTimeout(leave);
      if (e instanceof PointerEvent && e.pointerType === "mouse") hover2(target2(e));
    });
    listen(hits, "pointerout", () => {
      leave = window.setTimeout(unfocus, 120);
    });
    listen(hits, "click", (e) => {
      const t = target2(e);
      if (t) press(t);
    });
    listen(hits, "focusin", (e) => hover2(target2(e)));
    listen(hits, "focusout", unfocus);
    listen(bar, "click", (e) => {
      const a = e.target instanceof Element ? e.target.closest("button")?.getAttribute("data-a") : null;
      if (a === "play") play();
      else if (a === "prev") rel(-1);
      else if (a === "next") rel(1);
      else if (a === "clear") clear();
      else if (a === "loop") {
        setFlow(!flowing);
        opts.onFlow?.(flowing);
      }
    });
    if (opts.flow !== void 0) {
      runner = loopRunner(svg2, { on: flowing, under: true, layerClass: "sq-fx", reduce, prepare: prepareFlow });
      const off = runner.destroy;
      offs.push(off);
      bin.push(off);
    }
    const keys = (e) => {
      if (dead || !(e instanceof KeyboardEvent) || e.altKey || e.ctrlKey || e.metaKey) return;
      const k = e.key.toLowerCase();
      const t = target2(e);
      const L = list2();
      const end = k === "home" ? L[0] : k === "end" ? L[L.length - 1] : void 0;
      if (k === "escape" && (S.mode !== "idle" || S.actor !== null)) clear();
      else if ((k === "enter" || k === " ") && t) press(t);
      else if (k === "k") play();
      else if (k === "j" || k === "l") rel(k === "l" ? 1 : -1);
      else if (end !== void 0) go(end);
      else return;
      e.preventDefault();
    };
    listen(svg2, "keydown", keys);
    listen(ctl, "keydown", keys);
    paint2();
    const line = (s) => decode3(doc, s).replace(/\s+/g, " ").trim();
    const model = modelView(M, P2.participants, line);
    const elementsOf = (kind, n) => {
      if (kind === "step") {
        const it = typeof n === "number" ? items[n] : void 0;
        if (!it) return [];
        const note2 = U.note.get(it.i);
        if (note2) return [note2.g];
        const u2 = U.msg.get(it.i);
        return u2 ? [u2.line, ...u2.texts, ...u2.seq] : [];
      }
      if (kind === "participant") {
        const u2 = U.actor.get(typeof n === "number" ? model.participants[n]?.id ?? "" : n);
        return u2 ? [u2.top, u2.bot, u2.life] : [];
      }
      const u = typeof n === "number" ? U.blk.get(n) : void 0;
      return u ? [u.g] : [];
    };
    const destroy = () => {
      if (dead) return;
      dead = true;
      stop();
      clearTimeout(leave);
      for (const a of anims) a.cancel();
      anims = [];
      for (const off of offs) off();
      strip2(svg2);
      ctl.remove();
      if (live2.get(svg2) === destroy) live2.delete(svg2);
    };
    live2.set(svg2, destroy);
    const filterOn = actorFail;
    return {
      ok: true,
      controls: ctl,
      steps: model.steps,
      blocks: model.blocks,
      actorFilter: filterOn ? refuse2(filterOn) : { ok: true },
      model,
      elementsOf,
      goTo: (n) => {
        if (typeof n === "number") go(n);
      },
      current: () => {
        const st = model.playback[S.step];
        return !dead && S.mode === "play" && st ? { position: S.step, steps: st.slice() } : null;
      },
      filter: (k) => {
        if (dead) return;
        if (k === null) {
          if (S.actor !== null) pickActor(S.actor);
        } else if (U.actor.has(k) && !filterOn && S.actor !== k) pickActor(k);
      },
      filtered: () => dead ? null : S.actor,
      focusBlock: (b, k) => {
        if (dead) return;
        if (b === null) {
          if (S.mode === "block") clear();
          return;
        }
        const blk = M.blocks[b];
        const sec = k ?? -1;
        if (!blk || !Number.isInteger(sec) || sec < -1 || sec >= blk.secs.length) return;
        S.pin = false;
        focusBlock(b, sec, true);
      },
      focused: () => !dead && S.mode === "block" && S.block !== null ? { block: S.block, branch: S.sec < 0 ? null : S.sec } : null,
      emphasised: () => items.flatMap((_, n) => {
        const e = elementsOf("step", n)[0];
        const v = e ? e.getAttribute("data-sq") : null;
        return !v || v === "on" || v === "curl" || v === "cur" ? [n] : [];
      }),
      play,
      clear,
      loop: (on) => {
        if (!dead && opts.flow !== void 0 && on !== flowing) setFlow(on);
      },
      hold: (on) => {
        if (!dead) runner?.set("held", on);
      },
      state: () => ({ mode: S.mode, step: S.step, playing: S.playing, block: S.block, sec: S.sec, actor: S.actor }),
      destroy
    };
  }
  function enhanceSequence(svg2, source2, opts) {
    const bin = [];
    try {
      return enhance(svg2, source2, opts, bin);
    } catch (e) {
      for (const off of bin) off();
      try {
        live2.get(svg2)?.();
        strip2(svg2);
      } catch {
      }
      return refuse2("exception: " + describe(e));
    }
  }

  // src/js/graph-loop.ts
  var DWELL_MS = 520;
  var SAMPLES = 24;
  var BOX_IN_MS = 220;
  var BOX_OUT_MS = 420;
  var LABEL_RING_IN_MS = 320;
  var LABEL_RING_OUT_MS = 500;
  var PREVIEW_MS = 700;
  var PREVIEW_EXTRA_MS = 300;
  var PREVIEW_SHARE = 0.5;
  var PREVIEW_OPACITY = 0.8;
  function graphLoop(svg2, graph, opts) {
    const laps = opts.plan;
    if (!laps.some((lap2) => lap2.reduce((n, step2) => n + step2.edges.length, 0) > 1)) return null;
    const win = svg2.ownerDocument.defaultView;
    if (!win) return null;
    let lap = 0;
    const nodeEl = (key) => graph.elementsOf("node", key)[0] ?? graph.elementsOf("cluster", key)[0];
    const line = (index) => {
      const [el2] = graph.elementsOf("edge", index);
      return el2 instanceof SVGGeometryElement ? el2 : null;
    };
    const play = (step2, { layer: fx, frame: f, motion }) => {
      const routes = step2.edges.flatMap((index) => {
        const el2 = line(index);
        const route = el2 ? routeOf(el2, f, SAMPLES) : null;
        const label = graph.elementsOf("edge", index)[1];
        return route ? [{ ...route, dur: cometMs(route.length), label: label && label.textContent?.trim() ? f.box(label) : null }] : [];
      });
      if (!routes.length) return 0;
      const longest = Math.max(...routes.map((r) => r.dur));
      const rings = step2.ring.map((key) => nodeEl(key)).flatMap((el2) => {
        const b = el2 ? f.box(el2) : null;
        return b ? [b] : [];
      });
      const previews = step2.preview.flatMap((index) => {
        const el2 = line(index);
        const route = el2 ? routeOf(el2, f, SAMPLES, PREVIEW_SHARE) : null;
        return route ? [route.pts] : [];
      });
      const dwell = rings.length || previews.length ? DWELL_MS + (previews.length ? PREVIEW_EXTRA_MS : 0) : 0;
      for (const pts of previews) previewAlong(fx, motion, pts, PREVIEW_MS, PREVIEW_OPACITY);
      for (const box2 of rings) {
        const ring = h("i", { class: "sq-box", style: "left:" + (box2[0] - 3) + "px;top:" + (box2[1] - 3) + "px;width:" + (box2[2] + 6) + "px;height:" + (box2[3] + 6) + "px" });
        fx.appendChild(ring);
        const hold = dwell + longest * 0.2;
        const all3 = BOX_IN_MS + hold + BOX_OUT_MS;
        motion.play(ring, step2.pulse ? [{ opacity: 0, transform: "scale(.98)" }, { opacity: 1, transform: "scale(1.03)", offset: BOX_IN_MS / all3 }, { opacity: 1, transform: "scale(1)", offset: (BOX_IN_MS + hold) / all3 }, { opacity: 0, transform: "scale(1)" }] : [{ opacity: 0 }, { opacity: 1, offset: BOX_IN_MS / all3 }, { opacity: 1, offset: (BOX_IN_MS + hold) / all3 }, { opacity: 0 }], { duration: all3, easing: "ease-out" }, ring);
      }
      for (const r of routes) {
        cometAlong(fx, motion, r.pts, r.dur, dwell, "sq-hd");
        landingRing(fx, motion, r.end, dwell + r.dur * 0.9);
        if (r.label) {
          const lab = r.label;
          const ring = h("i", { class: "sq-lab", style: "left:" + (lab[0] - 3) + "px;top:" + (lab[1] - 2) + "px;width:" + (lab[2] + 6) + "px;height:" + (lab[3] + 4) + "px" });
          fx.appendChild(ring);
          const all3 = LABEL_RING_IN_MS + r.dur + LABEL_RING_OUT_MS;
          motion.play(ring, [{ opacity: 0 }, { opacity: 1, offset: LABEL_RING_IN_MS / all3 }, { opacity: 1, offset: (LABEL_RING_IN_MS + r.dur) / all3 }, { opacity: 0 }], { duration: all3, delay: Math.max(0, dwell - LABEL_RING_IN_MS / 2) }, ring);
        }
      }
      return dwell + longest * COMET.nextAtShare;
    };
    const runner = loopRunner(svg2, {
      on: opts.on,
      layerClass: "sq-fx",
      reduce: () => opts.reducedMotion ?? win.matchMedia("(prefers-reduced-motion: reduce)").matches,
      prepare: () => {
        let at = 0;
        return {
          step: (stage) => {
            const step2 = (laps[lap % laps.length] ?? [])[at];
            if (step2 === void 0) {
              lap++;
              at = 0;
              return null;
            }
            at++;
            return play(step2, stage);
          }
        };
      }
    });
    return {
      loop: (v) => runner.set("on", v),
      hold: (v) => runner.set("held", v),
      pause: (v) => runner.set("paused", v),
      destroy: () => runner.destroy()
    };
  }

  // src/js/drive-model.ts
  var START = "root_start";
  var isStartKey = (key) => /(^|_)start$/.test(key);
  var isEndKey = (key) => /(^|_)end$/.test(key);
  function machine(edges, nodes2, parentOf3) {
    return { edges: edges.filter((e) => e.from && e.to), parentOf: parentOf3, nodes: new Set(nodes2) };
  }
  function startState(m) {
    if (m.nodes.has(START) || m.edges.some((e) => e.from === START)) return START;
    const entered = new Set(m.edges.filter((e) => e.from !== e.to).map((e) => e.to));
    return m.edges.find((e) => !entered.has(e.from))?.from ?? m.edges[0]?.from ?? null;
  }
  function ancestors2(m, key) {
    const out = [];
    const seen = /* @__PURE__ */ new Set([key]);
    let at = m.parentOf.get(key) ?? null;
    while (at && !seen.has(at)) {
      out.push(at);
      seen.add(at);
      at = m.parentOf.get(at) ?? null;
    }
    return out;
  }
  function enter(m, key) {
    let at = key;
    const seen = /* @__PURE__ */ new Set();
    while (!seen.has(at)) {
      seen.add(at);
      const inner = at + "_start";
      if (!m.edges.some((e) => e.from === inner)) break;
      at = inner;
    }
    return at;
  }
  var named = (key) => key === START ? "the start" : key === "root_end" ? "the end" : isStartKey(key) ? "the start of " + key.replace(/_start$/, "") : isEndKey(key) ? "the end of " + key.replace(/_end$/, "") : key;
  function nameOf2(key, labels) {
    const own4 = labels?.get(key);
    return own4 && !isStartKey(key) && !isEndKey(key) ? own4 : named(key);
  }
  function exits(m, at) {
    const from = [at, ...ancestors2(m, at)];
    return from.flatMap((k) => m.edges.filter((e) => e.from === k));
  }
  function moves(m, at, labels) {
    const out = exits(m, at);
    const count = /* @__PURE__ */ new Map();
    for (const e of out) count.set(e.label, (count.get(e.label) ?? 0) + 1);
    return out.map((e) => {
      const to = enter(m, e.to);
      const target2 = nameOf2(e.to, labels);
      const text3 = !e.label ? "Go to " + target2 : (count.get(e.label) ?? 0) > 1 ? e.label + " → " + target2 : e.label;
      return { edge: e, to, text: text3 };
    });
  }
  function commands(m) {
    const seen = [];
    for (const e of m.edges) if (e.label && !seen.includes(e.label)) seen.push(e.label);
    return seen;
  }

  // src/js/state-drive.ts
  var SAMPLES2 = 24;
  var COMET_MS = 850;
  var SHAKE_MS = 420;
  var FLASH_MS = 500;
  var RING_PAD = 7;
  var SVG_NS = "http://www.w3.org/2000/svg";
  var TRANSLATE = /^\s*translate\(\s*(-?[\d.]+(?:e-?\d+)?)(?:[\s,]+(-?[\d.]+(?:e-?\d+)?))?\s*\)\s*$/i;
  function machineOf(res) {
    const edges = res.model.edges.filter((e) => e.dir !== "invisible").map((e) => ({ index: e.index, from: e.from, to: e.to, label: e.label }));
    const parentOf3 = /* @__PURE__ */ new Map();
    const labels = /* @__PURE__ */ new Map();
    for (const n of res.model.nodes) {
      parentOf3.set(n.id, n.cluster);
      labels.set(n.id, n.label);
    }
    for (const c of res.model.clusters) {
      parentOf3.set(c.id, c.parent);
      labels.set(c.id, c.label);
    }
    return { m: machine(edges, parentOf3.keys(), parentOf3), labels };
  }
  var reduced = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function shake(el2) {
    if (!el2 || reduced() || typeof el2.animate !== "function") return;
    const own4 = el2 instanceof SVGElement ? el2.getAttribute("transform") ?? "" : "";
    const m = own4 ? TRANSLATE.exec(own4) : null;
    if (own4 && !m) return;
    const base = m ? "translate(" + Number(m[1] ?? 0) + "px," + Number(m[2] ?? 0) + "px) " : "";
    el2.animate([0, -6, 5, -3, 0].map((x) => ({ transform: base + "translateX(" + x + "px)" })), { duration: SHAKE_MS, easing: "ease-out" });
  }
  function flash(el2) {
    if (!el2 || reduced() || typeof el2.animate !== "function") return;
    el2.animate([{ opacity: 1 }, { opacity: 0.35 }, { opacity: 1 }], { duration: FLASH_MS, iterations: 2 });
  }
  function stateDrive(svg2, res, opts) {
    if (res.type !== "state") return null;
    const { m, labels } = machineOf(res);
    const first = startState(m);
    if (!first || !m.edges.length) return null;
    const name = (k) => nameOf2(k, labels);
    const opening = moves(m, first, labels);
    const home = opening.length === 1 && opening[0] ? opening[0].to : enter(m, first);
    const homeTrail = home === first ? [first] : [first, home];
    let on = false;
    let at = home;
    let trail2 = [...homeTrail];
    let busy = false;
    let pending2 = null;
    let shot = null;
    let ringLayer = null;
    let ring = null;
    let timer = 0;
    const cleanups2 = [];
    const known = (k) => m.nodes.has(k);
    const stateEl = (k) => res.elementsOf("node", k)[0] ?? res.elementsOf("cluster", k)[0] ?? null;
    const fromHead = h("span", { class: "dv-head" });
    const live4 = h("span", { class: "dv-group" });
    const none = h("span", { class: "dv-none", hidden: true });
    const cmds = h("span", { class: "dv-group" });
    const reset = h("button", { type: "button", class: "btn sm dv-reset", text: "Reset" });
    const log = h("p", { class: "dv-log" });
    const msg = h("p", { class: "dv-msg", "aria-live": "polite" });
    const brk = () => h("span", { class: "dv-break" });
    const panel2 = h("div", { class: "dv-panel", hidden: true }, [fromHead, live4, none, brk(), h("span", { class: "dv-head", text: "Send a command:" }), cmds, reset, brk(), log, brk(), msg]);
    const hotMarker = /* @__PURE__ */ (() => {
      const cache = /* @__PURE__ */ new Map();
      return (ref) => {
        const id = /url\(#([^)]+)\)/.exec(ref ?? "")?.[1];
        if (!id) return null;
        const known2 = cache.get(id);
        if (known2) return known2;
        const src = svg2.querySelector("#" + CSS.escape(id));
        if (!src) return null;
        const c = src.cloneNode(true);
        if (!(c instanceof Element)) return null;
        const nid = id + "-dv";
        c.id = nid;
        c.setAttribute("class", (c.getAttribute("class") ?? "") + " dv-ah");
        for (const p of c.querySelectorAll("path, polygon, circle")) p.setAttribute("style", "fill:var(--accent);stroke:var(--accent)");
        src.after(c);
        cleanups2.push(() => c.remove());
        const url = "url(#" + nid + ")";
        cache.set(id, url);
        return url;
      };
    })();
    const wires = /* @__PURE__ */ new Map();
    let hits = null;
    for (const e of m.edges) {
      const [path, label] = res.elementsOf("edge", e.index);
      if (!(path instanceof SVGGeometryElement)) continue;
      const hit = document.createElementNS(SVG_NS, "path");
      hit.setAttribute("d", path.getAttribute("d") ?? "");
      const tr = path.getAttribute("transform");
      if (tr) hit.setAttribute("transform", tr);
      hit.setAttribute("class", "dv-hit");
      if (!hits) {
        const g = document.createElementNS(SVG_NS, "g");
        g.setAttribute("class", "dv-hits");
        (path.parentNode instanceof Element ? path.parentNode : path).after(g);
        hits = g;
        cleanups2.push(() => g.remove());
      }
      hits.append(hit);
      hit.addEventListener("pointerenter", () => path.classList.add("dv-hot"));
      hit.addEventListener("pointerleave", () => path.classList.remove("dv-hot"));
      const w = { path, label: label ?? null, hit, end: path.getAttribute("marker-end"), move: null };
      const takeIt = (ev) => {
        if (!on || !w.move) return;
        ev.preventDefault();
        ev.stopPropagation();
        take(w.move);
      };
      for (const el2 of [hit, label].filter((x) => !!x)) {
        el2.addEventListener("click", takeIt, true);
        el2.addEventListener("keydown", (ev) => {
          if (ev instanceof KeyboardEvent && (ev.key === "Enter" || ev.key === " ")) takeIt(ev);
        }, true);
      }
      wires.set(e.index, w);
    }
    const placeRing = () => {
      const el2 = stateEl(at);
      ringLayer?.done();
      ringLayer = oneShot(svg2, "sq-fx dv-fx");
      const box2 = el2 && ringLayer ? ringLayer.frame.box(el2) : null;
      if (!ringLayer || !box2) {
        ring = null;
        return;
      }
      ring = h("i", { class: "dv-ring", style: "left:" + (box2[0] - RING_PAD) + "px;top:" + (box2[1] - RING_PAD) + "px;width:" + (box2[2] + RING_PAD * 2) + "px;height:" + (box2[3] + RING_PAD * 2) + "px;border-radius:" + (box2[3] + RING_PAD * 2) / 2 + "px" });
      ringLayer.layer.appendChild(ring);
    };
    const render2 = () => {
      const here = moves(m, at, labels);
      const liveIdx = new Map(here.map((mv) => [mv.edge.index, mv]));
      for (const [i, w] of wires) {
        const mv = on ? liveIdx.get(i) ?? null : null;
        w.move = mv;
        w.path.classList.toggle("dv-live", !!mv);
        w.label?.classList.toggle("dv-live-l", !!mv);
        w.hit.classList.toggle("dv-live-h", !!mv);
        const hot = mv ? hotMarker(w.end) : null;
        if (hot) w.path.setAttribute("marker-end", hot);
        else if (w.end) w.path.setAttribute("marker-end", w.end);
        for (const el2 of [w.hit]) {
          if (mv) {
            el2.setAttribute("tabindex", "0");
            el2.setAttribute("role", "button");
            el2.setAttribute("aria-label", "Take " + (mv.edge.label || "the transition") + " to " + name(mv.to));
          } else {
            el2.removeAttribute("tabindex");
            el2.removeAttribute("role");
            el2.removeAttribute("aria-label");
          }
        }
      }
      if (!on) return;
      fromHead.textContent = "From " + name(at) + " you can:";
      live4.replaceChildren(...here.map((mv) => {
        const b = h("button", { type: "button", class: "btn sm dv-take", text: (mv.edge.label || "Go") + " → " + name(mv.to) });
        b.addEventListener("click", () => take(mv));
        return b;
      }));
      none.hidden = here.length > 0;
      none.textContent = "No transitions from " + name(at) + ". It's a final state.";
      log.textContent = trail2.map((k) => k === "root_start" ? "start" : name(k)).join(" → ");
      placeRing();
    };
    const clearShot = () => {
      window.clearTimeout(timer);
      shot?.done();
      shot = null;
    };
    const say = (text3, refused) => {
      msg.textContent = text3;
      msg.classList.toggle("no", refused);
    };
    const take = (mv) => {
      if (busy || !on) return;
      busy = true;
      pending2 = mv;
      const viaButton = live4.contains(document.activeElement);
      const viaDiagram = svg2.contains(document.activeElement);
      const label = mv.edge.label || "Go";
      say(mv.edge.from === mv.edge.to ? label + " again: it stays " + name(mv.to) + "." : label + " moves it to " + name(mv.to) + ".", false);
      if (ring) ring.style.opacity = "0";
      clearShot();
      const w = wires.get(mv.edge.index);
      let dur = 0;
      if (!reduced() && w) {
        shot = oneShot(svg2, "sq-fx dv-fx");
        const route = shot ? routeOf(w.path, shot.frame, SAMPLES2) : null;
        if (shot && route) {
          dur = COMET_MS;
          cometAlong(shot.layer, shot.motion, route.pts, dur, 0, "sq-hd dv-hd");
          landingRing(shot.layer, shot.motion, route.end, dur * 0.9);
        }
      }
      const land = () => {
        pending2 = null;
        if (!on) {
          busy = false;
          return;
        }
        at = mv.to;
        trail2 = [...trail2, at];
        render2();
        flash(stateEl(at));
        busy = false;
        if (viaButton) (live4.querySelector("button") ?? reset).focus({ preventScroll: true });
        else if (viaDiagram) (svg2.querySelector(".dv-hit.dv-live-h") ?? live4.querySelector("button") ?? reset).focus({ preventScroll: true });
      };
      if (dur) timer = window.setTimeout(land, dur);
      else land();
    };
    const command = (label) => {
      if (busy) return;
      const mv = moves(m, at, labels).find((x) => x.edge.label === label);
      if (mv) {
        take(mv);
        return;
      }
      say(label + " isn't allowed from " + name(at), true);
      shake(stateEl(at));
      shake(ring);
    };
    cmds.replaceChildren(...commands(m).map((label) => {
      const b = h("button", { type: "button", class: "btn sm dv-cmd", text: label });
      b.addEventListener("click", () => command(label));
      return b;
    }));
    reset.addEventListener("click", () => {
      clearShot();
      busy = false;
      pending2 = null;
      at = home;
      trail2 = [...homeTrail];
      say("", false);
      render2();
    });
    const watch = typeof ResizeObserver === "function" ? new ResizeObserver(() => {
      if (on && !busy) placeRing();
    }) : null;
    const toggle = (next2) => {
      if (next2 === on) return;
      on = next2;
      panel2.hidden = !on;
      clearShot();
      busy = false;
      if (on) {
        res.clear();
        svg2.classList.add("dv-on");
        watch?.observe(svg2);
      } else {
        svg2.classList.remove("dv-on");
        watch?.disconnect();
        ringLayer?.done();
        ringLayer = null;
        ring = null;
        say("", false);
      }
      render2();
      opts.onToggle(on);
    };
    if (opts.from && known(opts.from.at)) {
      at = opts.from.at;
      trail2 = opts.from.trail.filter(known);
      if (!trail2.length) trail2 = [at];
      toggle(true);
    }
    return {
      panel: panel2,
      driving: () => on,
      toggle,
      state: () => on ? pending2 ? { at: pending2.to, trail: [...trail2, pending2.to] } : { at, trail: [...trail2] } : null,
      adopt: (st) => {
        if (!st) {
          toggle(false);
          return;
        }
        if (!known(st.at)) return;
        clearShot();
        busy = false;
        pending2 = null;
        at = st.at;
        trail2 = st.trail.filter(known);
        if (!trail2.length) trail2 = [at];
        if (on) render2();
        else toggle(true);
      },
      destroy: () => {
        clearShot();
        ringLayer?.done();
        watch?.disconnect();
        on = false;
        for (const c of cleanups2) c();
      }
    };
  }

  // src/js/diagram-controls.ts
  var live3 = /* @__PURE__ */ new Set();
  function setLoop(on) {
    setPref("loop", on);
    for (const e of live3) e.loop?.(on);
  }
  function graphIn(fig) {
    for (const e of live3) if (e.graph && fig.contains(e.svg) && !e.svg.closest(".viewer")) return e.graph;
    return null;
  }
  function sweepEnhancers() {
    for (const e of Array.from(live3)) if (!e.svg.isConnected) e.destroy();
  }
  function sequenceEnhancer(svgEl, text3, parsed, from) {
    const loop = { flow: state.prefs.loop, onFlow: setLoop };
    const res = enhanceSequence(svgEl, text3, from ? { parsed, scroll: false, ...loop } : { parsed, ...loop });
    if (!res.ok) {
      svgEl.setAttribute("data-plain", res.reason);
      return null;
    }
    if (from) {
      const actor = from.filtered();
      const block2 = from.focused();
      const at = from.current();
      if (actor) res.filter(actor);
      if (block2) res.focusBlock(block2.block, block2.branch);
      else if (at) res.goTo(at.position);
    }
    const self = {
      svg: svgEl,
      controls: res.controls,
      reset: () => {
        if (res.state().mode === "idle" && !res.filtered()) return false;
        res.clear();
        return true;
      },
      destroy: () => {
        res.destroy();
        live3.delete(self);
      },
      clone: (copy) => {
        const made = sequenceEnhancer(copy, text3, parsed, res);
        if (made) res.hold(true);
        return made;
      },
      closed: () => res.hold(false),
      loop: (on) => res.loop(on)
    };
    live3.add(self);
    return self;
  }
  function listed(all3) {
    const names2 = [...new Set(all3)];
    const shown2 = names2.slice(0, 4).join(", ");
    return names2.length > 4 ? shown2 + " and " + (names2.length - 4) + " more" : shown2;
  }
  var GRAPH_HINT = {
    flow: "Select a box to see what it connects to.",
    state: "Select a state to see where it leads.",
    er: "Select an entity to see what it relates to."
  };
  function graphCaption(info, type) {
    if (!info) return ["", GRAPH_HINT[type]];
    if (info.trace) {
      const way = info.trace.dir === "down" ? "Downstream of " : "Upstream of ";
      const n = info.trace.reached;
      return [way + info.label, n ? "reaches " + n + (n === 1 ? " box in " : " boxes in ") + info.trace.steps + (info.trace.steps === 1 ? " step" : " steps") : "nothing " + (info.trace.dir === "down" ? "downstream" : "upstream")];
    }
    const parts = [];
    if (info.out.length) parts.push("goes to " + listed(info.out));
    if (info.in.length) parts.push("comes from " + listed(info.in));
    if (info.link.length) parts.push((type === "er" ? "related to " : "linked with ") + listed(info.link));
    const head2 = info.label + (info.members === void 0 ? "" : " · " + info.members + " inside");
    return [head2, parts.length ? parts.join(" · ") : "no connections"];
  }
  var DECISION_SHAPES = /* @__PURE__ */ new Set(["diamond", "question", "decision", "diam"]);
  var C4_BOX = "g.node.c4person, g.node.c4system, g.node.c4container, g.node.c4component, g.node.c4ext";
  function loopPlan(svgEl, res, graph) {
    if (res.type === "state") return { plan: tokenPlan(res.model.edges), title: "Walk a token through the states, showing every way out before it takes one" };
    if (res.type !== "flow") return null;
    if (svgEl.querySelector(C4_BOX)) return { plan: wavePlan(res.model.edges), title: "Play the relations in waves, from the boxes nothing points at" };
    const decides = (graph?.nodes ?? []).some((n) => DECISION_SHAPES.has(n.shape));
    return decides ? { plan: forkPlan(res.model.edges), title: "Run every branch of each decision together" } : null;
  }
  function graphEnhancer(svgEl, graph, from, fromDrive = null) {
    const context = h("span", { class: "sq-ctx" });
    const text3 = h("span");
    const caption = h("div", { class: "sq-cap", "aria-live": "polite" }, [context, text3]);
    const button = (label, action2, title) => h("button", { type: "button", class: "sq-b", "data-a": action2, title, text: label });
    const down = button("Downstream", "down", "Everything this leads to (D)");
    const up = button("Upstream", "up", "Everything that leads here (U)");
    const clear = button("Clear", "clear", "Back to the plain diagram (Esc)");
    const loopBtn = button("Loop", "loop", "Loop");
    loopBtn.hidden = true;
    const driveBtn = button("Drive", "drive", "Drive the state machine yourself: fire its events and see where it goes");
    driveBtn.hidden = true;
    driveBtn.setAttribute("aria-pressed", "false");
    const bar = h("div", { class: "sq-bar", role: "group", "aria-label": "Diagram focus" }, [down, up, driveBtn, loopBtn, clear]);
    const controls = h("div", { class: "sq-ctl gx-ctl" }, [caption, bar]);
    let handle = null;
    let drive = null;
    let lastDrive = null;
    const driveCaption = () => {
      if (!drive?.driving()) return;
      context.textContent = "Drive";
      text3.textContent = "Take a lit transition, or send a command.";
      down.disabled = true;
      up.disabled = true;
      clear.disabled = false;
    };
    const show = (info) => {
      const type = handle ? handle.type : "flow";
      if (drive?.driving()) {
        if (info) queueMicrotask(() => {
          if (drive?.driving() && res.ok) res.clear();
        });
        driveCaption();
        return;
      }
      const [head2, body] = graphCaption(info, type);
      context.textContent = head2;
      text3.textContent = body;
      const traceable = !!info && info.kind === "node" && type !== "er";
      down.disabled = !traceable;
      up.disabled = !traceable;
      down.setAttribute("aria-pressed", String(info?.trace?.dir === "down"));
      up.setAttribute("aria-pressed", String(info?.trace?.dir === "up"));
      clear.disabled = !info;
      tokens2?.pause(!!info);
    };
    let tokens2 = null;
    const res = enhanceGraph(svgEl, { graph, root: svgEl.closest("figure.mm, .viewer"), state: from ? from.state() : null, onChange: show });
    if (!res.ok) {
      svgEl.setAttribute("data-plain", res.reason);
      return null;
    }
    handle = res;
    const motion = loopPlan(svgEl, res, graph);
    tokens2 = motion ? graphLoop(svgEl, res, { on: state.prefs.loop, plan: motion.plan }) : null;
    if (tokens2 && motion) {
      loopBtn.title = motion.title;
      loopBtn.hidden = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
      loopBtn.setAttribute("aria-pressed", String(state.prefs.loop));
      loopBtn.addEventListener("click", () => setLoop(!state.prefs.loop));
    }
    const trace = (dir) => {
      const at = res.focused();
      if (at && at.kind === "node") void res.trace(at.id, dir);
    };
    drive = stateDrive(svgEl, res, {
      from: fromDrive,
      onToggle: (on) => {
        driveBtn.setAttribute("aria-pressed", String(on));
        tokens2?.hold(on);
        if (on) driveCaption();
        else show(null);
      }
    });
    if (drive) {
      driveBtn.hidden = false;
      controls.append(drive.panel);
      driveBtn.addEventListener("click", () => drive?.toggle(!drive.driving()));
      if (drive.driving()) {
        driveBtn.setAttribute("aria-pressed", "true");
        tokens2?.hold(true);
      }
    }
    down.addEventListener("click", () => trace("down"));
    up.addEventListener("click", () => trace("up"));
    clear.addEventListener("click", () => {
      if (drive?.driving()) drive.toggle(false);
      else res.clear();
    });
    show(null);
    const self = {
      svg: svgEl,
      controls,
      graph: res,
      hold: (on) => tokens2?.hold(on),
      driveState: () => drive?.driving() ? drive.state() : lastDrive,
      reset: () => {
        if (!res.focused()) return false;
        res.clear();
        return true;
      },
      destroy: () => {
        lastDrive = drive?.state() ?? null;
        drive?.destroy();
        tokens2?.destroy();
        res.destroy();
        controls.remove();
        live3.delete(self);
      },
      clone: (copy) => {
        const at = res.focused();
        const kept = res.state();
        const driving = drive?.state() ?? null;
        const next2 = graphEnhancer(copy, graph, res, driving);
        if (next2) {
          tokens2?.hold(true);
          next2.closed = () => {
            tokens2?.hold(false);
            if (drive && (drive.driving() || next2.driveState?.())) drive.adopt(next2.driveState?.() ?? null);
            if (!at || !kept || res.focused()) return;
            if (at.kind === "cluster") res.focusCluster(kept.id);
            else res.focus(kept.id);
            if (kept.trace && at.kind === "node") void res.trace(kept.id, kept.trace.dir);
          };
        }
        return next2;
      },
      loop: (on) => {
        tokens2?.loop(on);
        loopBtn.setAttribute("aria-pressed", String(on));
      }
    };
    live3.add(self);
    return self;
  }
  async function enhanceDrawn(m, svgEl, text3) {
    try {
      if (/^(flowchart|stateDiagram|er)/.test(svgEl.getAttribute("aria-roledescription") ?? "")) {
        const graph = await parsedGraph(m, text3);
        return svgEl.isConnected ? graphEnhancer(svgEl, graph, null) : null;
      }
      if (svgEl.getAttribute("aria-roledescription") === "sequence") {
        const parsed = await readSequence(m, text3);
        return parsed && svgEl.isConnected ? sequenceEnhancer(svgEl, text3, parsed, null) : null;
      }
      return null;
    } catch {
      return null;
    }
  }
  function levelRow(levels) {
    const seg = levels.names.map((name, k2) => {
      const b = h("button", { type: "button", class: "btn sm lv-seg-b", text: name, "aria-pressed": "false" });
      b.addEventListener("click", () => levels.setLevel(k2));
      return b;
    });
    const zout = h("button", { type: "button", class: "btn sm lv-step", text: "−", "aria-label": "Zoom out: close one level" });
    const zin = h("button", { type: "button", class: "btn sm lv-step", text: "+", "aria-label": "Zoom in: open one more level" });
    const range = h("input", { type: "range", class: "lv-range", min: "0", max: String(levels.max), step: "1", value: "0", "aria-label": "Detail level: how many levels are open" });
    const readout = h("span", { class: "lv-readout", "aria-live": "polite", text: levels.readout() });
    const k = levels.level();
    const at = levels.openTo();
    seg.forEach((b, i) => {
      b.setAttribute("aria-pressed", String(k === i));
      b.classList.toggle("part", k === null && i === at + 1);
    });
    range.value = String(k ?? at);
    zin.disabled = k === levels.max;
    zout.disabled = k === 0;
    zin.addEventListener("click", () => levels.setLevel((levels.level() ?? levels.openTo()) + 1));
    zout.addEventListener("click", () => {
      const at2 = levels.level();
      levels.setLevel(at2 === null ? levels.openTo() : at2 - 1);
    });
    range.addEventListener("input", () => levels.setLevel(Number(range.value)));
    const segment = seg.length <= 4 ? h("div", { class: "lv-seg", role: "group", "aria-label": "Level" }, seg) : null;
    return h("div", { class: "lv-row" }, [segment, h("div", { class: "lv-zoom" }, [zout, range, zin]), readout]);
  }

  // src/js/openapi-view.ts
  var FOLD_OVER = 12;
  var uid2 = 0;
  function prose(text3) {
    return codeParts(text3).map((p) => p.code ? h("code", { text: p.text }) : p.text);
  }
  function pathEl(path) {
    return h("span", { class: "oa-path" }, pathParts(path).map((p) => p.gin ? h("i", { class: "gin", title: "Gin-style parameter: OpenAPI tools read it as text", text: p.text }) : p.param ? h("i", { text: p.text }) : p.text));
  }
  function methodEl(method2, extra = "") {
    return h("span", { class: "oa-m " + method2 + extra, text: method2.toUpperCase() });
  }
  function badges(s) {
    const list2 = constraintList(s);
    return list2.length ? h("div", { class: "oa-cons" }, list2.map((c) => h("span", { class: "oa-badge mono", title: c.title || null, text: c.text }))) : null;
  }
  function jsonEl(text3) {
    const code = h("code");
    const re = /("(?:[^"\\]|\\.)*")(\s*:)?|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|\b(true|false|null)\b/g;
    let at = 0;
    for (const m of text3.matchAll(re)) {
      const i = m.index;
      if (i > at) code.append(text3.slice(at, i));
      if (m[1] !== void 0) {
        code.append(h("span", { class: m[2] ? "oa-k" : "oa-s", text: m[1] }));
        if (m[2]) code.append(m[2]);
      } else code.append(h("span", { class: m[3] !== void 0 ? "oa-n" : "oa-b", text: m[0] }));
      at = i + m[0].length;
    }
    code.append(text3.slice(at));
    return code;
  }
  function httpEl(text3) {
    const code = h("code");
    const blank = text3.indexOf("\n\n");
    const head2 = blank < 0 ? text3 : text3.slice(0, blank);
    const [first = "", ...headers2] = head2.split("\n");
    const m = /^(\S+) (\S+) (HTTP\/1\.1)$/.exec(first);
    if (m) code.append(h("span", { class: "oa-k", text: m[1] ?? "" }), " " + (m[2] ?? "") + " ", h("span", { class: "oa-c", text: m[3] ?? "" }));
    else code.append(first);
    for (const line of headers2) {
      const i = line.indexOf(":");
      code.append("\n", h("span", { class: "oa-k", text: line.slice(0, i) }), line.slice(i));
    }
    if (blank >= 0) {
      const body = text3.slice(blank + 2);
      if (/^[[{]/.test(body)) code.append("\n\n", ...Array.from(jsonEl(body).childNodes));
      else code.append("\n\n" + body);
    }
    return code;
  }
  function curlEl(text3) {
    const code = h("code");
    const re = /^curl\b|(?<=-X )[A-Z]+|(?<=^|\s)(?:-[HdXF]|--data-urlencode)(?= )|'[^']*'/gm;
    let at = 0;
    for (const m of text3.matchAll(re)) {
      const i = m.index;
      if (i > at) code.append(text3.slice(at, i));
      const t = m[0];
      const cls = t === "curl" ? "oa-b" : t.startsWith("'") ? "oa-s" : t.startsWith("-") ? "oa-c" : "oa-k";
      code.append(h("span", { class: cls, text: t }));
      at = i + t.length;
    }
    code.append(text3.slice(at));
    return code;
  }
  function copyButton(text3, label, cls, aria) {
    const lab = label ? h("span", { text: label }) : null;
    const b = h("button", { type: "button", class: cls, "aria-label": aria, title: aria, html: svg("copy", 14) }, lab);
    b.addEventListener("click", async () => {
      const ok = await copyText(text3);
      if (!ok) {
        toast({ title: "Copy blocked", note: "Select the text to copy it." });
        return;
      }
      b.classList.add("done");
      if (lab) lab.textContent = "Copied";
      setTimeout(() => {
        b.classList.remove("done");
        if (lab) lab.textContent = label;
      }, 1400);
    });
    return b;
  }
  function flash2(el2) {
    el2.classList.remove("oa-flash");
    void el2.offsetWidth;
    el2.classList.add("oa-flash");
    setTimeout(() => el2.classList.remove("oa-flash"), 1300);
  }
  function byAttr(root, sel, pairs) {
    if (!root) return null;
    return Array.from(root.querySelectorAll(sel)).find((el2) => pairs.every(([k, v]) => el2.getAttribute(k) === v)) ?? null;
  }
  var snappers = /* @__PURE__ */ new WeakMap();
  var carry = null;
  function blockKey(index, text3) {
    return index + "\0" + text3;
  }
  function holdApiState(root, scroller) {
    const snaps = /* @__PURE__ */ new Map();
    const top = scroller.getBoundingClientRect().top;
    let anchor = null;
    Array.from(root.querySelectorAll(".oa")).forEach((b, i) => {
      const snap2 = snappers.get(b);
      if (snap2) snaps.set(blockKey(i, b.getAttribute("data-src-key") ?? ""), snap2());
      const r = b.getBoundingClientRect();
      if (!anchor && r.bottom > top) anchor = { index: i, offset: r.top - top };
    });
    carry = snaps.size ? { snaps, anchor } : null;
  }
  var pendingOp = null;
  function openApiAt(path, id) {
    pendingOp = { path, id };
  }
  function apiBlock(spec, source2, sourceText, session, restore2, page = false, goTo2 = "") {
    const big = spec.ops.length > FOLD_OVER;
    const pickKey = serverKey(state.repo?.slug ?? "", state.current ?? "", spec.title);
    const saved = state.prefs.servers[pickKey];
    const st = {
      view: "api",
      open: new Set(!big && spec.ops[0] ? [spec.ops[0].id] : []),
      code: /* @__PURE__ */ new Map(),
      ex: /* @__PURE__ */ new Map(),
      fmt: state.prefs.fmt,
      q: "",
      server: saved && spec.servers.some((x) => x.url === saved) ? saved : spec.servers[0]?.url ?? "",
      full: null,
      picks: /* @__PURE__ */ new Map(),
      shut: new Set(big ? spec.tags.map((t) => t.name) : []),
      modelsOpen: !big,
      mopen: /* @__PURE__ */ new Set(),
      gaps: false
    };
    if (restore2) {
      st.open = new Set(restore2.open.filter((id) => spec.ops.some((o) => o.id === id)));
      st.code = new Map(restore2.code);
      st.ex = new Map(restore2.ex);
      st.fmt = restore2.fmt;
      st.q = restore2.q;
      if (spec.servers.some((x) => x.url === restore2.server)) st.server = restore2.server;
      st.picks = new Map(restore2.picks);
      st.shut = new Set(restore2.shut);
      st.modelsOpen = restore2.modelsOpen;
      st.mopen = new Set(restore2.models);
      st.gaps = restore2.gaps;
    }
    const block2 = h("div", { class: "oa" + (page ? " oa-page" : ""), "data-api": "" });
    const srcBox = h("div", { class: "oa-src", hidden: true }, [source2]);
    const apiBox = h("div", { class: "oa-api" });
    let groupsBox = null;
    let modelsBox = null;
    let fullEl = null;
    let fullOpener = null;
    function modelLink(name) {
      const link = h("button", { type: "button", class: "oa-link", "data-model": name, text: spec.nm(name) });
      link.addEventListener("click", () => goModel(name));
      return link;
    }
    function typeEl(parts) {
      return h("span", { class: "oa-ty" }, parts.map((p) => p.model ? modelLink(p.model) : p.muted ? h("span", { class: "oa-with", text: p.text }) : p.text));
    }
    function repaint(btn2) {
      const host2 = btn2.closest(".oa-detail, .oa-op, .oa-model");
      const key = btn2.getAttribute("data-choice") ?? "";
      const i = btn2.getAttribute("data-i") ?? "";
      const inFull = !!fullEl?.contains(btn2);
      const op = host2?.getAttribute("data-op");
      const model = host2?.getAttribute("data-model");
      renderGroups();
      renderModels();
      if (st.full) renderFull("keep");
      const scope = inFull ? fullEl?.querySelector(".oa-detail") : op ? byAttr(groupsBox, ".oa-op", [["data-op", op]]) : model ? byAttr(modelsBox, ".oa-model", [["data-model", model]]) : null;
      byAttr(scope, "[data-choice]", [["data-choice", key], ["data-i", i]])?.focus({ preventScroll: true });
    }
    function ruleRow(r, depth) {
      const opts = r.sets ? r.sets.map((x) => [x.need.join(" + ") || "none", ""]) : (r.shapes ?? []).map((x) => [x.label, x.tag ? r.by + ": " + x.tag : ""]);
      const buttons = opts.map(([label2, small], j) => {
        const b = h("button", { type: "button", "aria-pressed": String(j === r.picked), "data-choice": r.key, "data-i": String(j) }, [label2, small ? h("small", { text: small }) : null]);
        b.addEventListener("click", () => {
          st.picks.set(r.key, j);
          repaint(b);
        });
        return b;
      });
      let head2;
      let desc;
      const set = r.sets?.[r.picked];
      if (set) {
        head2 = [r.kind === "one" ? "Send exactly one of these field sets" : "Send at least one of these field sets"];
        desc = [];
        set.need.forEach((n, i) => {
          if (i) desc.push(" and ");
          desc.push(h("b", { text: n }));
        });
        if (set.without.length) {
          desc.push(", without ");
          set.without.forEach((n, i) => {
            if (i) desc.push(" or ");
            desc.push(h("code", { text: n }));
          });
        }
        desc.push(". The example uses this set.");
      } else {
        const n = r.shapes?.length ?? 0;
        head2 = [(r.kind === "one" ? "One of " : "Any of ") + n + " shapes", ...r.by ? [", told apart by ", h("code", { text: r.by })] : []];
        desc = ["The fields below are ", h("b", { text: r.shapes?.[r.picked]?.label ?? "" }), "'s. The example uses this shape."];
      }
      return h("div", { class: "oa-rule", style: "--d:" + depth }, [
        h("div", { class: "oa-rule-h" }, [iconEl("rule", 14), h("span", null, head2)]),
        h("div", { class: "oa-rule-opts", role: "group", "aria-label": r.sets ? "Field sets" : "Shapes" }, buttons),
        h("p", { class: "oa-rule-d" }, desc)
      ]);
    }
    function fieldRows(raw, depth, open2) {
      const list2 = fieldList(spec, raw, st.picks);
      if (list2.ext) {
        return [h("div", { class: "oa-f", style: "--d:" + depth }, [
          h("div", { class: "oa-fn" }, [h("span", { class: "oa-sp" }), list2.ext.name]),
          h("div", { class: "oa-fi" }, [h("span", { class: "oa-ty", text: "defined elsewhere" }), h("p", { class: "oa-ex", text: list2.ext.ref })])
        ])];
      }
      return [list2.rule ? ruleRow(list2.rule, depth) : null, ...list2.fields.flatMap((f) => fieldRow(f, depth, open2))];
    }
    function marksEl(f) {
      if (!f.marks.length) return null;
      const base = f.base ? spec.nm(f.base) : "";
      return h("span", { class: "oa-marks" }, f.marks.map((m) => h("span", {
        class: "oa-badge " + (m === "leave out" ? "warn" : "acc"),
        title: m === "set here" ? base + " leaves " + f.name + " open; this schema sets it" : m === "added here" ? "Not in " + base : null,
        text: m
      })));
    }
    function fieldRow(f, depth, open2) {
      const q2 = st.q.trim().toLowerCase();
      const hit = !!q2 && f.name.toLowerCase().includes(q2);
      const kidOpen = !!f.kids && (!f.named && open2 || f.rule || holds(spec, f.kids, q2));
      const id = "oa-g" + ++uid2;
      let toggle = h("span", { class: "oa-sp" });
      const kids2 = f.kids && depth < 4 ? h("div", { id, class: "oa-kids", hidden: !kidOpen }, fieldRows(f.kids, depth + 1, false)) : null;
      if (kids2) {
        const b = h("button", { type: "button", "aria-expanded": String(kidOpen), "aria-controls": id, "aria-label": "Show fields of " + f.name, html: svg("chevR", 14, 2) });
        b.addEventListener("click", () => {
          const on = b.getAttribute("aria-expanded") !== "true";
          b.setAttribute("aria-expanded", String(on));
          kids2.hidden = !on;
        });
        toggle = b;
      }
      const ex = f.schema.example !== void 0 && !f.kids ? h("p", { class: "oa-ex", text: "e.g. " + JSON.stringify(f.schema.example) }) : null;
      const desc = typeof f.schema.description === "string" ? h("p", null, prose(f.schema.description)) : null;
      const row = h("div", { class: "oa-f" + (depth ? " child" : "") + (f.marks.includes("in this set") ? " in-set" : ""), style: "--d:" + depth }, [
        h("div", { class: "oa-fn" }, [toggle, h("span", null, [hit ? h("mark", { class: "oa-hit-f", text: f.name }) : f.name, f.required ? h("span", { class: "oa-rq", title: "Required", text: "*" }) : null])]),
        h("div", { class: "oa-fi" }, [typeEl(f.parts), marksEl(f), desc, badges(f.schema), ex])
      ]);
      return [row, kids2];
    }
    function shapeLine(raw) {
      const sh = shapeOf(spec, raw);
      if (!sh) return null;
      const kids2 = [h("span", { class: "oa-ty" }, modelLink(sh.base))];
      sh.over.forEach((o, i) => kids2.push(i ? ", " : ", with ", h("code", { text: o.name }), " as ", typeEl(o.parts)));
      if (sh.added.length) {
        kids2.push(", plus ");
        sh.added.forEach((a, i) => kids2.push(i ? ", " : "", h("code", { text: a })));
      }
      return h("p", { class: "oa-shape" }, kids2);
    }
    function paramRow(p) {
      const s = p.schema ?? {};
      const ex = s.example !== void 0 ? h("p", { class: "oa-ex", text: "e.g. " + (typeof s.example === "string" ? s.example : JSON.stringify(s.example)) }) : null;
      return h("div", { class: "oa-f" }, [
        h("div", { class: "oa-fn" }, [h("span", null, [p.name, p.required ? h("span", { class: "oa-rq", title: "Required", text: "*" }) : null, h("small", { text: p.at })])]),
        h("div", { class: "oa-fi" }, [typeEl(typeParts(spec, p.schema)), p.description && p.description !== p.name ? h("p", null, prose(p.description)) : null, badges(s), ex])
      ]);
    }
    function examples(o, rerender, root) {
      const code = st.code.get(o.id) ?? o.responses[0]?.code ?? "";
      const rs = o.responses.find((r) => r.code === code)?.schema ?? null;
      const tabs = [["curl", "curl"], ["http", "HTTP"]];
      if (o.body && (!o.bodyType || /json/.test(o.bodyType))) tabs.push(["req", "Request body"]);
      if (rs) tabs.push(["res", "Response " + code]);
      const want = st.ex.get(o.id) ?? st.fmt;
      const cur = tabs.some((t) => t[0] === want) ? want : st.fmt;
      const text3 = cur === "curl" ? curl(spec, o, st.server, st.picks) : cur === "http" ? httpRequest(spec, o, st.server, st.picks) : JSON.stringify(sample(spec, cur === "req" ? o.body : rs, st.picks), null, 2);
      const tips = { curl: "A shell command", http: "The raw HTTP/1.1 request (RFC 9112, formerly RFC 7230). Paste it into a .http file" };
      const tabBtns = tabs.map(([k, label2]) => {
        const b = h("button", { type: "button", role: "tab", "aria-selected": String(k === cur), text: label2, title: tips[k] ?? null });
        b.addEventListener("click", () => {
          if (k === "curl" || k === "http") {
            st.fmt = k;
            st.ex.delete(o.id);
            setPref("fmt", k);
          } else st.ex.set(o.id, k);
          rerender();
          root()?.querySelector('[data-ex="' + k + '"]')?.focus();
        });
        b.setAttribute("data-ex", k);
        return b;
      });
      return h("div", { class: "oa-sample" }, [
        h("div", { class: "oa-sample-h" }, [h("div", { class: "tabs", role: "tablist", "aria-label": "Example" }, tabBtns), copyButton(text3, "Copy", "btn sm ghost oa-copy", "Copy example")]),
        h("pre", null, [cur === "curl" ? curlEl(text3) : cur === "http" ? httpEl(text3) : jsonEl(text3)])
      ]);
    }
    function opBody(o, inlineEx, rerender, root) {
      const groups = ["path", "query", "header", "cookie"].map((w) => [w, o.params.filter((p) => p.at === w)]).filter((g) => g[1].length);
      const code = st.code.get(o.id) ?? o.responses[0]?.code ?? "";
      const r = o.responses.find((x) => x.code === code);
      const codes = o.responses.map((x) => {
        const b = h("button", { type: "button", class: "s" + x.code.charAt(0), "aria-pressed": String(x.code === code), text: x.code });
        b.setAttribute("data-code", x.code);
        b.addEventListener("click", () => {
          st.code.set(o.id, x.code);
          st.ex.set(o.id, "res");
          rerender();
          root()?.querySelector('[data-code="' + x.code + '"]')?.focus();
        });
        return b;
      });
      const tagList = [o.auth?.label ?? "", o.deprecated ? "Deprecated" : "", o.operationId].filter(Boolean);
      const exSec = h("div", { class: "oa-sec oa-inline-ex", hidden: !inlineEx }, [h("div", { class: "oa-sec-h", text: "Example" }), examples(o, rerender, root)]);
      return h("div", { class: "oa-body" }, [
        o.description && o.description !== o.summary ? h("p", { class: "oa-desc" }, prose(o.description)) : null,
        tagList.length ? h("div", { class: "oa-tags" }, tagList.map((t) => h("span", { class: "oa-badge" + (t === "Deprecated" ? " warn" : t === o.operationId ? " mono" : ""), text: t }))) : null,
        ...groups.map(([w, ps]) => h("div", { class: "oa-sec" }, [h("div", { class: "oa-sec-h", text: w.charAt(0).toUpperCase() + w.slice(1) + " parameters" }), h("div", { class: "oa-fields" }, ps.map(paramRow))])),
        o.body ? h("div", { class: "oa-sec" }, [h("div", { class: "oa-sec-h" }, ["Request body", h("span", { class: "oa-ct", text: o.bodyType })]), shapeLine(o.body), h("div", { class: "oa-fields" }, fieldRows(o.body, 0, true))]) : null,
        o.responses.length ? h("div", { class: "oa-sec" }, [
          h("div", { class: "oa-sec-h", text: "Responses" }),
          h("div", { class: "oa-codes", role: "group", "aria-label": "Response status" }, codes),
          h("p", { class: "oa-resp-d" }, prose(r?.description ?? "")),
          r?.schema ? shapeLine(r.schema) : null,
          r?.schema ? h("div", { class: "oa-fields" }, fieldRows(r.schema, 0, true)) : h("p", { class: "oa-resp-d muted", text: "No body." })
        ]) : null,
        exSec
      ]);
    }
    function opRow(o, hit) {
      const open2 = st.open.has(o.id);
      const sum = h("span", { class: "oa-sum" }, hit ? h("span", { class: "oa-hit" }, ["field ", h("code", { text: hit })]) : o.summary);
      const row = h("button", { type: "button", class: "oa-row", "aria-expanded": String(open2) }, [methodEl(o.method), pathEl(o.path), sum, h("span", { class: "oa-crumb", "aria-hidden": "true" }), h("span", { class: "oa-chev", html: svg("chevR", 14, 2) })]);
      const el2 = h("div", { class: "oa-op r-" + o.method + (open2 ? " open" : "") + (o.deprecated ? " dep" : "") + (hit ? " has-hit" : "") }, [row]);
      el2.setAttribute("data-op", o.id);
      row.addEventListener("click", () => {
        const wasStuck = el2.classList.contains("stuck");
        if (st.open.has(o.id)) st.open.delete(o.id);
        else st.open.add(o.id);
        renderGroups();
        const again = groupsBox?.querySelector('[data-op="' + o.id + '"] .oa-row');
        if (wasStuck) again?.scrollIntoView({ block: "start" });
        again?.focus({ preventScroll: true });
        updateSticky();
      });
      if (open2) el2.append(opBody(o, true, renderGroups, () => groupsBox?.querySelector('[data-op="' + o.id + '"]') ?? null));
      return el2;
    }
    let stickyQueued = false;
    function queueSticky() {
      if (stickyQueued) return;
      stickyQueued = true;
      requestAnimationFrame(() => {
        stickyQueued = false;
        updateSticky();
      });
    }
    function updateSticky() {
      const scroller = scrollParent(block2);
      const top = scroller ? scroller.getBoundingClientRect().top : 0;
      const pad2 = scroller ? -(parseFloat(getComputedStyle(scroller).paddingTop) || 0) + "px" : "0px";
      if (block2.style.getPropertyValue("--oa-stick") !== pad2) block2.style.setProperty("--oa-stick", pad2);
      for (const op of block2.querySelectorAll(".oa-op")) {
        const row = op.querySelector(":scope > .oa-row");
        const body = op.querySelector(":scope > .oa-body");
        if (!row) continue;
        const o = op.getBoundingClientRect();
        const r = row.getBoundingClientRect();
        const stuck = !!body && o.top < top - 1 && o.bottom > top + r.height + 60;
        setCrumb(op, row.querySelector(".oa-crumb"), stuck && body ? crumbParts(body, r.bottom) : null);
      }
      const d = fullEl?.querySelector(".oa-detail");
      const line = d?.querySelector(".oa-line");
      const dBody = d?.querySelector(".oa-body");
      if (d && line && dBody) setCrumb(d, line.querySelector(".oa-crumb"), d.scrollTop > 40 ? crumbParts(dBody, line.getBoundingClientRect().bottom) : null);
    }
    function groupToggle(name, count, open2, onClick2, mix2) {
      const b = h("button", { type: "button", class: "oa-grp-t", "aria-expanded": String(open2) }, [h("span", { class: "oa-chev", html: svg("chevR", 14, 2) }), h("span", { class: "oa-gn", text: name }), h("span", { class: "oa-gc", text: count }), mix2]);
      b.addEventListener("click", onClick2);
      return h("h4", { class: "oa-grp-h" }, b);
    }
    function renderGroups() {
      if (!groupsBox) return;
      const box2 = groupsBox;
      box2.textContent = "";
      const parts = [];
      const filtering = !!st.q.trim();
      for (const t of spec.tags) {
        const all4 = spec.ops.filter((o) => o.tag === t.name);
        const ops = all4.map((o) => [o, matchOp(spec, o, st.q)]).filter(([, hit]) => hit !== null);
        if (!ops.length) continue;
        const open2 = filtering || !st.shut.has(t.name);
        const mix2 = h("span", { class: "oa-mix" }, METHODS2.map((m) => [m, all4.filter((o) => o.method === m).length]).filter(([, n]) => n).map(([m, n]) => h("span", { class: "oa-m " + m, text: m.toUpperCase() + " " + n })));
        const count = (filtering ? ops.length + " of " + all4.length : String(all4.length)) + (t.description ? " · " + t.description : "");
        const grp = h("div", { class: "oa-grp" }, [
          groupToggle(t.name, count, open2, () => {
            if (filtering) return;
            if (st.shut.has(t.name)) st.shut.delete(t.name);
            else st.shut.add(t.name);
            renderGroups();
            byAttr(groupsBox, ".oa-grp", [["data-tag", t.name]])?.querySelector(".oa-grp-t")?.focus();
          }, mix2),
          ...open2 ? ops.map(([o, hit]) => opRow(o, hit ?? "")) : []
        ]);
        grp.setAttribute("data-tag", t.name);
        parts.push(grp);
      }
      if (!parts.length) parts.push(h("div", { class: "oa-empty", text: "No operation has “" + st.q + "” in its path, summary or fields." }));
      box2.append(...parts);
      const all3 = apiBox.querySelector(".oa-all");
      if (all3) all3.textContent = spec.tags.some((t) => st.shut.has(t.name)) ? "Open all" : "Close all";
      queueSticky();
    }
    function goOp(id) {
      if (st.full) {
        st.full = id;
        renderFull("pick");
        return;
      }
      const o = spec.ops.find((x2) => x2.id === id);
      if (!o) return;
      st.q = "";
      const input = apiBox.querySelector(".oa-find input");
      if (input) input.value = "";
      st.shut.delete(o.tag);
      st.open.add(id);
      renderGroups();
      const x = groupsBox?.querySelector('[data-op="' + id + '"]');
      if (!x) return;
      x.scrollIntoView({ block: "start", behavior: "smooth" });
      flash2(x);
      x.querySelector(".oa-row")?.focus({ preventScroll: true });
    }
    function goTag(name) {
      st.shut.delete(name);
      renderGroups();
      const g = byAttr(groupsBox, ".oa-grp", [["data-tag", name]]);
      if (!g) return;
      g.scrollIntoView({ block: "start", behavior: "smooth" });
      flash2(g);
      g.querySelector(".oa-grp-t")?.focus({ preventScroll: true });
    }
    function goModel(name) {
      if (st.full) closeFull(false);
      st.modelsOpen = true;
      st.mopen.add(name);
      renderModels();
      const m = byAttr(modelsBox, ".oa-model", [["data-model", name]]);
      if (!m) return;
      m.scrollIntoView({ block: "center", behavior: "smooth" });
      flash2(m);
      m.querySelector("summary")?.focus({ preventScroll: true });
    }
    function overview() {
      if (spec.fragment) return h("div", { class: "oa-frag", text: "Paths only. References to other files show as “defined elsewhere”." });
      const meta = [];
      if (spec.servers.length) {
        const sel = h("select", { "aria-label": "Server" }, spec.servers.map((s) => h("option", { value: s.url, text: serverLabel(s) })));
        sel.value = st.server;
        sel.addEventListener("change", () => {
          st.server = sel.value;
          setServer(pickKey, sel.value);
          renderGroups();
        });
        meta.push(h("div", { class: "oa-wide" }, [h("dt", { text: "Server" }), h("dd", null, sel)]));
      }
      if (spec.auth.length) meta.push(h("div", null, [h("dt", { text: "Auth" }), h("dd", { text: spec.auth.join(", ") + (spec.everyCall ? " on every call" : "") })]));
      const common = commonHeaders(spec);
      if (common.length) {
        const dd = [];
        common.forEach(([name, n], i) => dd.push(i ? ", " : "", h("code", { text: name }), " ", h("span", { class: "muted", text: "on " + n + " of " + spec.ops.length })));
        meta.push(h("div", null, [h("dt", { text: common.length > 1 ? "Common headers" : "Common header" }), h("dd", { class: "oa-common" }, dd)]));
      }
      meta.push(h("div", null, [h("dt", { text: "Contents" }), h("dd", { text: plural2(spec.ops.length, "operation") + " · " + plural2(spec.models.length, "model") })]));
      if (spec.owner) meta.push(h("div", null, [h("dt", { text: "Owner" }), h("dd", { text: spec.owner })]));
      if (page) return h("div", { class: "oa-ov" }, h("dl", { class: "oa-meta" }, meta));
      return h("div", { class: "oa-ov" }, [
        h("div", { class: "oa-ov-t" }, [h("h3", { text: spec.title || "API" }), spec.infoVersion ? h("span", { class: "chip", text: "v" + spec.infoVersion }) : null]),
        spec.description ? h("p", null, prose(spec.description)) : null,
        h("dl", { class: "oa-meta" }, meta)
      ]);
    }
    function gapLine(parts) {
      return parts.map((p) => {
        if (p.op || p.model || p.tag) {
          const b = h("button", { type: "button", class: "oa-link", text: p.text });
          b.addEventListener("click", () => {
            st.gaps = true;
            if (p.op) goOp(p.op);
            else if (p.model) goModel(p.model);
            else if (p.tag) goTag(p.tag);
          });
          return b;
        }
        return p.bold ? h("b", { text: p.text }) : p.code ? h("code", { text: p.text }) : p.text;
      });
    }
    function checks() {
      const list2 = gaps(spec);
      if (!list2.length) return null;
      const d = h("details", { open: st.gaps }, [h("summary", null, [h("b", { text: plural2(list2.length, "gap") }), " a reviewer may want closed"]), h("ul", null, list2.map((g) => h("li", null, gapLine(g.parts))))]);
      d.addEventListener("toggle", () => {
        st.gaps = d.open;
      });
      return h("div", { class: "oa-checks" }, [iconEl("warn", 15), d]);
    }
    function finder() {
      if (spec.ops.length <= 3) return null;
      const input = h("input", { type: "search", placeholder: "Filter by path, summary or field name", "aria-label": "Filter operations", value: st.q });
      input.addEventListener("input", () => {
        st.q = input.value;
        renderGroups();
      });
      let all3 = null;
      if (spec.tags.length > 1) {
        const b = h("button", { type: "button", class: "btn sm oa-all", text: spec.tags.some((t) => st.shut.has(t.name)) ? "Open all" : "Close all" });
        b.addEventListener("click", () => {
          if (spec.tags.some((t) => st.shut.has(t.name))) st.shut.clear();
          else for (const t of spec.tags) st.shut.add(t.name);
          renderGroups();
        });
        all3 = b;
      }
      return h("div", { class: "oa-find" }, [h("div", { class: "oa-find-in" }, [iconEl("search", 14), input]), all3]);
    }
    function modelEl(name) {
      const s = modelShape(spec, name);
      const props = s.properties && typeof s.properties === "object" ? Object.keys(s.properties).length : 0;
      const info = spec.names.get(name);
      const count = Array.isArray(s.enum) ? "enum · " + s.enum.length + " values" : plural2(props, "field");
      const u = usedBy(spec, name);
      const extra = Array.isArray(s.__extra) ? s.__extra.map(String) : [];
      const base = typeof s.__base === "string" ? s.__base : "";
      const builds = base ? h("p", { class: "oa-shape" }, ["Builds on ", h("span", { class: "oa-ty" }, modelLink(base)), ...extra.length ? [", plus ", ...extra.flatMap((k, i) => [i ? ", " : "", h("code", { text: k })])] : []]) : null;
      const hasRule = !!fieldList(spec, s).rule;
      const inner = h("div", { class: "oa-inner" }, [
        info?.go ? h("p", { class: "oa-gotype", text: "Go type " + info.go }) : null,
        builds,
        props || hasRule ? h("div", { class: "oa-fields" }, fieldRows(s, 0, true)) : badges(s),
        u.length ? h("div", { class: "oa-used" }, ["Used by", ...u.map((o) => {
          const b = h("button", { type: "button", text: o.method.toUpperCase() + " " + o.path });
          b.addEventListener("click", () => goOp(o.id));
          return b;
        })]) : null
      ]);
      const d = h("details", { class: "oa-model", open: st.mopen.has(name) }, [h("summary", null, [h("span", { class: "oa-chev", html: svg("chevR", 14, 2) }), h("b", { text: spec.nm(name) }), h("span", { text: count })]), inner]);
      d.setAttribute("data-model", name);
      d.addEventListener("toggle", () => {
        if (d.open) st.mopen.add(name);
        else st.mopen.delete(name);
      });
      return d;
    }
    function models() {
      if (!spec.models.length) return null;
      const groups = modelGroups(spec);
      const count = plural2(spec.models.length, "shared schema") + (groups.length > 1 ? " in " + groups.length + " packages" : "");
      const toggle = groupToggle("Models", count, st.modelsOpen, () => {
        st.modelsOpen = !st.modelsOpen;
        renderModels();
        modelsBox?.querySelector(".oa-grp-t")?.focus();
      }, null);
      const body = st.modelsOpen ? groups.flatMap((g) => [groups.length > 1 ? h("div", { class: "oa-pkg", text: (g.pkg || "other") + " · " + g.names.length }) : null, ...g.names.map(modelEl)]) : [];
      return h("div", { class: "oa-models" }, [toggle, ...body]);
    }
    function renderModels() {
      const next2 = models();
      if (modelsBox && next2) modelsBox.replaceWith(next2);
      modelsBox = next2;
    }
    function renderApi() {
      apiBox.textContent = "";
      groupsBox = h("div", { class: "oa-groups" });
      modelsBox = models();
      apiBox.append(...[overview(), checks(), finder(), groupsBox, modelsBox].filter((x) => !!x));
      renderGroups();
    }
    function renderFull(mode) {
      const id = st.full;
      const o = spec.ops.find((x) => x.id === id);
      if (!o) return;
      const keep = {};
      if (fullEl) for (const k of [".oa-nav", ".oa-detail", ".oa-aside"]) keep[k] = fullEl.querySelector(k)?.scrollTop ?? 0;
      const el2 = fullEl ?? h("div", { class: "oa-full", role: "dialog", "aria-modal": "true", "aria-label": spec.title || "API" });
      if (!fullEl) {
        fullEl = el2;
        els.app.append(el2);
        document.addEventListener("keydown", onKey, true);
      }
      el2.textContent = "";
      const rerender = () => renderFull("keep");
      const pick = h("select", { class: "oa-nav-sel", "aria-label": "Operation" }, spec.ops.map((x) => h("option", { value: x.id, text: x.method.toUpperCase() + " " + x.path })));
      pick.value = o.id;
      pick.addEventListener("change", () => {
        st.full = pick.value;
        renderFull("pick");
        fullEl?.querySelector(".oa-nav-sel")?.focus();
      });
      const close2 = h("button", { type: "button", class: "btn sm" }, [iconEl("x", 14), "Close"]);
      close2.addEventListener("click", () => closeFull(true));
      const nav = h("nav", { class: "oa-nav", "aria-label": "Operations" }, spec.tags.flatMap((t) => [
        h("h5", { text: t.name }),
        ...spec.ops.filter((x) => x.tag === t.name).map((x) => {
          const b = h("button", { type: "button", "aria-current": String(x.id === o.id) }, [methodEl(x.method), h("span", { text: x.summary || x.path })]);
          b.addEventListener("click", () => {
            st.full = x.id;
            renderFull("pick");
            fullEl?.querySelector('.oa-nav [aria-current="true"]')?.focus();
          });
          return b;
        })
      ]));
      const detail = h("section", { class: "oa-detail" }, [
        h("h2", { text: o.summary || o.path }),
        h("div", { class: "oa-line" }, [methodEl(o.method, " wide"), pathEl(o.path), h("span", { class: "oa-crumb", "aria-hidden": "true" })]),
        opBody(o, false, rerender, () => fullEl?.querySelector(".oa-detail") ?? null)
      ]);
      const aside = h("aside", { class: "oa-aside" }, examples(o, rerender, () => fullEl?.querySelector(".oa-aside") ?? null));
      el2.append(
        h("div", { class: "oa-full-h" }, [h("h3", { text: spec.title || "API" }), spec.infoVersion ? h("span", { class: "chip", text: "v" + spec.infoVersion }) : null, h("div", { class: "grow" }), pick, close2]),
        h("div", { class: "oa-full-b" }, [nav, detail, aside])
      );
      if (mode === "keep") for (const k in keep) {
        const n = el2.querySelector(k);
        if (n) n.scrollTop = keep[k] ?? 0;
      }
      if (mode === "pick") {
        const n = el2.querySelector(".oa-nav");
        if (n) n.scrollTop = keep[".oa-nav"] ?? 0;
      }
      if (mode === "open") close2.focus();
      updateSticky();
    }
    function closeFull(refocus2) {
      st.full = null;
      fullEl?.remove();
      fullEl = null;
      document.removeEventListener("keydown", onKey, true);
      if (refocus2) fullOpener?.focus();
    }
    function onKey(e) {
      if (!fullEl) return;
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        closeFull(true);
        return;
      }
      if (e.key === "Tab") {
        trapFocus(fullEl, e);
        return;
      }
      const mod = e.metaKey || e.ctrlKey;
      const blocks2 = mod ? ["k", "p", "f"].includes(e.key.toLowerCase()) : e.key.length === 1 && e.key !== " " && !isTyping(e.target) && !(e.target instanceof HTMLSelectElement);
      if (blocks2) e.preventDefault();
    }
    const tApi = h("button", { type: "button", role: "tab", "aria-selected": "true", text: "API" });
    const tSrc = h("button", { type: "button", role: "tab", "aria-selected": "false", text: sourceLabel(source2) });
    const select2 = (v) => {
      st.view = v;
      tApi.setAttribute("aria-selected", String(v === "api"));
      tSrc.setAttribute("aria-selected", String(v === "src"));
      apiBox.hidden = v !== "api";
      srcBox.hidden = v !== "src";
    };
    tApi.addEventListener("click", () => select2("api"));
    tSrc.addEventListener("click", () => select2("src"));
    const fullBtn = spec.ops.length > 1 ? h("button", { type: "button", class: "oa-icon", "aria-label": "Full screen", title: "Full screen", html: svg("expand", 14) }) : null;
    fullBtn?.addEventListener("click", () => {
      fullOpener = fullBtn;
      st.full = Array.from(st.open)[0] ?? spec.ops[0]?.id ?? null;
      renderFull("open");
    });
    const label = (spec.fragment ? "OpenAPI fragment" : (spec.swagger2 ? "Swagger " : "OpenAPI ") + spec.version) + " · " + plural2(spec.ops.length, "operation");
    block2.append(
      h("div", { class: "oa-head" }, [
        h("div", { class: "oa-label" }, [label]),
        h("div", { class: "oa-tools" }, [h("div", { class: "tabs", role: "tablist", "aria-label": "API view" }, [tApi, tSrc]), copyButton(sourceText, null, "oa-icon", "Copy source"), fullBtn])
      ]),
      apiBox,
      srcBox
    );
    renderApi();
    if (restore2?.view === "src") select2("src");
    snappers.set(block2, () => ({
      view: st.view,
      open: Array.from(st.open),
      code: Array.from(st.code),
      ex: Array.from(st.ex),
      fmt: st.fmt,
      q: st.q,
      server: st.server,
      models: Array.from(st.mopen),
      gaps: st.gaps,
      picks: Array.from(st.picks),
      shut: Array.from(st.shut),
      modelsOpen: st.modelsOpen
    }));
    let peek = null;
    let peekFor = null;
    let showT2;
    let hideT2;
    let refocus = false;
    const touch = typeof window.matchMedia === "function" && window.matchMedia("(hover: none)").matches;
    const peekId = "oa-peek-" + ++uid2;
    const mine = (t) => block2.contains(t) || !!fullEl?.contains(t);
    const linkOf = (t) => t instanceof Element ? t.closest(".oa-ty .oa-link[data-model]") : null;
    const inPeek = (t) => !!peek && t instanceof Node && peek.contains(t);
    function hidePeek() {
      clearTimeout(showT2);
      clearTimeout(hideT2);
      peek?.remove();
      peekFor?.removeAttribute("aria-describedby");
      peek = null;
      peekFor = null;
    }
    function showPeek(a) {
      clearTimeout(hideT2);
      if (peekFor === a) return;
      hidePeek();
      const name = a.getAttribute("data-model") ?? "";
      if (!spec.models.some(([n]) => n === name)) return;
      const s = modelShape(spec, name);
      const enumVals = Array.isArray(s.enum) ? s.enum.map((v) => typeof v === "string" ? v : JSON.stringify(v)) : null;
      const rows2 = enumVals ? [] : fields(spec, s);
      const rule = enumVals ? "" : ruleText(spec, s);
      const u = usedBy(spec, name);
      const pkg = spec.names.get(name)?.pkg ?? "";
      const open2 = h("button", { type: "button", text: "Open in Models" });
      open2.addEventListener("click", () => {
        hidePeek();
        goModel(name);
      });
      const card = h("div", { class: "oa-peek", id: peekId, role: "tooltip" }, [
        h("div", { class: "oa-peek-h" }, [h("b", { text: spec.nm(name) }), pkg ? h("small", { text: pkg }) : null, h("span", { text: enumVals ? "enum · " + enumVals.length + " values" : plural2(rows2.length, "field") })]),
        rule ? h("div", { class: "oa-peek-rule", text: rule }) : null,
        enumVals ? h("div", { class: "oa-peek-vals" }, enumVals.map((v) => h("span", { class: "oa-badge mono", text: v }))) : h("div", { class: "oa-peek-rows" }, rows2.map((f) => h("div", { class: "oa-peek-r" }, [
          h("span", { class: "oa-peek-n" }, [f.name, f.required ? h("i", { text: "*" }) : null]),
          h("span", { class: "oa-peek-t", text: f.type }),
          typeof f.schema.description === "string" ? h("span", { class: "oa-peek-d", text: f.schema.description }) : null
        ]))),
        h("div", { class: "oa-peek-f" }, [h("span", { text: u.length ? "Used by " + plural2(u.length, "operation") : "" }), open2])
      ]);
      card.addEventListener("mouseenter", () => clearTimeout(hideT2));
      card.addEventListener("mouseleave", () => {
        hideT2 = setTimeout(hidePeek, 160);
      });
      els.app.append(card);
      peek = card;
      peekFor = a;
      a.setAttribute("aria-describedby", peekId);
      const r = a.getBoundingClientRect();
      const tw = card.offsetWidth;
      const th = card.offsetHeight;
      card.style.left = Math.round(Math.max(8, Math.min(window.innerWidth - tw - 8, r.left))) + "px";
      card.style.top = Math.round(r.bottom + 6 + th < window.innerHeight ? r.bottom + 6 : Math.max(8, r.top - th - 6)) + "px";
    }
    const onOver = (e) => {
      if (touch) return;
      const a = linkOf(e.target);
      if (!a || !mine(a)) return;
      clearTimeout(hideT2);
      clearTimeout(showT2);
      if (peekFor !== a) showT2 = setTimeout(() => showPeek(a), 250);
    };
    const onOut = (e) => {
      const a = linkOf(e.target);
      if (!a || !mine(a) || linkOf(e.relatedTarget) || inPeek(e.relatedTarget)) return;
      clearTimeout(showT2);
      hideT2 = setTimeout(hidePeek, 160);
    };
    const onFocus = (e) => {
      if (refocus) return;
      const a = linkOf(e.target);
      if (a && mine(a) && a.matches(":focus-visible")) showPeek(a);
      else if (!inPeek(e.target)) hidePeek();
    };
    const onClick = (e) => {
      const a = linkOf(e.target);
      if (touch && a && mine(a)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (peekFor === a) hidePeek();
        else showPeek(a);
        return;
      }
      if (peek && !inPeek(e.target) && !a) hidePeek();
    };
    const onPeekKey = (e) => {
      if (e.key !== "Escape" || !peek) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const a = peekFor;
      const back = inPeek(document.activeElement);
      hidePeek();
      if (back && a) {
        refocus = true;
        a.focus();
        refocus = false;
      }
    };
    const onScroll = (e) => {
      queueSticky();
      if (peek && !inPeek(e.target)) hidePeek();
    };
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    document.addEventListener("focusin", onFocus);
    document.addEventListener("click", onClick, true);
    document.addEventListener("keydown", onPeekKey, true);
    document.addEventListener("scroll", onScroll, { capture: true, passive: true });
    window.addEventListener("resize", queueSticky);
    session.onEnd(() => {
      closeFull(false);
      hidePeek();
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("keydown", onPeekKey, true);
      document.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", queueSticky);
    });
    if (goTo2) setTimeout(() => {
      if (session.live() && block2.isConnected) goOp(goTo2);
    }, 0);
    return block2;
  }
  function scrollParent(el2) {
    for (let p = el2.parentElement; p; p = p.parentElement) {
      const y = getComputedStyle(p).overflowY;
      if (y === "auto" || y === "scroll") return p;
    }
    return null;
  }
  function crumbParts(body, edge) {
    let cur = null;
    for (const sec of body.querySelectorAll(":scope > .oa-sec")) if (sec.getClientRects().length && sec.getBoundingClientRect().top <= edge + 8) cur = sec;
    if (!cur) return [];
    const head2 = (cur.querySelector(".oa-sec-h")?.firstChild?.textContent ?? "").trim();
    const parts = [head2];
    const code = cur.querySelector('.oa-codes [aria-pressed="true"]');
    if (code) parts.push((code.textContent ?? "").trim());
    const tab = head2 === "Example" ? cur.querySelector('.oa-sample [aria-selected="true"]') : null;
    if (tab) parts.push((tab.textContent ?? "").trim());
    for (const k of cur.querySelectorAll(".oa-kids:not([hidden])")) {
      const b = k.getBoundingClientRect();
      if (b.top > edge + 8 || b.bottom <= edge + 8) continue;
      const name = k.previousElementSibling?.querySelector(".oa-fn > span:last-child");
      if (name) parts.push((name.textContent ?? "").replace("*", "").trim());
    }
    return parts;
  }
  function setCrumb(host2, el2, parts) {
    host2.classList.toggle("stuck", !!parts);
    host2.classList.toggle("crumbed", !!parts?.length);
    if (!el2) return;
    const sig = (parts ?? []).join("\0");
    if (el2.getAttribute("data-sig") === sig) return;
    el2.setAttribute("data-sig", sig);
    el2.textContent = "";
    (parts ?? []).forEach((p, i, all3) => {
      if (i) el2.append(h("i", { text: "›" }));
      el2.append(i === all3.length - 1 ? h("b", { text: p }) : p);
    });
  }
  function sourceLabel(pre) {
    return /language-json\b/.test(pre.querySelector("code")?.className ?? "") ? "JSON" : "YAML";
  }
  function plural2(n, word) {
    return n + " " + word + (n === 1 ? "" : "s");
  }
  function specHead(spec, page, session) {
    const head2 = page.head;
    let title = head2.querySelector("h1");
    if (!title) {
      title = h("h1", { class: "doc-title" });
      head2.append(title);
    }
    if (spec.title) title.textContent = spec.title;
    title.before(h("div", { class: "oa-kick" }, [h("span", { class: "api-b", text: "API" }), page.path]));
    if (spec.description) title.after(h("p", { class: "lead" }, prose(spec.description)));
    const dir = page.path.includes("/") ? page.path.slice(0, page.path.lastIndexOf("/") + 1) : "";
    const file = page.path.slice(dir.length);
    void page.siblings().then((names2) => {
      if (!session.live() || !head2.isConnected || !names2.includes(dir + "docs.go")) return;
      const twin = /\.ya?ml$/i.test(file) ? file.replace(/\.ya?ml$/i, ".json") : "";
      const note2 = ["Generated by ", h("b", { text: "swag" }), " from the handlers' ", h("code", { text: "// @" }), " comments; ", h("code", { text: dir + "docs.go" }), " says DO NOT EDIT. To change this page, change those comments and run ", h("code", { text: "swag init" }), "."];
      if (twin && names2.includes(dir + twin)) note2.push(" ", h("code", { text: twin }), " beside it holds the same spec, so the tree lists only this file.");
      head2.append(h("div", { class: "oa-gen" }, [iconEl("code", 15), h("div", null, note2)]));
    });
  }
  async function renderApiBlocks(root, session, page) {
    const pres = Array.from(root.querySelectorAll(".code > pre[data-api]"));
    const held = carry;
    carry = null;
    const want = pendingOp && page && pendingOp.path === page.path ? pendingOp.id : "";
    pendingOp = null;
    if (!pres.length) return;
    let yaml;
    try {
      yaml = await loadYaml();
    } catch {
      return;
    }
    let index = 0;
    for (const pre of pres) {
      if (!session.live()) return;
      const box2 = pre.parentElement;
      if (!box2?.isConnected) continue;
      const text3 = pre.querySelector("code")?.textContent ?? pre.textContent ?? "";
      let spec;
      try {
        spec = makeSpec(yaml.load(text3));
      } catch {
        spec = null;
      }
      if (!spec) continue;
      const key = blockKey(index++, text3);
      const asPage = !!page && index === 1;
      const block2 = apiBlock(spec, pre, text3, session, held?.snaps.get(key), asPage, asPage ? want : "");
      block2.setAttribute("data-src-key", text3);
      box2.replaceWith(block2);
      if (asPage && page) specHead(spec, page, session);
    }
    const anchor = held?.anchor;
    const target2 = anchor ? root.querySelectorAll(".oa")[anchor.index] : void 0;
    const scroller = target2 ? scrollParent(target2) : null;
    if (anchor && target2 && scroller) scroller.scrollTop += target2.getBoundingClientRect().top - scroller.getBoundingClientRect().top - anchor.offset;
  }

  // src/js/term-model.ts
  var KIND_LABEL = { table: "Table", column: "Column", state: "State", op: "API call", gap: "Not in the ERD" };
  var METHOD_RE = /^(GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)\s+/;
  var SNAKE_RE = /^[a-z][a-z0-9]*(?:_[a-z0-9]+)+$/;
  function headOf(src) {
    for (const raw of src.split("\n")) {
      const l = raw.trim();
      if (l && !l.startsWith("%%")) return l;
    }
    return "";
  }
  function parseEr(src, fig, into) {
    let cur = null;
    for (const raw of src.split("\n")) {
      const l = raw.replace(/%%.*$/, "").trim();
      if (!l) continue;
      let m;
      if (cur) {
        if (l === "}") {
          cur = null;
          continue;
        }
        if ((m = /^([\w[\]().,-]+)\s+([\w-]+)/.exec(l)) && m[1] && m[2]) cur.cols.push({ type: m[1], name: m[2] });
        continue;
      }
      if ((m = /^([\w-]+)\s+[-|}o{.]+\s+([\w-]+)\s*:\s*(?:"([^"]*)"|(.*))$/.exec(l)) && m[1] && m[2]) {
        into.rels.push({ a: m[1], b: m[2], label: (m[3] ?? m[4] ?? "").trim() });
        continue;
      }
      if ((m = /^([\w-]+)(?:\s*\[[^\]]*\])?\s*\{$/.exec(l)) && m[1]) {
        const name = m[1];
        const had = into.ents.get(name);
        cur = had && had.fig !== fig ? { name, cols: [], fig } : had ?? { name, cols: [], fig };
        if (!had) into.ents.set(name, cur);
      }
    }
  }
  function parseStates(src, fig, into, clash) {
    const stack = [];
    const local = /* @__PURE__ */ new Map();
    const touch = (id, label) => {
      if (id === "[*]") return;
      const had = local.get(id);
      if (had) {
        if (label) had.label = label;
        return;
      }
      local.set(id, { id, label: label ?? id, group: stack[stack.length - 1] ?? null, fig });
    };
    for (const raw of src.split("\n")) {
      const l = raw.replace(/%%.*$/, "").trim();
      if (!l || /^(stateDiagram|direction|note\b|classDef|class\s|style\s|end note)/.test(l)) continue;
      let m;
      if ((m = /^state\s+"([^"]+)"\s+as\s+([\w-]+)\s*\{$/.exec(l)) && m[1] && m[2]) {
        stack.push({ id: m[2], label: m[1] });
        continue;
      }
      if ((m = /^state\s+([\w-]+)\s*\{$/.exec(l)) && m[1]) {
        stack.push({ id: m[1], label: m[1] });
        continue;
      }
      if (l === "}") {
        stack.pop();
        continue;
      }
      if ((m = /^state\s+"([^"]+)"\s+as\s+([\w-]+)$/.exec(l)) && m[1] && m[2]) {
        touch(m[2], m[1]);
        continue;
      }
      if ((m = /^(\[\*\]|[\w-]+)\s*-->\s*(\[\*\]|[\w-]+)(?:\s*:\s*(.*))?$/.exec(l)) && m[1] && m[2]) {
        touch(m[1]);
        touch(m[2]);
        into.moves.push({ from: m[1], to: m[2], why: (m[3] ?? "").trim(), fig });
        continue;
      }
      if ((m = /^([\w-]+)\s*:\s*(.+)$/.exec(l)) && m[1] && m[2]) touch(m[1], m[2].trim());
    }
    for (const s of local.values()) {
      if (stack.some((g) => g.id === s.id)) continue;
      into.stateIds.set(fig + ":" + s.id, s);
      if (clash.has(s.label)) continue;
      if (into.states.has(s.label)) {
        into.states.delete(s.label);
        clash.add(s.label);
        continue;
      }
      into.states.set(s.label, s);
    }
  }
  function termModel(diagrams) {
    const model = { ents: /* @__PURE__ */ new Map(), rels: [], erFig: -1, states: /* @__PURE__ */ new Map(), stateIds: /* @__PURE__ */ new Map(), moves: [], ops: [] };
    const clash = /* @__PURE__ */ new Set();
    diagrams.forEach((d, i) => {
      if (d.kind !== "mermaid") return;
      const head2 = headOf(d.src);
      if (/^erDiagram\b/.test(head2)) {
        if (model.erFig < 0) model.erFig = i;
        parseEr(d.src, i, model);
      } else if (/^stateDiagram(-v2)?\b/.test(head2)) parseStates(d.src, i, model, clash);
    });
    return model;
  }
  function stateOf(model, fig, id) {
    return model.stateIds.get(fig + ":" + id) ?? null;
  }
  function movesInto(model, s) {
    return model.moves.filter((m) => m.fig === s.fig && m.to === s.id && m.from !== s.id);
  }
  function movesOut(model, s) {
    return model.moves.filter((m) => m.fig === s.fig && m.from === s.id && m.to !== s.id);
  }
  function selfMove(model, s) {
    return model.moves.find((m) => m.fig === s.fig && m.from === s.id && m.to === s.id) ?? null;
  }
  function unreachable(model, s) {
    return movesInto(model, s).length === 0;
  }
  function valuesOf(model, table, col) {
    const key = table + "." + col;
    const all3 = Array.from(model.stateIds.values());
    const group = all3.map((s) => s.group).find((g) => g && g.label.split(/\s+/)[0] === key);
    return group ? all3.filter((s) => s.group === group) : [];
  }
  function normPath(p) {
    return p.replace(/\/{2,}/g, "/").replace(/^\/+|\/+$/g, "").split("/").map((s) => /^(:\w+|\{[^}]*\})$/.test(s) ? "{}" : s).join("/");
  }
  function apiName(name) {
    const m = METHOD_RE.exec(name);
    const rest = m ? name.slice(m[0].length) : name;
    if (!/^\/?[A-Za-z][\w.-]*(?:\/[\w.:{}-]+)+\/?$/.test(rest)) return null;
    const segs = rest.replace(/^\/+|\/+$/g, "").split("/");
    if (!segs.some((s) => s === "api" || /^v\d+$/.test(s))) return null;
    if (/\.\w+$/.test(segs[segs.length - 1] ?? "")) return null;
    return { method: m?.[1]?.toLowerCase() ?? "", path: rest };
  }
  function matchOps(ops, name, methodHint2 = "") {
    const api2 = apiName(name);
    if (!api2) return null;
    const want = normPath(api2.path);
    const method2 = api2.method || methodHint2.toLowerCase();
    const hits = ops.filter((o) => {
      if (method2 && o.method !== method2) return false;
      const own4 = normPath(o.path);
      return own4 === want || o.bases.some((b) => normPath(b + "/" + o.path) === want);
    });
    if (!hits.length) return null;
    const specs = new Set(hits.map((o) => o.spec));
    if (specs.size > 1) return null;
    if (hits.length > 1) return null;
    return hits[0] ?? null;
  }
  function resolveTerm(model, name, nextWord2, methodHint2 = "") {
    if (apiName(name)) {
      const op = matchOps(model.ops, name, methodHint2);
      return op ? { kind: "op", op } : null;
    }
    const dot = /^([\w-]+)\.([\w-]+)$/.exec(name);
    if (dot && dot[1] && dot[2] && model.ents.get(dot[1])?.cols.some((c) => c.name === dot[2])) return { kind: "column", table: dot[1], col: dot[2] };
    if (model.ents.has(name)) return { kind: "table", table: name };
    if (model.states.has(name)) return { kind: "state", state: name };
    if (!model.ents.size) return null;
    const owners = Array.from(model.ents.values()).filter((e) => e.cols.some((c) => c.name === name));
    const owner = owners[0];
    if (owners.length === 1 && owner && name.includes("_")) return { kind: "column", table: owner.name, col: name };
    if (!owners.length && SNAKE_RE.test(name) && /^(row|rows|table|tables)$/i.test(nextWord2)) return { kind: "gap", table: name };
    return null;
  }
  function stripJsonComments(text3) {
    let out = "";
    let inStr = false;
    for (let i = 0; i < text3.length; i++) {
      const c = text3.charAt(i);
      if (inStr) {
        out += c;
        if (c === "\\") {
          out += text3.charAt(i + 1);
          i++;
        } else if (c === '"') inStr = false;
        continue;
      }
      if (c === '"') {
        inStr = true;
        out += c;
        continue;
      }
      if (c === "/" && text3.charAt(i + 1) === "/") {
        while (i < text3.length && text3.charAt(i) !== "\n") i++;
        out += "\n";
        continue;
      }
      out += c;
    }
    return out.replace(/,(\s*[}\]])/g, "$1");
  }
  function jsonBody(text3) {
    try {
      const v = JSON.parse(stripJsonComments(text3));
      return v && typeof v === "object" && !Array.isArray(v) ? v : null;
    } catch {
      return null;
    }
  }
  function bodyDiff(body, op) {
    if (!op.fields) return null;
    const fields2 = op.fields;
    const extra = Object.keys(body).filter((k) => !fields2.includes(k));
    const bad = [];
    for (const [field, allowed] of Object.entries(op.enums)) {
      const v = body[field];
      if (typeof v === "string" && !allowed.includes(v)) bad.push({ field, value: v, allowed });
    }
    return { extra, bad };
  }
  function diffCount(d) {
    return d ? d.extra.length + d.bad.length : 0;
  }
  function sectionLabel(title) {
    const m = /^(\d+(?:\.\d+)*)\.?(?:\s|$)/.exec(title.trim());
    return m?.[1] ?? title.trim();
  }
  function bestTable(tables, cols) {
    let best = -1;
    let score2 = 1;
    let tie = false;
    tables.forEach((names2, i) => {
      const n = names2.filter((x) => cols.includes(x)).length;
      if (n > score2) {
        best = i;
        score2 = n;
        tie = false;
      } else if (n === score2 && best >= 0) tie = true;
    });
    return tie ? -1 : best;
  }

  // src/js/term-peek.ts
  var SKIP = "pre, th, a, h1, h2, h3, h4, h5, h6, figure, summary, .thread, .drafts-lost, .oa, .tp-card, .gloss-tip";
  var MAX_SPECS = 4;
  var run = null;
  var findings = [];
  var slot = null;
  var openM = null;
  var showT;
  var hideT;
  var ret = null;
  var specCache = /* @__PURE__ */ new Map();
  var narrow = () => typeof matchMedia === "function" && matchMedia("(max-width: 600px), (hover: none)").matches;
  var reduced2 = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var codeEl = (text3) => h("code", { text: text3 });
  function sectionOf(content, el2) {
    let n = el2;
    while (n && n.parentElement && n.parentElement !== content) n = n.parentElement;
    for (let s = n; s; s = s.previousElementSibling) if (/^H[1-6]$/.test(s.tagName)) return { id: s.id, title: (s.textContent ?? "").trim() };
    return { id: "", title: "" };
  }
  function nextWord(el2) {
    const t = el2.nextSibling?.textContent ?? "";
    return /^\s*([\p{L}]+)/u.exec(t)?.[1] ?? "";
  }
  function firstCell(tr) {
    return (tr.querySelector("td, th")?.textContent ?? "").trim().toLowerCase();
  }
  function methodHint(el2) {
    const table = el2.closest("table");
    if (!table) return "";
    const row = Array.from(table.querySelectorAll("tr")).find((tr) => firstCell(tr) === "method");
    return (row?.querySelectorAll("td")[1]?.textContent ?? "").trim();
  }
  function columnTable(table) {
    return /^column/i.test((table.querySelector("th")?.textContent ?? "").trim());
  }
  function namesIn(cell) {
    const codes = Array.from(cell.querySelectorAll("code")).map((c) => (c.textContent ?? "").trim());
    return codes.length ? codes : (cell.textContent ?? "").split(/[\s,/]+/).filter((w) => /^[a-z][\w]*$/.test(w));
  }
  function figureOf(content, fig) {
    return content.querySelector('figure.mm[data-dg="' + fig + '"]') ?? content.querySelector('.mm-slot[data-mm$="-' + fig + '"]');
  }
  function figSection(r, fig) {
    const f = figureOf(r.content, fig);
    return f ? sectionOf(r.content, f) : { id: "", title: "" };
  }
  function docTable(r, table) {
    const ent = r.model.ents.get(table);
    if (!ent) return null;
    const tables = Array.from(r.content.querySelectorAll("table")).filter(columnTable);
    const names2 = tables.map((t2) => Array.from(t2.tBodies[0]?.rows ?? []).flatMap((tr) => tr.cells[0] ? namesIn(tr.cells[0]) : []));
    const i = bestTable(names2, ent.cols.map((c) => c.name));
    const t = tables[i];
    if (!t) return null;
    const rows2 = /* @__PURE__ */ new Map();
    for (const tr of Array.from(t.tBodies[0]?.rows ?? [])) {
      const note2 = tr.cells[tr.cells.length - 1];
      if (tr.cells.length < 2 || !tr.cells[0] || !note2) continue;
      for (const n of namesIn(tr.cells[0])) if (!rows2.has(n)) rows2.set(n, note2);
    }
    return { sec: sectionOf(r.content, t), rows: rows2 };
  }
  function opSection(r, op) {
    const row = Array.from(r.content.querySelectorAll("tr")).find((tr) => firstCell(tr) === "endpoint" && Array.from(tr.querySelectorAll("code")).some((c) => resolveTerm(r.model, (c.textContent ?? "").trim(), "", methodHint(tr))?.kind === "op" && matches2(r, c, op)));
    if (!row) return null;
    let block2 = row;
    while (block2 && block2.parentElement !== r.content) block2 = block2.parentElement;
    const sec = sectionOf(r.content, row);
    let label = false;
    for (let b = block2?.nextElementSibling ?? null; b && !/^H[1-6]$/.test(b.tagName); b = b.nextElementSibling) {
      if (b.tagName === "P" && /request body/i.test(b.textContent ?? "")) {
        label = true;
        continue;
      }
      const pre = b.querySelector("pre") ?? (b.tagName === "PRE" ? b : null);
      if (label && pre) return { sec, body: jsonBody(pre.textContent ?? "") };
    }
    return { sec, body: null };
  }
  function matches2(r, c, op) {
    const ref = resolveTerm(r.model, (c.textContent ?? "").trim(), "", methodHint(c));
    return ref?.kind === "op" && ref.op.id === op.id && ref.op.spec === op.spec;
  }
  function opDiff(r, op) {
    const s = opSection(r, op);
    if (!s) return null;
    return { sec: s.sec, diff: s.body ? bodyDiff(s.body, op) : null };
  }
  function decorate(r, opsOnly) {
    const seen = new Set(r.marks.map((m) => m.sec.id + "|" + m.name));
    for (const el2 of Array.from(r.content.querySelectorAll("code"))) {
      if (el2.classList.contains("tp") || el2.closest(SKIP)) continue;
      const cell = el2.closest("td");
      const table = cell?.closest("table");
      if (cell && table && cell.cellIndex === 0 && columnTable(table)) continue;
      const name = (el2.textContent ?? "").trim();
      if (!name || name.length > 120) continue;
      const isApi = !!apiName(name);
      if (opsOnly && !isApi) continue;
      const ref = resolveTerm(r.model, name, nextWord(el2), isApi ? methodHint(el2) : "");
      if (!ref) continue;
      const sec = sectionOf(r.content, el2);
      el2.classList.add("tp", "k-" + (ref.kind === "column" ? "table" : ref.kind));
      el2.setAttribute("role", "button");
      el2.setAttribute("aria-label", name + ", " + KIND_LABEL[ref.kind]);
      const key = sec.id + "|" + name;
      if (!seen.has(key)) {
        seen.add(key);
        el2.tabIndex = 0;
      }
      r.marks.push({ el: el2, ref, sec, name });
    }
  }
  function specPaths(path) {
    const all3 = Array.from(/* @__PURE__ */ new Set([...knownDocs().paths, ...Array.from(state.nodes.values()).filter((n) => n.type === "file").map((n) => n.path)])).filter((p) => SPEC_RE.test(p));
    const set = new Set(all3);
    const uniq = all3.filter((p) => !(/\.json$/i.test(p) && (set.has(p.replace(/\.json$/i, ".yaml")) || set.has(p.replace(/\.json$/i, ".yml")))));
    const shared = (p) => {
      let i = 0;
      while (i < p.length && p[i] === path[i]) i++;
      return i;
    };
    return uniq.sort((a, b) => shared(b) - shared(a) || (a < b ? -1 : 1)).slice(0, MAX_SPECS);
  }
  function specOps(path) {
    const key = state.repoKey + "\n" + (state.rev || state.ref || "") + "\n" + path;
    const had = specCache.get(key);
    if (had) return had;
    const p = Promise.all([getFile(path, true), loadYaml()]).then(([text3, yaml]) => {
      let spec;
      try {
        spec = makeSpec(yaml.load(text3));
      } catch {
        spec = null;
      }
      if (!spec) return [];
      const bases = spec.servers.map((s) => {
        try {
          return new URL(s.url).pathname.replace(/\/+$/, "");
        } catch {
          return "";
        }
      }).filter((b) => b && b !== "/");
      const sp = spec;
      return sp.ops.map((o) => {
        let fields2 = null;
        const enums = {};
        if (o.body) {
          const fl = fieldList(sp, o.body);
          if (!fl.rule) {
            fields2 = fl.fields.map((f) => f.name);
            for (const f of fl.fields) {
              const e = flat(sp, f.schema)?.enum ?? f.schema.enum;
              if (Array.isArray(e) && e.length && e.every((v) => typeof v === "string")) enums[f.name] = e;
            }
          }
        }
        return { spec: path, id: o.id, method: o.method, path: o.path, bases: Array.from(new Set(bases)), summary: o.summary || o.description.split("\n")[0] || "", fields: fields2, enums };
      });
    }, () => []);
    specCache.set(key, p);
    return p;
  }
  async function loadOps(r, path) {
    if (!r.content.querySelector("code") || !Array.from(r.content.querySelectorAll("code")).some((c) => !c.closest(SKIP) && apiName((c.textContent ?? "").trim()))) return;
    const paths = specPaths(path).filter((p) => p !== path);
    const key = paths.join("\n");
    if (!paths.length || key === r.specsTried) return;
    r.specsTried = key;
    const lists = await Promise.all(paths.map(specOps));
    if (run !== r || !r.session.live() || !r.content.isConnected) return;
    r.model.ops = lists.flat();
    decorate(r, true);
    buildFindings(r);
  }
  async function applyTermPeek(content, path, diagrams, session) {
    if (run?.content !== content) {
      const r = { content, model: termModel(diagrams), marks: [], specsTried: "", session };
      run = r;
      session.onEnd(() => endRun(r));
      decorate(r, false);
      buildFindings(r);
    }
    if (run) await loadOps(run, path);
  }
  function endRun(r) {
    if (run !== r) return;
    close(false);
    hideBack();
    run = null;
    findings = [];
    fillSlot();
  }
  function buildFindings(r) {
    const out = [];
    const done = /* @__PURE__ */ new Set();
    for (const m of r.marks) {
      const ref = m.ref;
      const key = ref.kind === "op" ? "op\n" + ref.op.spec + "\n" + ref.op.id : m.name;
      if (done.has(key)) continue;
      if (ref.kind === "gap") {
        out.push({ mark: m, parts: [codeEl(m.name), " is not a table in the ERD"] });
        done.add(key);
      } else if (ref.kind === "state") {
        const s = r.model.states.get(ref.state);
        if (s && unreachable(r.model, s)) {
          out.push({ mark: m, parts: ["Nothing in " + sectionLabel(figSection(r, s.fig).title) + " leads to ", codeEl(m.name)] });
          done.add(key);
        }
      } else if (ref.kind === "op") {
        const n = diffCount(opDiff(r, ref.op)?.diff ?? null);
        if (n) {
          out.push({ mark: m, parts: [codeEl(ref.op.method.toUpperCase() + " " + ref.op.path), " differs from the spec in " + n + " place" + (n === 1 ? "" : "s")] });
          done.add(key);
        }
      }
    }
    findings = out;
    fillSlot();
  }
  function namesCheck() {
    slot = h("span", { class: "tp-names" });
    fillSlot();
    return slot;
  }
  function fillSlot() {
    if (!slot) return;
    slot.textContent = "";
    if (!findings.length) return;
    const n = findings.length;
    const list2 = h("ul");
    const box2 = h("div", { class: "tp-gaps", id: "tpGaps", hidden: true }, [list2]);
    const btn2 = h("button", { type: "button", class: "chk tp-chk", "aria-expanded": "false", "aria-controls": "tpGaps", text: n + (n === 1 ? " name disagrees" : " names disagree") + " with a diagram or the spec" });
    btn2.addEventListener("click", () => {
      box2.hidden = !box2.hidden;
      btn2.setAttribute("aria-expanded", String(!box2.hidden));
    });
    for (const f of findings) {
      const b = h("button", { type: "button" }, f.parts.map((p) => typeof p === "string" ? p : p instanceof Node ? p.cloneNode(true) : p));
      b.addEventListener("click", () => revealMark(f.mark));
      list2.append(h("li", null, [b]));
    }
    slot.append(btn2, box2);
  }
  function flashMark(el2) {
    el2.classList.remove("tp-flash");
    void el2.offsetWidth;
    el2.classList.add("tp-flash");
    setTimeout(() => el2.classList.remove("tp-flash"), 1300);
  }
  function revealMark(m) {
    m.el.scrollIntoView({ block: "center", behavior: reduced2() ? "auto" : "smooth" });
    flashMark(m.el);
    setTimeout(() => {
      if (!m.el.isConnected) return;
      open(m, narrow() ? "sheet" : "focus");
      if (!narrow()) m.el.focus({ preventScroll: true });
    }, reduced2() ? 0 : 450);
  }
  function cardEl() {
    let c = document.getElementById("tpCard");
    if (!c) {
      c = h("div", { class: "tp-card", id: "tpCard", role: "dialog", "aria-label": "Preview", hidden: true });
      c.addEventListener("mouseenter", () => clearTimeout(hideT));
      c.addEventListener("mouseleave", () => {
        if (!narrow()) soonClose();
      });
      c.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          close(true);
        }
      });
      els.app.append(c);
    }
    return c;
  }
  function breakable(name) {
    const out = [];
    for (const part of name.split(/(?<=[./])/)) out.push(part, h("wbr"));
    out.pop();
    return out;
  }
  function head(kind, name, src) {
    const x = h("button", { type: "button", class: "tp-x", "aria-label": "Close", text: "✕" });
    x.addEventListener("click", () => close(true));
    return [
      h("div", { class: "tp-h" }, [h("span", { class: "tp-kind " + kind, text: KIND_LABEL[kind] }), h("span", { class: "tp-n" }, breakable(name)), x]),
      h("div", { class: "tp-src", text: src })
    ];
  }
  function btn(text3, primary, act) {
    const b = h("button", { type: "button", class: "btn" + (primary ? " primary" : ""), text: text3 });
    b.addEventListener("click", act);
    return b;
  }
  function chip(cls, text3, act) {
    if (!act) return h("span", { class: cls, text: text3 });
    const b = h("button", { type: "button", class: cls, text: text3 });
    b.addEventListener("click", act);
    return b;
  }
  function noteOf(cell) {
    const p = h("p");
    for (const n of Array.from(cell.childNodes)) p.append(n.cloneNode(true));
    for (const t of Array.from(p.querySelectorAll(".tp"))) {
      t.classList.remove("tp", "k-table", "k-state", "k-op", "k-gap", "on");
      for (const a of ["role", "aria-label", "tabindex"]) t.removeAttribute(a);
    }
    return p;
  }
  function goLabel(sec) {
    return "Go to " + (sectionLabel(sec.title) || "the section");
  }
  function cardBody(r, m) {
    const ref = m.ref;
    const model = r.model;
    if (ref.kind === "table" || ref.kind === "column") {
      const ent = model.ents.get(ref.table);
      if (!ent) return [];
      const erSec2 = figSection(r, ent.fig);
      const doc = docTable(r, ref.table);
      const body2 = h("div", { class: "tp-b" });
      if (ref.kind === "column") {
        const c = ent.cols.find((x) => x.name === ref.col);
        body2.append(h("div", { class: "tp-cols" }, [h("span", { class: "t", text: c?.type ?? "" }), h("span", { class: "c hit", text: ref.col })]));
        const note2 = doc?.rows.get(ref.col);
        if (note2 && (note2.textContent ?? "").trim()) body2.append(noteOf(note2));
        const vals = valuesOf(model, ref.table, ref.col);
        const first = vals[0];
        if (first) {
          body2.append(h("div", { class: "tp-lbl", text: "Its values, drawn in " + sectionLabel(figSection(r, first.fig).title) }), h("div", { class: "tp-row" }, vals.map((s) => chip("tp-st", s.label, () => jump(m, { kind: "state", state: s.label }, s)))));
        }
      } else {
        const shown2 = ent.cols.slice(0, 8);
        const cols = h("div", { class: "tp-cols" }, shown2.flatMap((c) => [h("span", { class: "t", text: c.type }), h("span", { class: "c", text: c.name })]));
        if (ent.cols.length > shown2.length) cols.append(h("span", { class: "more", text: "and " + (ent.cols.length - shown2.length) + " more" }));
        body2.append(cols);
        const rel = model.rels.filter((x) => x.a === ref.table || x.b === ref.table);
        if (rel.length) {
          body2.append(h("div", { class: "tp-lbl", text: "Related" }), h("ul", { class: "tp-moves" }, rel.map((x) => {
            const other = x.a === ref.table ? x.b : x.a;
            return h("li", null, [h("span", { class: "ar", text: x.a === ref.table ? "→" : "←" }), chip("tp-tb", other, model.ents.has(other) ? () => jump(m, { kind: "table", table: other }) : null), h("span", { class: "why", text: x.label })]);
          })));
        }
      }
      const foot2 = [btn("Show in the ERD", true, () => jump(m, ref))];
      if (doc) foot2.push(btn(goLabel(doc.sec), false, () => gotoSection(m, doc.sec)));
      return [...head(ref.kind, ref.kind === "column" ? ref.table + "." + ref.col : ref.table, erSec2.title + " · " + ent.cols.length + " columns"), body2, h("div", { class: "tp-f" }, foot2)];
    }
    if (ref.kind === "state") {
      const s = model.states.get(ref.state);
      if (!s) return [];
      return stateCard(r, m, s);
    }
    if (ref.kind === "op") {
      const op = ref.op;
      const at = opDiff(r, op);
      const body2 = h("div", { class: "tp-b" });
      if (op.summary) body2.append(h("p", { class: "tp-quote", text: op.summary }));
      const d = at?.diff ?? null;
      if (d && diffCount(d)) {
        const warn = h("div", { class: "tp-warn" });
        if (d.extra.length) warn.append(h("p", null, ["This doc sends " + d.extra.length + " field" + (d.extra.length > 1 ? "s" : "") + " the spec doesn't have: ", ...joinCodes(d.extra), "."]));
        for (const b of d.bad) warn.append(h("p", null, [codeEl(b.field), " is ", codeEl(b.value), " here, but the spec allows only ", ...joinCodes(b.allowed), "."]));
        body2.append(warn);
      } else if (d) body2.append(h("p", { class: "tp-ok", text: "The doc’s request body matches the spec." }));
      const foot2 = [btn("Open in the API page", true, () => {
        close(false);
        openApiAt(op.spec, op.id);
        void openDoc(op.spec);
      })];
      if (at) foot2.push(btn(goLabel(at.sec), false, () => gotoSection(m, at.sec)));
      return [...head("op", op.method.toUpperCase() + " " + op.path, "From " + op.spec), body2, h("div", { class: "tp-f" }, foot2)];
    }
    const erSec = model.erFig >= 0 ? figSection(r, model.erFig) : { id: "", title: "" };
    const body = h("div", { class: "tp-b" }, [
      h("div", { class: "tp-warn" }, [h("p", null, ["The schema has no ", codeEl(ref.table), " table."])]),
      h("div", { class: "tp-lbl", text: "Tables in the schema" }),
      h("div", { class: "tp-row" }, Array.from(model.ents.keys()).map((n) => chip("tp-tb", n, () => jump(m, { kind: "table", table: n }))))
    ]);
    const foot = erSec.id ? [btn(goLabel(erSec), false, () => gotoSection(m, erSec))] : [];
    return [...head("gap", ref.table, "Reads as a table · " + erSec.title), body, h("div", { class: "tp-f" }, foot)];
  }
  function joinCodes(list2) {
    return list2.flatMap((v, i) => i ? [", ", codeEl(v)] : [codeEl(v)]);
  }
  function stateCard(r, m, s) {
    const model = r.model;
    const sec = figSection(r, s.fig);
    const ins = movesInto(model, s);
    const outs = movesOut(model, s);
    const self = selfMove(model, s);
    const moves2 = (list2, dir) => h("ul", { class: "tp-moves" }, list2.map((x) => {
      const other = dir === "in" ? x.from : x.to;
      const node = other === "[*]" ? null : stateOf(model, s.fig, other);
      const label = other === "[*]" ? dir === "in" ? "start" : "end" : node?.label ?? other;
      const go = node ? () => jump(m, { kind: "state", state: node.label }, node) : null;
      return h("li", null, [h("span", { class: "ar", text: dir === "in" ? "←" : "→" }), chip("tp-st", label, go), h("span", { class: "why", text: x.why })]);
    }));
    const body = h("div", { class: "tp-b" });
    if (ins.length) body.append(h("div", { class: "tp-lbl", text: "Comes from" }), moves2(ins, "in"));
    else body.append(h("div", { class: "tp-warn" }, [h("p", null, ["Nothing in the diagram leads to ", codeEl(s.label), ", so it can't be reached as drawn."])]));
    if (self) body.append(h("div", { class: "tp-lbl", text: "Stays here" }), h("ul", { class: "tp-moves" }, [h("li", null, [h("span", { class: "ar", text: "↻" }), h("span", { class: "why", text: self.why })])]));
    body.append(h("div", { class: "tp-lbl", text: "Goes to" }), outs.length ? moves2(outs, "out") : h("p", { text: "Nothing: it is final." }));
    return [...head("state", s.label, sec.title + (s.group ? " · " + s.group.label : "")), body, h("div", { class: "tp-f" }, [btn("Show in the diagram", true, () => jump(m, m.ref, s))])];
  }
  function place2(el2) {
    const card = cardEl();
    if (narrow()) return;
    const r = el2.getBoundingClientRect();
    const w = card.offsetWidth;
    const ht = card.offsetHeight;
    const below = r.bottom + 8 + ht < window.innerHeight - 8 || r.top - 8 - ht < 8;
    card.style.top = Math.round(below ? r.bottom + 8 : r.top - 8 - ht) + "px";
    card.style.left = Math.round(Math.max(12, Math.min(r.left, window.innerWidth - w - 12))) + "px";
  }
  function open(m, how) {
    const r = run;
    if (!r || !r.marks.includes(m)) return;
    clearTimeout(hideT);
    clearTimeout(showT);
    if (openM && openM !== m) openM.el.classList.remove("on");
    openM = m;
    const card = cardEl();
    card.replaceChildren(...cardBody(r, m));
    card.setAttribute("aria-label", KIND_LABEL[m.ref.kind] + " " + m.name);
    card.classList.remove("show");
    card.hidden = false;
    m.el.classList.add("on");
    place2(m.el);
    void card.offsetWidth;
    card.classList.add("show");
    if (how === "sheet") (card.querySelector(".tp-f .btn") ?? card.querySelector(".tp-x"))?.focus({ preventScroll: true });
  }
  function close(refocus) {
    clearTimeout(showT);
    clearTimeout(hideT);
    const m = openM;
    if (!m) return;
    openM = null;
    m.el.classList.remove("on");
    const card = cardEl();
    card.classList.remove("show");
    setTimeout(() => {
      if (!openM) card.hidden = true;
    }, reduced2() ? 0 : 130);
    if (refocus && m.el.isConnected) m.el.focus({ preventScroll: true });
  }
  function soonClose() {
    clearTimeout(hideT);
    hideT = window.setTimeout(() => close(false), 180);
  }
  function clearRows() {
    for (const x of Array.from(document.querySelectorAll(".tp-rowhl"))) x.remove();
  }
  function boxIn(g, el2) {
    const to = g.getCTM();
    const from = el2.getCTM();
    if (!to || !from) return null;
    const m = to.inverse().multiply(from);
    const b = el2.getBBox();
    const a = new DOMPoint(b.x, b.y).matrixTransform(m);
    const c = new DOMPoint(b.x + b.width, b.y + b.height).matrixTransform(m);
    return new DOMRect(Math.min(a.x, c.x), Math.min(a.y, c.y), Math.abs(c.x - a.x), Math.abs(c.y - a.y));
  }
  function rowHighlight(g, col) {
    if (!(g instanceof SVGGraphicsElement)) return;
    const names2 = Array.from(g.querySelectorAll("g.label.attribute-name"));
    const i = names2.findIndex((x) => (x.textContent ?? "").trim() === col);
    const row = g.querySelectorAll("g.row-rect-odd, g.row-rect-even")[i];
    const outer = g.querySelector("g.outer-path") ?? g;
    const rb = row ? boxIn(g, row) : null;
    const ob = boxIn(g, outer);
    if (!rb || !ob) return;
    const hl = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    hl.setAttribute("class", "tp-rowhl");
    hl.setAttribute("x", String(ob.x));
    hl.setAttribute("width", String(ob.width));
    hl.setAttribute("y", String(rb.y));
    hl.setAttribute("height", String(rb.height));
    g.append(hl);
  }
  function pulse(nodes2) {
    if (reduced2()) return;
    for (const n of nodes2) {
      n.classList.remove("tp-pulse");
      n.getBoundingClientRect();
      n.classList.add("tp-pulse");
      setTimeout(() => n.classList.remove("tp-pulse"), 1700);
    }
  }
  function select(r, ref, node) {
    clearRows();
    if (ref.kind === "state") {
      const s = node ?? r.model.states.get(ref.state);
      if (!s) return null;
      const fig2 = figureOf(r.content, s.fig);
      const g2 = fig2 ? graphIn(fig2) : null;
      if (g2 && g2.focus(s.id)) pulse(g2.elementsOf("node", s.id));
      return fig2;
    }
    if (ref.kind !== "table" && ref.kind !== "column") return null;
    const ent = r.model.ents.get(ref.table);
    if (!ent) return null;
    const fig = figureOf(r.content, ent.fig);
    const g = fig ? graphIn(fig) : null;
    if (g && g.focus(ref.table)) {
      const nodes2 = g.elementsOf("node", ref.table);
      pulse(nodes2);
      const first = nodes2[0];
      if (ref.kind === "column" && first) {
        rowHighlight(first, ref.col);
        fig?.addEventListener("pointerdown", clearRows, { once: true });
      }
    }
    return fig;
  }
  function backEl() {
    let b = document.getElementById("tpBack");
    if (!b) {
      const back = h("button", { type: "button", text: "Back" });
      const x = h("button", { type: "button", "aria-label": "Dismiss", text: "✕" });
      back.addEventListener("click", goBack2);
      x.addEventListener("click", hideBack);
      b = h("div", { class: "tp-back", id: "tpBack", hidden: true }, [h("span", { class: "tp-back-t" }), back, x]);
      els.app.append(b);
    }
    return b;
  }
  function showBack(m, top) {
    ret = { top, m };
    const b = backEl();
    const t = b.querySelector(".tp-back-t");
    if (t) t.textContent = "From " + (sectionLabel(m.sec.title) || "the text");
    b.hidden = false;
  }
  function hideBack() {
    ret = null;
    const b = document.getElementById("tpBack");
    if (b) b.hidden = true;
  }
  function goBack2() {
    if (!ret) return;
    const { top, m } = ret;
    hideBack();
    els.main.scrollTo({ top, behavior: reduced2() ? "auto" : "smooth" });
    if (!m.el.isConnected) return;
    m.el.focus({ preventScroll: true });
    flashMark(m.el);
  }
  function jump(m, ref, node) {
    const r = run;
    if (!r) return;
    const fig = select(r, ref, node);
    if (!fig) return;
    const top = els.main.scrollTop;
    close(false);
    fig.scrollIntoView({ block: "center", behavior: reduced2() ? "auto" : "smooth" });
    showBack(m, top);
  }
  function gotoSection(m, sec) {
    const target2 = sec.id ? document.getElementById(sec.id) : null;
    if (!target2) return;
    const top = els.main.scrollTop;
    close(false);
    target2.scrollIntoView({ block: "start", behavior: reduced2() ? "auto" : "smooth" });
    showBack(m, top);
  }
  function overlayOpen() {
    return !els.viewer.hidden || !els.slides.hidden || !els.search.hidden || !els.picker.hidden;
  }
  function markOf(t) {
    const el2 = t instanceof Element && els.slides.hidden ? t.closest(".tp") : null;
    return el2 && run ? run.marks.find((m) => m.el === el2) ?? null : null;
  }
  function bindTermPeek() {
    document.addEventListener("mouseover", (e) => {
      if (narrow()) return;
      const m = markOf(e.target);
      if (!m) return;
      clearTimeout(hideT);
      if (openM === m) return;
      clearTimeout(showT);
      showT = window.setTimeout(() => open(m, "hover"), openM ? 80 : 320);
    });
    document.addEventListener("mouseout", (e) => {
      const m = markOf(e.target);
      if (!m || narrow()) return;
      const to = e.relatedTarget;
      if (to instanceof Node && (m.el.contains(to) || cardEl().contains(to))) return;
      clearTimeout(showT);
      if (openM) soonClose();
    });
    document.addEventListener("focusin", (e) => {
      const m = markOf(e.target);
      if (m && !narrow() && m.el.matches(":focus-visible")) open(m, "focus");
    });
    document.addEventListener("focusout", (e) => {
      if (!openM || narrow()) return;
      const to = e.relatedTarget;
      const card = cardEl();
      if (to instanceof Node && (card.contains(to) || to === openM.el)) return;
      if (e.target === openM.el || e.target instanceof Node && card.contains(e.target)) soonClose();
    });
    document.addEventListener("click", (e) => {
      const m = markOf(e.target);
      if (m) {
        if (e.detail > 1) return;
        if (narrow()) {
          if (openM === m) close(false);
          else open(m, "sheet");
          return;
        }
        const sel = window.getSelection();
        if (sel && !sel.isCollapsed && m.el.contains(sel.anchorNode)) return;
        jump(m, m.ref);
        return;
      }
      if (narrow() && openM && !(e.target instanceof Node && cardEl().contains(e.target))) close(false);
    });
    document.addEventListener("keydown", (e) => {
      const m = markOf(e.target);
      if (m && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        if (narrow()) open(m, "sheet");
        else jump(m, m.ref);
        return;
      }
      if (e.key !== "Escape" || overlayOpen() || isTyping(e.target)) return;
      const t = e.target instanceof Node ? e.target : null;
      if (openM && (t === openM.el || t && cardEl().contains(t) || cardEl().matches(":hover"))) {
        e.preventDefault();
        e.stopPropagation();
        close(true);
      } else if (openM) close(false);
      else if (ret) hideBack();
    }, true);
    els.main.addEventListener("scroll", () => {
      if (!openM || narrow()) return;
      const card = cardEl();
      if (card.matches(":hover") || card.contains(document.activeElement) || document.activeElement === openM.el) place2(openM.el);
      else close(false);
    }, { passive: true });
  }

  // src/js/link-target.ts
  var DOC_EXT = /\.(md|mdx|markdown)$/i;
  var HAS_EXT = /\.[A-Za-z0-9]+$/;
  var FOLDER_DOCS = ["README.md", "index.md", "readme.md", "README.markdown"];
  function decode4(s) {
    try {
      return decodeURIComponent(s);
    } catch {
      return s;
    }
  }
  function baseName(p) {
    return p.slice(p.lastIndexOf("/") + 1);
  }
  function findCase(target2, docs) {
    const lower = target2.toLowerCase();
    const hits = docs.filter((p) => p.toLowerCase() === lower);
    return hits.length === 1 ? hits[0] ?? null : null;
  }
  function resolveDoc(target2, docs, complete) {
    const set = new Set(docs);
    if (set.has(target2)) return { path: target2, how: "exact" };
    const bare2 = target2.replace(/\/+$/, "");
    const folder = target2.endsWith("/") || bare2 === "" || !HAS_EXT.test(bare2);
    if (folder) {
      for (const ext of [".md", ".markdown", ".mdx"]) {
        if (!bare2) break;
        const hit = set.has(bare2 + ext) ? bare2 + ext : findCase(bare2 + ext, docs);
        if (hit) return { path: hit, how: "extension" };
      }
      for (const name2 of FOLDER_DOCS) {
        const cand = (bare2 ? bare2 + "/" : "") + name2;
        const hit = set.has(cand) ? cand : findCase(cand, docs);
        if (hit) return { path: hit, how: "folder" };
      }
      return null;
    }
    if (!DOC_EXT.test(target2)) return null;
    const cased = findCase(target2, docs);
    if (cased) return { path: cased, how: "case" };
    if (!complete) return null;
    const name = baseName(target2).toLowerCase();
    const moved = docs.filter((p) => baseName(p).toLowerCase() === name);
    return moved.length === 1 && moved[0] ? { path: moved[0], how: "moved" } : null;
  }
  function anchorKey(s) {
    return decode4(s).toLowerCase().replace(/^markdown-header-/, "").replace(/[^\p{L}\p{N}]+/gu, "");
  }
  function matchHeading(raw, headings) {
    const want = anchorKey(raw);
    if (!want) return null;
    const hit = headings.find((h2) => anchorKey(h2.text) === want);
    if (hit) return hit.id;
    const ascii = (k) => k.replace(/[^a-z0-9]/g, "");
    const loose = headings.find((h2) => ascii(anchorKey(h2.text)) === ascii(want) && ascii(want));
    if (loose) return loose.id;
    const dup = /-(\d+)$/.exec(decode4(raw));
    if (!dup) return null;
    const base = anchorKey(decode4(raw).slice(0, -dup[0].length));
    const same2 = headings.filter((h2) => anchorKey(h2.text) === base);
    return same2[Number(dup[1])]?.id ?? null;
  }
  function howNote(how, from, to) {
    switch (how) {
      case "case":
        return "Opens " + to + " (the link writes it as " + from + ")";
      case "extension":
        return "Opens " + to + " (the link leaves out .md)";
      case "folder":
        return "Opens " + to + ", the folder's front page";
      case "moved":
        return "Opens " + to + " (the link points to " + from + ", which isn’t on this branch)";
      default:
        return "Opens " + to;
    }
  }
  var target = (action2, status, dead = false, relinked = false) => ({ action: action2, status, dead, relinked });
  var withHash = (path, hash) => path + (hash ? "#" + hash : "");
  var broken = (path, ref) => "Broken link: " + path + " isn’t on " + (ref || "this branch");
  function section(c, hash) {
    const elsewhere = c.doc && c.doc !== c.shown ? c.doc : null;
    if (elsewhere) return target({ kind: "section", doc: elsewhere, hash }, "Opens " + withHash(elsewhere, hash));
    if (!c.hasSection(hash)) return target({ kind: "section", doc: null, hash }, "Broken link: no section #" + hash + " in this doc", true);
    return target({ kind: "section", doc: null, hash }, "Opens a section in this doc");
  }
  function webLink(bb, href, c) {
    const copy = target({ kind: "copy", url: href }, "Copies " + href);
    if (c.repo && bb.slug.toLowerCase() === c.repo.toLowerCase()) {
      const r = resolveDoc(bb.path, c.docs, c.complete);
      if (r) return target({ kind: "doc", path: r.path, hash: bb.hash }, howNote(r.how, bb.path, r.path));
      if (!bb.path || bb.path.endsWith("/")) {
        const folder = bb.path.replace(/\/+$/, "");
        return target({ kind: "folder", path: folder }, "Shows folder " + (folder || "/") + " in the tree");
      }
      return DOC_RE.test(bb.path) && c.missing(bb.path) ? { ...copy, status: broken(bb.path, c.ref), dead: true } : copy;
    }
    if (bb.path && !DOC_RE.test(bb.path) && !SPEC_RE.test(bb.path) && !bb.path.endsWith("/")) return copy;
    const slug = c.repos.find((r) => r.toLowerCase() === bb.slug.toLowerCase());
    if (!slug) return copy;
    const path = bb.path.replace(/\/+$/, "");
    const opens = path && opensInApp(path) ? path : "";
    return target({ kind: "repo", slug, ref: bb.ref, path: opens, hash: opens ? bb.hash : "" }, "Opens " + slug + "/" + (bb.path || "") + " on " + bb.ref);
  }
  function classifyLink(raw, c) {
    const href = raw.trim();
    if (!href) return target({ kind: "none" }, "");
    if (href.startsWith("#")) return section(c, href.slice(1));
    const bb = c.parseUrl(href);
    if (bb) return webLink(bb, href, c);
    if (isExternal(href)) {
      const url2 = href.replace(/^mailto:/i, "");
      return target({ kind: "copy", url: url2 }, "Copies " + url2);
    }
    if (!c.repo) return target({ kind: "none" }, "");
    const parts = splitHref(href);
    if (!parts.path) return parts.hash ? section(c, parts.hash) : target({ kind: "none" }, "");
    const path = resolvePath(c.doc ? dirname(c.doc) : "", parts.path);
    const r = resolveDoc(path, c.docs, c.complete);
    if (r) {
      const status = r.how === "exact" ? "Opens " + withHash(r.path, parts.hash) : howNote(r.how, path, r.path);
      return target({ kind: "doc", path: r.path, hash: parts.hash }, status, false, r.how !== "exact");
    }
    if (opensInApp(path)) {
      const dead = DOC_RE.test(path) && c.missing(path);
      return target({ kind: "doc", path, hash: parts.hash }, dead ? broken(path, c.ref) : "Opens " + withHash(path, parts.hash), dead);
    }
    if (parts.path.endsWith("/") || !HAS_EXT.test(path)) return target({ kind: "folder", path }, "Shows folder " + (path || "/") + " in the tree");
    const url = c.fileUrl(path);
    return target({ kind: "copy", url }, "Copies " + url);
  }

  // src/js/toc.ts
  var tocSpy = null;
  var TOC_LINE = 96;
  function clearToc() {
    tocSpy = null;
    els.toc.textContent = "";
    els.toc.classList.remove("rail-comments");
  }
  function buildToc(article) {
    docSession().onEnd(clearToc);
    clearToc();
    const heads = Array.from(article.querySelectorAll(".prose h2, .prose h3"));
    if (heads.length < 2) return;
    const ol = h("ol");
    const buttons = /* @__PURE__ */ new Map();
    for (const hd of heads) {
      const b = h("button", { type: "button", class: hd.tagName === "H3" ? "l3" : "", text: hd.textContent });
      b.addEventListener("click", () => scrollToEl(hd));
      buttons.set(hd, b);
      ol.append(h("li", null, [b]));
    }
    const topBtn = h("button", { type: "button", class: "top-link", html: svg("up", 13, 2) + "<span>Back to top</span>" });
    topBtn.addEventListener("click", () => els.main.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" }));
    els.toc.append(h("div", { class: "head eyebrow" }, [iconEl("list", 14, ""), h("span", { text: "On this page" })]), ol, topBtn);
    let active3;
    const setActive = (hd) => {
      if (hd === active3) return;
      active3 = hd;
      for (const [k, b] of buttons) {
        b.classList.toggle("active", k === hd);
        if (k === hd) b.setAttribute("aria-current", "location");
        else b.removeAttribute("aria-current");
      }
      const btn2 = hd ? buttons.get(hd) : void 0;
      if (btn2) keepInRail(btn2);
    };
    tocSpy = () => {
      const m = els.main;
      const line = m.getBoundingClientRect().top + TOC_LINE;
      let cur = heads[0];
      for (const hd of heads) {
        if (hd.getBoundingClientRect().top > line) break;
        cur = hd;
      }
      if (m.scrollTop > 0 && m.scrollTop + m.clientHeight >= m.scrollHeight - 2) {
        const bottom = m.getBoundingClientRect().bottom;
        for (const hd of heads) if (hd.getBoundingClientRect().top < bottom) cur = hd;
      }
      setActive(cur);
    };
    tocSpy();
  }
  function keepInRail(btn2) {
    const rail = els.toc;
    if (rail.scrollHeight <= rail.clientHeight) return;
    const r = rail.getBoundingClientRect();
    const b = btn2.getBoundingClientRect();
    const pad2 = 48;
    if (b.top < r.top + pad2) rail.scrollTop -= r.top + pad2 - b.top;
    else if (b.bottom > r.bottom - pad2) rail.scrollTop += b.bottom - (r.bottom - pad2);
  }
  function spyToc() {
    if (tocSpy) tocSpy();
  }
  function findHeading(root, raw) {
    let id;
    try {
      id = decodeURIComponent(raw);
    } catch {
      id = raw;
    }
    const exact = root.querySelector("#h-" + cssEscape(slugify(id))) || root.querySelector("#" + cssEscape("h-" + id));
    if (exact) return exact;
    const named2 = Array.from(root.querySelectorAll("[data-anchor]"));
    const anchor = named2.find((el2) => el2.dataset.anchor === id) ?? named2.find((el2) => (el2.dataset.anchor ?? "").toLowerCase() === id.toLowerCase());
    if (anchor) return anchor;
    const heads = Array.from(root.querySelectorAll("h1[id], h2[id], h3[id], h4[id], h5[id], h6[id]"));
    const hit = matchHeading(id, heads.map((hd) => ({ id: hd.id, text: hd.textContent ?? "" })));
    return hit ? heads.find((hd) => hd.id === hit) ?? null : null;
  }
  function scrollToEl(el2) {
    el2.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    el2.focus({ preventScroll: true });
  }
  function scrollToAnchor(raw) {
    const el2 = findHeading(els.doc, raw);
    if (el2) scrollToEl(el2);
  }

  // src/js/c4.ts
  var MACRO_ELEMENT = /^(Person|System|Container|Component)(Db|Queue)?(_Ext)?$/;
  var MACRO_BOUNDARY = /^(Enterprise_|System_|Container_)?Boundary$/;
  var MACRO_NODE = /^(Deployment_)?Node(_L|_R)?$/;
  var MACRO_REL = /^(Bi)?Rel(Index)?(_(Back|Neighbor|Back_Neighbor|U|D|L|R|Up|Down|Left|Right))?$/;
  var MACRO_HEADER = /^C4(Context|Container|Component|Dynamic|Deployment)\b/;
  var MACRO_INCLUDE = /^\s*!include(url)?\s+\S*C4[_/-]?(Context|Container|Component|Dynamic|Deployment|Sequence)?/im;
  function unquote2(s) {
    const t = s.trim();
    if (t.length >= 2 && (t.startsWith('"') && t.endsWith('"') || t.startsWith("'") && t.endsWith("'"))) return t.slice(1, -1).replace(/\\(["'\\n])/g, (_all, c) => c === "n" ? "\n" : c);
    return t;
  }
  function splitMacroArgs(body) {
    const parts = [];
    let cur = "";
    let quote = "";
    let depth = 0;
    for (let i = 0; i < body.length; i++) {
      const ch = body[i] ?? "";
      if (quote) {
        cur += ch;
        if (ch === "\\" && i + 1 < body.length) {
          cur += body[i + 1] ?? "";
          i++;
        } else if (ch === quote) quote = "";
        continue;
      }
      if (ch === '"') {
        quote = ch;
        cur += ch;
        continue;
      }
      if (ch === "(") depth++;
      if (ch === ")") depth--;
      if (ch === "," && depth === 0) {
        parts.push(cur);
        cur = "";
        continue;
      }
      cur += ch;
    }
    if (cur.trim() || parts.length) parts.push(cur);
    const out = { pos: [], named: /* @__PURE__ */ new Map() };
    for (const p of parts) {
      const named2 = /^\s*\$([A-Za-z_]+)\s*=\s*([\s\S]*)$/.exec(p);
      if (named2) out.named.set((named2[1] ?? "").toLowerCase(), unquote2(named2[2] ?? ""));
      else out.pos.push(unquote2(p));
    }
    return out;
  }
  function closingParen(s, from) {
    let quote = "";
    let depth = 0;
    for (let i = from; i < s.length; i++) {
      const ch = s[i] ?? "";
      if (quote) {
        if (ch === "\\") i++;
        else if (ch === quote) quote = "";
        continue;
      }
      if (ch === '"') quote = ch;
      else if (ch === "(") depth++;
      else if (ch === ")") {
        depth--;
        if (depth === 0) return i;
      }
    }
    return -1;
  }
  function macroLevel(src, elements) {
    for (const line of src.split(/\r?\n/)) {
      const t = line.trim();
      if (!t || t.startsWith("%%")) continue;
      const m = MACRO_HEADER.exec(t);
      if (m) return m[1] ?? "Context";
      break;
    }
    const inc = MACRO_INCLUDE.exec(src);
    if (inc && inc[2]) return inc[2] === "Sequence" ? "Dynamic" : inc[2];
    if (elements.some((e) => e.tone === "component")) return "Component";
    if (elements.some((e) => e.tone === "node")) return "Deployment";
    if (elements.some((e) => e.tone === "container")) return "Container";
    return "Context";
  }
  var KIND_NAMES = { Person: "Person", System: "Software System", Container: "Container", Component: "Component" };
  var KIND_TONES = { Person: "person", System: "system", Container: "container", Component: "component" };
  function parseC4Macros(src) {
    const elements = [];
    const rels = [];
    const byId = /* @__PURE__ */ new Map();
    const stack = [];
    let title = "";
    let direction = "TB";
    let fixed = false;
    let pending2 = null;
    const notes = [];
    const brief = (s) => s.length > 60 ? s.slice(0, 57) + "..." : s;
    const add = (el2, declared = true) => {
      if (declared && el2.id && byId.has(el2.id)) notes.push('"' + el2.id + '" is declared more than once; the first one is drawn.');
      if (!el2.id || byId.has(el2.id)) return;
      byId.set(el2.id, el2);
      elements.push(el2);
    };
    const lines2 = src.replace(/\/'[\s\S]*?'\//g, "").split(/\r?\n/);
    for (let n = 0; n < lines2.length; n++) {
      let line = (lines2[n] ?? "").trim();
      if (!line || line.startsWith("'") || line.startsWith("%%") || line.startsWith("@") || line.startsWith("!")) continue;
      if (line === "{") {
        if (pending2) {
          stack.push(pending2);
          pending2 = null;
        }
        continue;
      }
      pending2 = null;
      if (line.startsWith("}")) {
        stack.pop();
        continue;
      }
      const t = /^title\s+(.+)$/i.exec(line);
      if (t) {
        title = unquote2(t[1] ?? "");
        continue;
      }
      const call = /^([A-Za-z_][A-Za-z0-9_]*)\s*\(/.exec(line);
      if (!call) continue;
      const name = call[1] ?? "";
      const open2 = line.indexOf("(");
      let close2 = closingParen(line, open2);
      const first = n;
      for (let extra = 0; close2 < 0 && extra < 30 && n + 1 < lines2.length; extra++) {
        const next2 = (lines2[n + 1] ?? "").trim();
        if (next2 === "{" || next2.startsWith("}") || /^[A-Za-z_][A-Za-z0-9_]*\s*\(/.test(next2)) break;
        n++;
        line += " " + next2;
        close2 = closingParen(line, open2);
      }
      if (close2 < 0) {
        n = first;
        notes.push("Line " + (first + 1) + " is left out, its parenthesis never closes: " + brief((lines2[first] ?? "").trim()));
        continue;
      }
      const args = splitMacroArgs(line.slice(open2 + 1, close2));
      const rest = line.slice(close2 + 1).trim();
      const a = (i) => args.pos[i] ?? "";
      const parent = stack[stack.length - 1] ?? null;
      if (/^LAYOUT_(LEFT_RIGHT|LANDSCAPE)$/.test(name)) {
        direction = "LR";
        fixed = true;
        continue;
      }
      if (name === "LAYOUT_TOP_DOWN") {
        direction = "TB";
        fixed = true;
        continue;
      }
      const el2 = MACRO_ELEMENT.exec(name);
      if (el2) {
        const base = el2[1] ?? "System";
        const hasTech = base === "Container" || base === "Component";
        add({
          id: a(0),
          kind: KIND_NAMES[base] ?? base,
          tone: KIND_TONES[base] ?? "system",
          label: args.named.get("label") ?? (a(1) || a(0)),
          tech: args.named.get("techn") ?? (hasTech ? a(2) : ""),
          descr: args.named.get("descr") ?? (hasTech ? a(3) : a(2)),
          external: !!el2[3],
          shape: base === "Person" ? "person" : el2[2] === "Db" ? "db" : el2[2] === "Queue" ? "queue" : "box",
          parent,
          boundary: false
        });
        continue;
      }
      const isNode = MACRO_NODE.test(name);
      const bound = MACRO_BOUNDARY.exec(name);
      if (isNode || bound) {
        const opens = rest.startsWith("{");
        const kind = isNode ? args.named.get("type") ?? (a(2) || "Node") : bound && bound[1] ? bound[1].replace(/_$/, "") : args.named.get("type") ?? a(2);
        add({
          id: a(0),
          kind,
          tone: "node",
          label: args.named.get("label") ?? (a(1) || a(0)),
          tech: "",
          descr: isNode ? args.named.get("descr") ?? a(3) : "",
          external: false,
          shape: "box",
          parent,
          boundary: true
        });
        if (opens) stack.push(a(0));
        else pending2 = a(0);
        continue;
      }
      const rel = MACRO_REL.exec(name);
      if (rel) {
        const shift2 = rel[2] ? 1 : 0;
        const from = a(shift2);
        const to = a(shift2 + 1);
        if (!from || !to) {
          notes.push("Line " + (first + 1) + " is left out, a relation needs two ends: " + brief(line));
          continue;
        }
        const index = rel[2] ? a(0) : "";
        const label = args.named.get("label") ?? a(shift2 + 2);
        rels.push({ from, to, label: index ? index + ". " + label : label, tech: args.named.get("techn") ?? a(shift2 + 3), both: !!rel[1] });
      }
    }
    for (const r of rels) {
      for (const id of [r.from, r.to]) {
        if (!byId.has(id)) add({ id, kind: "", tone: "system", label: id, tech: "", descr: "", external: true, shape: "box", parent: null, boundary: false }, false);
      }
    }
    const withKids = new Set(elements.map((e) => e.parent).filter((p) => !!p));
    for (const e of elements) if (e.boundary && !withKids.has(e.id)) e.boundary = false;
    const inside2 = (id, group) => {
      for (let p = byId.get(id)?.parent ?? null, hops = 0; p && hops < 64; p = byId.get(p)?.parent ?? null, hops++) if (p === group) return true;
      return false;
    };
    const drawable = rels.filter((r) => !inside2(r.from, r.to) && !inside2(r.to, r.from));
    if (drawable.length < rels.length) {
      const lost = rels.filter((r) => !drawable.includes(r)).map((r) => (byId.get(r.from)?.label ?? r.from) + " → " + (byId.get(r.to)?.label ?? r.to));
      notes.push((lost.length === 1 ? "1 relation is" : lost.length + " relations are") + " left out, between a box and a group it sits in: " + lost.join("; ") + ".");
      rels.length = 0;
      rels.push(...drawable);
    }
    const level = macroLevel(src, elements);
    if (level === "Dynamic") {
      let i = 0;
      for (const r of rels) {
        i++;
        if (!/^\d+\. /.test(r.label)) r.label = i + ". " + r.label;
      }
    }
    return { level, title, direction, fixed, notes, elements, rels };
  }
  var RAW_AFTER = /* @__PURE__ */ new Set(["link", "icon"]);
  function likeC4Tokens(src) {
    const out = [];
    let i = 0;
    const n = src.length;
    const isWord = (c) => /[A-Za-z0-9_]/.test(c);
    while (i < n) {
      const ch = src[i] ?? "";
      if (/\s/.test(ch)) {
        i++;
        continue;
      }
      if (src.startsWith("//", i)) {
        while (i < n && src[i] !== "\n") i++;
        continue;
      }
      if (src.startsWith("/*", i)) {
        const end = src.indexOf("*/", i + 2);
        i = end < 0 ? n : end + 2;
        continue;
      }
      if (ch === "'" || ch === '"') {
        const triple = src.startsWith(ch.repeat(3), i);
        const q2 = triple ? ch.repeat(3) : ch;
        let j = i + q2.length;
        let text3 = "";
        while (j < n && !src.startsWith(q2, j)) {
          if (src[j] === "\\" && j + 1 < n) {
            text3 += src[j + 1] ?? "";
            j += 2;
            continue;
          }
          text3 += src[j] ?? "";
          j++;
        }
        out.push({ t: "str", v: text3 });
        i = j + q2.length;
        continue;
      }
      if (src.startsWith("<->", i)) {
        out.push({ t: "arrow", v: "<->" });
        i += 3;
        continue;
      }
      if (src.startsWith("->", i)) {
        out.push({ t: "arrow", v: "" });
        i += 2;
        continue;
      }
      if (src.startsWith("-[", i)) {
        const end = src.indexOf("]->", i);
        if (end > 0) {
          out.push({ t: "arrow", v: src.slice(i + 2, end).trim() });
          i = end + 3;
          continue;
        }
      }
      if (ch === "#" && isWord(src[i + 1] ?? "")) {
        let j = i + 1;
        while (j < n && /[A-Za-z0-9_-]/.test(src[j] ?? "")) j++;
        out.push({ t: "tag", v: src.slice(i + 1, j) });
        i = j;
        continue;
      }
      if (isWord(ch) || ch === "*") {
        let j = i;
        while (j < n) {
          const c = src[j] ?? "";
          const next2 = src[j + 1] ?? "";
          if (isWord(c) || c === "*" || c === "%") {
            j++;
            continue;
          }
          if (c === "-" && isWord(next2)) {
            j++;
            continue;
          }
          if (c === "." && (isWord(next2) || next2 === "*")) {
            j++;
            continue;
          }
          break;
        }
        const word = src.slice(i, j);
        out.push({ t: "id", v: word });
        i = j;
        if (RAW_AFTER.has(word)) {
          let k = i;
          while (k < n && (src[k] === " " || src[k] === "	" || src[k] === ":")) k++;
          if (k < n && src[k] !== "\n" && src[k] !== "'" && src[k] !== '"' && src[k] !== "{") {
            let e = k;
            while (e < n && !/\s/.test(src[e] ?? "")) e++;
            out.push({ t: "str", v: src.slice(k, e) });
            i = e;
          }
        }
        continue;
      }
      out.push({ t: "sym", v: ch });
      i++;
    }
    return out;
  }
  var ELEMENT_PROPS = /* @__PURE__ */ new Set(["title", "description", "technology", "summary", "notes", "link", "icon", "style", "metadata", "color", "shape", "opacity", "border", "size", "multiple", "padding", "textSize", "iconColor", "iconSize", "iconPosition"]);
  var STYLE_PROPS = /* @__PURE__ */ new Set(["color", "shape", "opacity", "border", "size", "multiple", "padding", "textSize", "iconColor", "iconSize", "iconPosition"]);
  var VIEW_WORDS = /* @__PURE__ */ new Set(["include", "exclude", "style", "autoLayout", "title", "description", "link", "group", "rank", "global", "extends", "parallel", "par"]);
  var DIRECTIONS = { TopBottom: "TB", LeftRight: "LR", BottomTop: "BT", RightLeft: "RL" };
  function parseLikeC4(src) {
    const toks = likeC4Tokens(src);
    const doc = { elements: /* @__PURE__ */ new Map(), rels: [], views: [], shapes: /* @__PURE__ */ new Map() };
    let i = 0;
    const at = (k) => toks[k];
    const isSym = (k, v) => at(k)?.t === "sym" && at(k)?.v === v;
    const isId = (k, v) => at(k)?.t === "id" && (v === void 0 || at(k)?.v === v);
    const skipBlock = () => {
      if (!isSym(i, "{")) return;
      let depth = 0;
      while (i < toks.length) {
        if (isSym(i, "{")) depth++;
        else if (isSym(i, "}")) {
          depth--;
          if (depth === 0) {
            i++;
            return;
          }
        }
        i++;
      }
    };
    const blockEnd = () => {
      let depth = 0;
      for (let k = i; k < toks.length; k++) {
        if (isSym(k, "{")) depth++;
        else if (isSym(k, "}")) {
          depth--;
          if (depth === 0) return k;
        }
      }
      return toks.length;
    };
    const shapeIn = (from, to) => {
      for (let k = from; k < to; k++) {
        if (isId(k, "shape")) {
          const v = isSym(k + 1, ":") ? at(k + 2) : at(k + 1);
          if (v && v.t === "id") return v.v;
        }
      }
      return "";
    };
    const strings = (max) => {
      const got = [];
      while (got.length < max && at(i)?.t === "str") {
        got.push(at(i)?.v ?? "");
        i++;
      }
      return got;
    };
    const tidy = (s) => s.split("\n").map((l) => l.trim()).join("\n").trim();
    const parseSpec = () => {
      if (!isSym(i, "{")) return;
      i++;
      while (i < toks.length && !isSym(i, "}")) {
        if (isId(i, "element") && isId(i + 1)) {
          const name = at(i + 1)?.v ?? "";
          i += 2;
          if (isSym(i, "{")) {
            const end = blockEnd();
            const shape = shapeIn(i, end);
            if (shape) doc.shapes.set(name, shape);
            skipBlock();
          }
          continue;
        }
        if (isSym(i, "{")) {
          skipBlock();
          continue;
        }
        i++;
      }
      i++;
    };
    const relTail = (rel) => {
      const s = strings(2);
      rel.label = tidy(s[0] ?? "");
      rel.tech = tidy(s[1] ?? "");
      while (at(i)?.t === "tag") i++;
      if (isSym(i, "{")) {
        const end = blockEnd();
        for (let k = i + 1; k < end; k++) {
          const v = isSym(k + 1, ":") ? at(k + 2) : at(k + 1);
          if (!v || v.t !== "str") continue;
          if (isId(k, "title") && !rel.label) rel.label = tidy(v.v);
          else if (isId(k, "technology")) rel.tech = tidy(v.v);
          else if (isId(k, "description") && !rel.label) rel.label = tidy(v.v);
        }
        skipBlock();
      }
    };
    const parseBody = (parent) => {
      while (i < toks.length && !isSym(i, "}")) {
        const tok = at(i);
        if (!tok) break;
        if (tok.t === "tag") {
          const el3 = parent ? doc.elements.get(parent) : void 0;
          if (el3 && /^(external|ext)$/i.test(tok.v)) el3.external = true;
          i++;
          continue;
        }
        if (tok.t === "arrow") {
          const target2 = at(i + 1);
          const kind2 = tok.v;
          i += 2;
          if (!target2 || target2.t !== "id") continue;
          const rel = { scope: parent, from: parent ?? "", to: target2.v, label: "", tech: "", both: kind2 === "<->" };
          relTail(rel);
          if (parent) doc.rels.push(rel);
          continue;
        }
        if (tok.t !== "id") {
          if (isSym(i, "{")) skipBlock();
          else i++;
          continue;
        }
        if (tok.v === "extend" && isId(i + 1)) {
          const ref = at(i + 1)?.v ?? "";
          i += 2;
          if (isSym(i, "{")) {
            i++;
            parseBody(resolveRef(doc, parent, ref) ?? ref);
            i++;
          }
          continue;
        }
        if (at(i + 1)?.t === "arrow") {
          const arrow = at(i + 1);
          const target2 = at(i + 2);
          i += 3;
          if (!target2 || target2.t !== "id") continue;
          const from = tok.v === "this" || tok.v === "it" ? parent ?? "" : tok.v;
          const rel = { scope: tok.v === "this" || tok.v === "it" ? null : parent, from, to: target2.v, label: "", tech: "", both: arrow?.v === "<->" };
          relTail(rel);
          if (rel.from) doc.rels.push(rel);
          continue;
        }
        const el2 = parent ? doc.elements.get(parent) : void 0;
        const nextTok = at(i + 1);
        const propLike = nextTok?.t === "str" || isSym(i + 1, ":") || isSym(i + 1, "{") || nextTok?.t === "id" && STYLE_PROPS.has(tok.v);
        if (el2 && ELEMENT_PROPS.has(tok.v) && propLike) {
          i++;
          if (isSym(i, ":")) i++;
          if (isSym(i, "{")) {
            if (tok.v === "style") {
              const shape = shapeIn(i, blockEnd());
              if (shape) el2.shape = shape;
            }
            skipBlock();
            continue;
          }
          const v = at(i);
          if (v && (v.t === "str" || v.t === "id")) {
            if (v.t === "str") {
              if (tok.v === "title") el2.title = tidy(v.v);
              else if (tok.v === "description" || tok.v === "summary" && !el2.descr) el2.descr = tidy(v.v);
              else if (tok.v === "technology") el2.tech = tidy(v.v);
            } else if (tok.v === "shape") el2.shape = v.v;
            i++;
          }
          if (isSym(i, ";")) i++;
          continue;
        }
        const assigned = isSym(i + 1, "=") && isId(i + 2);
        if (!assigned && !isId(i + 1)) {
          i++;
          continue;
        }
        const name = assigned ? tok.v : at(i + 1)?.v ?? "";
        const kind = assigned ? at(i + 2)?.v ?? "" : tok.v;
        i += assigned ? 3 : 2;
        const fqn = parent ? parent + "." + name : name;
        const s = strings(3);
        const made = { fqn, kind, title: tidy(s[0] ?? "") || name, descr: tidy(s[1] ?? ""), tech: tidy(s[2] ?? ""), shape: doc.shapes.get(kind) ?? "", external: false };
        if (!doc.elements.has(fqn)) doc.elements.set(fqn, made);
        while (at(i)?.t === "tag") {
          if (/^(external|ext)$/i.test(at(i)?.v ?? "")) made.external = true;
          i++;
        }
        if (isSym(i, "{")) {
          i++;
          parseBody(fqn);
          i++;
        }
      }
    };
    const parsePreds = () => {
      const preds = [];
      for (; ; ) {
        const before = at(i)?.t === "arrow";
        if (before) i++;
        const target2 = at(i);
        if (!target2 || target2.t !== "id" || VIEW_WORDS.has(target2.v)) break;
        i++;
        let after = false;
        let other = "";
        if (at(i)?.t === "arrow") {
          i++;
          const nxt = at(i);
          if (nxt && nxt.t === "id" && !VIEW_WORDS.has(nxt.v) && !isSym(i + 1, "{")) {
            other = nxt.v;
            i++;
          } else after = true;
        }
        preds.push({ before, target: target2.v, after, other });
        if (isId(i, "where")) {
          i++;
          while (i < toks.length && !isSym(i, "}") && !isSym(i, ",") && !(at(i)?.t === "id" && VIEW_WORDS.has(at(i)?.v ?? ""))) i++;
        }
        if (isId(i, "with")) {
          i++;
          skipBlock();
        }
        if (isSym(i, ",")) {
          i++;
          continue;
        }
        break;
      }
      return preds;
    };
    const parseSteps = (steps) => {
      while (i < toks.length && !isSym(i, "}")) {
        if ((isId(i, "parallel") || isId(i, "par")) && isSym(i + 1, "{")) {
          i += 2;
          parseSteps(steps);
          i++;
          continue;
        }
        if (isId(i) && at(i + 1)?.t === "arrow" && isId(i + 2)) {
          const rel = { scope: null, from: at(i)?.v ?? "", to: at(i + 2)?.v ?? "", label: "", tech: "", both: false };
          i += 3;
          relTail(rel);
          steps.push(rel);
          continue;
        }
        if (isSym(i, "{")) {
          skipBlock();
          continue;
        }
        i++;
      }
    };
    const parseView = (dynamic) => {
      const view = { id: "", of: null, title: "", direction: "TB", fixed: false, rules: [], steps: dynamic ? [] : null };
      if (isId(i) && !isId(i, "of")) {
        view.id = at(i)?.v ?? "";
        i++;
      }
      if (isId(i, "of") && isId(i + 1)) {
        view.of = at(i + 1)?.v ?? null;
        i += 2;
      }
      if (isId(i, "extends") && isId(i + 1)) i += 2;
      if (!isSym(i, "{")) return;
      i++;
      while (i < toks.length && !isSym(i, "}")) {
        const tok = at(i);
        if (!tok) break;
        if (tok.t === "id" && (tok.v === "include" || tok.v === "exclude")) {
          i++;
          view.rules.push({ include: tok.v === "include", preds: parsePreds() });
          continue;
        }
        if (tok.t === "id" && tok.v === "title") {
          i++;
          if (isSym(i, ":")) i++;
          if (at(i)?.t === "str") {
            view.title = tidy(at(i)?.v ?? "");
            i++;
          }
          continue;
        }
        if (tok.t === "id" && tok.v === "autoLayout") {
          const dir = at(i + 1);
          if (dir && dir.t === "id") {
            view.direction = DIRECTIONS[dir.v] ?? "TB";
            view.fixed = true;
          }
          i += 2;
          continue;
        }
        if (view.steps && tok.t === "id" && (at(i + 1)?.t === "arrow" || (tok.v === "parallel" || tok.v === "par") && isSym(i + 1, "{"))) {
          const before = i;
          if (at(i + 1)?.t === "arrow") {
            const rel = { scope: null, from: tok.v, to: at(i + 2)?.v ?? "", label: "", tech: "", both: false };
            i += 3;
            relTail(rel);
            if (rel.to) view.steps.push(rel);
          } else {
            i += 2;
            parseSteps(view.steps);
            i++;
          }
          if (i === before) i++;
          continue;
        }
        if (isSym(i, "{")) {
          skipBlock();
          continue;
        }
        i++;
      }
      i++;
      doc.views.push(view);
    };
    const parseViews = () => {
      if (!isSym(i, "{")) return;
      i++;
      while (i < toks.length && !isSym(i, "}")) {
        if (isId(i, "dynamic") && isId(i + 1, "view")) {
          i += 2;
          parseView(true);
          continue;
        }
        if (isId(i, "deployment") && isId(i + 1, "view")) {
          i += 2;
          if (isId(i)) i++;
          skipBlock();
          continue;
        }
        if (isId(i, "view")) {
          i++;
          parseView(false);
          continue;
        }
        if (isSym(i, "{")) {
          skipBlock();
          continue;
        }
        i++;
      }
      i++;
    };
    while (i < toks.length) {
      if (isId(i, "specification")) {
        i++;
        parseSpec();
        continue;
      }
      if (isId(i, "model") && isSym(i + 1, "{")) {
        i += 2;
        parseBody(null);
        i++;
        continue;
      }
      if (isId(i, "views")) {
        i++;
        if (at(i)?.t === "str") i++;
        parseViews();
        continue;
      }
      if (isSym(i, "{")) {
        skipBlock();
        continue;
      }
      i++;
    }
    return doc;
  }
  function parentOf2(fqn) {
    const dot = fqn.lastIndexOf(".");
    return dot < 0 ? null : fqn.slice(0, dot);
  }
  function within2(fqn, scope) {
    return fqn === scope || fqn.startsWith(scope + ".");
  }
  function resolveRef(doc, scope, ref) {
    let s = scope;
    while (s) {
      if (doc.elements.has(s + "." + ref)) return s + "." + ref;
      s = parentOf2(s);
    }
    if (doc.elements.has(ref)) return ref;
    const tail = [...doc.elements.keys()].filter((k) => k.endsWith("." + ref));
    return tail.length === 1 ? tail[0] ?? null : null;
  }
  function humanKind(kind) {
    return kind.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").toLowerCase();
  }
  function likeTone(kind, depth) {
    const k = kind.toLowerCase();
    if (/actor|person|user|customer/.test(k)) return "person";
    if (/component|module|class|function/.test(k)) return "component";
    if (/system|product|platform/.test(k)) return "system";
    if (/container|app|service|api|database|db|queue|storage|store|topic|frontend|backend|worker/.test(k)) return "container";
    return depth === 0 ? "system" : depth === 1 ? "container" : "component";
  }
  function likeShape(el2) {
    const s = (el2.shape || el2.kind).toLowerCase();
    if (/person|actor|^user$/.test(s)) return "person";
    if (/storage|cylinder|database|^db$/.test(s)) return "db";
    if (/queue|topic/.test(s)) return "queue";
    return "box";
  }
  function likeC4Model(doc, viewId) {
    const view = (viewId ? doc.views.find((v) => v.id === viewId) : void 0) ?? doc.views[0] ?? null;
    const all3 = [...doc.elements.keys()];
    const rels = [];
    const source2 = view && view.steps ? view.steps : doc.rels;
    source2.forEach((r, idx) => {
      const from = r.scope === null && doc.elements.has(r.from) ? r.from : resolveRef(doc, r.scope, r.from);
      const to = resolveRef(doc, r.scope, r.to);
      if (!from || !to) return;
      rels.push({ from, to, label: view && view.steps ? idx + 1 + ". " + r.label : r.label, tech: r.tech, both: r.both });
    });
    const visible = /* @__PURE__ */ new Set();
    const topOutside = (fqn, scope) => {
      const parts = fqn.split(".");
      for (let k = 1; k <= parts.length; k++) {
        const p = parts.slice(0, k).join(".");
        if (!within2(scope, p)) return p;
      }
      return fqn;
    };
    const neighbours = (scope, incoming, outgoing) => {
      const out = [];
      for (const r of rels) {
        const fromIn = within2(r.from, scope);
        const toIn = within2(r.to, scope);
        if (fromIn === toIn) continue;
        if (toIn && incoming) out.push(topOutside(r.from, scope));
        if (fromIn && outgoing) out.push(topOutside(r.to, scope));
      }
      return out;
    };
    const expand = (ref) => {
      if (ref === "*") {
        const scope = view && view.of ? resolveRef(doc, null, view.of) : null;
        if (!scope) return all3.filter((f) => !parentOf2(f));
        return [scope, ...all3.filter((f) => parentOf2(f) === scope), ...neighbours(scope, true, true)];
      }
      const deep = ref.endsWith(".**");
      const kids2 = !deep && ref.endsWith(".*");
      const base = resolveRef(doc, null, deep ? ref.slice(0, -3) : kids2 ? ref.slice(0, -2) : ref);
      if (!base) return [];
      if (deep) return all3.filter((f) => f.startsWith(base + "."));
      if (kids2) return all3.filter((f) => parentOf2(f) === base);
      return [base];
    };
    if (view && view.steps) {
      for (const r of rels) {
        visible.add(r.from);
        visible.add(r.to);
      }
    } else if (!view) {
      for (const f of all3) visible.add(f);
    } else {
      const rules = view.rules.length ? view.rules : [{ include: true, preds: [{ before: false, target: "*", after: false, other: "" }] }];
      for (const rule of rules) {
        for (const p of rule.preds) {
          const targets = expand(p.target).concat(p.other ? expand(p.other) : []);
          const extra = p.before || p.after ? targets.flatMap((tg) => neighbours(tg, p.before, p.after)) : [];
          for (const f of targets.concat(extra)) {
            if (rule.include) visible.add(f);
            else visible.delete(f);
          }
        }
      }
    }
    if (!visible.size) return null;
    const shown2 = (fqn) => {
      let f = fqn;
      while (f && !visible.has(f)) f = parentOf2(f);
      return f;
    };
    const elements = [];
    for (const f of all3) {
      if (!visible.has(f)) continue;
      const el2 = doc.elements.get(f);
      if (!el2) continue;
      const up = parentOf2(f);
      elements.push({
        id: f,
        kind: humanKind(el2.kind),
        tone: likeTone(el2.kind, f.split(".").length - 1),
        label: el2.title,
        tech: el2.tech,
        descr: el2.descr,
        external: el2.external,
        shape: likeShape(el2),
        parent: up ? shown2(up) : null,
        boundary: false
      });
    }
    const parents2 = new Set(elements.map((e) => e.parent).filter((p) => !!p));
    for (const e of elements) e.boundary = parents2.has(e.id);
    const merged = /* @__PURE__ */ new Map();
    for (const r of rels) {
      const from = shown2(r.from);
      const to = shown2(r.to);
      if (!from || !to || from === to || within2(from, to) || within2(to, from)) continue;
      const key = from + "\0" + to;
      const have = merged.get(key);
      if (have) {
        if (r.label && !have.labels.includes(r.label)) have.labels.push(r.label);
        if (!have.tech) have.tech = r.tech;
      } else merged.set(key, { from, to, label: "", tech: r.tech, both: r.both, labels: r.label ? [r.label] : [] });
    }
    const edges = [...merged.values()];
    const redundant = (m) => edges.some((o) => o !== m && (o.from === m.from && parents2.has(m.to) && o.to.startsWith(m.to + ".") || o.to === m.to && parents2.has(m.from) && o.from.startsWith(m.from + ".")));
    const outRels = edges.filter((m) => !redundant(m)).map((m) => ({
      from: m.from,
      to: m.to,
      tech: m.tech,
      both: m.both,
      label: m.labels.length > 2 ? (m.labels[0] ?? "") + " (+" + (m.labels.length - 1) + " more)" : m.labels.join("\n")
    }));
    const scopeEl = view && view.of ? doc.elements.get(resolveRef(doc, null, view.of) ?? "") : void 0;
    return {
      level: view ? view.steps ? "dynamic" : view.id || "view" : "model",
      title: view ? view.title || (scopeEl ? scopeEl.title : "") : "",
      direction: view ? view.direction : "TB",
      fixed: view ? view.fixed : false,
      elements,
      rels: outRels
    };
  }
  function parseC4(src, dialect, viewId) {
    const model = dialect === "likec4" ? likeC4Model(parseLikeC4(src), viewId) : parseC4Macros(src);
    return model && model.elements.length ? model : null;
  }
  function likeC4ViewIds(src) {
    return parseLikeC4(src).views.map((v) => v.id).filter(Boolean);
  }
  function c4Text(text3) {
    return text3.trim().replace(/[ \t]+/g, " ").replace(/["#<>&;`|{}()[\]\\]/g, (c) => "#" + c.charCodeAt(0) + ";").replace(/\s*\n\s*/g, "<br/>");
  }
  function c4Label(e) {
    const tag = e.kind && e.tech ? e.kind + ": " + e.tech : e.kind || e.tech;
    const ext = e.external && e.kind ? "External " + tag : tag;
    if (e.boundary) return "<b>" + c4Text(e.label) + "</b>" + (ext ? " <i>" + c4Text("[" + ext + "]") + "</i>" : "");
    return "<b>" + c4Text(e.label) + "</b>" + (ext ? "<br/><i>" + c4Text("[" + ext + "]") + "</i>" : "") + (e.descr ? "<br/>" + c4Text(e.descr) : "");
  }
  var C4_CSS = [
    ".node{--f:var(--c4-container);--s:var(--c4-container-line);--t:var(--c4-container-ink)}",
    ".node.c4person{--f:var(--c4-person);--s:var(--c4-person-line);--t:var(--c4-person-ink)}",
    ".node.c4system{--f:var(--c4-system);--s:var(--c4-system-line);--t:var(--c4-system-ink)}",
    ".node.c4component{--f:var(--c4-component);--s:var(--c4-component-line);--t:var(--c4-component-ink)}",
    ".node.c4node{--f:var(--c4-component);--s:var(--c4-component-line);--t:var(--c4-component-ink)}",
    ".node.c4ext{--f:var(--c4-ext);--s:var(--c4-ext-line);--t:var(--c4-ext-ink)}",
    ".node .label-container,.node .outer-path{fill:var(--f)!important;stroke:var(--s)!important;stroke-width:1.2px!important}",
    ".node rect.label-container{rx:10px;ry:10px}",
    ".nodeLabel,.edgeLabel,.edgeLabel p{font-family:Inter,ui-sans-serif,system-ui,sans-serif}",
    ".node .nodeLabel{color:var(--t)!important;font-size:12.5px;line-height:1.45;overflow-wrap:anywhere}",
    ".node .nodeLabel p{margin:0}",
    ".node .nodeLabel b{font-family:Space Grotesk,Inter,sans-serif;font-size:14px;font-weight:600}",
    "i{font-family:JetBrains Mono,ui-monospace,monospace;font-size:10.5px;font-style:normal;opacity:.78}",
    ".node.c4person .nodeLabel{display:inline-block;padding-top:26px}",
    ".c4head{fill:none;stroke:var(--t);stroke-width:1.6px;stroke-linecap:round;stroke-linejoin:round}",
    ".cluster rect{fill:var(--c4-boundary-fill)!important;stroke:var(--c4-boundary)!important;stroke-width:1.2px!important;stroke-dasharray:6 5;rx:12px;ry:12px}",
    ".cluster-label .nodeLabel{color:var(--c4-boundary-ink)!important;font-size:12px;line-height:1.4}",
    ".cluster-label .nodeLabel b{font-family:Space Grotesk,Inter,sans-serif;font-size:13px;font-weight:600}",
    ".flowchart-link{stroke:var(--c4-edge)!important;stroke-width:1.2px!important}",
    ".marker{fill:var(--c4-edge)!important;stroke:var(--c4-edge)!important}",
    ".edgeLabel,.edgeLabel p,.labelBkg{background-color:var(--c4-bg)!important;color:var(--c4-edge-ink)!important;font-size:11.5px;line-height:1.35}",
    ".edgeLabel p{margin:0;padding:1px 4px;border-radius:4px}",
    ".flowchartTitleText{fill:var(--c4-title)!important;font-family:Space Grotesk,Inter,sans-serif;font-size:15px;font-weight:600}"
  ].join("");
  function c4Flowchart(model) {
    const ids = /* @__PURE__ */ new Map();
    model.elements.forEach((e, i) => ids.set(e.id, e.key ?? "n" + i));
    const kids2 = /* @__PURE__ */ new Map();
    for (const e of model.elements) {
      const p = e.parent && ids.has(e.parent) ? e.parent : null;
      const list2 = kids2.get(p) ?? [];
      list2.push(e);
      kids2.set(p, list2);
    }
    const out = [];
    const classes = [];
    const walk2 = (parent, pad2) => {
      for (const e of kids2.get(parent) ?? []) {
        const id = ids.get(e.id) ?? "";
        const label = '"' + c4Label(e) + '"';
        if (e.boundary) {
          out.push(pad2 + "subgraph " + id + "[" + label + "]");
          walk2(e.id, pad2 + "  ");
          out.push(pad2 + "end");
          continue;
        }
        if (e.shape === "db") out.push(pad2 + id + "[(" + label + ")]");
        else if (e.shape === "queue") out.push(pad2 + id + "@{ shape: das, label: " + label + " }");
        else out.push(pad2 + id + "[" + label + "]");
        classes.push("  class " + id + " " + (e.external ? "c4ext" : "c4" + e.tone));
        if (e.shape === "person") classes.push("  class " + id + " c4person");
      }
    };
    walk2(null, "  ");
    for (const r of model.rels) {
      const from = ids.get(r.from);
      const to = ids.get(r.to);
      if (!from || !to) continue;
      const text3 = (r.label ? c4Text(r.label) : "") + (r.tech ? (r.label ? "<br/>" : "") + "<i>" + c4Text("[" + r.tech + "]") + "</i>" : "");
      out.push("  " + from + (r.both ? " <-->" : " -->") + (text3 ? '|"' + text3 + '"| ' : " ") + to);
    }
    const config = {
      theme: "base",
      themeVariables: { fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif", fontSize: "13px" },
      flowchart: { wrappingWidth: 212, nodeSpacing: 34, rankSpacing: 58, padding: 16, diagramPadding: 12, htmlLabels: true, curve: "basis" },
      themeCSS: C4_CSS
    };
    const head2 = ["---"];
    if (model.title) head2.push("title: " + JSON.stringify(model.title));
    head2.push("config: " + JSON.stringify(config), "---", "flowchart " + model.direction);
    return head2.concat(out, classes).join("\n") + "\n";
  }

  // src/js/diagram-theme.ts
  var DIAGRAM_FONT = "Inter, ui-sans-serif, system-ui, sans-serif";
  var DIAGRAM_DISPLAY = "Space Grotesk, Inter, sans-serif";
  var LIGHT = {
    paper: "#FFFFFF",
    panel: "#F4F3EF",
    ink: "#17181C",
    ink2: "#3F424A",
    muted: "#646873",
    line: "#E3E1DA",
    node: "#FFFFFF",
    nodeLine: "#B4C4F3",
    soft: "#EEF2FD",
    softLine: "#9DB2F2",
    edge: "#7B7F8A",
    boundary: "#A9A69B",
    boundaryFill: "#FBFAF7",
    note: "#FBF1E1",
    noteLine: "#EFD3A6",
    accent: "#2B54D9",
    accentInk: "#FFFFFF",
    series: ["#2B54D9", "#1C7A4A", "#A65308", "#8236C9", "#5C7BE6", "#2E9A63", "#C2701C", "#9B5BD6"],
    seriesInk: "#FFFFFF",
    tints: ["#E6ECFC", "#E5F3EB", "#FBF1E1", "#F1E8FB", "#EEF2FD", "#EDF7F1", "#FDF6EA", "#F6F0FC"]
  };
  var DARK = {
    paper: "#17181D",
    panel: "#1C1E24",
    ink: "#ECECEF",
    ink2: "#C6C8CF",
    muted: "#9B9EA8",
    line: "#2A2C33",
    node: "#1C1E24",
    nodeLine: "#3A4470",
    soft: "#192036",
    softLine: "#4A5FA8",
    edge: "#8D919B",
    boundary: "#5A5D68",
    boundaryFill: "#131418",
    note: "#2B2114",
    noteLine: "#5A4320",
    accent: "#93ACFF",
    accentInk: "#0E0F12",
    series: ["#93ACFF", "#6FD19C", "#F0B566", "#C79BFF", "#6C88EA", "#4FB07C", "#D9954A", "#A77BE8"],
    seriesInk: "#0E0F12",
    tints: ["#1D2541", "#15291F", "#2B2114", "#261B36", "#192036", "#12231A", "#241C11", "#20172D"]
  };
  function diagramTokens(dark) {
    return dark ? DARK : LIGHT;
  }
  function themeVariables(t) {
    const v = {
      fontFamily: DIAGRAM_FONT,
      fontSize: "14px",
      background: t.paper,
      textColor: t.ink,
      titleColor: t.ink,
      lineColor: t.edge,
      primaryColor: t.node,
      primaryTextColor: t.ink,
      primaryBorderColor: t.nodeLine,
      secondaryColor: t.soft,
      secondaryTextColor: t.ink,
      secondaryBorderColor: t.softLine,
      tertiaryColor: t.panel,
      tertiaryTextColor: t.ink2,
      tertiaryBorderColor: t.line,
      mainBkg: t.node,
      nodeBorder: t.nodeLine,
      nodeTextColor: t.ink,
      clusterBkg: t.boundaryFill,
      clusterBorder: t.boundary,
      edgeLabelBackground: t.paper,
      actorBkg: t.soft,
      actorBorder: t.softLine,
      actorTextColor: t.ink,
      actorLineColor: t.line,
      signalColor: t.ink2,
      signalTextColor: t.ink,
      sequenceNumberColor: t.accentInk,
      labelBoxBkgColor: t.panel,
      labelBoxBorderColor: t.boundary,
      labelTextColor: t.ink2,
      loopTextColor: t.ink2,
      noteBkgColor: t.note,
      noteBorderColor: t.noteLine,
      noteTextColor: t.ink,
      activationBkgColor: t.soft,
      activationBorderColor: t.softLine,
      labelColor: t.ink,
      altBackground: t.boundaryFill,
      compositeBackground: t.boundaryFill,
      compositeTitleBackground: t.panel,
      compositeBorder: t.boundary,
      transitionColor: t.edge,
      transitionLabelColor: t.ink2,
      stateLabelColor: t.ink,
      stateBkg: t.node,
      specialStateColor: t.ink2,
      innerEndBackground: t.paper,
      classText: t.ink,
      attributeBackgroundColorOdd: t.node,
      attributeBackgroundColorEven: t.panel,
      rowOdd: t.node,
      rowEven: t.panel,
      pieTitleTextSize: "16px",
      pieTitleTextColor: t.ink,
      pieSectionTextSize: "13px",
      pieSectionTextColor: t.seriesInk,
      pieLegendTextSize: "13px",
      pieLegendTextColor: t.ink2,
      pieStrokeColor: t.paper,
      pieStrokeWidth: "2px",
      pieOuterStrokeWidth: "0px",
      pieOuterStrokeColor: t.paper,
      pieOpacity: "1",
      sectionBkgColor: t.panel,
      altSectionBkgColor: t.paper,
      sectionBkgColor2: t.panel,
      gridColor: t.line,
      taskBkgColor: t.soft,
      taskBorderColor: t.softLine,
      taskTextColor: t.ink,
      taskTextDarkColor: t.ink,
      taskTextLightColor: t.ink,
      taskTextOutsideColor: t.ink2,
      taskTextClickableColor: t.accent,
      activeTaskBkgColor: t.accent,
      activeTaskBorderColor: t.accent,
      doneTaskBkgColor: t.panel,
      doneTaskBorderColor: t.boundary,
      critBkgColor: t.note,
      critBorderColor: t.noteLine,
      todayLineColor: t.accent,
      commitLabelColor: t.ink2,
      commitLabelBackground: t.panel,
      commitLabelFontSize: "11px",
      tagLabelColor: t.ink,
      tagLabelBackground: t.note,
      tagLabelBorder: t.noteLine,
      tagLabelFontSize: "11px",
      quadrant1Fill: t.soft,
      quadrant2Fill: t.panel,
      quadrant3Fill: t.paper,
      quadrant4Fill: t.panel,
      quadrant1TextFill: t.ink2,
      quadrant2TextFill: t.ink2,
      quadrant3TextFill: t.ink2,
      quadrant4TextFill: t.ink2,
      quadrantPointFill: t.accent,
      quadrantPointTextFill: t.ink,
      quadrantXAxisTextFill: t.ink2,
      quadrantYAxisTextFill: t.ink2,
      quadrantInternalBorderStrokeFill: t.line,
      quadrantExternalBorderStrokeFill: t.boundary,
      quadrantTitleFill: t.ink
    };
    t.series.forEach((c, i) => {
      v["pie" + (i + 1)] = c;
      v["git" + i] = c;
      v["gitInv" + i] = t.seriesInk;
      v["gitBranchLabel" + i] = t.seriesInk;
      v["cScale" + i] = t.tints[i] ?? t.soft;
      v["cScaleLabel" + i] = t.ink;
      v["cScaleInv" + i] = t.ink;
      v["fillType" + i] = t.tints[i] ?? t.soft;
    });
    return v;
  }
  function diagramCss(t) {
    const halo = "paint-order:stroke;stroke:" + t.paper + ";stroke-width:3px;stroke-linejoin:round";
    return [
      "*{filter:none!important}",
      "text,.nodeLabel,.edgeLabel,.edgeLabel p,.label{font-family:" + DIAGRAM_FONT + "}",
      ".node rect,.node .label-container,rect.basic{rx:8px;ry:8px}",
      ".node .label-container,.node rect,.node polygon,.node circle,.node ellipse,.node path{stroke-width:1.2px}",
      ".nodeLabel{font-size:13.5px;line-height:1.45}",
      ".nodeLabel p,.edgeLabel p{margin:0}",
      ".cluster rect{stroke-width:1.2px;stroke-dasharray:6 5;rx:12px;ry:12px}",
      ".cluster-label .nodeLabel{font-family:" + DIAGRAM_DISPLAY + ";font-size:12.5px;font-weight:600;color:" + t.muted + "}",
      ".flowchart-link,.transition,.relationshipLine,.relation{stroke-width:1.2px}",
      ".edgeLabel,.edgeLabel p{font-size:12px;line-height:1.35}",
      ".edgeLabel p{padding:1px 5px;border-radius:5px}",
      ".flowchartTitleText,.titleText,.classTitleText,.statediagramTitleText,.pieTitleText{font-family:" + DIAGRAM_DISPLAY + ";font-weight:600}",
      ".actor{rx:8px;ry:8px;stroke-width:1.2px}",
      ".actor-line{stroke-width:1px}",
      ".messageLine0,.messageLine1{stroke-width:1.2px}",
      ".messageText{" + halo + "}",
      ".note{rx:6px;ry:6px;stroke-width:1px}",
      ".labelBox{stroke-width:1px}",
      ".labelText,.labelText>tspan{font-weight:600;letter-spacing:.02em}",
      ".loopText,.loopText>tspan{font-style:italic;" + halo + "}",
      ".loopLine{stroke-width:1px;stroke-dasharray:5 4}",
      ".sequenceNumber{font-weight:600}",
      ".activation0,.activation1,.activation2{stroke-width:1px}",
      ".labelBkg{background-color:" + t.paper + "}",
      'marker[id*="_er-"] circle{fill:' + t.paper + "}",
      ".taskTextOutsideRight,.taskTextOutsideLeft,.data-point text{" + halo + "}",
      ".grid .tick line{stroke:" + t.line + "}",
      ".task-line{stroke:" + t.line + ";stroke-dasharray:3 4}",
      ".commit-label-bkg{fill:" + t.paper + ";opacity:.94}",
      ".pieCircle{stroke-linejoin:round}"
    ].join("");
  }
  function mermaidConfig(dark) {
    const t = diagramTokens(dark);
    return {
      startOnLoad: false,
      securityLevel: "strict",
      theme: "base",
      look: "classic",
      fontFamily: DIAGRAM_FONT,
      fontSize: 13,
      themeVariables: themeVariables(t),
      themeCSS: diagramCss(t),
      flowchart: { htmlLabels: true, curve: "basis", nodeSpacing: 40, rankSpacing: 52, padding: 14, subGraphTitleMargin: { top: 6, bottom: 12 } },
      sequence: { actorFontWeight: 600, actorMargin: 44, boxMargin: 8, noteMargin: 10, messageMargin: 32, mirrorActors: true },
      state: { padding: 10 },
      er: { fontSize: 13 },
      gantt: { fontSize: 12, sectionFontSize: 12 },
      pie: { textPosition: 0.62 }
    };
  }
  var PUML_BOXES = ["sequenceParticipant", "actor", "class", "object", "interface", "entity", "activity", "state", "component", "usecase", "rectangle", "database", "queue", "node", "package", "artifact", "card", "cloud", "folder", "frame", "storage", "agent", "boundary", "control", "collections", "partition"];
  function plantUmlSkin(dark) {
    const t = diagramTokens(dark);
    const out = [
      "skinparam backgroundColor transparent",
      "skinparam shadowing false",
      "skinparam roundCorner 12",
      "skinparam defaultFontColor " + t.ink,
      "skinparam defaultFontSize 13",
      "skinparam ArrowColor " + t.edge,
      "skinparam ArrowFontColor " + t.ink2,
      "skinparam ArrowFontSize 12",
      "skinparam sequenceLifeLineBorderColor " + t.boundary,
      "skinparam sequenceLifeLineBackgroundColor " + t.soft,
      "skinparam sequenceArrowColor " + t.ink2,
      "skinparam sequenceGroupBorderColor " + t.boundary,
      "skinparam sequenceGroupBackgroundColor " + t.panel,
      "skinparam sequenceGroupBodyBackgroundColor transparent",
      "skinparam sequenceDividerBackgroundColor " + t.panel,
      "skinparam sequenceDividerBorderColor " + t.boundary,
      "skinparam noteBackgroundColor " + t.note,
      "skinparam noteBorderColor " + t.noteLine,
      "skinparam noteFontColor " + t.ink,
      "skinparam classHeaderBackgroundColor " + t.soft,
      "skinparam classAttributeIconSize 0",
      "skinparam stereotypeCBackgroundColor " + t.soft,
      "skinparam stereotypeCBorderColor " + t.softLine,
      "skinparam activityDiamondBackgroundColor " + t.soft,
      "skinparam activityDiamondBorderColor " + t.softLine,
      "skinparam activityStartColor " + t.ink2,
      "skinparam activityEndColor " + t.ink2,
      "skinparam activityBarColor " + t.edge,
      "skinparam stateStartColor " + t.ink2,
      "skinparam stateEndColor " + t.ink2,
      "skinparam titleFontColor " + t.ink,
      "skinparam legendBackgroundColor " + t.panel,
      "skinparam legendBorderColor " + t.line
    ];
    for (const box2 of PUML_BOXES) {
      out.push("skinparam " + box2 + "BackgroundColor " + (box2 === "sequenceParticipant" || box2 === "actor" ? t.soft : t.node));
      out.push("skinparam " + box2 + "BorderColor " + (box2 === "sequenceParticipant" || box2 === "actor" ? t.softLine : t.nodeLine));
    }
    return out;
  }
  function plantUmlThemed(lines2, dark) {
    const at = lines2.findIndex((l) => l.trim() !== "");
    if (at < 0 || !/^@startuml\b/i.test((lines2[at] ?? "").trim())) return { lines: lines2, added: 0 };
    const skin = plantUmlSkin(dark);
    return { lines: lines2.slice(0, at + 1).concat(skin, lines2.slice(at + 1)), added: skin.length };
  }

  // src/js/diagram-polish.ts
  var KEEP = "data-dg-transform";
  var GAP = 12;
  var PAD = 6;
  var STOPS = [0.5, 0.36, 0.64, 0.26, 0.74, 0.18, 0.82];
  function boxOf2(el2) {
    const r = el2.getBoundingClientRect();
    return { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
  }
  function overlap(a, b) {
    const w = Math.min(a.right, b.right) - Math.max(a.left, b.left);
    const h2 = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
    if (w <= 1 || h2 <= 1) return 0;
    const small = Math.min((a.right - a.left) * (a.bottom - a.top), (b.right - b.left) * (b.bottom - b.top));
    return small > 0 ? w * h2 / small : 0;
  }
  function shift(b, dx, dy) {
    return { left: b.left + dx, top: b.top + dy, right: b.right + dx, bottom: b.bottom + dy };
  }
  function translate(el2) {
    const m = /^\s*translate\(\s*(-?[\d.]+)[\s,]+(-?[\d.]+)\s*\)\s*$/.exec(el2.getAttribute("transform") ?? "");
    if (!m) return null;
    const x = Number(m[1]);
    const y = Number(m[2]);
    return Number.isFinite(x) && Number.isFinite(y) ? { x, y } : null;
  }
  function move(el2, x, y) {
    if (!el2.hasAttribute(KEEP)) el2.setAttribute(KEEP, el2.getAttribute("transform") ?? "");
    el2.setAttribute("transform", "translate(" + x + ", " + y + ")");
  }
  function alignClusterTitles(svg2) {
    for (const cluster of svg2.querySelectorAll("g.cluster")) {
      const rect = cluster.querySelector(":scope > rect");
      const label = cluster.querySelector(":scope > g.cluster-label");
      if (!(rect instanceof SVGRectElement) || !label) continue;
      const at = translate(label);
      const x = rect.x.baseVal.value;
      if (!at || !Number.isFinite(x)) continue;
      const width = label.getBoundingClientRect().width;
      if (!width || width + GAP * 2 > rect.getBoundingClientRect().width) continue;
      move(label, x + GAP, at.y);
    }
  }
  function edgeLabels(svg2) {
    const out = [];
    for (const inner of svg2.querySelectorAll("g.edgeLabels g.label[data-id]")) {
      const outer = inner.parentElement;
      if (!outer || !(inner.textContent ?? "").trim()) continue;
      const id = inner.getAttribute("data-id") ?? "";
      const layer2 = outer.parentElement?.parentElement;
      let path = null;
      for (const p of layer2?.querySelectorAll(":scope > g.edgePaths > path") ?? []) {
        if (p instanceof SVGPathElement && (p.getAttribute("data-id") === id || p.id === id)) path = p;
      }
      if (!path) continue;
      const centred = translate(outer) !== null && outer.classList.contains("edgeLabel");
      const holder = centred ? outer : inner;
      if (!translate(holder)) continue;
      out.push({ holder, path, centred, box: boxOf2(inner) });
    }
    return out;
  }
  function separateEdgeLabels(svg2) {
    const labels = edgeLabels(svg2);
    if (labels.length < 2) return;
    const view = svg2.viewBox.baseVal;
    const scale = view.width ? svg2.getBoundingClientRect().width / view.width : 1;
    if (!scale || !Number.isFinite(scale)) return;
    const nodes2 = Array.from(svg2.querySelectorAll("g.node")).map(boxOf2);
    const frame = boxOf2(svg2);
    for (const [i, label] of labels.entries()) {
      const others = labels.filter((_, j) => j !== i).map((l) => l.box);
      if (!others.some((o) => overlap(label.box, o) > 0.12)) continue;
      const at = translate(label.holder);
      if (!at) continue;
      const length = label.path.getTotalLength();
      if (!length) continue;
      const w = (label.box.right - label.box.left) / scale;
      const h2 = (label.box.bottom - label.box.top) / scale;
      const cx = label.centred ? at.x : at.x + w / 2;
      const cy = label.centred ? at.y : at.y + h2 / 2;
      for (const stop of STOPS) {
        const p = label.path.getPointAtLength(length * stop);
        const next2 = shift(label.box, (p.x - cx) * scale, (p.y - cy) * scale);
        if (next2.left < frame.left || next2.right > frame.right || next2.top < frame.top || next2.bottom > frame.bottom) continue;
        if (others.some((o) => overlap(next2, o) > 0) || nodes2.some((n) => overlap(next2, n) > 0.2)) continue;
        if (Math.abs(p.x - cx) < 0.5 && Math.abs(p.y - cy) < 0.5) break;
        move(label.holder, label.centred ? p.x : p.x - w / 2, label.centred ? p.y : p.y - h2 / 2);
        label.box = next2;
        break;
      }
    }
  }
  function nudge(el2, attr2, dx, dy) {
    const m = /^\s*translate\(\s*(-?[\d.]+)[\s,]+(-?[\d.]+)\s*\)\s*$/.exec(el2.getAttribute(attr2) ?? "");
    if (m) el2.setAttribute(attr2, "translate(" + (Number(m[1]) + dx) + ", " + (Number(m[2]) + dy) + ")");
  }
  function fill(inner, width) {
    inner.style.width = width + "px";
    inner.style.maxWidth = width + "px";
  }
  function fitLabelBox(fo) {
    const inner = fo.firstElementChild;
    const holder = fo.parentElement;
    if (!(inner instanceof HTMLElement) || !holder) return false;
    const frame = fo.getBoundingClientRect();
    const w = fo.width.baseVal.value;
    const h2 = fo.height.baseVal.value;
    if (!frame.width || !frame.height || !w || !h2) return false;
    const range = fo.ownerDocument.createRange();
    range.selectNodeContents(inner);
    const text3 = range.getBoundingClientRect();
    const dw = Math.max(0, Math.ceil(text3.width * w / frame.width - w + 1));
    const dh = Math.max(0, Math.ceil(text3.height * h2 / frame.height - h2 + 1));
    if (dw <= 1 && dh <= 1) return false;
    const growW = dw > 1 ? dw : 0;
    const growH = dh > 1 ? dh : 0;
    fo.setAttribute("width", String(w + growW));
    fo.setAttribute("height", String(h2 + growH));
    if (growW && (inner.style.whiteSpace === "nowrap" || inner.style.width)) fill(inner, w + growW);
    for (const attr2 of ["transform", KEEP]) nudge(holder, attr2, -growW / 2, -growH / 2);
    return true;
  }
  function fitNode(node) {
    const fo = node.querySelector(":scope > g.label > foreignObject");
    const shape = node.querySelector(":scope > rect.label-container");
    if (!(fo instanceof SVGForeignObjectElement) || !(shape instanceof SVGRectElement) || shape.hasAttribute("transform")) return;
    const grown = fitLabelBox(fo);
    const inner = fo.firstElementChild;
    if (inner instanceof HTMLElement && inner.style.width && inner.getBoundingClientRect().width < fo.getBoundingClientRect().width - 1) fill(inner, fo.width.baseVal.value);
    if (!grown) return;
    const frame = fo.getBoundingClientRect();
    if (!frame.width) return;
    const unit = fo.width.baseVal.value / frame.width;
    const outer = shape.getBoundingClientRect();
    const growW = Math.max(0, Math.ceil(fo.width.baseVal.value + 2 * PAD - outer.width * unit));
    const growH = Math.max(0, Math.ceil(fo.height.baseVal.value + 2 * PAD - outer.height * unit));
    if (!growW && !growH) return;
    shape.setAttribute("x", String(shape.x.baseVal.value - growW / 2));
    shape.setAttribute("y", String(shape.y.baseVal.value - growH / 2));
    shape.setAttribute("width", String(shape.width.baseVal.value + growW));
    shape.setAttribute("height", String(shape.height.baseVal.value + growH));
  }
  function fitMarkedLabels(svg2) {
    const was = svg2.getAttribute("data-mode");
    svg2.setAttribute("data-mode", "changes");
    try {
      for (const fo of svg2.querySelectorAll("g.edgeLabel:is(.df-add,.df-chg) foreignObject")) fitLabelBox(fo);
      if (/^(flowchart|stateDiagram)/.test(svg2.getAttribute("aria-roledescription") ?? "")) for (const node of svg2.querySelectorAll("g.node.df-chg")) fitNode(node);
    } catch {
      return;
    } finally {
      if (was === null) svg2.removeAttribute("data-mode");
      else svg2.setAttribute("data-mode", was);
    }
  }
  function polishDiagram(svg2) {
    const kind = svg2.getAttribute("aria-roledescription") ?? "";
    if (!/^(flowchart|stateDiagram|er)/.test(kind)) return;
    try {
      alignClusterTitles(svg2);
      separateEdgeLabels(svg2);
    } catch {
      return;
    }
  }

  // src/js/diagram-legible.ts
  var INK_FLOOR = 3;
  var KEEP2 = "data-dg-ink";
  var SOLID = 0.98;
  var FAINT = 0.04;
  function parseColor(text3) {
    const s = (text3 ?? "").trim().toLowerCase();
    const hex = /^#([0-9a-f]{3,8})$/.exec(s)?.[1];
    if (hex && (hex.length === 3 || hex.length === 4)) {
      const n = Array.from(hex).map((c) => parseInt(c + c, 16));
      return { r: n[0] ?? 0, g: n[1] ?? 0, b: n[2] ?? 0, a: n.length === 4 ? (n[3] ?? 255) / 255 : 1 };
    }
    if (hex && (hex.length === 6 || hex.length === 8)) {
      const n = [0, 2, 4, 6].map((i) => parseInt(hex.slice(i, i + 2), 16));
      return { r: n[0] ?? 0, g: n[1] ?? 0, b: n[2] ?? 0, a: hex.length === 8 ? (n[3] ?? 255) / 255 : 1 };
    }
    const fn = /^rgba?\(([^)]+)\)$/.exec(s)?.[1];
    if (!fn) return null;
    const parts = fn.split(/[\s,/]+/).filter(Boolean);
    if (parts.length < 3) return null;
    const channel = (p) => {
      const v = parseFloat(p ?? "");
      return (p ?? "").endsWith("%") ? v * 255 / 100 : v;
    };
    const alpha = parts[3];
    const a = alpha === void 0 ? 1 : alpha.endsWith("%") ? parseFloat(alpha) / 100 : parseFloat(alpha);
    const out = { r: channel(parts[0]), g: channel(parts[1]), b: channel(parts[2]), a };
    return [out.r, out.g, out.b, out.a].every((v) => Number.isFinite(v)) ? out : null;
  }
  function luminance(c) {
    const lin = (v) => {
      const x = Math.min(255, Math.max(0, v)) / 255;
      return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
  }
  function contrast(a, b) {
    const la = luminance(a);
    const lb = luminance(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  }
  function layer(top, under) {
    const a = top.a + under.a * (1 - top.a);
    if (a <= 0) return { r: 0, g: 0, b: 0, a: 0 };
    const mix2 = (t, u) => (t * top.a + u * under.a * (1 - top.a)) / a;
    return { r: mix2(top.r, under.r), g: mix2(top.g, under.g), b: mix2(top.b, under.b), a };
  }
  function flatten(layers, paper) {
    let out = { r: 0, g: 0, b: 0, a: 0 };
    for (const l of layers) {
      out = layer(out, l);
      if (out.a >= SOLID) break;
    }
    return layer(out, { r: paper.r, g: paper.g, b: paper.b, a: 1 });
  }
  function inkFor(text3, behind2, inks, floor = INK_FLOOR) {
    if (contrast(layer(text3, behind2), behind2) >= floor) return null;
    let best = null;
    let score2 = 0;
    for (const ink of inks) {
      const c = contrast(ink, behind2);
      if (c > score2) {
        score2 = c;
        best = ink;
      }
    }
    return best;
  }
  function mix(a, b, t) {
    return { r: a.r + (b.r - a.r) * t, g: a.g + (b.g - a.g) * t, b: a.b + (b.b - a.b) * t, a: 1 };
  }
  function lineInk(now, grounds, inks, floor = INK_FLOOR) {
    if (!grounds.length) return null;
    const worst = (c) => Math.min(...grounds.map((g) => contrast(layer(c, g), g)));
    let best = null;
    let score2 = worst(now);
    if (score2 >= floor) return null;
    for (const ink of inks) {
      const s = worst(ink);
      if (s > score2 + 0.01) {
        score2 = s;
        best = ink;
      }
    }
    return best;
  }
  function css(c) {
    return "rgb(" + Math.round(c.r) + "," + Math.round(c.g) + "," + Math.round(c.b) + ")";
  }
  var SHAPES = "rect,circle,ellipse,polygon,path";
  var OFFSTAGE = "defs,marker,clipPath,mask,pattern,symbol";
  var ON_MARKER = ".sequenceNumber";
  var EDGE = 0.08;
  var STEPS = 32;
  var SHADES = [0, 0.15, 0.3, 0.4, 0.5, 0.6, 0.7, 0.85, 1];
  function opacityOf(cs, prop) {
    const v = parseFloat(cs.getPropertyValue(prop));
    return Number.isFinite(v) ? v : 1;
  }
  function painters(svg2) {
    const out = [];
    for (const el2 of svg2.querySelectorAll(SHAPES)) {
      if (el2.closest(OFFSTAGE)) continue;
      const cs = getComputedStyle(el2);
      if (cs.visibility === "hidden" || cs.display === "none") continue;
      const fill3 = parseColor(cs.fill);
      if (!fill3) continue;
      fill3.a *= opacityOf(cs, "fill-opacity") * opacityOf(cs, "opacity");
      if (fill3.a < FAINT) continue;
      const box2 = el2.getBoundingClientRect();
      if (box2.width < 1 || box2.height < 1) continue;
      out.push({ el: el2, box: box2, fill: fill3 });
    }
    return out;
  }
  function covers(p, x, y) {
    if (x < p.box.left || x > p.box.right || y < p.box.top || y > p.box.bottom) return false;
    try {
      const m = p.el.getScreenCTM();
      if (!m || typeof p.el.isPointInFill !== "function") return true;
      return p.el.isPointInFill(new DOMPoint(x, y).matrixTransform(m.inverse()));
    } catch {
      return true;
    }
  }
  function behind(target2, x, y, shapes, own4, paper) {
    const layers = own4.slice();
    let alpha = layers.reduce((a, l) => a + l.a * (1 - a), 0);
    for (let i = shapes.length - 1; i >= 0 && alpha < SOLID; i--) {
      const p = shapes[i];
      if (!p || !covers(p, x, y)) continue;
      if (!(p.el.compareDocumentPosition(target2) & Node.DOCUMENT_POSITION_FOLLOWING)) continue;
      layers.push(p.fill);
      alpha += p.fill.a * (1 - alpha);
    }
    return layers.length ? flatten(layers, paper) : null;
  }
  function paperOf(svg2, fallback) {
    for (let el2 = svg2; el2; el2 = el2.parentElement) {
      const c = parseColor(getComputedStyle(el2).backgroundColor);
      if (c && c.a >= SOLID) return c;
    }
    return fallback;
  }
  function remember2(el2, prop, was) {
    const kept = el2.getAttribute(KEEP2);
    el2.setAttribute(KEEP2, (kept ? kept + ";" : "") + prop + ":" + was);
  }
  function restore(svg2) {
    for (const el2 of svg2.querySelectorAll("[" + KEEP2 + "]")) {
      for (const part of (el2.getAttribute(KEEP2) ?? "").split(";")) {
        const cut = part.indexOf(":");
        if (cut < 0) continue;
        const prop = part.slice(0, cut);
        const was = part.slice(cut + 1);
        if (was) el2.style.setProperty(prop, was);
        else el2.style.removeProperty(prop);
      }
      el2.removeAttribute(KEEP2);
    }
  }
  function paint(el2, prop, value) {
    remember2(el2, prop, el2.style.getPropertyValue(prop));
    el2.style.setProperty(prop, value, "important");
  }
  function svgText(svg2, shapes, paper, inks) {
    for (const t of svg2.querySelectorAll("text")) {
      if (t.closest(OFFSTAGE) || t.matches(ON_MARKER) || !(t.textContent ?? "").trim()) continue;
      const box2 = t.getBoundingClientRect();
      if (box2.width < 1 || box2.height < 1) continue;
      const spans = Array.from(t.querySelectorAll("tspan"));
      const leaf = spans.find((s) => (s.textContent ?? "").trim() && !s.querySelector("tspan")) ?? t;
      const cs = getComputedStyle(leaf);
      const now = parseColor(cs.fill);
      if (!now) continue;
      const y = box2.top + box2.height / 2;
      const at = (part) => behind(t, box2.left + box2.width * part, y, shapes, [], paper);
      const mid = at(0.5);
      const ink = mid ? inkFor(now, mid, inks) : null;
      const parts = [t].concat(spans);
      const haloed = cs.stroke !== "none" && parseColor(cs.stroke) !== null;
      if (mid && ink) {
        for (const el2 of parts) {
          paint(el2, "fill", css(ink));
          if (haloed) paint(el2, "stroke", css(mid));
        }
      }
      const shown2 = ink ?? now;
      const ground = mid ?? paper;
      const edges = [at(EDGE), at(1 - EDGE)];
      if (haloed || !edges.some((e) => contrast(layer(shown2, e ?? paper), e ?? paper) < INK_FLOOR)) continue;
      if (contrast(layer(shown2, ground), ground) < INK_FLOOR) continue;
      for (const el2 of parts) {
        paint(el2, "paint-order", "stroke");
        paint(el2, "stroke", css(ground));
        paint(el2, "stroke-width", "3px");
        paint(el2, "stroke-linejoin", "round");
      }
    }
  }
  function htmlText(svg2, shapes, paper, inks) {
    for (const fo of svg2.querySelectorAll("foreignObject")) {
      if (fo.closest(OFFSTAGE) || !(fo.textContent ?? "").trim()) continue;
      const walker = document.createTreeWalker(fo, NodeFilter.SHOW_TEXT);
      const seen = /* @__PURE__ */ new Set();
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        const holder = n.parentElement;
        if (!holder || seen.has(holder) || !(n.nodeValue ?? "").trim()) continue;
        seen.add(holder);
        const range = document.createRange();
        range.selectNodeContents(n);
        const box2 = range.getBoundingClientRect();
        if (box2.width < 1 || box2.height < 1) continue;
        const now = parseColor(getComputedStyle(holder).color);
        if (!now) continue;
        const own4 = [];
        for (let el2 = holder; el2 && el2 !== fo; el2 = el2.parentElement) {
          const bg = parseColor(getComputedStyle(el2).backgroundColor);
          if (bg && bg.a >= FAINT) own4.push(bg);
        }
        const back = behind(fo, box2.left + box2.width / 2, box2.top + box2.height / 2, shapes, own4, paper);
        const ink = back ? inkFor(now, back, inks) : null;
        if (ink) paint(holder, "color", css(ink));
      }
    }
  }
  function same(a, b) {
    return Math.abs(a.r - b.r) < 3 && Math.abs(a.g - b.g) < 3 && Math.abs(a.b - b.b) < 3;
  }
  function svgLines(svg2, shapes, paper, inks, ours) {
    for (const link of svg2.querySelectorAll("g.link")) {
      const path = link.querySelector(":scope > path");
      if (!path) continue;
      const now = parseColor(getComputedStyle(path).stroke);
      if (!now || !ours.some((o) => same(o, now))) continue;
      const length = path.getTotalLength();
      const m = path.getScreenCTM();
      if (!length || !m) continue;
      const grounds = [];
      for (let i = 0; i <= STEPS; i++) {
        const p = path.getPointAtLength(length * i / STEPS).matrixTransform(m);
        grounds.push(behind(path, p.x, p.y, shapes, [], paper) ?? paper);
      }
      const ink = lineInk(now, grounds, inks);
      if (!ink) continue;
      for (const el2 of link.querySelectorAll(":scope > path, :scope > polygon")) {
        const cs = getComputedStyle(el2);
        const stroke = parseColor(cs.stroke);
        const fill3 = parseColor(cs.fill);
        if (stroke && same(stroke, now)) paint(el2, "stroke", css(ink));
        if (fill3 && fill3.a >= FAINT && same(fill3, now)) paint(el2, "fill", css(ink));
      }
    }
  }
  function legibleDiagram(svg2, page, lightInk, deepInk, lines2 = []) {
    try {
      restore(svg2);
      const frame = svg2.getBoundingClientRect();
      if (frame.width < 1 || frame.height < 1) return;
      const light = parseColor(lightInk);
      const deep = parseColor(deepInk);
      const base = parseColor(page);
      if (!light || !deep || !base) return;
      const paper = paperOf(svg2, base);
      const shapes = painters(svg2);
      svgText(svg2, shapes, paper, [deep, light]);
      htmlText(svg2, shapes, paper, [deep, light]);
      const ours = lines2.map(parseColor).filter((c) => c !== null);
      if (ours.length) svgLines(svg2, shapes, paper, SHADES.map((t) => mix(deep, light, t)), ours);
    } catch {
      return;
    }
  }

  // src/js/diagram-draw.ts
  function decorateC4(svgEl) {
    svgEl.classList.add("c4");
    for (const node of svgEl.querySelectorAll("g.node.c4person")) {
      const shape = node.querySelector(".label-container");
      if (!shape) continue;
      const num3 = (name) => Number(shape.getAttribute(name));
      const box2 = shape.tagName.toLowerCase() === "rect" ? { x: num3("x"), y: num3("y"), width: num3("width") } : shape.getBBox();
      const head2 = document.createElementNS(SVG_NS2, "g");
      head2.setAttribute("class", "c4head");
      head2.setAttribute("transform", "translate(" + (box2.x + box2.width / 2) + "," + (box2.y + 26) + ")");
      const circle = document.createElementNS(SVG_NS2, "circle");
      circle.setAttribute("cy", "-7");
      circle.setAttribute("r", "5");
      const body = document.createElementNS(SVG_NS2, "path");
      body.setAttribute("d", "M-9 8a9 9 0 0 1 18 0");
      head2.append(circle, body);
      node.append(head2);
    }
  }
  function svgWidth(svgText2) {
    const m = /viewBox="[-\d.]+ [-\d.]+ ([\d.]+) /.exec(svgText2);
    return m ? Number(m[1]) : 0;
  }
  var C4_WIDE = 1500;
  var SVG_NS2 = "http://www.w3.org/2000/svg";
  var MIN_INLINE_SCALE = 0.75;
  function plantUmlSource(src) {
    const t = src.trim();
    return /^@start[a-z]+/i.test(t) ? t : "@startuml\n" + t + "\n@enduml";
  }
  function renderPlantUmlSvg(engine, src, dark) {
    return new Promise((resolve, reject) => {
      engine.renderToString(plantUmlThemed(plantUmlSource(src).split(/\r?\n/), dark).lines, resolve, (msg) => reject(new Error(describe(msg) || "PlantUML could not render this diagram.")), { dark, maxSvgSize: 16384 });
    });
  }
  function makeLegible(svg2, dark) {
    const run3 = () => legibleDiagram(svg2, diagramTokens(dark).paper, diagramTokens(true).ink, diagramTokens(false).ink, [diagramTokens(dark).edge, diagramTokens(dark).ink2]);
    if (svg2.getBoundingClientRect().width >= 1 || typeof ResizeObserver !== "function") {
      run3();
      return;
    }
    const seen = new ResizeObserver(() => {
      if (!svg2.isConnected) seen.disconnect();
      else if (svg2.getBoundingClientRect().width >= 1) {
        seen.disconnect();
        run3();
      }
    });
    seen.observe(svg2);
  }
  function dropStray(id) {
    document.getElementById("d" + id)?.remove();
  }
  function placeDrawing(canvas, svgText2) {
    canvas.classList.remove("wide");
    canvas.innerHTML = svgText2;
    const svg2 = canvas.querySelector("svg");
    const box2 = svg2?.viewBox?.baseVal;
    const wide = svg2 && box2 ? readableWidth(box2.width, box2.height, canvas.clientWidth, MIN_INLINE_SCALE) : null;
    if (svg2 && wide) {
      svg2.style.maxWidth = "none";
      svg2.style.width = wide + "px";
      canvas.classList.add("wide");
    }
    return svg2;
  }
  async function drawC4(m, canvas, model, id, dark) {
    try {
      let text3 = c4Flowchart(model);
      let out = await m.render(id, text3);
      if (!model.fixed && model.direction === "TB" && svgWidth(out.svg) > C4_WIDE) {
        const sideText = c4Flowchart({ ...model, direction: "LR" });
        const side = await m.render(id + "-lr", sideText).catch(() => null);
        if (side && svgWidth(side.svg) < svgWidth(out.svg) * 0.75) {
          out = side;
          text3 = sideText;
        }
      }
      const svg2 = placeDrawing(canvas, out.svg);
      if (svg2) {
        decorateC4(svg2);
        polishDiagram(svg2);
        makeLegible(svg2, dark);
      }
      return { svg: svg2, source: text3, fixes: [], repaired: false };
    } catch (e) {
      dropStray(id);
      throw e;
    }
  }
  var rendered = /* @__PURE__ */ new Map();
  var RENDER_CACHE = 24;
  var fontsReady = () => typeof document.fonts === "undefined" || document.fonts.status === "loaded";
  function placeRendered(canvas, r, id, dark) {
    const svg2 = placeDrawing(canvas, r.svg.split(r.id).join(id));
    if (svg2) {
      polishDiagram(svg2);
      makeLegible(svg2, dark);
    }
    return { svg: svg2, source: r.source, fixes: r.fixes, repaired: r.fixes.length > 0 };
  }
  async function drawMermaid(m, canvas, src, id, dark) {
    const key = (dark ? "d\n" : "l\n") + src;
    const hit = rendered.get(key);
    if (hit) {
      rendered.delete(key);
      rendered.set(key, hit);
      return placeRendered(canvas, hit, id, dark);
    }
    const parse = async (text3) => {
      if (typeof m.parse !== "function") return true;
      try {
        await m.parse(text3);
        return true;
      } catch {
        return false;
      }
    };
    let fixed = await repairMermaid(src, parse).catch(() => null);
    let out;
    try {
      try {
        out = await m.render(id, fixed ? fixed.src : src);
      } catch (e) {
        if (!fixed || fixed.src === src) throw e;
        dropStray(id);
        fixed = null;
        out = await m.render(id + "-raw", src);
      }
    } catch (e) {
      dropStray(id);
      throw e;
    }
    const r = { svg: out.svg, id: fixed || !out.svg.includes(id + "-raw") ? id : id + "-raw", source: fixed ? fixed.src : src, fixes: fixed ? fixed.fixes : [] };
    if (fontsReady() && r.svg.includes(r.id)) {
      rendered.set(key, r);
      if (rendered.size > RENDER_CACHE) rendered.delete(rendered.keys().next().value ?? "");
    }
    return placeRendered(canvas, r, id, dark);
  }
  async function drawPlantUml(engine, canvas, src, dark) {
    const raw = await renderPlantUmlSvg(engine, src, dark);
    const clean = purifier().sanitize(raw, { USE_PROFILES: { svg: true, svgFilters: true }, FORBID_TAGS: ["script", "foreignObject"] });
    if (!/<svg[\s>]/i.test(clean)) throw new Error("PlantUML returned no diagram.");
    const probe = document.createElement("div");
    probe.innerHTML = clean;
    const problem = plantUmlProblem(probe.textContent ?? "");
    if (problem) {
      const own4 = plantUmlSource(src).split(/\r?\n/);
      const added = plantUmlThemed(own4, false).added;
      const line = problem.line && problem.line > added + 1 ? problem.line - added : problem.line;
      const at = line ? own4[line - 1]?.trim() : "";
      throw new Error(problem.message + (line ? " at line " + line + (at ? ": " + at : "") : ""));
    }
    const svg2 = placeDrawing(canvas, clean);
    canvas.classList.add("puml");
    if (svg2) makeLegible(svg2, dark);
    return { svg: svg2, source: src, fixes: [], repaired: false };
  }

  // src/js/diagram-diff.ts
  function mermaidType(src) {
    const body = src.replace(/^\s*---[\s\S]*?---\s*/, "");
    for (const line of body.split(/\r?\n/)) {
      const t = line.trim();
      if (!t || t.startsWith("%%")) continue;
      return t.split(/[\s{;]/)[0] ?? "diagram";
    }
    return "diagram";
  }
  var typeOf2 = (d) => d.kind + ":" + (d.c4 ?? (d.kind === "mermaid" ? mermaidType(d.src).replace(/-v2$/, "") : ""));
  var words = (src) => new Set(src.toLowerCase().match(/[a-z0-9_]{2,}/g) ?? []);
  function likeness(a, b) {
    if (a === b) return 1;
    const x = words(a);
    const y = words(b);
    if (!x.size && !y.size) return 1;
    let both = 0;
    for (const w of x) if (y.has(w)) both++;
    return both / (x.size + y.size - both);
  }
  var MIN_LIKENESS = 0.3;
  var SAME_PLACE = 0.25;
  function matchDiagram(now, nowIndex, nowAll, before) {
    const kind = typeOf2(now);
    const ordinal = nowAll.slice(0, nowIndex).filter((d) => typeOf2(d) === kind).length;
    const same2 = before.map((d, i) => ({ d, i })).filter((c) => typeOf2(c.d) === kind);
    let pick = null;
    for (const [k, c] of same2.entries()) {
      const score2 = c.d.src === now.src ? 2 : likeness(c.d.src, now.src) + (k === ordinal ? SAME_PLACE : 0);
      if (!pick || score2 > pick.score) pick = { i: c.i, score: score2 };
    }
    if (!pick) return null;
    if (pick.score >= MIN_LIKENESS) return pick.i;
    const lone = same2.length === 1 && nowAll.filter((d) => typeOf2(d) === kind).length === 1;
    return lone ? pick.i : null;
  }
  function versionsOf(newestFirst) {
    const out = [];
    for (const v of newestFirst) {
      if (v.src === null) break;
      const last = out[out.length - 1];
      if (last && last.src === v.src) last.hash = v.hash;
      else out.push({ src: v.src, hash: v.hash });
    }
    return out.reverse();
  }
  var edgeKey = (e) => e.from + "\0" + e.to + "\0" + e.label;
  var pairKey = (e) => e.from + "\0" + e.to;
  function diffGraphs(before, now) {
    const was = new Map(before.nodes.map((n) => [n.id, n]));
    const is = new Map(now.nodes.map((n) => [n.id, n]));
    const added = now.nodes.filter((n) => !was.has(n.id));
    const removed = before.nodes.filter((n) => !is.has(n.id));
    const renamed = now.nodes.flatMap((n) => {
      const old = was.get(n.id);
      return old && old.label.trim() !== n.label.trim() ? [{ id: n.id, was: old.label, now: n.label }] : [];
    });
    const left2 = /* @__PURE__ */ new Map();
    for (const e of before.edges) {
      const list2 = left2.get(edgeKey(e)) ?? [];
      list2.push(e);
      left2.set(edgeKey(e), list2);
    }
    const fresh = [];
    for (const e of now.edges) {
      const list2 = left2.get(edgeKey(e));
      if (list2?.length) list2.pop();
      else fresh.push(e);
    }
    const gone = [...left2.values()].flat();
    const relabelled = [];
    const addedEdges = [];
    for (const e of fresh) {
      const k = gone.findIndex((g) => pairKey(g) === pairKey(e));
      const old = k >= 0 ? gone[k] : void 0;
      if (old) {
        gone.splice(k, 1);
        relabelled.push({ edge: e, was: old.label });
      } else addedEdges.push(e);
    }
    const rows2 = { add: 0, del: 0, chg: 0 };
    for (const n of now.nodes) {
      const old = was.get(n.id);
      if (!old || !old.rows?.length && !n.rows?.length) continue;
      const c = rowCounts(rowUnion(old.rows ?? [], n.rows ?? []));
      rows2.add += c.add;
      rows2.del += c.del;
      rows2.chg += c.chg;
    }
    return { added, removed, renamed, addedEdges, removedEdges: gone, relabelled, rows: rows2, rowNoun: now.rowNoun ?? before.rowNoun ?? "column" };
  }
  var rowKey = (r) => r.raw.replace(/\s+/g, " ").trim();
  function rowUnion(before, after) {
    const n = before.length;
    const m = after.length;
    const L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i2 = n - 1; i2 >= 0; i2--) {
      for (let j2 = m - 1; j2 >= 0; j2--) {
        const a = before[i2];
        const b = after[j2];
        const row = L[i2] ?? [];
        row[j2] = a && b && rowKey(a) === rowKey(b) ? (L[i2 + 1]?.[j2 + 1] ?? 0) + 1 : Math.max(L[i2 + 1]?.[j2] ?? 0, row[j2 + 1] ?? 0);
      }
    }
    const out = [];
    let dels = [];
    let adds = [];
    const flush = () => {
      const pair = /* @__PURE__ */ new Map();
      const free = new Set(adds);
      for (const d of dels) {
        const twin = [...free].find((a) => a.name === d.name && a.group === d.group);
        if (twin) {
          pair.set(d, twin);
          free.delete(twin);
        }
      }
      const left2 = dels.filter((d) => !pair.has(d));
      const rest = adds.filter((a) => free.has(a));
      for (let k = 0; k < Math.min(left2.length, rest.length); k++) {
        const d = left2[k];
        const a = rest[k];
        if (d && a && d.type === a.type && d.group === a.group) {
          pair.set(d, a);
          free.delete(a);
        }
      }
      for (const d of dels) {
        const a = pair.get(d);
        if (a) out.push({ ...d, mark: "old" }, { ...a, mark: "new" });
        else out.push({ ...d, mark: "del" });
      }
      for (const a of adds) if (free.has(a)) out.push({ ...a, mark: "add" });
      dels = [];
      adds = [];
    };
    const ops = [];
    let i = 0;
    let j = 0;
    while (i < n || j < m) {
      const a = before[i];
      const b = after[j];
      if (a && b && rowKey(a) === rowKey(b)) {
        ops.push([0, b]);
        i++;
        j++;
      } else if (a && (!b || (L[i + 1]?.[j] ?? 0) >= (L[i]?.[j + 1] ?? 0))) {
        ops.push([1, a]);
        i++;
      } else if (b) {
        ops.push([2, b]);
        j++;
      }
    }
    const tally = (op) => {
      const t = /* @__PURE__ */ new Map();
      for (const [o, r] of ops) if (o === op) t.set(rowKey(r), (t.get(rowKey(r)) ?? 0) + 1);
      return t;
    };
    const gone = tally(1);
    const come = tally(2);
    const movedOut = /* @__PURE__ */ new Map();
    const movedIn = /* @__PURE__ */ new Map();
    for (const [k, c] of gone) {
      const both = Math.min(c, come.get(k) ?? 0);
      if (both) {
        movedOut.set(k, both);
        movedIn.set(k, both);
      }
    }
    const take = (t, k) => {
      const c = t.get(k) ?? 0;
      if (c) t.set(k, c - 1);
      return c > 0;
    };
    for (const [o, r] of ops) {
      if (o === 1) {
        if (!take(movedOut, rowKey(r))) dels.push(r);
      } else if (o === 2 && !take(movedIn, rowKey(r))) adds.push(r);
      else {
        flush();
        out.push({ ...r, mark: null });
      }
    }
    flush();
    return out;
  }
  function rowCounts(rows2) {
    return { add: rows2.filter((r) => r.mark === "add").length, del: rows2.filter((r) => r.mark === "del").length, chg: rows2.filter((r) => r.mark === "new").length };
  }
  var isPseudo = (id) => /(^|_)(start|end)$/.test(id);
  function unionOf(before, after) {
    const was = new Map(before.nodes.map((n) => [n.id, n]));
    const is = new Set(after.nodes.map((n) => n.id));
    const withRows = (n, rows2, mark, was2) => {
      const { rows: _drop, ...rest } = n;
      return { ...rest, mark, ...rows2 ? { rows: rows2 } : {}, ...was2 !== void 0 ? { was: was2 } : {} };
    };
    const plain = (rows2) => rows2?.map((r) => ({ ...r, mark: null }));
    const nodes2 = after.nodes.map((n) => {
      const old = was.get(n.id);
      if (!old) return withRows(n, plain(n.rows), "add");
      const rows2 = old.rows || n.rows ? rowUnion(old.rows ?? [], n.rows ?? []) : void 0;
      return old.label.trim() !== n.label.trim() && !n.group ? withRows(n, rows2, "chg", old.label) : withRows(n, rows2, null);
    });
    for (const n of before.nodes) if (!is.has(n.id)) nodes2.push(withRows(n, plain(n.rows), "del"));
    const left2 = /* @__PURE__ */ new Map();
    for (const e of before.edges) {
      const list2 = left2.get(edgeKey(e)) ?? [];
      list2.push(e);
      left2.set(edgeKey(e), list2);
    }
    const edges = after.edges.map((e) => {
      const list2 = left2.get(edgeKey(e));
      if (list2?.length) {
        list2.pop();
        return { ...e, mark: null };
      }
      return { ...e, mark: "add" };
    });
    for (const list2 of left2.values()) {
      for (const e of list2) {
        const twin = edges.find((x) => x.mark === "add" && x.from === e.from && x.to === e.to);
        if (twin) {
          twin.mark = "chg";
          twin.was = e.label;
        } else edges.push({ ...e, mark: "del" });
      }
    }
    const rowNoun = after.rowNoun ?? before.rowNoun;
    return rowNoun ? { nodes: nodes2, edges, rowNoun } : { nodes: nodes2, edges };
  }
  function markCounts(u) {
    const boxes = u.nodes.filter((n) => !n.group && !isPseudo(n.id));
    const rows2 = rowCounts(u.nodes.flatMap((n) => n.rows ?? []));
    return {
      "add-row": rows2.add,
      "del-row": rows2.del,
      "chg-row": rows2.chg,
      "add-node": boxes.filter((n) => n.mark === "add").length,
      "add-edge": u.edges.filter((e) => e.mark === "add").length,
      "del-node": boxes.filter((n) => n.mark === "del").length,
      "del-edge": u.edges.filter((e) => e.mark === "del").length,
      chg: boxes.filter((n) => n.mark === "chg").length,
      "chg-edge": u.edges.filter((e) => e.mark === "chg").length
    };
  }
  var q = (text3) => '"' + text3.replace(/"/g, "#quot;").replace(/\r?\n/g, "<br/>") + '"';
  var shown = (n) => n.mark === "chg" && n.was !== void 0 ? n.was.trim() + "\n" + n.label.trim() : n.label.trim() || n.id;
  function flowSource(u, head2, shapes = true) {
    const ids = new Set(u.nodes.map((n) => n.id));
    const kids2 = /* @__PURE__ */ new Map();
    for (const n of u.nodes) {
      const p = n.parent && ids.has(n.parent) ? n.parent : null;
      const list2 = kids2.get(p) ?? [];
      list2.push(n);
      kids2.set(p, list2);
    }
    const out = [head2];
    const emit = (parent, pad2) => {
      for (const n of kids2.get(parent) ?? []) {
        if (n.group) {
          out.push(pad2 + "subgraph " + n.id + "[" + q(n.label || n.id) + "]");
          emit(n.id, pad2 + "  ");
          out.push(pad2 + "end");
        } else out.push(pad2 + n.id + (shapes && n.shape ? "@{ shape: " + n.shape + ", label: " + q(shown(n)) + " }" : "[" + q(shown(n)) + "]"));
      }
    };
    emit(null, "  ");
    for (const e of u.edges) {
      const label = edgeText(e);
      out.push("  " + e.from + " -->" + (label ? "|" + q(label) + "|" : "") + " " + e.to);
    }
    return out.join("\n") + "\n";
  }
  var edgeText = (e) => e.mark === "chg" && e.was !== void 0 ? (e.was.trim() || "(no label)") + "\n" + (e.label.trim() || "(no label)") : e.label;
  function stateSource(u) {
    const ids = new Set(u.nodes.map((n) => n.id));
    const groups = new Set(u.nodes.filter((n) => n.group).map((n) => n.id));
    const parentOf3 = (id) => {
      const own4 = u.nodes.find((n) => n.id === id)?.parent ?? null;
      if (own4 && ids.has(own4)) return own4;
      const m = /^(.+)_(start|end)$/.exec(id);
      return m && m[1] !== "root" && groups.has(m[1] ?? "") ? m[1] ?? null : null;
    };
    const scope = (e) => {
      const a = parentOf3(e.from);
      const b = parentOf3(e.to);
      if (isPseudo(e.from) && !e.from.startsWith("root_")) return a;
      if (isPseudo(e.to) && !e.to.startsWith("root_")) return b;
      return a === b ? a : null;
    };
    const ref = (id, at) => isPseudo(id) && (id.startsWith("root_") || parentOf3(id) === at) ? "[*]" : id;
    const out = ["stateDiagram-v2"];
    const emit = (parent, pad2) => {
      for (const n of u.nodes) {
        if (isPseudo(n.id) || (parentOf3(n.id) ?? null) !== parent) continue;
        if (n.group) {
          out.push(pad2 + "state " + q(shown(n)) + " as " + n.id + " {");
          emit(n.id, pad2 + "  ");
          out.push(pad2 + "}");
        } else out.push(pad2 + "state " + q(shown(n)) + " as " + n.id);
      }
      for (const e of u.edges) {
        if (scope(e) !== parent) continue;
        const label = edgeText(e).replace(/\r?\n/g, "<br/>");
        out.push(pad2 + ref(e.from, parent) + " --> " + ref(e.to, parent) + (label ? " : " + label : ""));
      }
    };
    emit(null, "  ");
    return out.join("\n") + "\n";
  }
  function c4Union(before, after) {
    const g = (m) => ({ nodes: m.elements.map((e) => ({ id: e.id, label: e.label, group: e.boundary, parent: e.parent })), edges: m.rels.map((r) => ({ from: r.from, to: r.to, label: r.label })) });
    const union = unionOf(g(before), g(after));
    const old = new Map(before.elements.map((e) => [e.id, e]));
    const now = new Map(after.elements.map((e) => [e.id, e]));
    const elements = union.nodes.map((n, i) => {
      const e = now.get(n.id) ?? old.get(n.id);
      return { ...e, key: "u" + i, label: n.mark === "chg" && n.was !== void 0 ? n.was + "\n" + e.label : e.label, parent: e.parent && union.nodes.some((x) => x.id === e.parent) ? e.parent : null };
    });
    const rels = union.edges.map((u) => {
      const r = after.rels.find((x) => x.from === u.from && x.to === u.to && x.label === u.label) ?? before.rels.find((x) => x.from === u.from && x.to === u.to && x.label === u.label) ?? { from: u.from, to: u.to, label: u.label, tech: "", both: false };
      return { ...r, label: edgeText(u) };
    });
    return { model: { ...after, elements, rels }, union };
  }

  // src/js/diagram-rows.ts
  function rowsKind(src) {
    for (const raw of src.replace(/^\s*---[\s\S]*?---\s*/, "").split(/\r?\n/)) {
      const t = raw.trim();
      if (!t || t.startsWith("%%")) continue;
      return /^erDiagram\b/.test(t) ? "er" : /^classDiagram(-v2)?\b/.test(t) ? "class" : null;
    }
    return null;
  }
  var unquote3 = (s) => s.replace(/^"([\s\S]*)"$/, "$1");
  var lines = (src) => src.replace(/^\s*---[\s\S]*?---\s*/, "").split(/\r?\n/).map((l) => l.replace(/%%.*$/, "").trim());
  var ER_REL = /^("[^"]+"|[\w-]+)\s+([|}{o.-]{4,})\s+("[^"]+"|[\w-]+)\s*:\s*(.*)$/;
  var ER_HEAD = /^("[^"]+"|[\w-]+)(?:\s*\[\s*("[^"]*"|[^\]]*)\s*\])?(?::::[\w-]+)?$/;
  function erGraph(src) {
    const boxes = /* @__PURE__ */ new Map();
    const edges = [];
    const extra = [];
    const touch = (id, label = id, head2 = id) => {
      const had = boxes.get(id);
      if (had) {
        if (head2 !== id) {
          had.head = head2;
          had.label = label;
        }
        return had;
      }
      const b = { id, label, head: head2, rows: void 0 };
      boxes.set(id, b);
      return b;
    };
    let cur = null;
    let seenHead = false;
    for (const l of lines(src)) {
      if (!l) continue;
      if (!seenHead) {
        if (!/^erDiagram\b/.test(l)) return null;
        seenHead = true;
        continue;
      }
      if (cur) {
        if (l === "}") {
          cur = null;
          continue;
        }
        const m2 = /^([\w[\]().,*-]+)\s+([\w*-]+)/.exec(l);
        if (m2?.[1] && m2[2]) (cur.rows ??= []).push({ type: m2[1], name: m2[2], raw: l, group: 0 });
        continue;
      }
      const m = ER_REL.exec(l);
      if (m?.[1] && m[2] && m[3]) {
        const from = unquote3(m[1]);
        const to = unquote3(m[3]);
        touch(from);
        touch(to);
        edges.push({ from, to, label: unquote3((m[4] ?? "").trim()), raw: l });
        continue;
      }
      const open2 = /^(.*?)\s*\{\s*(\}?)$/.exec(l);
      const h2 = ER_HEAD.exec(open2 ? open2[1] ?? "" : l);
      if (h2?.[1] && !/^(direction|style|classDef|class|accTitle|accDescr|title)$/.test(h2[1])) {
        const id = unquote3(h2[1]);
        const b = touch(id, h2[2] ? unquote3(h2[2].trim()) : id, (open2 ? open2[1] ?? "" : l).trim());
        if (open2) {
          b.rows ??= [];
          if (!open2[2]) cur = b;
        }
        continue;
      }
      extra.push(l);
    }
    if (!seenHead) return null;
    return { nodes: [...boxes.values()].map(toNode), edges, rowNoun: "column", extra };
  }
  var toNode = (b) => ({ id: b.id, label: b.label, group: false, head: b.head, ...b.rows ? { rows: b.rows } : {} });
  var CLASS_NAME = "[\\w`.-]+(?:~[^~]*~)?";
  var CLASS_REL = new RegExp("^(" + CLASS_NAME + ')\\s*(?:"([^"]*)"\\s*)?((?:<\\||\\*|o|<)?(?:--|\\.\\.)(?:\\|>|\\*|o|>)?)\\s*(?:"([^"]*)"\\s*)?(' + CLASS_NAME + ")\\s*(?::\\s*(.*))?$");
  var CLASS_OPEN = new RegExp("^class\\s+(" + CLASS_NAME + ')(\\s*\\["[^"]*"\\])?(?::::[\\w-]+)?\\s*(\\{)?\\s*(\\})?$');
  var CLASS_MEMBER = new RegExp("^(" + CLASS_NAME + ")\\s*:\\s*(.+)$");
  var ANNOT = /^<<[^>]+>>$/;
  var bare = (name) => name.replace(/~[^~]*~$/, "").replace(/^`|`$/g, "");
  function memberRow(text3) {
    const method2 = text3.includes("(");
    const core = text3.replace(/[$*]+$/, "").replace(/^[+\-#~]/, "").trim();
    if (method2) {
      const name2 = /([\w$]+)\s*\(/.exec(core)?.[1] ?? core;
      return { name: name2, type: "method", raw: text3, group: 1 };
    }
    const colon = /^([\w$]+)\s*:\s*(.+)$/.exec(core);
    const words2 = core.split(/\s+/);
    const name = colon?.[1] ?? words2[words2.length - 1] ?? core;
    return { name, type: "field", raw: text3, group: 0 };
  }
  function classGraph(src) {
    const boxes = /* @__PURE__ */ new Map();
    const edges = [];
    const extra = [];
    const touch = (name) => {
      const id = bare(name);
      const had = boxes.get(id);
      if (had) return had;
      const b = { id, label: id, head: "class " + name, rows: void 0 };
      boxes.set(id, b);
      return b;
    };
    let cur = null;
    let seenHead = false;
    let depth = 0;
    for (const l of lines(src)) {
      if (!l) continue;
      if (!seenHead) {
        if (!/^classDiagram(-v2)?\b/.test(l)) return null;
        seenHead = true;
        continue;
      }
      if (cur) {
        if (l === "}") {
          cur = null;
          continue;
        }
        if (ANNOT.test(l)) {
          extra.push(l + " " + cur.id);
          continue;
        }
        (cur.rows ??= []).push(memberRow(l));
        continue;
      }
      if (/^namespace\s+[\w.-]+\s*\{$/.test(l)) {
        depth++;
        continue;
      }
      if (l === "}" && depth > 0) {
        depth--;
        continue;
      }
      let m = CLASS_OPEN.exec(l);
      if (m?.[1]) {
        const b = touch(m[1]);
        b.head = "class " + m[1] + (m[2] ?? "");
        if (m[2]) b.label = /\["([^"]*)"\]/.exec(m[2])?.[1] ?? b.label;
        if (m[3]) {
          b.rows ??= [];
          if (!m[4]) cur = b;
        }
        continue;
      }
      m = CLASS_REL.exec(l);
      if (m?.[1] && m[3] && m[5]) {
        const a = touch(m[1]);
        const b = touch(m[5]);
        edges.push({ from: a.id, to: b.id, label: (m[6] ?? "").trim(), raw: l });
        continue;
      }
      m = CLASS_MEMBER.exec(l);
      if (m?.[1] && m[2] && !/^(direction|note|style|classDef|cssClass|click|link|callback|accTitle|accDescr|title)$/.test(m[1])) {
        (touch(m[1]).rows ??= []).push(memberRow(m[2].trim()));
        continue;
      }
      extra.push(l);
    }
    if (!seenHead) return null;
    return { nodes: [...boxes.values()].map(toNode), edges, rowNoun: "member", extra };
  }
  function rowsGraph(src) {
    const k = rowsKind(src);
    return k === "er" ? erGraph(src) : k === "class" ? classGraph(src) : null;
  }
  var relabel = (e, quote) => {
    const raw = e.raw ?? "";
    if (e.mark !== "chg" || e.was === void 0) return raw;
    const text3 = edgeText(e).replace(/\r?\n/g, "<br/>").replace(/"/g, "#quot;");
    const at = raw.lastIndexOf(":");
    return (at >= 0 ? raw.slice(0, at).trimEnd() : raw) + " : " + (quote ? '"' + text3 + '"' : text3);
  };
  function block(n, pad2, out) {
    const head2 = n.head ?? n.id;
    if (!n.rows) {
      out.push(pad2 + head2);
      return;
    }
    out.push(pad2 + head2 + " {");
    for (const r of n.rows) out.push(pad2 + "  " + r.raw);
    out.push(pad2 + "}");
  }
  function rowsSource(u, kind, extra) {
    const out = [kind === "er" ? "erDiagram" : "classDiagram"];
    for (const l of extra) out.push("  " + l);
    for (const n of u.nodes) block(n, "  ", out);
    for (const e of u.edges) out.push("  " + relabel(e, kind === "er"));
    return out.join("\n") + "\n";
  }
  function drawnRows(n, kind) {
    const rows2 = n.rows ?? [];
    return kind === "class" ? [...rows2.filter((r) => r.group === 0), ...rows2.filter((r) => r.group === 1)] : rows2;
  }
  var idEnd = (el2, tail) => tail.test(el2.id || el2.getAttribute("data-id") || "");
  var esc2 = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function classNodeEls(svg2, id) {
    if (!/^class/.test(svg2.getAttribute("aria-roledescription") ?? "")) return [];
    const tail = new RegExp("(^|-)classId-" + esc2(id) + "-\\d+$");
    return [...svg2.querySelectorAll("g.node")].filter((g) => idEnd(g, tail));
  }
  function classEdgeEls(svg2, e) {
    if (!/^class/.test(svg2.getAttribute("aria-roledescription") ?? "")) return [];
    const tail = new RegExp("(^|-)id_" + esc2(e.from) + "_" + esc2(e.to) + "_\\d+$");
    const paths = [...svg2.querySelectorAll(".edgePaths > path")].filter((p) => idEnd(p, tail));
    const labelOf = (p) => {
      const want = /id_.+$/.exec(p.id)?.[0];
      const lab2 = want ? [...svg2.querySelectorAll(".edgeLabels g.label[data-id]")].find((l) => l.getAttribute("data-id") === want) : null;
      return lab2?.closest("g.edgeLabel") ?? null;
    };
    const pick = paths.find((p) => (labelOf(p)?.textContent ?? "").replace(/\s+/g, " ").trim() === e.label.trim()) ?? paths[0];
    if (!pick) return [];
    const lab = labelOf(pick);
    return lab ? [pick, lab] : [pick];
  }

  // src/js/diagram-morph.ts
  var MOVE_MS = 450;
  var GONE_MS = 350;
  var EDGE_IN_MS = 470;
  var GLIDE = "cubic-bezier(.65,0,.35,1)";
  var TRANSLATE2 = /^\s*translate\(\s*(-?[\d.]+(?:e-?\d+)?)(?:[\s,]+(-?[\d.]+(?:e-?\d+)?))?\s*\)\s*$/i;
  var NODE_ID = /(?:^|-)(?:flowchart|state|entity)-(.+?)-\d+$/;
  var EDGES = ".edgePaths > path, .edgeLabels > *";
  var text2 = (el2) => (el2.textContent ?? "").replace(/\s+/g, " ").trim();
  function nodesOf(svg2) {
    const byText = svg2.classList.contains("c4");
    const out = /* @__PURE__ */ new Map();
    for (const g of svg2.querySelectorAll("g.node")) {
      const own4 = byText ? null : g.getAttribute("data-id") ?? NODE_ID.exec(g.id)?.[1] ?? null;
      const key = own4 ?? text2(g);
      if (key && !out.has(key)) out.set(key, g);
    }
    return out;
  }
  var centre = (el2) => {
    const r = el2.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2];
  };
  var reduced3 = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var own2 = (g) => {
    const t = g.getAttribute("transform") ?? "";
    if (!t) return [0, 0];
    const m = TRANSLATE2.exec(t);
    return m ? [Number(m[1] ?? 0), Number(m[2] ?? 0)] : null;
  };
  function snapshot(canvas) {
    const svg2 = canvas.querySelector(":scope > svg");
    if (!svg2 || reduced3()) return null;
    const r = svg2.getBoundingClientRect();
    const c = canvas.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return null;
    const at = /* @__PURE__ */ new Map();
    for (const [k, g] of nodesOf(svg2)) at.set(k, centre(g));
    const ghost = svg2.cloneNode(true);
    if (!(ghost instanceof SVGSVGElement)) return null;
    return { at, ghost, left: r.left - c.left, top: r.top - c.top, width: r.width, height: r.height };
  }
  function morph(canvas, from) {
    const svg2 = canvas.querySelector(":scope > svg");
    if (!from || !svg2 || reduced3() || typeof svg2.animate !== "function") return;
    const now = nodesOf(svg2);
    const kept = /* @__PURE__ */ new Set();
    for (const [k, g] of now) {
      const was = from.at.get(k);
      const t = own2(g);
      const scale = (g.parentNode instanceof SVGGraphicsElement ? g.parentNode.getScreenCTM()?.a : svg2.getScreenCTM()?.a) || 1;
      if (!t) continue;
      const at = "translate(" + t[0] + "px," + t[1] + "px)";
      if (!was) {
        g.animate([{ transform: at + " scale(.6)", opacity: 0 }, { transform: at + " scale(1)", opacity: 1 }], { duration: MOVE_MS, easing: GLIDE, fill: "backwards" });
        continue;
      }
      kept.add(k);
      const [x, y] = centre(g);
      const dx = (was[0] - x) / scale;
      const dy = (was[1] - y) / scale;
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) continue;
      g.animate([{ transform: "translate(" + (t[0] + dx) + "px," + (t[1] + dy) + "px)" }, { transform: at }], { duration: MOVE_MS, easing: GLIDE });
    }
    for (const el2 of svg2.querySelectorAll(EDGES)) el2.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, delay: EDGE_IN_MS, easing: "ease-out", fill: "backwards" });
    for (const el2 of svg2.querySelectorAll("g.cluster")) el2.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: MOVE_MS, fill: "backwards" });
    const ghost = from.ghost;
    ghost.style.visibility = "hidden";
    const old = nodesOf(ghost);
    let gone = 0;
    for (const [k, g] of old) {
      if (kept.has(k) || now.has(k)) continue;
      const t = own2(g);
      g.style.visibility = "visible";
      g.classList.add("mm-gone");
      gone++;
      if (!t) {
        g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: GONE_MS, fill: "forwards" });
        continue;
      }
      const at = "translate(" + t[0] + "px," + t[1] + "px)";
      g.animate([{ transform: at + " scale(1)", opacity: 1 }, { transform: at + " scale(.8)", opacity: 0 }], { duration: GONE_MS, easing: "ease", fill: "forwards" });
    }
    const edges = [...ghost.querySelectorAll(EDGES)];
    for (const el2 of edges) {
      el2.style.visibility = "visible";
      el2.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: "forwards" });
    }
    if (!gone && !edges.length) return;
    const holder = canvas.ownerDocument.createElement("div");
    holder.className = "mm-ghost";
    holder.setAttribute("aria-hidden", "true");
    holder.style.cssText = "left:" + from.left + "px;top:" + from.top + "px;width:" + from.width + "px;height:" + from.height + "px";
    holder.append(ghost);
    canvas.append(holder);
    window.setTimeout(() => holder.remove(), Math.max(GONE_MS, 250) + 60);
  }
  var EDGE_DELAY = EDGE_IN_MS;

  // src/js/diagram-marks.ts
  var NS3 = "http://www.w3.org/2000/svg";
  var PLUS = "M-4 0H4M0-4V4";
  var MINUS = "M-4 0H4";
  var TILDE = "M-4.5 1.2C-3.2-1.6-1.4-1.6 0 0S3.2 1.6 4.5-1.2";
  var ARROW2 = "M-5 0H4.2M1-3.6 4.6 0 1 3.6";
  var GLYPH = { add: PLUS, del: MINUS, chg: TILDE };
  var ROW_GLYPH = { add: PLUS, del: MINUS, old: TILDE, new: ARROW2 };
  var ROW_TONE = { add: "add", del: "del", old: "chg", new: "chg" };
  var RING = 1.6;
  var MARGIN = 2;
  function el(tag, attrs) {
    const e = document.createElementNS(NS3, tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
    return e;
  }
  function toRoot2(from, x, y) {
    let p = new DOMPoint(x, y);
    for (let e = from; e && !(e instanceof SVGSVGElement); e = e.parentElement) {
      const m = e instanceof SVGGraphicsElement ? e.transform.baseVal.consolidate()?.matrix : null;
      if (m) p = p.matrixTransform(m);
    }
    return p;
  }
  function grow(svg2, from, b) {
    const pts = [toRoot2(from, b.left, b.top), toRoot2(from, b.right, b.bottom)];
    const prev = reach2.get(svg2);
    const next2 = {
      left: Math.min(...pts.map((p) => p.x), prev?.left ?? Infinity),
      top: Math.min(...pts.map((p) => p.y), prev?.top ?? Infinity),
      right: Math.max(...pts.map((p) => p.x), prev?.right ?? -Infinity),
      bottom: Math.max(...pts.map((p) => p.y), prev?.bottom ?? -Infinity)
    };
    reach2.set(svg2, next2);
  }
  var reach2 = /* @__PURE__ */ new WeakMap();
  function badge(mark, cx, cy, r, kind) {
    const g = el("g", { class: "df-mark df-badge df-b-" + mark, "data-mmk": kind, "aria-hidden": "true" });
    g.append(
      el("circle", { class: "df-badge-ring", cx, cy, r: r + RING }),
      el("circle", { class: "df-badge-dot", cx, cy, r }),
      el("path", { class: "df-glyph df-badge-glyph", d: GLYPH[mark], transform: "translate(" + cx + " " + cy + ")" })
    );
    return g;
  }
  function bbox(e) {
    try {
      const b = e.getBBox();
      return b.width || b.height ? { left: b.x, top: b.y, right: b.x + b.width, bottom: b.y + b.height } : null;
    } catch {
      return null;
    }
  }
  function markNode(node, mark, kind) {
    const svg2 = node.closest("svg");
    if (!svg2 || !(node instanceof SVGGElement) || node.querySelector(":scope > .df-badge")) return;
    const b = bbox(node);
    if (!b) return;
    if (mark === "chg") {
      const shape = node.querySelector(":scope > rect:not(.df-mark)");
      if (shape instanceof SVGRectElement && !shape.hasAttribute("transform")) {
        const x = shape.x.baseVal.value, y = shape.y.baseVal.value, w = shape.width.baseVal.value, h2 = shape.height.baseVal.value;
        const rx = Math.max(0, Number(shape.getAttribute("rx") ?? 0) - 2.5);
        if (w > 12 && h2 > 12) node.append(el("rect", { class: "df-mark df-inner", x: x + 4, y: y + 4, width: w - 8, height: h2 - 8, rx, ry: rx, "data-mmk": kind }));
      }
    }
    const r = 8.5;
    node.append(badge(mark, b.left + 1, b.top + 1, r, kind));
    grow(svg2, node, { left: b.left + 1 - r - RING, top: b.top + 1 - r - RING, right: b.left + 1 + r + RING, bottom: b.top + 1 + r + RING });
  }
  function markEdgeLabel(label, mark, kind) {
    const svg2 = label.closest("svg");
    const inner = label.querySelector(":scope > g.label");
    const fo = inner?.querySelector(":scope > foreignObject");
    if (!svg2 || !(inner instanceof SVGGElement) || !(fo instanceof SVGForeignObjectElement) || label.querySelector(":scope > .df-badge")) return;
    const w = fo.width.baseVal.value;
    const h2 = fo.height.baseVal.value;
    if (w < 1 || h2 < 1) return;
    const at = inner.transform.baseVal.consolidate()?.matrix;
    const left2 = at?.e ?? 0;
    const top = at?.f ?? 0;
    const frame = { left: left2 - 18, top: top - 1, right: left2 + w + 18, bottom: top + h2 + 1 };
    label.classList.add("df-slot");
    label.insertBefore(el("rect", {
      class: "df-mark df-frame df-b-" + mark,
      x: frame.left,
      y: frame.top,
      width: frame.right - frame.left,
      height: frame.bottom - frame.top,
      rx: 4,
      ry: 4,
      "data-mmk": kind
    }), label.firstChild);
    label.append(badge(mark, frame.left + 11, (frame.top + frame.bottom) / 2, 7, kind));
    grow(svg2, label, frame);
  }
  function markRow(node, back, mark, kind) {
    const svg2 = node.closest("svg");
    if (!svg2) return;
    const x = back.x.baseVal.value;
    const y = back.y.baseVal.value;
    const h2 = back.height.baseVal.value;
    const tone = ROW_TONE[mark];
    back.after(el("rect", { class: "df-mark df-row-bar df-r-" + mark, x, y: y + 0.5, width: 4, height: Math.max(0, h2 - 1), "data-mmk": kind }));
    const gx = x - 13;
    node.append(el("path", { class: "df-mark df-glyph df-row-glyph df-r-" + mark + " df-b-" + tone, d: ROW_GLYPH[mark], transform: "translate(" + gx + " " + (y + h2 / 2) + ") scale(1.15)", "data-mmk": kind, "aria-hidden": "true" }));
    grow(svg2, node, { left: gx - 7, top: y, right: x, bottom: y + h2 });
  }
  function fitMarks(svg2) {
    const r = reach2.get(svg2);
    reach2.delete(svg2);
    const vb = svg2.viewBox.baseVal;
    if (!r || !vb || !vb.width || !vb.height) return;
    const left2 = Math.max(0, vb.x - (r.left - MARGIN));
    const top = Math.max(0, vb.y - (r.top - MARGIN));
    const right = Math.max(0, r.right + MARGIN - (vb.x + vb.width));
    const bottom = Math.max(0, r.bottom + MARGIN - (vb.y + vb.height));
    if (!left2 && !top && !right && !bottom) return;
    const width = vb.width + left2 + right;
    const max = /^([\d.]+)px$/.exec(svg2.style.maxWidth)?.[1];
    if (max) svg2.style.maxWidth = Number(max) * width / vb.width + "px";
    svg2.setAttribute("viewBox", [vb.x - left2, vb.y - top, width, vb.height + top + bottom].join(" "));
  }

  // src/js/diagram-history.ts
  var PLAY_MS = 1700;
  var PARALLEL = 6;
  var RESTART_MS = 1500;
  var FLASH_MS2 = 1500;
  var SETTLE_MS = 90;
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var short = (hash) => hash.slice(0, 7);
  var day = (c) => {
    const d = c ? new Date(c.date) : null;
    return d && !Number.isNaN(d.getTime()) ? d.getDate() + " " + MONTHS[d.getMonth()] : "";
  };
  var plural3 = (n, w) => n + " " + w + (n === 1 ? "" : w === "box" ? "es" : "s");
  var reduced4 = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var TRANSLATE3 = /^\s*translate\(\s*(-?[\d.]+(?:e-?\d+)?)(?:[\s,]+(-?[\d.]+(?:e-?\d+)?))?\s*\)\s*$/i;
  function withTranslate(el2, rest) {
    const m = TRANSLATE3.exec(el2.getAttribute("transform") ?? "");
    return (m ? "translate(" + Number(m[1] ?? 0) + "px," + Number(m[2] ?? 0) + "px) " : "") + rest;
  }
  async function walk(host2, docs, progress) {
    const commits = await docs.commits();
    const byHash = new Map(commits.map((c) => [c.hash, c]));
    const from = Math.max(0, docs.shown ? commits.findIndex((c) => c.hash === docs.shown) : 0);
    const head2 = commits[from];
    if (!head2) return { versions: [], commits: byHash };
    const seen = [{ src: host2.source.src, hash: head2.hash }];
    let target2 = host2.source;
    let index = host2.index;
    let all3 = docs.all;
    const older = commits.slice(from + 1);
    const texts = /* @__PURE__ */ new Map();
    const fetchAt = (k) => {
      const c = older[k];
      if (!c) return Promise.resolve(null);
      let p = texts.get(k);
      if (!p) {
        p = docs.textAt(c.hash).catch(() => null);
        texts.set(k, p);
        void p.then(() => progress(++done, older.length));
      }
      return p;
    };
    let done = 0;
    for (const [n, c] of older.entries()) {
      if (!docs.live()) break;
      for (let k = n; k < Math.min(older.length, n + PARALLEL); k++) void fetchAt(k);
      const text3 = await fetchAt(n);
      if (text3 === null) break;
      const found2 = docs.diagrams(text3);
      const at = matchDiagram(target2, index, all3, found2);
      const pick = at === null ? void 0 : found2[at];
      if (pick === void 0 || at === null) {
        seen.push({ src: null, hash: c.hash });
        break;
      }
      seen.push({ src: pick.src, hash: c.hash });
      target2 = pick;
      index = at;
      all3 = found2;
    }
    return { versions: versionsOf(seen), commits: byHash };
  }
  async function baseSource(host2, docs) {
    const base = docs.base();
    if (!base) return null;
    try {
      const found2 = docs.diagrams(await docs.textAt(base.ref));
      const at = matchDiagram(host2.source, host2.index, docs.all, found2);
      return { src: at === null ? null : found2[at]?.src ?? null, hash: base.ref, name: base.name, commit: null };
    } catch {
      return { src: null, hash: base.ref, name: base.name, commit: null };
    }
  }
  var KINDS = [
    ["add-node", "add", (n) => "+" + plural3(n, "box")],
    ["add-edge", "add", (n) => "+" + plural3(n, "arrow")],
    ["add-row", "add", (n, row) => "+" + plural3(n, row)],
    ["del-node", "del", (n) => "−" + plural3(n, "box")],
    ["del-edge", "del", (n) => "−" + plural3(n, "arrow")],
    ["del-row", "del", (n, row) => "−" + plural3(n, row)],
    ["chg", "chg", (n) => n + " renamed"],
    ["chg-edge", "chg", (n) => n + " relabelled"],
    ["chg-row", "chg", (n, row) => plural3(n, row) + " changed"]
  ];
  var ROW_KIND = { add: "add-row", del: "del-row", old: "chg-row", new: "chg-row" };
  function diagramHistory(host2, docs) {
    const button = h("button", { type: "button", class: "icon-btn ghost sm mm-hist-btn", "aria-label": "History of this diagram", "aria-pressed": "false", title: "History of this diagram", html: svg("clock", 15) });
    const strip4 = h("div", { class: "mm-hist", hidden: true });
    let open2 = false;
    let loaded = false;
    let points = [];
    let firstVersion = 0;
    let cur = -1;
    let busy = Promise.resolve();
    let showTicket = 0;
    let compareTicket = 0;
    let settle2 = 0;
    let held = false;
    let drawnKnobs = "";
    let ctrl = null;
    let comparing = false;
    let before = 0;
    let after = 0;
    let mode = "changes";
    let hover2 = null;
    let pinned = null;
    let union = null;
    let tagged = [];
    const play = h("button", { type: "button", class: "btn sm", "aria-pressed": "false", text: "Play" });
    const lab = h("label", { class: "mm-hist-lab", text: "Commit" });
    const range = h("input", { type: "range", class: "mm-hist-range", min: "0", max: "0", step: "1", value: "0", "aria-label": "Commit" });
    const ticks = h("div", { class: "mm-ticks", "aria-hidden": "true" });
    const single = h("div", { class: "mm-slide" }, [h("div", { class: "mm-dual-track" }, [h("span", { class: "mm-dual-fill" })]), ticks, range]);
    const lo = h("input", { type: "range", class: "mm-dual-lo", min: "0", max: "0", step: "1", value: "0", "aria-label": "Before" });
    const hi = h("input", { type: "range", class: "mm-dual-hi", min: "0", max: "0", step: "1", value: "0", "aria-label": "After" });
    const dualTicks = h("div", { class: "mm-ticks", "aria-hidden": "true" });
    const dual = h("div", { class: "mm-dual", hidden: true }, [h("div", { class: "mm-dual-track" }, [h("span", { class: "mm-dual-fill" })]), dualTicks, lo, hi]);
    const compare = h("button", { type: "button", class: "btn sm mm-hist-cmp", "aria-pressed": "false", text: "Compare", title: "Compare two versions: Before and After" });
    const commitEl = h("span", { class: "caption mm-hist-commit" });
    const deltaEl = h("span", { class: "mm-hist-delta" });
    const meta = h("div", { class: "mm-hist-meta", "aria-live": "polite" }, [commitEl, deltaEl]);
    const segAfter = h("button", { type: "button", class: "btn sm", "aria-pressed": "false" });
    const segBefore = h("button", { type: "button", class: "btn sm", "aria-pressed": "false" });
    const segChanges = h("button", { type: "button", class: "btn sm", "aria-pressed": "true", text: "Changes" });
    const seg = h("div", { class: "mm-seg", role: "group", "aria-label": "Show" }, [segAfter, segBefore, segChanges]);
    const cap = h("span", { class: "caption mm-cmp-cap", "aria-live": "polite" });
    const legend = h("div", { class: "mm-legend", role: "group", "aria-label": "Changes. Hover or select one kind to highlight it" });
    const cmpRow = h("div", { class: "mm-cmp", hidden: true }, [seg, cap, legend]);
    const row = h("div", { class: "mm-hist-row" }, [play, lab, single, dual, compare]);
    const versions = () => points.slice(firstVersion);
    const fillTicks = (el2, offset) => {
      const n = points.length - offset;
      el2.replaceChildren(...points.slice(offset).map((p, k) => {
        const tip = [pointName(k + offset), day(p.commit), p.commit?.message ?? ""].filter(Boolean).join(" · ");
        const dot = h("span", { class: "mm-tick", title: tip });
        dot.dataset["k"] = String(k);
        dot.style.setProperty("--at", String(n > 1 ? k / (n - 1) : 0));
        return dot;
      }));
    };
    const paintTicks = (el2, state2) => {
      for (const [k, dot] of [...el2.children].entries()) dot.className = "mm-tick" + (state2(k) ? " " + state2(k) : "");
    };
    const paintSingle = (i) => {
      const n = Math.max(1, versions().length - 1);
      single.style.setProperty("--lo", "0");
      single.style.setProperty("--hi", String(i / n));
      paintTicks(ticks, (k) => k === i ? "on" : k < i ? "in" : "");
    };
    const canvasSvg = () => host2.canvas.querySelector(":scope > svg");
    const allSvgs = () => [canvasSvg(), ...host2.mirrors()].filter((x) => !!x);
    const flash4 = (els2, delay) => {
      if (!els2.length) return;
      window.setTimeout(() => {
        for (const el2 of els2) el2.classList.add("mm-new");
        window.setTimeout(() => {
          for (const el2 of els2) el2.classList.remove("mm-new");
        }, FLASH_MS2);
      }, delay);
    };
    const graphs = async (a, b) => {
      const [x, y] = await Promise.all([a === null ? Promise.resolve({ nodes: [], edges: [] }) : host2.graphOf(a), host2.graphOf(b)]);
      return x && y ? [x, y] : null;
    };
    const caption = async (i) => {
      const list2 = versions();
      const v = list2[i];
      if (!v) return;
      commitEl.replaceChildren(h("b", { text: short(v.hash) }), " · " + [day(v.commit), v.commit?.message || "(no message)"].filter(Boolean).join(" · ") + "  (" + (i + 1) + " of " + list2.length + ")");
      range.setAttribute("aria-valuetext", short(v.hash) + (v.commit ? ", " + day(v.commit) + ": " + v.commit.message : ""));
      const prev = list2[i - 1];
      const g = await graphs(prev ? prev.src : null, v.src ?? "");
      if (cur !== i || comparing) return;
      deltaEl.replaceChildren();
      if (!prev) {
        deltaEl.textContent = g ? "First version: " + plural3(g[1].nodes.filter((n) => !n.group && !isPseudo(n.id)).length, "box") + ", " + plural3(g[1].edges.length, "arrow") : "First version";
        return;
      }
      deltaEl.append("This commit: ");
      if (!g) {
        deltaEl.append("the diagram changed");
        return;
      }
      const d = diffGraphs(g[0], g[1]);
      const parts = [];
      const push = (n, sign, w, cls) => {
        if (n) parts.push([cls, sign + plural3(n, w)]);
      };
      push(d.added.filter((n) => !n.group).length, "+", "box", "p-add");
      push(d.removed.filter((n) => !n.group).length, "−", "box", "p-del");
      push(d.addedEdges.length, "+", "arrow", "p-add");
      push(d.removedEdges.length, "−", "arrow", "p-del");
      if (d.renamed.length) parts.push(["p-chg", d.renamed.length + " renamed"]);
      if (d.relabelled.length) parts.push(["p-chg", d.relabelled.length + " relabelled"]);
      push(d.rows.add, "+", d.rowNoun, "p-add");
      push(d.rows.del, "−", d.rowNoun, "p-del");
      if (d.rows.chg) parts.push(["p-chg", plural3(d.rows.chg, d.rowNoun) + " changed"]);
      if (!parts.length) parts.push(["", "No change to the diagram"]);
      parts.forEach(([cls, text3], k) => {
        if (k) deltaEl.append(", ");
        deltaEl.append(h("span", { class: cls, text: text3 }));
      });
      const added = d.added.flatMap((n) => host2.nodeEls(n.id));
      flash4(added, 0);
      flash4(d.addedEdges.flatMap((e) => host2.edgeEls(e)), EDGE_DELAY);
    };
    const show = (i, instant = false) => {
      const list2 = versions();
      const target2 = Math.max(0, Math.min(list2.length - 1, i));
      range.value = String(target2);
      paintSingle(target2);
      const ticket = ++showTicket;
      busy = busy.then(async () => {
        const v = list2[target2];
        if (ticket !== showTicket || !v || !open2 || comparing) return;
        const drawn = canvasSvg();
        if (target2 !== cur || !drawn) {
          const snap2 = instant ? null : snapshot(host2.canvas);
          await host2.draw(v.src ?? "");
          morph(host2.canvas, snap2);
        }
        cur = target2;
        await caption(target2);
        host2.mirror();
      }).catch(() => {
      });
    };
    const stop = () => {
      ctrl?.abort();
      ctrl = null;
      play.textContent = "Play";
      play.setAttribute("aria-pressed", "false");
    };
    const pause = (ms, signal) => new Promise((r) => {
      const t = window.setTimeout(r, ms);
      signal.addEventListener("abort", () => {
        window.clearTimeout(t);
        r();
      });
    });
    const runPlay = async () => {
      ctrl = new AbortController();
      const sig = ctrl.signal;
      play.textContent = "Stop";
      play.setAttribute("aria-pressed", "true");
      if (comparing) {
        const from = before;
        for (let k = from + 1; k < points.length && !sig.aborted; k++) {
          setKnobs(from, k);
          await pause(PLAY_MS, sig);
        }
      } else {
        const list2 = versions();
        let i = cur + 1;
        if (cur >= list2.length - 1) {
          show(0);
          await pause(RESTART_MS, sig);
          i = 1;
        }
        for (; i < list2.length && !sig.aborted; i++) {
          show(i);
          await pause(PLAY_MS, sig);
        }
      }
      if (!sig.aborted) stop();
    };
    play.addEventListener("click", () => {
      if (ctrl) stop();
      else void runPlay();
    });
    range.addEventListener("input", () => {
      if (ctrl) stop();
      const i = Number(range.value);
      paintSingle(i);
      window.clearTimeout(settle2);
      if (!held) settle2 = window.setTimeout(() => {
        if (i !== cur) show(i);
      }, SETTLE_MS);
    });
    const pointName = (k) => {
      const p = points[k];
      if (!p) return "";
      if (k === points.length - 1 && !docs.shown) return docs.branch;
      return k < firstVersion ? p.name : short(p.hash);
    };
    const applyFocus = () => {
      const k = mode === "changes" ? hover2 ?? pinned : null;
      for (const s of allSvgs()) for (const el2 of s.querySelectorAll("[data-mmk]")) el2.classList.toggle("mm-dim", !!k && !(el2.dataset.mmk ?? "").split(" ").includes(k));
      for (const b of legend.querySelectorAll(".mm-leg")) b.setAttribute("aria-pressed", String(pinned === b.dataset.k));
    };
    const pulse2 = () => {
      const s = canvasSvg();
      if (!s || reduced4() || typeof s.animate !== "function") return;
      const opts = (delay, duration = 650) => ({ duration, delay, easing: "cubic-bezier(.3,.7,.4,1)", fill: "backwards" });
      [...s.querySelectorAll("g.node.df-add")].forEach((g, i) => g.animate([
        { transform: withTranslate(g, "scale(.8)"), opacity: 0 },
        { transform: withTranslate(g, "scale(1.06)"), opacity: 1, offset: 0.6 },
        { transform: withTranslate(g, "scale(1)"), opacity: 1 }
      ], opts(i * 140)));
      [...s.querySelectorAll(".edgePaths > path.df-add")].forEach((p, i) => {
        p.setAttribute("pathLength", "1");
        const a = p.animate([{ strokeDasharray: "0 1" }, { strokeDasharray: "1 0" }], opts(320 + i * 120, 700));
        a.finished.then(() => p.removeAttribute("pathLength"), () => p.removeAttribute("pathLength"));
      });
      [...s.querySelectorAll(".edgeLabels > .df-add")].forEach((l, i) => l.animate([{ opacity: 0 }, { opacity: 1 }], opts(560 + i * 120, 400)));
      for (const g of s.querySelectorAll("g.node.df-chg")) g.animate([{ transform: withTranslate(g, "scale(1)") }, { transform: withTranslate(g, "scale(1.05)") }, { transform: withTranslate(g, "scale(1)") }], { duration: 600, delay: 200, easing: "ease-in-out" });
    };
    const markers = () => {
      for (const s of allSvgs()) markersIn(s);
    };
    const markersIn = (s) => {
      for (const p of s.querySelectorAll(".edgePaths > path")) {
        const base = p.dataset.mmEnd ?? p.getAttribute("marker-end");
        if (base === null) continue;
        p.dataset.mmEnd = base;
        const tone = mode === "changes" ? ["add", "del", "chg"].find((t) => p.classList.contains("df-" + t)) ?? "" : "";
        const id = /url\(#([^)]+)\)/.exec(base)?.[1];
        if (!tone || !id) {
          p.setAttribute("marker-end", base);
          continue;
        }
        const nid = id + "-" + tone;
        if (!s.querySelector("#" + CSS.escape(nid))) {
          const src = s.querySelector("#" + CSS.escape(id));
          const c = src?.cloneNode(true);
          if (c instanceof Element) {
            c.id = nid;
            for (const x of c.querySelectorAll("path, polygon")) x.setAttribute("style", "fill:var(--" + tone + ");stroke:var(--" + tone + ");stroke-dasharray:none");
            src?.after(c);
          }
        }
        p.setAttribute("marker-end", "url(#" + nid + ")");
      }
    };
    const setMode2 = (m, animate) => {
      mode = m;
      for (const s of allSvgs()) s.dataset.mode = m;
      segAfter.setAttribute("aria-pressed", String(m === "after"));
      segBefore.setAttribute("aria-pressed", String(m === "before"));
      segChanges.setAttribute("aria-pressed", String(m === "changes"));
      const count = (keep) => {
        if (!union) return "";
        const boxes = union.nodes.filter((n) => !n.group && !isPseudo(n.id) && keep(n.mark)).length;
        const arrows = union.edges.filter((e) => keep(e.mark)).length;
        return " · " + plural3(boxes, "box") + " · " + plural3(arrows, "arrow");
      };
      cap.textContent = m === "after" ? pointName(after) + count((k) => k !== "del") : m === "before" ? pointName(before) + count((k) => k !== "add") : pointName(after) + " compared with " + pointName(before);
      legend.classList.toggle("off", m !== "changes");
      markers();
      applyFocus();
      if (animate && m === "changes") pulse2();
    };
    const tagRows = (n, els2, rk, later) => {
      const rows2 = drawnRows(n, rk);
      const node = els2.find((e) => e.matches("g.node"));
      if (!node || !(node instanceof SVGGElement) || !rows2.some((r) => r.mark)) return;
      const bands = rowBands(node, rk);
      if (bands.length !== rows2.length) return;
      const kinds = /* @__PURE__ */ new Set();
      rows2.forEach((r, i) => {
        const band = bands[i];
        if (!r.mark || !band) return;
        const k = ROW_KIND[r.mark];
        kinds.add(k);
        const back = rowBack(node, band);
        const mark = r.mark;
        if (back) later.push(() => markRow(node, back, mark, k));
        for (const el2 of back ? [back, ...band] : band) {
          el2.classList.add("df-row", "df-r-" + r.mark);
          if (el2 instanceof SVGElement) el2.dataset.mmk = k;
          tagged.push({ el: el2, kind: k });
        }
      });
      node.dataset.mmk = [node.dataset.mmk ?? "none", ...kinds].join(" ");
    };
    const tag = (u) => {
      tagged = [];
      const rk = u.rowNoun === "member" ? "class" : u.rowNoun === "column" ? "er" : null;
      const later = [];
      const marks = [];
      const add = (els2, kind, mark) => {
        for (const el2 of els2) {
          if (mark) el2.classList.add("df-" + mark);
          if (el2 instanceof SVGElement) el2.dataset.mmk = kind ?? "none";
          tagged.push({ el: el2, kind });
        }
      };
      for (const n of u.nodes) {
        if (n.group) continue;
        const els2 = host2.nodeEls(n.id);
        const kind = n.mark === "chg" ? "chg" : n.mark ? n.mark + "-node" : null;
        add(els2, kind, n.mark);
        if (n.mark === "chg") for (const g of els2) splitNames(g);
        const mark = n.mark;
        if (mark && kind) {
          for (const g of els2) if (g.matches("g.node")) marks.push(() => markNode(g, mark, kind));
        }
        if (rk) tagRows(n, els2, rk, later);
      }
      for (const e of u.edges) {
        const els2 = host2.edgeEls(e);
        const kind = e.mark ? e.mark + "-edge" : null;
        add(els2, kind, e.mark);
        if (e.mark === "chg") for (const g of els2) splitNames(g);
        const mark = e.mark;
        if (mark && kind) {
          for (const g of els2) if (g.matches("g.edgeLabel")) marks.push(() => markEdgeLabel(g, mark, kind));
        }
      }
      const drawn = canvasSvg();
      if (drawn) {
        fitMarkedLabels(drawn);
        for (const f of [...marks, ...later]) f();
        fitMarks(drawn);
      }
      fillLegend(u);
    };
    const fillLegend = (u) => {
      const counts = markCounts(u);
      legend.replaceChildren();
      let first = true;
      for (const [k, c, fmt] of KINDS) {
        const n = counts[k];
        if (!n) continue;
        if (!first) legend.append(h("span", { class: "sep", "aria-hidden": "true", text: "·" }));
        first = false;
        const b = h("button", { type: "button", class: "mm-leg", "data-k": k, "data-c": c, "aria-pressed": "false" }, [h("span", { class: "mm-badge", "aria-hidden": "true" }), fmt(n, u.rowNoun ?? "column")]);
        b.addEventListener("pointerenter", () => {
          hover2 = k;
          applyFocus();
        });
        b.addEventListener("pointerleave", () => {
          hover2 = null;
          applyFocus();
        });
        b.addEventListener("focus", () => {
          hover2 = k;
          applyFocus();
        });
        b.addEventListener("blur", () => {
          hover2 = null;
          applyFocus();
        });
        b.addEventListener("click", () => {
          pinned = pinned === k ? null : k;
          if (mode !== "changes") toMode("changes");
          applyFocus();
        });
        legend.append(b);
      }
      if (first) legend.append(h("span", { class: "mm-leg-none", text: u.rowNoun ? "No boxes, arrows or " + u.rowNoun + "s changed" : "No boxes or arrows changed" }));
    };
    const drawCompare = () => {
      window.clearTimeout(settle2);
      drawnKnobs = before + ":" + after;
      const ticket = ++compareTicket;
      busy = busy.then(async () => {
        if (ticket !== compareTicket || !open2 || !comparing) return;
        const a = points[before];
        const b = points[after];
        if (!b) return;
        segAfter.textContent = pointName(after);
        segBefore.textContent = pointName(before);
        const snap2 = snapshot(host2.canvas);
        const beforeAbsent = mode === "before" && !a?.src;
        if (rowsKind(b.src ?? "") && mode !== "changes" && !beforeAbsent) {
          const g = await graphs(a?.src ?? null, b.src ?? "");
          union = g ? unionOf(g[0], g[1]) : null;
          await host2.draw((mode === "before" ? a?.src : b.src) ?? "");
          morph(host2.canvas, snap2);
          segChanges.disabled = !union;
          if (union) fillLegend(union);
          setMode2(mode, false);
          host2.mirror();
          return;
        }
        union = await host2.drawUnion(a?.src ?? null, b.src ?? "");
        if (!union) {
          await host2.draw((beforeAbsent ? b.src : mode === "before" ? a?.src : b.src) ?? "");
          const drawn = host2.canvas.querySelector(":scope > svg");
          if (beforeAbsent && drawn) drawn.style.visibility = "hidden";
          morph(host2.canvas, snap2);
          segChanges.disabled = true;
          legend.replaceChildren(h("span", { class: "mm-leg-none", text: "Boxes and arrows can't be compared for this kind of diagram" }));
          if (mode === "changes") mode = "after";
          setMode2(mode, false);
          host2.mirror();
          return;
        }
        segChanges.disabled = false;
        morph(host2.canvas, snap2);
        tag(union);
        setMode2(mode, true);
        host2.mirror();
        setMode2(mode, false);
      }).catch(() => {
      });
    };
    const paintKnobs = () => {
      lo.value = String(before);
      hi.value = String(after);
      const n = Math.max(1, points.length - 1);
      dual.style.setProperty("--lo", String(before / n));
      dual.style.setProperty("--hi", String(after / n));
      const apart = after - before;
      commitEl.replaceChildren("Before: ", h("b", { text: pointName(before) }), "   After: ", h("b", { text: pointName(after) }), " · " + apart + (apart === 1 ? " commit" : " commits") + " apart");
      paintTicks(dualTicks, (k) => k === before || k === after ? "on" : k > before && k < after ? "in" : "");
      deltaEl.textContent = points[after]?.commit ? points[after]?.commit?.message ?? "" : "";
    };
    const setKnobs = (a, b, now = true) => {
      before = Math.max(0, Math.min(points.length - 2, a));
      after = Math.max(before + 1, Math.min(points.length - 1, b));
      paintKnobs();
      if (now) drawCompare();
      else {
        window.clearTimeout(settle2);
        if (!held) settle2 = window.setTimeout(drawCompare, SETTLE_MS);
      }
    };
    lo.addEventListener("input", () => {
      if (ctrl) stop();
      setKnobs(Number(lo.value), after, false);
    });
    hi.addEventListener("input", () => {
      if (ctrl) stop();
      setKnobs(before, Number(hi.value), false);
    });
    const release = () => {
      held = false;
      window.clearTimeout(settle2);
      if (!comparing) {
        if (Number(range.value) !== cur) show(Number(range.value));
      } else if (drawnKnobs !== before + ":" + after) drawCompare();
    };
    for (const knob of [lo, hi, range]) {
      knob.addEventListener("pointerdown", () => {
        held = true;
        window.addEventListener("pointerup", release, { once: true });
        window.addEventListener("pointercancel", release, { once: true });
      });
      knob.addEventListener("change", release);
    }
    dualTicks.addEventListener("click", (e) => {
      const k = Number(e.target.closest(".mm-tick")?.dataset["k"] ?? NaN);
      if (Number.isNaN(k) || k === before || k === after) return;
      if (ctrl) stop();
      if (Math.abs(k - before) < Math.abs(k - after) || k < before) setKnobs(k, after);
      else setKnobs(before, k);
    });
    const toMode = (m) => {
      if (union && !rowsKind(points[after]?.src ?? "")) setMode2(m, true);
      else if (m !== mode) {
        mode = m;
        drawCompare();
      }
    };
    segAfter.addEventListener("click", () => toMode("after"));
    segBefore.addEventListener("click", () => toMode("before"));
    segChanges.addEventListener("click", () => toMode("changes"));
    const setComparing = (on) => {
      if (ctrl) stop();
      comparing = on;
      host2.holdLoop(on);
      compare.setAttribute("aria-pressed", String(on));
      single.hidden = on;
      lab.textContent = on ? "Before · After" : "Commit";
      dual.hidden = !on;
      cmpRow.hidden = !on;
      union = null;
      tagged = [];
      pinned = null;
      if (on) {
        mode = "changes";
        const b = points.length - 1;
        const a = firstVersion > 0 ? 0 : Math.max(0, b - 1);
        lo.max = hi.max = String(points.length - 1);
        setKnobs(a, b);
        return;
      }
      cur = -1;
      show(versions().length - 1);
    };
    compare.addEventListener("click", () => setComparing(!comparing));
    const load = async () => {
      const reading = h("div", { class: "mm-hist-delta", text: "Reading this diagram's history…" });
      strip4.replaceChildren(reading);
      let got;
      let base;
      try {
        [got, base] = await Promise.all([
          walk(host2, docs, (n2, of) => {
            reading.textContent = "Reading this diagram's history… " + n2 + " of " + of + " commits";
          }),
          baseSource(host2, docs)
        ]);
      } catch (e) {
        strip4.replaceChildren(h("div", { class: "mm-hist-delta", text: e instanceof Error && e.message ? e.message : "History isn't available for this diagram." }));
        return;
      }
      loaded = true;
      const list2 = got.versions.map((v) => ({ src: v.src, hash: v.hash, name: short(v.hash), commit: got.commits.get(v.hash) ?? null }));
      points = base ? [base, ...list2] : list2;
      firstVersion = base ? 1 : 0;
      if (!open2 || !docs.live()) return;
      const n = list2.length;
      range.max = String(Math.max(0, n - 1));
      range.disabled = n < 2;
      fillTicks(ticks, firstVersion);
      fillTicks(dualTicks, 0);
      compare.disabled = points.length < 2;
      play.disabled = n < 2;
      strip4.replaceChildren(row, meta, cmpRow);
      cur = n - 1;
      show(n - 1, true);
    };
    button.addEventListener("click", () => {
      open2 = !open2;
      button.setAttribute("aria-pressed", String(open2));
      strip4.hidden = !open2;
      if (open2) {
        if (!loaded) void load();
        else {
          strip4.replaceChildren(row, meta, cmpRow);
          setComparing(false);
        }
        return;
      }
      stop();
      const wasComparing = comparing;
      comparing = false;
      host2.holdLoop(false);
      compare.setAttribute("aria-pressed", "false");
      if (loaded && (wasComparing || cur !== versions().length - 1)) {
        busy = busy.then(async () => {
          const snap2 = snapshot(host2.canvas);
          await host2.draw(host2.source.src);
          morph(host2.canvas, snap2);
          cur = versions().length - 1;
        }).catch(() => {
        });
      }
    });
    return { button, strip: strip4, open: () => open2 };
  }
  function splitNames(g) {
    const br = g.querySelector(".label br, .nodeLabel br, text tspan + tspan");
    const holder = br?.parentElement;
    if (!br || !holder || holder.querySelector(".df-old")) return;
    const old = h("span", { class: "df-old" });
    const now = h("span", { class: "df-new" });
    let seen = false;
    for (const n of [...holder.childNodes]) {
      if (n === br) {
        seen = true;
        n.remove();
        continue;
      }
      (seen ? now : old).append(n);
    }
    holder.append(old, now);
  }
  function rowBands(node, rk) {
    if (rk === "class") return [...node.querySelectorAll(":scope > .members-group > g.label, :scope > .methods-group > g.label")].map((g) => [g]);
    const rows2 = /* @__PURE__ */ new Map();
    for (const g of node.querySelectorAll(":scope > g.label:not(.name)")) {
      const y = /translate\(\s*[-\d.e]+[\s,]+([-\d.e]+)/.exec(g.getAttribute("transform") ?? "")?.[1];
      const k = y === void 0 ? "?" : String(Math.round(Number(y)));
      const list2 = rows2.get(k) ?? [];
      list2.push(g);
      rows2.set(k, list2);
    }
    return [...rows2.values()];
  }
  function localBox(el2, inv) {
    const r = el2.getBoundingClientRect();
    const a = new DOMPoint(r.left, r.top).matrixTransform(inv);
    const b = new DOMPoint(r.right, r.bottom).matrixTransform(inv);
    return { top: Math.min(a.y, b.y), bottom: Math.max(a.y, b.y), left: Math.min(a.x, b.x), right: Math.max(a.x, b.x) };
  }
  function rowBack(node, band) {
    const inv = node.getScreenCTM()?.inverse();
    const outer = node.querySelector(":scope > .outer-path, :scope > .label-container");
    if (!inv || !outer || !band.length) return null;
    const o = localBox(outer, inv);
    const boxes = band.map((el2) => localBox(el2, inv)).filter((b) => b.bottom > b.top);
    if (!boxes.length) return null;
    const top = Math.min(...boxes.map((b) => b.top));
    const bottom = Math.max(...boxes.map((b) => b.bottom));
    const pad2 = Math.max(2, Math.min(8, (bottom - top) * 0.25));
    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    rect.setAttribute("x", String(o.left + 1));
    rect.setAttribute("width", String(Math.max(0, o.right - o.left - 2)));
    rect.setAttribute("y", String(Math.max(o.top + 1, top - pad2)));
    rect.setAttribute("height", String(Math.min(o.bottom - 1, bottom + pad2) - Math.max(o.top + 1, top - pad2)));
    rect.setAttribute("class", "df-row-back");
    const first = node.querySelector(":scope > g.label, :scope > .label-group, :scope > .members-group");
    node.insertBefore(rect, first);
    return rect;
  }

  // src/js/level-model.ts
  function outermost(id, parentOf3, collapsed) {
    let rep = id;
    const seen = /* @__PURE__ */ new Set();
    let at = id;
    while (at !== null && !seen.has(at)) {
      seen.add(at);
      if (collapsed.has(at)) rep = at;
      at = parentOf3.get(at) ?? null;
    }
    return rep;
  }
  var UNIT = {
    container: ["container", "containers"],
    component: ["component", "components"],
    system: ["system", "systems"],
    person: ["system", "systems"],
    node: ["node", "nodes"]
  };
  var LEVEL = { container: "Containers", component: "Components", system: "Systems", person: "Systems", node: "Deployment" };
  function majority(tones) {
    const n = /* @__PURE__ */ new Map();
    for (const t of tones) n.set(t, (n.get(t) ?? 0) + 1);
    let best = null;
    for (const [t, c] of n) if (best === null || c > (n.get(best) ?? 0)) best = t;
    return best;
  }
  var parents = (model) => new Map(model.elements.map((e) => [e.id, e.parent]));
  function boundaryDepth(model) {
    const byId = new Map(model.elements.map((e) => [e.id, e]));
    const depth = /* @__PURE__ */ new Map();
    for (const e of model.elements) {
      if (!e.boundary) continue;
      let d = 0;
      let at = e.parent;
      const seen = /* @__PURE__ */ new Set();
      while (at && !seen.has(at)) {
        seen.add(at);
        if (byId.get(at)?.boundary) d++;
        at = byId.get(at)?.parent ?? null;
      }
      depth.set(e.id, d);
    }
    return depth;
  }
  var kindTone = (e) => {
    if (!e.boundary) return e.tone;
    const k = e.kind.toLowerCase();
    return k.includes("component") ? "component" : k.includes("container") ? "container" : k.includes("system") || k.includes("enterprise") ? "system" : "node";
  };
  var depthShut = (depth, d) => new Set([...depth].filter(([, x]) => x >= d).map(([id]) => id));
  function c4Levels(model) {
    const depth = boundaryDepth(model);
    const deepest = depth.size ? Math.max(...depth.values()) + 1 : 0;
    const byId = new Map(model.elements.map((e) => [e.id, e]));
    const holderDepth = (e) => {
      let at = e.parent;
      const seen = /* @__PURE__ */ new Set();
      while (at && !seen.has(at)) {
        seen.add(at);
        const d = depth.get(at);
        if (d !== void 0) return d;
        at = byId.get(at)?.parent ?? null;
      }
      return -1;
    };
    const steps = [];
    let last = "";
    for (let d = deepest; d >= 0; d--) {
      const m = collapseC4(model, depthShut(depth, d));
      const sig = m.elements.filter((e) => !e.boundary).length + "|" + m.rels.length;
      if (sig !== last) steps.unshift(d);
      last = sig;
    }
    const names2 = [];
    for (const d of steps) {
      let name;
      if (d === steps[0]) {
        const tops = model.elements.filter((e) => depth.get(e.id) === 0).map((e) => kindTone(e));
        name = d === 0 ? tops.includes("component") ? "Components" : tops.includes("container") ? "Containers" : "Context" : "Context";
      } else {
        const shown2 = model.elements.filter((e) => holderDepth(e) === d - 1).map((e) => kindTone(e));
        name = LEVEL[majority(shown2) ?? "container"] ?? "Detail";
      }
      if (names2.includes(name)) {
        const opened2 = model.elements.filter((e) => depth.get(e.id) === d - 1).map((e) => e.label);
        name = opened2.length ? "Inside " + opened2[0] + (opened2.length > 1 ? " +" + (opened2.length - 1) : "") : "Depth " + d;
      }
      let n = 2;
      const base = name;
      while (names2.includes(name)) name = base + " " + n++;
      names2.push(name);
    }
    return { depth, steps, max: steps.length - 1, names: names2, boxes: model.elements.filter((e) => !e.boundary).length };
  }
  function shutAt(levels, k) {
    return depthShut(levels.depth, levels.steps[Math.max(0, Math.min(levels.max, k))] ?? 0);
  }
  function levelOf(levels, shut) {
    for (let k = 0; k <= levels.max; k++) {
      const want = shutAt(levels, k);
      if (want.size === shut.size && [...want].every((id) => shut.has(id))) return k;
    }
    return null;
  }
  function openTo(levels, shut) {
    let k = 0;
    while (k < levels.max && [...levels.depth].every(([id, d]) => d >= (levels.steps[k + 1] ?? 0) || !shut.has(id))) k++;
    return k;
  }
  function unitOf(model, id) {
    const inside2 = model.elements.filter((e) => e.parent === id);
    const tones = inside2.map(kindTone);
    const one = majority(tones);
    const mixed = new Set(tones.map((t) => t === "person" ? "system" : t)).size > 1;
    const unit = mixed ? ["part", "parts"] : UNIT[one ?? "container"] ?? ["element", "elements"];
    return inside2.length + " " + (inside2.length === 1 ? unit[0] : unit[1]);
  }
  function mergedLabel(labels) {
    if (labels.length <= 1) return labels[0]?.trim() ?? "";
    return labels.length + " calls";
  }
  function keyed(model) {
    return { ...model, elements: model.elements.map((e, i) => ({ ...e, key: e.key ?? "n" + i })) };
  }
  function collapseC4(model, collapsed) {
    const parentOf3 = parents(model);
    const byId = new Map(model.elements.map((e) => [e.id, e]));
    const shut = new Set([...collapsed].filter((id) => byId.get(id)?.boundary));
    const rep = (id) => outermost(id, parentOf3, shut);
    const elements = model.elements.filter((e) => rep(e.id) === e.id).map((e) => {
      if (!e.boundary) return e;
      const unit = unitOf(model, e.id);
      return shut.has(e.id) ? { ...e, boundary: false, shape: "box", kind: "", tech: "", external: false, tone: "container", descr: unit } : { ...e, kind: "", tech: "", external: false, plain: e.label, label: (e.label + " · " + unit).toUpperCase() };
    });
    const merged = /* @__PURE__ */ new Map();
    for (const [i, r] of model.rels.entries()) {
      const from = rep(r.from);
      const to = rep(r.to);
      if (from === to && (from !== r.from || to !== r.to)) continue;
      const k = from === r.from && to === r.to ? "rel" + i : from + "\0" + to;
      const list2 = merged.get(k) ?? [];
      list2.push(r);
      merged.set(k, list2);
    }
    const name = (id) => byId.get(id)?.label ?? id;
    const rels = [...merged.values()].map((list2) => {
      const first = list2[0];
      const from = rep(first.from);
      const to = rep(first.to);
      const calls = list2.map((r) => name(r.from) + " → " + name(r.to) + (r.label ? ": " + r.label : ""));
      if (list2.length === 1) return { ...first, from, to, calls };
      return { from, to, label: mergedLabel(list2.map((r) => r.label)), tech: "", both: list2.some((r) => r.both), calls };
    });
    return { ...model, elements, rels };
  }

  // src/js/level-motion.ts
  var NODE_ID2 = /-flowchart-(.+)-\d+$/;
  var TRANSLATE4 = /^\s*translate\(\s*(-?[\d.]+(?:e-?\d+)?)(?:[\s,]+(-?[\d.]+(?:e-?\d+)?))?\s*\)\s*$/i;
  var GLIDE2 = "cubic-bezier(.65,0,.35,1)";
  var GROW = "cubic-bezier(.2,.8,.2,1)";
  var reduced5 = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var rectOf = (el2) => {
    const r = el2.getBoundingClientRect();
    return [r.left, r.top, r.width, r.height];
  };
  var centre2 = (r) => [r[0] + r[2] / 2, r[1] + r[3] / 2];
  function nodeKey(g) {
    return NODE_ID2.exec(g.id)?.[1] ?? null;
  }
  function nodes(svg2) {
    const out = /* @__PURE__ */ new Map();
    for (const g of svg2.querySelectorAll("g.node")) {
      const k = nodeKey(g);
      if (k && !out.has(k)) out.set(k, g);
    }
    return out;
  }
  function clusters(svg2) {
    const out = /* @__PURE__ */ new Map();
    const pre = svg2.id + "-";
    for (const g of svg2.querySelectorAll("g.cluster")) if (g.id.startsWith(pre)) out.set(g.id.slice(pre.length), g);
    return out;
  }
  function levelSnap(canvas) {
    const svg2 = canvas.querySelector(":scope > svg");
    if (!svg2 || reduced5()) return null;
    const r = svg2.getBoundingClientRect();
    const c = canvas.getBoundingClientRect();
    if (r.width < 1) return null;
    const ghost = svg2.cloneNode(true);
    if (!(ghost instanceof SVGSVGElement)) return null;
    const k = canvas.offsetWidth ? c.width / canvas.offsetWidth : 1;
    return {
      nodes: new Map([...nodes(svg2)].map(([key, g]) => [key, rectOf(g)])),
      clusters: new Map([...clusters(svg2)].map(([k2, g]) => [k2, rectOf(g)])),
      ghost,
      scale: svg2.getScreenCTM()?.a || 1,
      left: (r.left - c.left) / k,
      top: (r.top - c.top) / k,
      width: r.width / k,
      height: r.height / k
    };
  }
  function own3(g) {
    const t = g.getAttribute("transform") ?? "";
    if (!t) return [0, 0];
    const m = TRANSLATE4.exec(t);
    return m ? [Number(m[1] ?? 0), Number(m[2] ?? 0)] : null;
  }
  function toLocal(el2, r) {
    const m = el2.getScreenCTM()?.inverse();
    if (!m) return null;
    const a = new DOMPoint(r[0], r[1]).matrixTransform(m);
    const b = new DOMPoint(r[0] + r[2], r[1] + r[3]).matrixTransform(m);
    return [a.x, a.y, b.x - a.x, b.y - a.y];
  }
  function tweenRect(rect, from, ms) {
    if (!(rect instanceof SVGRectElement) || !from || !(rect.parentNode instanceof SVGGraphicsElement)) return;
    const local = toLocal(rect.parentNode, from);
    if (!local) return;
    const to = { x: rect.getAttribute("x") + "px", y: rect.getAttribute("y") + "px", width: rect.getAttribute("width") + "px", height: rect.getAttribute("height") + "px" };
    rect.animate([{ x: local[0] + "px", y: local[1] + "px", width: local[2] + "px", height: local[3] + "px" }, to], { duration: ms, easing: GLIDE2 });
  }
  var step = (n, each) => Math.min(each, 720 / Math.max(1, n));
  function levelMotion(canvas, snap2, change) {
    const svg2 = canvas.querySelector(":scope > svg");
    if (!snap2 || !svg2 || reduced5() || typeof svg2.animate !== "function") return;
    svg2.style.overflow = "visible";
    window.setTimeout(() => {
      svg2.style.overflow = "";
    }, 1300);
    const now = nodes(svg2);
    const groups = clusters(svg2);
    const scale = svg2.getScreenCTM()?.a || 1;
    const handled = /* @__PURE__ */ new Set();
    for (const g of change.opened) {
      const box2 = snap2.nodes.get(g);
      const frame = groups.get(g);
      if (!box2 || !frame) continue;
      handled.add(g);
      tweenRect(frame.querySelector(":scope > rect"), box2, 420);
      for (const lab of frame.querySelectorAll(".cluster-label")) lab.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, delay: 200, fill: "backwards" });
      const [bx, by] = centre2(box2);
      let i2 = 0;
      for (const [k, el2] of [...now, ...groups]) {
        if (!change.inside(g).has(k) || handled.has(k)) continue;
        handled.add(k);
        const t = own3(el2);
        const [cx, cy] = centre2(rectOf(el2));
        const dx = (bx - cx) / scale;
        const dy = (by - cy) / scale;
        const at = t ? "translate(" + t[0] + "px," + t[1] + "px) " : "";
        const off = t ? "translate(" + (t[0] + dx) + "px," + (t[1] + dy) + "px) scale(.3)" : "";
        el2.animate(off ? [{ transform: off, opacity: 0 }, { transform: at + "scale(1)", opacity: 1 }] : [{ opacity: 0 }, { opacity: 1 }], { duration: 440, delay: 90 + i2 * step(change.inside(g).size, 90), easing: GROW, fill: "backwards" });
        i2++;
      }
    }
    const ghostKeep = /* @__PURE__ */ new Set();
    for (const g of change.closed) {
      const region = snap2.clusters.get(g);
      const el2 = now.get(g);
      if (!region || !el2) continue;
      handled.add(g);
      tweenRect(el2.querySelector("rect.label-container, :scope > rect"), region, 420);
      for (const lab of el2.querySelectorAll(".label")) lab.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, delay: 220, fill: "backwards" });
      for (const k of change.inside(g)) ghostKeep.add(k);
    }
    for (const [k, el2] of now) {
      if (handled.has(k)) continue;
      const was = snap2.nodes.get(k);
      const t = own3(el2);
      if (!was || !t) {
        el2.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, delay: 200, fill: "backwards" });
        continue;
      }
      const [ox, oy] = centre2(was);
      const [cx, cy] = centre2(rectOf(el2));
      const dx = (ox - cx) / scale;
      const dy = (oy - cy) / scale;
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) continue;
      el2.animate([{ transform: "translate(" + (t[0] + dx) + "px," + (t[1] + dy) + "px)" }, { transform: "translate(" + t[0] + "px," + t[1] + "px)" }], { duration: 450, easing: GLIDE2 });
    }
    for (const [k, el2] of groups) if (!handled.has(k) && !snap2.clusters.has(k)) el2.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, delay: 200, fill: "backwards" });
    for (const t of svg2.querySelectorAll(".lv-collapse")) t.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, delay: 420, fill: "backwards" });
    const base = change.opened.length ? 560 : 380;
    const lines2 = [...svg2.querySelectorAll(".edgePaths > path, .edgeLabels > *")];
    lines2.forEach((el2, i2) => el2.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, delay: base + Math.floor(i2 / 2) * step(lines2.length / 2, 60), fill: "backwards" }));
    if (!ghostKeep.size) return;
    const ghost = snap2.ghost;
    const oldNodes = nodes(ghost);
    ghost.style.visibility = "hidden";
    const holder = canvas.ownerDocument.createElement("div");
    holder.className = "mm-ghost";
    holder.setAttribute("aria-hidden", "true");
    holder.style.cssText = "left:" + snap2.left + "px;top:" + snap2.top + "px;width:" + snap2.width + "px;height:" + snap2.height + "px";
    holder.append(ghost);
    canvas.append(holder);
    let last = 0;
    let i = 0;
    for (const g of change.closed) {
      const target2 = now.get(g);
      if (!target2) continue;
      const [tx, ty] = centre2(rectOf(target2));
      for (const k of change.inside(g)) {
        const el2 = oldNodes.get(k);
        const was = snap2.nodes.get(k);
        const t = el2 ? own3(el2) : null;
        if (!el2 || !was || !t) continue;
        el2.style.visibility = "visible";
        const [cx, cy] = centre2(was);
        const dx = (tx - cx) / snap2.scale;
        const dy = (ty - cy) / snap2.scale;
        const delay = i * step(ghostKeep.size, 45);
        el2.animate([{ transform: "translate(" + t[0] + "px," + t[1] + "px) scale(1)", opacity: 1 }, { transform: "translate(" + (t[0] + dx) + "px," + (t[1] + dy) + "px) scale(.3)", opacity: 0 }], { duration: 280, delay, easing: "ease-in", fill: "forwards" });
        last = Math.max(last, delay + 280);
        i++;
      }
    }
    window.setTimeout(() => holder.remove(), last + 40);
  }

  // src/js/diagrams.ts
  function plantUmlType(src) {
    const start2 = src.match(/@start([a-z]+)/i);
    const kind = (start2?.[1] ?? "uml").toLowerCase();
    if (kind !== "uml") return kind;
    const body = src.toLowerCase();
    const tests = [
      ["component", /^\s*(component|rectangle|node|cloud|package|frame|interface)\b/m],
      ["sequence", /^\s*(participant|boundary|control|collections)\b|^\s*(actor|entity|database|queue)\b[\s\S]*^\s*\S+\s*-+>+\s*\S+\s*:|\bactivate\b|^\s*autonumber\b/m],
      ["class", /^\s*(class|abstract|enum|interface)\s+\w/m],
      ["activity", /^\s*(start|stop|:\S.*;)\s*$/m],
      ["state", /^\s*state\s+\w|\[\*\]/m],
      ["usecase", /^\s*usecase\b|\(.+\)\s*$/m]
    ];
    for (const [name, re] of tests) if (re.test(body)) return name;
    return "uml";
  }
  var MOTION_MS = 1300;
  function mermaidFigure(src, kind, note2, c4, history) {
    const isPuml = kind === "plantuml";
    let c4View = "";
    let view = { src, union: null };
    let shut = /* @__PURE__ */ new Set();
    let levelsSet = false;
    let drawnModel = null;
    let painting = Promise.resolve();
    let holdTimer = 0;
    let unionKeys = null;
    let lvRow = null;
    let loopHeld = false;
    const c4Of = (text3) => {
      if (!c4) return null;
      try {
        return parseC4(text3, c4, c4View || void 0);
      } catch {
        return null;
      }
    };
    const c4Model = () => c4Of(view.src);
    const firstC4 = c4Model();
    const views = c4 === "likec4" && firstC4 ? likeC4ViewIds(src) : [];
    let typeLabel = firstC4 ? "c4 · " + firstC4.level.toLowerCase() : isPuml ? "plantuml · " + plantUmlType(src) : "mermaid · " + mermaidType(src);
    const typeText = h("span", { text: typeLabel });
    let engine = null;
    let enh = null;
    let renderId = "";
    let redraws = 0;
    const canvas = h("div", { class: "mm-canvas", text: "Rendering diagram…" });
    const bodyBox = h("div", { class: "mm-body dots" }, [canvas]);
    const srcBox = h("pre", { class: "mm-src", hidden: true }, [h("code", { text: src })]);
    const tDiagram = h("button", { type: "button", role: "tab", "aria-selected": "true", text: "Diagram" });
    const tSource = h("button", { type: "button", role: "tab", "aria-selected": "false", text: "Source" });
    const select2 = (which) => {
      const diagram = which === "diagram";
      tDiagram.setAttribute("aria-selected", String(diagram));
      tSource.setAttribute("aria-selected", String(!diagram));
      bodyBox.hidden = !diagram;
      srcBox.hidden = diagram;
      if (enh?.controls) enh.controls.hidden = !diagram;
      if (lvRow) lvRow.hidden = !diagram;
    };
    tDiagram.addEventListener("click", () => select2("diagram"));
    tSource.addEventListener("click", () => select2("source"));
    const copy = h("button", { type: "button", class: "icon-btn ghost sm", "aria-label": "Copy diagram source", html: svg("copy", 15) });
    copy.addEventListener("click", async () => {
      const ok = await copyText(src);
      toast(ok ? { title: "Diagram source copied" } : { title: "Copy blocked", note: "Open the Source tab and select the text." });
    });
    const zoom = h("button", { type: "button", class: "icon-btn ghost sm", "aria-label": "Zoom diagram", title: "Zoom (100%)", html: svg("zoomIn", 15), disabled: true });
    const full = h("button", { type: "button", class: "icon-btn ghost sm", "aria-label": "Open diagram full screen", title: "Full screen", html: svg("expand", 15), disabled: true });
    const openViewer = (mode, opener2) => {
      const s = canvas.querySelector(":scope > svg");
      const from = enh;
      if (!s) return;
      const copy2 = showViewer(s, typeLabel, mode, opener2, from ? (c) => from.clone(c) : void 0, viewerExtras(), el2, () => {
        if (past && !el2.contains(past.strip)) head2.after(past.strip);
      });
      if (lvRow) levelClone(copy2);
    };
    zoom.addEventListener("click", () => openViewer("actual", zoom));
    full.addEventListener("click", () => openViewer("fit", full));
    const viewPick = views.length > 1 ? h("select", { class: "mm-view", "aria-label": "C4 view" }, views.map((v) => h("option", { value: v, text: v }))) : null;
    if (viewPick) {
      viewPick.addEventListener("change", () => {
        c4View = viewPick.value;
        levelsSet = false;
        void paint2(view, { motion: "morph" });
      });
    }
    canvas.addEventListener("dblclick", () => {
      if (!full.disabled) openViewer("fit", full);
    });
    const head2 = h("div", { class: "mm-head" }, [
      h("span", { class: "mm-label" }, [iconEl("diagram", 14, ""), typeText]),
      h("div", { class: "mm-tools" }, [viewPick, h("div", { class: "tabs", role: "tablist", "aria-label": "Diagram view" }, [tDiagram, tSource]), zoom, full, copy])
    ]);
    const fixBar = h("div", { class: "mm-fix", role: "note", hidden: true });
    const past = history ? diagramHistory(historyHost(), history.docs) : null;
    if (past) head2.querySelector(".mm-tools")?.insertBefore(past.button, zoom);
    const el2 = h("figure", { class: "mm" }, [head2, past?.strip ?? null, fixBar, bodyBox, srcBox]);
    function showFixes(notes, fixedSrc, partial = false) {
      fixBar.textContent = "";
      const list2 = h("ul", null, notes.map((n) => h("li", { text: n })));
      const kids2 = [iconEl(partial ? "warn" : "check", 15), h("div", { class: "mm-fix-body" }, [h("b", { text: partial ? "Drawn with parts left out" : fixedSrc ? "Auto-fixed" : "Rendered with Mermaid" }), list2])];
      if (fixedSrc) {
        const copyFixed = h("button", { type: "button", class: "btn ghost sm", text: "Copy fixed source" });
        copyFixed.addEventListener("click", async () => {
          const ok = await copyText(fixedSrc);
          toast(ok ? { title: "Fixed source copied", note: "Paste it into the doc so it renders everywhere." } : { title: "Copy blocked" });
        });
        kids2.push(copyFixed);
      }
      fixBar.append(...kids2.filter((k) => !!k));
      fixBar.hidden = false;
    }
    function fail(e) {
      canvas.textContent = "";
      canvas.append(h("div", { class: "mm-error", role: "alert" }, [
        iconEl("alert", 16),
        h("div", null, [h("b", { text: "Couldn't render this diagram" }), h("div", { class: "msg", text: message(e) })])
      ]));
      bodyBox.classList.remove("dots");
      srcBox.hidden = false;
    }
    function shown2() {
      canvas.setAttribute("role", "img");
      canvas.setAttribute("aria-label", "Diagram: " + typeLabel);
      zoom.disabled = false;
      full.disabled = false;
    }
    function detach() {
      enh?.destroy();
      enh = null;
    }
    async function attach2(m, drawn, text3) {
      const next2 = await enhanceDrawn(m, drawn, text3);
      if (!next2) return;
      if (!drawn.isConnected) {
        next2.destroy();
        return;
      }
      enh = next2;
      canvas.setAttribute("role", "group");
      if (next2.controls) {
        next2.controls.hidden = bodyBox.hidden;
        bodyBox.after(next2.controls);
      }
    }
    async function render2(m, id) {
      engine = m;
      renderId = id;
      if (c4 === "likec4" && !firstC4) {
        fail(new Error("No elements were found in this LikeC4 model. It needs a model { } block with at least one element."));
        return;
      }
      await paint2(view, { motion: "none" });
    }
    function paint2(next2, opts) {
      const run3 = painting.then(() => paintNow(next2, opts));
      painting = run3.catch(() => null);
      return run3.catch(() => null);
    }
    async function paintNow(next2, opts) {
      const levels = opts.levels;
      const snap2 = opts.motion === "morph" ? snapshot(canvas) : null;
      const lsnap = levels ? levelSnap(canvas) : null;
      const vsnap = levels && viewerOwner() === el2 ? levelSnap(els.viewerInner) : null;
      if (levels) {
        window.clearTimeout(holdTimer);
        canvas.style.minHeight = canvas.getBoundingClientRect().height + "px";
        shut = levels.next;
      }
      if (next2.src !== view.src) levelsSet = false;
      view = next2;
      unionKeys = null;
      const id = renderId + "-p" + ++redraws;
      let union = null;
      if (firstC4) {
        const drawn = await paintC4(id, next2);
        if (drawn !== false) union = drawn;
        else if (c4 === "likec4") fail(new Error("This LikeC4 model could not be drawn."));
        else union = await paintMermaid(id, next2);
      } else if (isPuml) {
        try {
          await renderPuml(await loadPlantUml());
        } catch (e) {
          fail(e);
        }
      } else union = await paintMermaid(id, next2);
      if (loopHeld) enh?.hold?.(true);
      if (opts.motion !== "none" || levels) {
        enh?.hold?.(true);
        window.setTimeout(() => {
          if (!loopHeld) enh?.hold?.(false);
        }, MOTION_MS);
      }
      morph(canvas, snap2);
      const change = levels ? levelChange(levels.before, levels.next) : null;
      if (change) levelMotion(canvas, lsnap, change);
      if (levels) {
        const release = () => {
          canvas.style.minHeight = "";
        };
        if (lsnap && change) holdTimer = window.setTimeout(release, MOTION_MS);
        else release();
      }
      if (opts.mirror !== false) {
        mirror();
        if (change) levelMotion(els.viewerInner, vsnap, change);
      }
      return union;
    }
    async function paintC4(id, next2) {
      const m = engine;
      const base = c4Model();
      if (!m || !base) return false;
      const lv = c4Levels(base);
      let model = base;
      let union = null;
      if (next2.union) {
        const was = (next2.union.before === null ? null : c4Of(next2.union.before)) ?? { ...base, elements: [], rels: [] };
        const u = c4Union(was, base);
        model = u.model;
        union = u.union;
      } else if (lv.max > 0) {
        if (!levelsSet) {
          shut = lv.boxes > 8 ? shutAt(lv, 0) : /* @__PURE__ */ new Set();
          levelsSet = true;
        }
        model = collapseC4(keyed(base), shut);
      }
      drawnModel = model;
      try {
        detach();
        const d = await drawC4(m, canvas, model, id, state.prefs.theme === "dark");
        typeLabel = "c4 · " + model.level.toLowerCase();
        typeText.textContent = typeLabel;
        shown2();
        canvas.setAttribute("aria-label", "Diagram: " + typeLabel + (model.title ? ", " + model.title : ""));
        if (d.svg) await attach2(m, d.svg, d.source);
        if (union) unionKeys = new Map(model.elements.map((e) => [e.id, e.key ?? e.id]));
        const had = lvRow ? [...lvRow.querySelectorAll("button, input")].indexOf(document.activeElement) : -1;
        lvRow?.remove();
        lvRow = null;
        const port = d.svg && lv.max > 0 && !union ? levelPort() : null;
        if (d.svg && port) {
          decorateLevels(d.svg, model);
          lvRow = levelRow(port);
          lvRow.hidden = bodyBox.hidden;
          bodyBox.after(lvRow);
          if (had >= 0) {
            const list2 = [...lvRow.querySelectorAll("button, input")];
            const same2 = list2[had];
            (same2 && !same2.disabled ? same2 : list2.find((x) => !x.disabled))?.focus({ preventScroll: true });
          }
        }
        if (model.notes?.length) showFixes(model.notes, null, true);
        else fixBar.hidden = true;
      } catch {
        return false;
      }
      return union;
    }
    async function paintMermaid(id, next2) {
      const m = engine;
      if (!m) return null;
      let text3 = next2.src;
      let union = null;
      if (next2.union) {
        const made = await unionText(m, next2.union.before, next2.src);
        if (made) {
          text3 = made.text;
          union = made.union;
        }
      }
      try {
        detach();
        const d = await drawMermaid(m, canvas, text3, id, state.prefs.theme === "dark");
        shown2();
        if (d.svg) await attach2(m, d.svg, d.source);
        if (union) return union;
        const notes = (note2 && next2.src === src ? [note2] : []).concat(d.fixes);
        if (notes.length) showFixes(notes, d.repaired ? d.source : null);
        else fixBar.hidden = true;
      } catch (e) {
        const missing = unsupportedMermaid(text3, message(e));
        fail(missing ? new Error(missing) : e);
      }
      return union;
    }
    async function unionText(m, before, after) {
      const rk = rowsKind(after);
      if (rk) {
        const [x, y] = await Promise.all([before === null ? Promise.resolve({ nodes: [], edges: [] }) : graphOf(before), graphOf(after)]);
        if (!x || !y) return null;
        const u2 = unionOf(x, y);
        const made = rowsSource(u2, rk, y.extra ?? []);
        try {
          await m.parse(made);
        } catch {
          return null;
        }
        return { text: made, union: u2 };
      }
      const type = mermaidType(after);
      if (!/^(flowchart|graph|stateDiagram)/.test(type)) return null;
      const [a, b] = await Promise.all([before === null ? Promise.resolve({ nodes: [], edges: [] }) : graphOf(before), graphOf(after)]);
      if (!a || !b) return null;
      const u = unionOf(a, b);
      let text3;
      if (/^stateDiagram/.test(type)) text3 = stateSource(u);
      else {
        const head3 = /^[ \t]*(?:flowchart|graph)(?:[ \t]+(TB|TD|BT|RL|LR))?/im.exec(after);
        const lead = head3 ? after.slice(0, head3.index) : "";
        const top = (/^\s*(---[\s\S]*?---\s*)?(%%\{[\s\S]*?\}%%\s*)*$/.test(lead) ? lead : "") + "flowchart " + (head3?.[1] ?? "TB");
        text3 = flowSource(u, top);
        if (!await parsedGraph(m, text3)) text3 = flowSource(u, top, false);
      }
      return text3 ? { text: text3, union: u } : null;
    }
    async function graphOf(text3) {
      if (firstC4) {
        const mdl = c4Of(text3);
        return mdl ? { nodes: mdl.elements.map((e) => ({ id: e.id, label: e.label, group: e.boundary, parent: e.parent })), edges: mdl.rels.map((r) => ({ from: r.from, to: r.to, label: r.label })) } : null;
      }
      if (isPuml) return null;
      if (rowsKind(text3)) return rowsGraph(text3);
      if (!engine || !/^(flowchart|graph|stateDiagram)/.test(mermaidType(text3))) return null;
      const g = await parsedGraph(engine, text3);
      return g ? { nodes: g.nodes.map((n) => ({ id: n.id, label: n.label, group: n.isGroup, parent: n.parentId, shape: n.shape })), edges: g.edges.filter((e) => !e.invisible).map((e) => ({ from: e.start, to: e.end, label: e.label })) } : null;
    }
    function levelChange(before, next2) {
      const L = levelsOf();
      const model = drawnModel;
      if (!L || !model) return null;
      const full2 = keyed(L.full);
      const keyOf2 = new Map(full2.elements.map((e) => [e.id, e.key ?? e.id]));
      const parentOf3 = new Map(full2.elements.map((e) => [e.id, e.parent]));
      const inside2 = (gKey) => {
        const gid = full2.elements.find((e) => e.key === gKey)?.id;
        const out = /* @__PURE__ */ new Set();
        if (!gid) return out;
        for (const e of full2.elements) {
          let at = e.parent;
          const seen = /* @__PURE__ */ new Set();
          while (at && !seen.has(at)) {
            if (at === gid) {
              out.add(keyOf2.get(e.id) ?? "");
              break;
            }
            seen.add(at);
            at = parentOf3.get(at) ?? null;
          }
        }
        return out;
      };
      const isBox = (id) => model.elements.some((e) => e.id === id && !e.boundary);
      const isFrame = (id) => model.elements.some((e) => e.id === id && e.boundary);
      return {
        opened: [...before].filter((id) => !next2.has(id) && isFrame(id)).map((id) => keyOf2.get(id) ?? ""),
        closed: [...next2].filter((id) => !before.has(id) && isBox(id)).map((id) => keyOf2.get(id) ?? ""),
        inside: inside2
      };
    }
    function levelsOf() {
      const full2 = firstC4 ? c4Model() : null;
      if (!full2) return null;
      const lv = c4Levels(full2);
      return lv.max > 0 ? { full: full2, lv } : null;
    }
    function levelPort() {
      const L = levelsOf();
      if (!L) return null;
      return {
        names: L.lv.names,
        max: L.lv.max,
        level: () => levelOf(L.lv, shut),
        openTo: () => openTo(L.lv, shut),
        readout: () => {
          const k = levelOf(L.lv, shut);
          const mdl = drawnModel;
          const boxes = mdl ? mdl.elements.filter((e) => !e.boundary).length : 0;
          const arrows = mdl ? mdl.rels.length : 0;
          return (k === null ? "Mixed" : L.lv.names[k] ?? "") + " · " + boxes + (boxes === 1 ? " box" : " boxes") + " · " + arrows + (arrows === 1 ? " arrow" : " arrows");
        },
        setLevel: (k) => {
          void drawLevels(shutAt(L.lv, Math.max(0, Math.min(L.lv.max, k))));
        }
      };
    }
    function decorateLevels(svgEl, model) {
      const keyOf2 = new Map(model.elements.map((e, i) => [e.id, e.key ?? "n" + i]));
      for (const r of model.rels) {
        const edge = "L_" + keyOf2.get(r.from) + "_" + keyOf2.get(r.to) + "_0";
        const path = svgEl.querySelector('[id="' + svgEl.id + "-" + edge + '"]');
        if (!(path instanceof SVGPathElement)) continue;
        const calls = r.calls ?? [];
        if (calls.length) {
          const t = document.createElementNS("http://www.w3.org/2000/svg", "title");
          t.textContent = calls.join("\n");
          path.append(t);
        }
        if (calls.length < 2) continue;
        path.classList.add("lv-merged");
        path.style.setProperty("stroke-width", Math.min(6, 1.2 + calls.length * 0.9) + "px", "important");
        const count = svgEl.querySelector('g.edgeLabel > g.label[data-id="' + edge + '"]')?.parentElement;
        count?.classList.add("lv-count");
        for (const t of count?.querySelectorAll("span, p, div, text") ?? []) t.style.setProperty(t instanceof SVGElement ? "fill" : "color", "var(--accent)", "important");
      }
      collapseLinks(svgEl, model, keyOf2);
    }
    function collapseLinks(svgEl, model, keyOf2) {
      const NS4 = "http://www.w3.org/2000/svg";
      for (const e of model.elements.filter((x) => x.boundary)) {
        const key = keyOf2.get(e.id) ?? "";
        const frame = svgEl.querySelector('[id="' + svgEl.id + "-" + key + '"]');
        const rect = frame?.querySelector(":scope > rect");
        const label = frame?.querySelector(".cluster-label");
        const parent = frame?.parentNode;
        if (!(rect instanceof SVGGraphicsElement) || !(label instanceof SVGGraphicsElement) || !(parent instanceof SVGGraphicsElement)) continue;
        const inv = parent.getScreenCTM()?.inverse();
        if (!inv) continue;
        const at = (x, y) => new DOMPoint(x, y).matrixTransform(inv);
        const r = rect.getBoundingClientRect();
        const l = label.getBoundingClientRect();
        if (r.width < 1 || l.width < 1) continue;
        const right = at(r.right, l.top + l.height / 2);
        const labelEnd = at(l.right, l.top).x;
        const t = document.createElementNS(NS4, "text");
        t.setAttribute("class", "lv-collapse");
        t.setAttribute("x", String(right.x - 10));
        t.setAttribute("y", String(right.y));
        t.setAttribute("text-anchor", "end");
        t.setAttribute("dominant-baseline", "central");
        t.setAttribute("tabindex", "0");
        t.setAttribute("role", "button");
        t.setAttribute("aria-label", "Collapse " + (e.plain ?? e.label));
        t.dataset.lv = e.id;
        t.textContent = "collapse";
        parent.append(t);
        const w = t.getComputedTextLength();
        if (right.x - 10 - w < labelEnd + 8) {
          const low = at(r.right, r.bottom);
          t.setAttribute("y", String(low.y - 9));
        }
      }
      for (const e of model.elements) {
        if (e.boundary || !shut.has(e.id)) continue;
        const g = svgEl.querySelector('[id^="' + svgEl.id + "-flowchart-" + (keyOf2.get(e.id) ?? "") + '-"]');
        if (!g) continue;
        g.setAttribute("role", "button");
        g.setAttribute("aria-expanded", "false");
        g.setAttribute("aria-label", "Expand " + e.label);
      }
    }
    function closedBox(target2) {
      const g = target2 instanceof Element ? target2.closest("g.node") : null;
      const key = g ? nodeKey(g) : null;
      const el3 = key ? drawnModel?.elements.find((e, i) => (e.key ?? "n" + i) === key) : void 0;
      return el3 && shut.has(el3.id) ? el3.id : null;
    }
    const levelClick = (ev) => {
      if (ev instanceof KeyboardEvent && ev.key !== "Enter" && ev.key !== " ") return;
      const link = ev.target instanceof Element ? ev.target.closest(".lv-collapse") : null;
      const shutId = link?.dataset.lv;
      const openId = shutId ? null : closedBox(ev.target);
      if (!shutId && !openId) return;
      ev.preventDefault();
      ev.stopPropagation();
      const next2 = new Set(shut);
      if (shutId) next2.add(shutId);
      if (openId) next2.delete(openId);
      void drawLevels(next2);
    };
    canvas.addEventListener("click", levelClick, true);
    canvas.addEventListener("keydown", levelClick, true);
    const levelClone = (copy2) => {
      copy2.addEventListener("click", levelClick, true);
      copy2.addEventListener("keydown", levelClick, true);
    };
    const viewerRow = () => {
      const port = drawnModel && !drawnModel.elements.some((e) => e.key?.startsWith("u")) ? levelPort() : null;
      return port ? levelRow(port) : null;
    };
    function viewerExtras() {
      const row = lvRow ? viewerRow() : null;
      const strip4 = past?.open() ? past.strip : null;
      return row || strip4 ? h("div", { class: "mm-viewer-extra" }, [strip4, row]) : null;
    }
    function mirror() {
      const drawn = canvas.querySelector(":scope > svg");
      if (viewerOwner() !== el2 || !drawn) return;
      const copy2 = swapViewer(drawn, (c) => enh?.clone(c) ?? null, viewerExtras());
      if (lvRow) levelClone(copy2);
    }
    function drawLevels(next2) {
      return paint2(view, { motion: "none", levels: { before: shut, next: next2 } });
    }
    function historyHost() {
      const c4Key = (id) => {
        const i = c4Model()?.elements.findIndex((e) => e.id === id) ?? -1;
        return i >= 0 ? "n" + i : id;
      };
      const key = (id) => unionKeys?.get(id) ?? (firstC4 ? c4Key(id) : id);
      const graph = () => enh?.graph ?? null;
      return {
        source: { kind, src, ...c4 ? { c4 } : {} },
        index: history?.index ?? 0,
        canvas,
        draw: async (text3) => {
          await paint2({ src: text3, union: null }, { motion: "none", mirror: false });
        },
        drawUnion: (before, after) => paint2({ src: after, union: { before } }, { motion: "none", mirror: false }),
        graphOf,
        mirror,
        mirrors: () => {
          const v = viewerOwner() === el2 ? els.viewerInner.querySelector(":scope > svg") : null;
          return v ? [v] : [];
        },
        holdLoop: (on) => {
          loopHeld = on;
          enh?.hold?.(on);
        },
        nodeEls: (id) => {
          const g = graph();
          const drawn = canvas.querySelector(":scope > svg");
          if (!g) return drawn ? classNodeEls(drawn, id) : [];
          return [...g.elementsOf("node", key(id)), ...g.elementsOf("cluster", key(id))];
        },
        edgeEls: (e) => {
          const g = graph();
          const drawn = canvas.querySelector(":scope > svg");
          if (!g) return drawn ? classEdgeEls(drawn, e) : [];
          const from = key(e.from);
          const to = key(e.to);
          const all3 = g.model.edges.filter((x) => x.from === from && x.to === to);
          const pick = all3.find((x) => x.label.trim() === e.label.trim()) ?? all3[0];
          return pick ? g.elementsOf("edge", pick.index) : [];
        }
      };
    }
    async function renderPuml(engine2) {
      try {
        await drawPlantUml(engine2, canvas, view.src, state.prefs.theme === "dark");
        shown2();
      } catch (e) {
        const hint = /!include\s*<|!include(url)?\s+https?:/i.test(src) ? " This diagram includes an external library, which a Workbench Space can't download." : "";
        fail(new Error(message(e) + hint));
      }
    }
    return { el: el2, render: render2, renderPuml, fail, kind: isPuml && !firstC4 ? "plantuml" : "mermaid" };
  }
  async function renderMermaidSlots(root, sources2, nonce, session, docs) {
    sweepEnhancers();
    const slots = Array.from(root.querySelectorAll(".mm-slot")).filter((s) => (s.getAttribute("data-mm") || "").startsWith(nonce + "-"));
    if (!slots.length) return;
    const figs = slots.map((slot4) => {
      const idx = Number((slot4.getAttribute("data-mm") ?? "").slice(nonce.length + 1));
      const item = sources2[idx] ?? { kind: "mermaid", src: "" };
      const fig = mermaidFigure(item.src, item.kind, item.note, item.c4, docs ? { docs, index: idx } : void 0);
      fig.el.setAttribute("data-dg", String(idx));
      const blk = slot4.getAttribute("data-blk");
      if (blk) fig.el.setAttribute("data-blk", blk);
      const line = slot4.getAttribute("data-line");
      if (line) fig.el.setAttribute("data-line", line);
      slot4.replaceWith(fig.el);
      return fig;
    });
    const mm = figs.filter((f) => f.kind === "mermaid");
    const pu = figs.filter((f) => f.kind === "plantuml");
    if (mm.length) {
      let m = null;
      try {
        m = await loadMermaid();
      } catch (e) {
        mm.forEach((f) => f.fail(e));
      }
      if (!session.live()) return;
      if (m) {
        await diagramFonts();
        if (!session.live()) return;
        m.initialize(mermaidConfig(state.prefs.theme === "dark"));
        for (const [i, f] of mm.entries()) {
          if (!session.live()) return;
          await f.render(m, "mm-" + nonce + "-" + i);
        }
      }
    }
    if (pu.length) {
      let engine = null;
      try {
        engine = await loadPlantUml();
      } catch (e) {
        pu.forEach((f) => f.fail(e));
      }
      if (!engine) return;
      for (const f of pu) {
        if (!session.live()) return;
        await f.renderPuml(engine);
      }
    }
  }

  // src/js/links.ts
  function hrefOf(a) {
    return (a.getAttribute("href") || a.getAttribute("xlink:href") || "").trim();
  }
  function linkTarget(href, doc = state.current) {
    const known = knownDocs();
    return classifyLink(href, {
      parseUrl: (href2) => source().parseWebUrl(href2),
      repo: state.repo?.slug ?? null,
      ref: state.ref,
      doc,
      shown: state.current,
      docs: known.paths,
      complete: known.complete,
      repos: state.repos.map((r) => r.slug),
      missing: isMissingDoc,
      hasSection: (hash) => !!findHeading(els.doc, hash),
      fileUrl: (path) => webUrl(path)
    });
  }
  function targetOf(a) {
    return linkTarget(hrefOf(a), a.closest("[data-doc]")?.getAttribute("data-doc") ?? state.current);
  }
  function markLinks(root) {
    let dead = 0;
    for (const a of root.querySelectorAll("a[href]")) {
      if (a.closest("svg")) continue;
      const t = targetOf(a);
      a.classList.toggle("dead", t.dead);
      a.classList.toggle("relinked", t.relinked);
      if (t.dead) dead++;
    }
    return dead;
  }
  function showLinkStatus(a) {
    docSession().onEnd(hideLinkStatus);
    const text3 = targetOf(a).status;
    if (!text3) return;
    els.linkStatus.textContent = text3;
    els.linkStatus.hidden = false;
  }
  function hideLinkStatus() {
    if (els.linkStatus) els.linkStatus.hidden = true;
  }
  function followLink(action2) {
    switch (action2.kind) {
      case "section":
        if (action2.doc) void openDoc(action2.doc, { hash: action2.hash });
        else scrollToAnchor(action2.hash);
        return;
      case "doc":
        void openDoc(action2.path, { hash: action2.hash });
        return;
      case "repo":
        recordNav();
        openRepo(action2.slug, action2.path ? { ref: action2.ref, path: action2.path, hash: action2.hash } : { ref: action2.ref });
        return;
      case "folder":
        revealFolder(action2.path);
        return;
      case "copy":
        void copyLink(action2.url);
        return;
      case "none":
        return;
    }
  }
  function onDocumentClick(e) {
    const a = e.target instanceof Element ? e.target.closest("a") : null;
    if (!a) return;
    e.preventDefault();
    followLink(targetOf(a).action);
  }

  // src/js/history-api.ts
  var HISTORY_PAGE = 30;
  var READS_MAX = 150;
  var reads = null;
  var readsLoad = null;
  var readsTimer;
  async function docCommits(path) {
    const src = source();
    const rev = state.rev;
    if (!rev || !src.commits) throw wbError({ code: "UNSUPPORTED", message: "History isn't available for this repository or branch." });
    return src.commits(state.repo?.slug ?? "", rev, path, HISTORY_PAGE);
  }
  async function fileAt(path, hash) {
    return source().read(state.repo?.slug ?? "", hash, path);
  }
  async function loadReads() {
    if (reads) return reads;
    readsLoad ??= (async () => {
      try {
        return readsOf(await host()?.store.get("reads"));
      } catch {
        return {};
      }
    })();
    reads = await readsLoad;
    return reads;
  }
  function markRead(key, hash) {
    const map = reads;
    if (!map || !rememberRead(map, key, hash, READS_MAX)) return;
    clearTimeout(readsTimer);
    readsTimer = setTimeout(() => {
      host()?.store.set("reads", map).catch(() => {
      });
    }, 400);
  }

  // src/js/revision-compare.ts
  var COMMIT_WORDS = { changed: ["block changed", "blocks changed"], none: "Only formatting changed" };
  function diffSigs(now, before) {
    const old = /* @__PURE__ */ new Map();
    for (const s of before) old.set(s, (old.get(s) ?? 0) + 1);
    const changed2 = [];
    now.forEach((s, i) => {
      const n = old.get(s) ?? 0;
      if (n > 0) old.set(s, n - 1);
      else changed2.push(i);
    });
    let removed = 0;
    for (const n of old.values()) removed += n;
    return { changed: changed2, removed };
  }
  function changeText(c, words2 = COMMIT_WORDS) {
    const n = c.changed.length;
    const parts = [];
    if (n) parts.push(n + " " + (n === 1 ? words2.changed[0] : words2.changed[1]));
    if (c.removed) parts.push(c.removed + " removed");
    return parts.join(", ") || words2.none;
  }
  async function changesSince(path, rev, now) {
    return diffSigs(now, signaturesOf(await fileAt(path, rev), path));
  }

  // src/js/history.ts
  var DOT_INSET = 8;
  var panel = { key: "", open: false, index: 0 };
  var sinceRead = /* @__PURE__ */ new Map();
  var scrubTimer;
  function docKey(path) {
    return refKey(state.repo?.slug ?? "", state.ref ?? "") + ":" + path;
  }
  function shortHash(hash) {
    return hash.slice(0, 7);
  }
  function when(c) {
    return relativeTime(c.date).replace(/^Updated /, "") || c.date.slice(0, 10);
  }
  function strip3(cls, kids2) {
    return h("div", { class: "hist-strip " + cls, role: "status" }, kids2);
  }
  function slot2(article) {
    let s = article.querySelector(".hist-slot");
    if (!s) {
      s = h("div", { class: "hist-slot" });
      const bar = article.querySelector(".doc-bar");
      if (bar) bar.after(s);
      else article.prepend(s);
    }
    return s;
  }
  function historyButton(path) {
    const key = docKey(path);
    const open2 = panel.key === key && panel.open;
    const b = h("button", { type: "button", class: "btn ghost sm hist-btn", "aria-expanded": String(open2), title: "Doc history", html: svg("clock", 14) + "<span>History</span>" });
    b.addEventListener("click", () => toggleHistory(path));
    return b;
  }
  function toggleHistory(path) {
    const key = docKey(path);
    if (panel.key !== key) panel = { key, open: false, index: 0 };
    panel.open = !panel.open;
    const btn2 = els.doc.querySelector(".hist-btn");
    if (btn2) btn2.setAttribute("aria-expanded", String(panel.open));
    if (!panel.open && state.version) {
      void showVersion(path, 0);
      return;
    }
    void decorateHistory(path, docSession(), currentSigs);
  }
  var currentSigs = [];
  async function showVersion(path, index) {
    const session = docSession();
    let commits;
    try {
      commits = await docCommits(path);
    } catch {
      return;
    }
    const c = commits[index];
    if (!c || !session.live()) return;
    panel.index = index;
    const s = slot2(els.doc);
    s.querySelector(".hist-note")?.replaceChildren("Loading " + shortHash(c.hash) + "…");
    try {
      const raw = index === 0 ? await getFile(path) : await fileAt(path, c.hash);
      if (!session.live()) return;
      showDoc(path, raw, index === 0 ? { keepScroll: els.main.scrollTop } : { keepScroll: els.main.scrollTop, version: c.hash });
    } catch (caught) {
      if (!session.live()) return;
      s.querySelector(".hist-note")?.replaceChildren(friendly(wbError(caught)) + " This version may have lived at another path.");
    }
  }
  function scrubber(path, commits, changes) {
    const n = commits.length;
    const c = commits[panel.index] ?? commits[0];
    const range = h("input", { type: "range", min: "0", max: String(Math.max(0, n - 1)), step: "1", value: String(n - 1 - panel.index), "aria-label": "Version", class: "hist-range" });
    range.disabled = n < 2;
    const go = (i) => {
      clearTimeout(scrubTimer);
      scrubTimer = setTimeout(() => {
        void showVersion(path, i);
      }, 220);
    };
    const lastRead = sinceRead.get(panel.key);
    const dots = commits.map((cm, i) => {
      const at = n - 1 - i;
      const dot = h("span", { class: "hist-dot" + (cm.hash === lastRead ? " read" : ""), "data-at": String(at) });
      dot.style.setProperty("--at", n > 1 ? String(at / (n - 1)) : "1");
      return dot;
    });
    const fill3 = h("span", { class: "hist-fill" });
    const scale = h("div", { class: "hist-scale" }, [h("span", { class: "hist-line" }, [fill3]), ...dots, range]);
    const paint2 = (v) => {
      scale.style.setProperty("--fill", n > 1 ? String(v / (n - 1)) : "1");
      for (const dot of dots) {
        const at = Number(dot.dataset.at);
        dot.classList.toggle("on", at <= v);
        dot.classList.toggle("cur", at === v);
      }
    };
    paint2(Number(range.value));
    range.addEventListener("input", () => {
      const i = n - 1 - Number(range.value);
      const pick = commits[i];
      if (pick) info.replaceChildren(...commitLine(pick, i === 0));
      paint2(Number(range.value));
      go(i);
    });
    range.addEventListener("pointermove", (e) => {
      if (n < 2) return;
      const r = range.getBoundingClientRect();
      const v = Math.round(Math.min(1, Math.max(0, (e.clientX - r.left - DOT_INSET) / Math.max(1, r.width - DOT_INSET * 2))) * (n - 1));
      const cm = commits[n - 1 - v];
      range.title = cm ? shortHash(cm.hash) + " · " + (cm.message || "(no message)") + " · " + when(cm) + (cm.hash === lastRead ? " · last read" : "") : "";
    });
    const older = h("button", { type: "button", class: "icon-btn ghost sm", "aria-label": "Older version", html: svg("chevL", 15), disabled: panel.index >= n - 1 });
    const newer = h("button", { type: "button", class: "icon-btn ghost sm", "aria-label": "Newer version", html: svg("chevR", 15), disabled: panel.index <= 0 });
    older.addEventListener("click", () => {
      void showVersion(path, panel.index + 1);
    });
    newer.addEventListener("click", () => {
      void showVersion(path, panel.index - 1);
    });
    const info = h("div", { class: "hist-info" }, c ? commitLine(c, panel.index === 0) : []);
    const latest = h("button", { type: "button", class: "btn sm", text: "Back to latest", disabled: panel.index === 0 });
    latest.addEventListener("click", () => {
      void showVersion(path, 0);
    });
    const note2 = h("div", { class: "hist-note", text: changes ?? "" });
    const ends = h("div", { class: "hist-ends" }, [h("span", { text: commits[n - 1] ? when(commits[n - 1]) : "" }), h("span", { text: "latest" })]);
    return h("div", { class: "hist-panel" }, [
      h("div", { class: "hist-row" }, [older, h("div", { class: "hist-track" }, [scale, ends]), newer, latest]),
      info,
      note2,
      n >= HISTORY_PAGE ? h("div", { class: "hist-note muted", text: "Showing the last " + HISTORY_PAGE + " changes to this doc." }) : null
    ]);
  }
  function commitLine(c, isLatest) {
    return [
      h("span", { class: "mono hash", text: shortHash(c.hash) }),
      isLatest ? h("span", { class: "pill ok", text: "latest" }) : null,
      h("span", { class: "msg", text: c.message || "(no message)" }),
      h("span", { class: "muted", text: c.author + " · " + when(c) })
    ].filter((x) => !!x);
  }
  async function decorateHistory(path, session, sigs) {
    currentSigs = sigs;
    const article = els.doc;
    const key = docKey(path);
    if (panel.key !== key) panel = { key, open: false, index: 0 };
    if (!state.version) panel.index = 0;
    const s = slot2(article);
    let commits;
    try {
      commits = await docCommits(path);
    } catch (caught) {
      if (!session.live()) return;
      if (panel.open) s.replaceChildren(strip3("warn", [iconEl("info", 16), h("span", { text: friendly(wbError(caught)) })]));
      return;
    }
    if (!session.live()) return;
    const head2 = commits[0];
    const btn2 = article.querySelector(".hist-btn");
    if (btn2 && head2) btn2.setAttribute("title", "Doc history · last changed " + when(head2) + " by " + head2.author);
    if (!head2) {
      if (panel.open) s.replaceChildren(strip3("", [h("span", { text: "No history found for this doc." })]));
      return;
    }
    if (panel.open) {
      s.replaceChildren(scrubber(path, commits, null));
      const prev = commits[panel.index + 1];
      if (!prev) {
        setNote(s, "First version of this doc.");
        markChanged(article, []);
        return;
      }
      try {
        const d2 = await changesSince(path, prev.hash, sigs);
        if (!session.live()) return;
        markChanged(article, d2.changed);
        setNote(s, "Highlighted: what " + shortHash(commits[panel.index]?.hash ?? "") + " changed · " + changeText(d2));
      } catch {
        if (session.live()) setNote(s, "The version before this one isn't at this path.");
      }
      return;
    }
    s.replaceChildren();
    if (state.version) return;
    const seen = await loadReads();
    if (!session.live()) return;
    const base = sinceRead.get(key) ?? seen[key];
    markRead(key, head2.hash);
    if (!base || base === head2.hash) return;
    sinceRead.set(key, base);
    let d;
    try {
      d = await changesSince(path, base, sigs);
    } catch {
      sinceRead.delete(key);
      return;
    }
    if (!session.live()) return;
    if (!d.changed.length && !d.removed) {
      sinceRead.delete(key);
      return;
    }
    markChanged(article, d.changed);
    const baseCommit = commits.find((c) => c.hash === base);
    const newer = baseCommit ? commits.indexOf(baseCommit) : -1;
    const clear = h("button", { type: "button", class: "btn ghost sm", text: "Clear" });
    clear.addEventListener("click", () => {
      sinceRead.delete(key);
      markChanged(article, []);
      s.replaceChildren();
    });
    const show = h("button", { type: "button", class: "btn ghost sm", text: "History" });
    show.addEventListener("click", () => toggleHistory(path));
    s.replaceChildren(strip3("new", [
      iconEl("clock", 16),
      h("span", null, [
        h("b", { text: "Changed since you last read it" }),
        h("span", { class: "muted", text: " · " + changeText(d) + (newer > 0 ? " in " + newer + (newer === 1 ? " commit" : " commits") : "") + (baseCommit ? ", since " + when(baseCommit) : "") })
      ]),
      h("span", { class: "grow" }),
      show,
      clear
    ]));
  }
  function setNote(s, text3) {
    const note2 = s.querySelector(".hist-note");
    if (note2) note2.textContent = text3;
  }

  // src/js/images.ts
  function imgPlaceholder(alt, path, remote) {
    return h("span", { class: "img-ph", role: "img", "aria-label": (alt || "Image") + " (not shown)" }, [
      iconEl("image", 15),
      h("span", null, [
        h("span", { text: (alt || "Image") + " · " + (remote === true ? "remote images are blocked in Spaces" : remote || "this file type can't be shown") }),
        h("br"),
        h("span", { class: "p", text: path })
      ])
    ]);
  }
  function fixImages(root, docPath, session) {
    for (const source2 of Array.from(root.querySelectorAll("picture source"))) source2.remove();
    for (const img of Array.from(root.querySelectorAll("img"))) {
      const src = img.getAttribute("data-src") ?? img.getAttribute("src") ?? "";
      img.removeAttribute("data-src");
      img.removeAttribute("data-srcset");
      const alt = img.getAttribute("alt") || "";
      if (/^data:image\//i.test(src)) {
        img.setAttribute("src", src);
        continue;
      }
      const bb = source().parseWebUrl(src);
      const own4 = bb && state.repo && bb.slug.toLowerCase() === state.repo.slug.toLowerCase() && bb.path ? bb.path : null;
      const remote = !own4 && (/^[a-z][a-z0-9+.-]*:/i.test(src) || src.startsWith("//"));
      const target2 = own4 ?? (remote ? src : resolvePath(dirname(docPath), splitHref(src).path));
      if (!remote && /\.svg$/i.test(target2)) {
        img.removeAttribute("src");
        img.classList.add("img-loading");
        getFile(target2, true).then((text3) => {
          if (!session.live()) return;
          if (!/<svg[\s>]/i.test(text3)) throw imageError(target2 + " is not an SVG.");
          img.addEventListener("error", () => {
            if (session.live()) img.replaceWith(imgPlaceholder(alt, target2, "this SVG couldn't be drawn"));
          }, { once: true });
          img.src = svgDataUrl(ensureSvgXmlns(text3));
          img.classList.remove("img-loading");
        }).catch(() => {
          if (session.live()) img.replaceWith(imgPlaceholder(alt, target2, false));
        });
        continue;
      }
      if (!remote && RASTER_RE.test(target2)) {
        img.removeAttribute("src");
        img.classList.add("img-loading");
        getImage(target2).then((url) => {
          if (!session.live()) return;
          img.src = url;
          img.classList.remove("img-loading");
        }).catch((e) => {
          if (session.live()) img.replaceWith(imgPlaceholder(alt, target2, wbError(e).code === "BB_RATE_LIMITED" ? "Bitbucket rate limit, reopen the doc in a minute" : "couldn't load this image"));
        });
        continue;
      }
      img.replaceWith(imgPlaceholder(alt, target2, remote));
    }
  }
  function svgDataUrl(text3) {
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(text3);
  }
  var RASTER_MIME = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", jfif: "image/jpeg", gif: "image/gif", webp: "image/webp", bmp: "image/bmp", ico: "image/x-icon", avif: "image/avif", apng: "image/apng" };
  var RASTER_RE = new RegExp("\\.(" + Object.keys(RASTER_MIME).join("|") + ")$", "i");
  var imageCache = /* @__PURE__ */ new Map();
  function imageError(message2) {
    return wbError({ code: "IMAGE_UNSUPPORTED", message: message2 });
  }
  function getImage(path) {
    const key = state.repoKey + "\0" + path;
    const cached = imageCache.get(key);
    if (cached) return cached;
    const repoKey = state.repoKey;
    const src = source();
    const read = src.readBytes ? src.readBytes(state.repo?.slug ?? "", state.rev || state.ref || "", path, () => state.repoKey === repoKey) : Promise.reject(imageError("Images can't be loaded from this source."));
    const p = read.then((bytes2) => imageUrl(path, bytes2)).catch((e) => {
      imageCache.delete(key);
      throw e;
    });
    imageCache.set(key, p);
    return p;
  }
  function imageUrl(path, bytes2) {
    const ext = path.slice(path.lastIndexOf(".") + 1).toLowerCase();
    return "data:" + (RASTER_MIME[ext] ?? "application/octet-stream") + ";base64," + bytesBase64(bytes2);
  }
  function bytesBase64(bytes2) {
    const withNative = bytes2;
    if (typeof withNative.toBase64 === "function") return withNative.toBase64();
    let bin = "";
    for (let i = 0; i < bytes2.length; i += 32768) bin += String.fromCharCode(...bytes2.subarray(i, i + 32768));
    return btoa(bin);
  }
  function ensureSvgXmlns(text3) {
    const m = /<svg\b[^>]*>/i.exec(text3);
    if (!m || /\sxmlns\s*=/.test(m[0])) return text3;
    const open2 = m[0].replace(/^<svg\b/i, '<svg xmlns="http://www.w3.org/2000/svg"');
    return text3.slice(0, m.index) + open2 + text3.slice(m.index + m[0].length);
  }

  // src/js/search-fetch.ts
  var HASH = /^[0-9a-f]{40}$/i;
  var AUTO_SINGLES = 10;
  var snap = null;
  var openedText = /* @__PURE__ */ new Map();
  var opened = /* @__PURE__ */ new Map();
  var openedKey = "";
  var changed = () => void 0;
  function watchDownloads(fn) {
    changed = fn;
  }
  function noteDocRead(path, raw) {
    if (!DOC_RE.test(path)) return;
    if (openedKey !== state.repoKey) {
      openedText = /* @__PURE__ */ new Map();
      opened = /* @__PURE__ */ new Map();
      openedKey = state.repoKey;
    }
    openedText.set(path, raw);
    opened.delete(path);
  }
  function openedDocs() {
    if (openedKey !== state.repoKey) {
      openedText = /* @__PURE__ */ new Map();
      opened = /* @__PURE__ */ new Map();
      openedKey = state.repoKey;
    }
    for (const [path, raw] of openedText) if (!opened.has(path)) opened.set(path, prepareDoc(path, raw));
    return opened;
  }
  function halted(s) {
    return s.stop || s.key !== state.repoKey;
  }
  function current2() {
    if (snap && snap.key !== state.repoKey) snap = null;
    return snap;
  }
  function wantedDocs() {
    const known = knownDocs();
    return { paths: known.paths.sort().map((p) => ({ path: p, size: docSize(p) })), complete: known.complete };
  }
  function left(s) {
    return s.wanted.filter((p) => !s.docs.has(p) && !s.skipped.has(p));
  }
  function estimate(paths) {
    const src = source();
    return src.estimateReads ? src.estimateReads(state.repo?.slug ?? "", paths) : { calls: paths.length, bulk: false, setup: 0 };
  }
  function stopped() {
    return wbError({ code: "STOPPED", message: "Stopped." });
  }
  async function fill2(s, singles) {
    const todo = s.sizes.filter((p) => !s.docs.has(p.path) && !s.skipped.has(p.path) && !s.single.has(p.path));
    const groups = s.reader.groups(todo);
    if (groups) {
      for (const group of groups) {
        if (halted(s)) throw stopped();
        const got = await s.reader.readGroup(group);
        for (const p of group) {
          const text3 = got.get(p);
          if (typeof text3 === "string") s.docs.set(p, prepareDoc(p, text3));
          else if (text3 === null) s.skipped.add(p);
          else s.single.add(p);
        }
        changed();
      }
    } else {
      for (const p of s.wanted) if (!s.docs.has(p)) s.single.add(p);
    }
    const rest = left(s);
    if (!singles && rest.length > AUTO_SINGLES) return;
    for (const p of rest) {
      if (halted(s)) throw stopped();
      s.docs.set(p, prepareDoc(p, await s.reader.readOne(p)));
      s.single.delete(p);
      changed();
    }
  }
  async function resume(s, singles) {
    s.busy = true;
    s.stop = false;
    s.error = null;
    changed();
    try {
      if (!s.reader.head()) await s.reader.pin();
      await fill2(s, singles);
    } catch (caught) {
      const e = wbError(caught);
      if (e.code !== "STOPPED") s.error = e;
    } finally {
      s.busy = false;
      if (snap === s) changed();
    }
  }
  function plainReader(repo2, rev, hooks) {
    let head2 = "";
    return {
      head: () => head2,
      pin: () => {
        head2 = rev;
        return Promise.resolve();
      },
      groups: () => null,
      readGroup: () => Promise.resolve(/* @__PURE__ */ new Map()),
      readOne: (path) => {
        hooks.called(false);
        return source().read(repo2, head2, path, true);
      }
    };
  }
  function download() {
    const repo2 = state.repo;
    if (!repo2) return;
    const want = wantedDocs();
    const rev = state.rev || state.ref || "";
    const hooks = {
      called: (rerender) => {
        s.calls++;
        if (rerender) changed(true);
      },
      stopped: () => halted(s)
    };
    const src = source();
    const s = {
      key: state.repoKey,
      reader: src.docReader ? src.docReader(repo2.slug, rev, hooks) : plainReader(repo2.slug, rev, hooks),
      wanted: want.paths.map((p) => p.path),
      sizes: want.paths,
      docs: /* @__PURE__ */ new Map(),
      skipped: /* @__PURE__ */ new Set(),
      single: /* @__PURE__ */ new Set(),
      calls: 0,
      busy: false,
      stop: false,
      error: null,
      listComplete: want.complete
    };
    snap = s;
    void resume(s, false);
  }
  function openedCount() {
    return openedKey === state.repoKey ? openedText.size : 0;
  }
  function stopDownload(s) {
    s.stop = true;
  }
  function shortHead(s) {
    const head2 = s.reader.head();
    return head2 && HASH.test(head2) ? head2.slice(0, 7) : "";
  }

  // src/js/slides.ts
  var deck = null;
  var waiting = /* @__PURE__ */ new Set();
  function afterSlides(fn) {
    waiting.add(fn);
  }
  function slidesOpen() {
    return !!deck;
  }
  function splitSlides(nodes2) {
    const groups = [[]];
    for (const n of nodes2) {
      if (n instanceof Element && n.tagName === "H2") groups.push([]);
      groups[groups.length - 1]?.push(n);
    }
    return groups.filter((g, i) => i === 0 || g.length);
  }
  function render() {
    if (!deck) return;
    const d = deck;
    d.slides.forEach((s, i) => {
      s.hidden = i !== d.index;
    });
    const cur = d.slides[d.index];
    if (cur) cur.scrollTop = 0;
    els.slidesCount.textContent = d.index + 1 + " / " + d.slides.length;
    els.slidesPrev.toggleAttribute("disabled", d.index === 0);
    els.slidesNext.toggleAttribute("disabled", d.index === d.slides.length - 1);
    const fill3 = els.slidesProgress.firstElementChild;
    if (fill3 instanceof HTMLElement) fill3.style.transform = "scaleX(" + ((d.index + 1) / d.slides.length).toFixed(4) + ")";
    const title = cur?.querySelector("h2, h1")?.textContent?.trim() ?? "";
    els.slidesTitle.textContent = title;
  }
  function goSlide(i) {
    if (!deck) return;
    deck.index = Math.max(0, Math.min(deck.slides.length - 1, i));
    render();
  }
  function openSlides() {
    docSession().onEnd(closeSlides);
    if (deck) return;
    const content = els.doc.querySelector(".prose");
    const head2 = els.doc.querySelector(".doc-head");
    if (!content || !state.current) return;
    hideTip();
    const nodes2 = Array.from(content.childNodes);
    const headParent = head2?.parentNode ?? null;
    const headNext = head2?.nextSibling ?? null;
    const groups = splitSlides(nodes2);
    const stage = els.slidesStage;
    stage.textContent = "";
    const slides = groups.map((g, i) => {
      const inner = h("div", { class: "slide-inner prose" });
      if (i === 0 && head2) inner.append(head2);
      for (const n of g) inner.append(n);
      const slide = h("section", { class: "slide" + (i === 0 ? " first" : ""), "aria-roledescription": "slide", "aria-label": "Slide " + (i + 1) + " of " + groups.length }, [inner]);
      stage.append(slide);
      return slide;
    });
    const restore2 = () => {
      for (const n of nodes2) content.append(n);
      if (head2 && headParent) headParent.insertBefore(head2, headNext && headNext.parentNode === headParent ? headNext : content);
      stage.textContent = "";
    };
    deck = { slides, index: 0, restore: restore2, opener: document.activeElement };
    els.slides.hidden = false;
    els.app.classList.add("presenting");
    render();
    els.slidesNext.focus();
    if (slides.length === 1) toast({ title: "One slide", note: "Slides start at each ## heading, and this doc has none." });
  }
  function closeSlides() {
    if (!deck) return;
    const d = deck;
    deck = null;
    const top = d.slides[d.index]?.querySelector("h2");
    d.restore();
    els.slides.hidden = true;
    els.app.classList.remove("presenting");
    const run3 = Array.from(waiting);
    waiting.clear();
    for (const fn of run3) fn();
    if (top instanceof HTMLElement) top.scrollIntoView({ block: "start" });
    if (d.opener instanceof HTMLElement && d.opener.isConnected) d.opener.focus({ preventScroll: true });
  }
  function onSlidesKey(e) {
    if (!deck) return false;
    if (e.metaKey || e.ctrlKey || e.altKey) return true;
    const k = e.key;
    if (k === "Tab") {
      trapFocus(els.slides, e);
      return true;
    }
    if (k === "Escape" || k === "p" || k === "P") {
      e.preventDefault();
      closeSlides();
      return true;
    }
    if (k === "ArrowRight" || k === "PageDown" || k === " " || k === "n" || k === "j") {
      e.preventDefault();
      goSlide(deck.index + 1);
      return true;
    }
    if (k === "ArrowLeft" || k === "PageUp" || k === "Backspace" || k === "k") {
      e.preventDefault();
      goSlide(deck.index - 1);
      return true;
    }
    if (k === "Home") {
      e.preventDefault();
      goSlide(0);
      return true;
    }
    if (k === "End") {
      e.preventDefault();
      goSlide(deck.slides.length - 1);
      return true;
    }
    return true;
  }
  function bindSlides() {
    els.slidesPrev.innerHTML = svg("chevL", 18);
    els.slidesNext.innerHTML = svg("chevR", 18);
    els.slidesClose.innerHTML = svg("x", 18);
    els.slidesPrev.addEventListener("click", () => {
      if (deck) goSlide(deck.index - 1);
    });
    els.slidesNext.addEventListener("click", () => {
      if (deck) goSlide(deck.index + 1);
    });
    els.slidesClose.addEventListener("click", closeSlides);
  }

  // src/js/doc-checks.ts
  var OPEN_RE = /\b(TBD|TBC|TODO|FIXME)\b/;
  var PLACEHOLDER_RE = /(^|[^\w@])@user\b/g;
  var FENCE_RE = /^\s{0,3}(`{3,}|~{3,})/;
  var HEADING_RE = /^ {0,3}(#{1,6})(?:[ \t]+(.*?))?[ \t]*$/;
  var STATUS_ROW_RE = /^\s*\|\s*\**\s*status\s*\**\s*\|\s*`?\s*draft\s*`?\s*\|/i;
  function docChecks(raw) {
    const lines2 = raw.replace(/\r\n?/g, "\n").split("\n");
    const out = { open: [], empty: [], draft: null, placeholders: [], placeholderCount: 0 };
    let start2 = 0;
    if (lines2[0]?.replace(/^\uFEFF/, "") === "---") {
      const end = lines2.indexOf("---", 1);
      if (end > 0) {
        for (let i = 1; i < end; i++) {
          if (/^status:\s*["']?draft["']?\s*$/i.test(lines2[i] ?? "")) out.draft = i + 1;
        }
        start2 = end + 1;
      }
    }
    let fence = null;
    const open2 = [];
    const close2 = (level) => {
      while (open2.length && (open2[open2.length - 1]?.level ?? 0) >= level) {
        const h2 = open2.pop();
        if (h2 && !h2.content) out.empty.push({ line: h2.line, title: h2.title });
      }
    };
    const filled = () => {
      for (const h2 of open2) h2.content = true;
    };
    for (let i = start2; i < lines2.length; i++) {
      const text3 = lines2[i] ?? "";
      const n = i + 1;
      const f = FENCE_RE.exec(text3);
      if (fence) {
        if (f && f[1]?.[0] === fence[0] && (f[1]?.length ?? 0) >= fence.length) fence = null;
        continue;
      }
      if (f) {
        fence = f[1] ?? "```";
        filled();
        continue;
      }
      const hd = HEADING_RE.exec(text3);
      if (hd) {
        const level = hd[1]?.length ?? 1;
        close2(level);
        open2.push({ level, line: n, title: (hd[2] ?? "").replace(/[ \t]+#+$/, "").replace(/^#+$/, "").trim(), content: false });
        if (OPEN_RE.test(text3)) out.open.push(n);
        continue;
      }
      if (text3.trim()) filled();
      if (OPEN_RE.test(text3)) out.open.push(n);
      const found2 = text3.match(PLACEHOLDER_RE);
      if (found2) {
        out.placeholders.push(n);
        out.placeholderCount += found2.length;
      }
      if (out.draft === null && STATUS_ROW_RE.test(text3)) out.draft = n;
    }
    close2(0);
    out.empty.sort((a, b) => a.line - b.line);
    return out;
  }
  function checkCount(c) {
    return c.open.length + c.empty.length + c.placeholders.length + (c.draft ? 1 : 0);
  }

  // src/js/review-api.ts
  var HIDDEN = /* @__PURE__ */ new Set(["TOOL_NOT_DECLARED", "TOOL_UNAVAILABLE", "PRS_UNSUPPORTED"]);
  var NO_RETRY = /* @__PURE__ */ new Set(["RATE_LIMITED", "BB_RATE_LIMITED", "TIMEOUT", "NOT_CONNECTED", "NO_SDK", "INVALID_ARGS"]);
  function prs() {
    const p = source().prs;
    if (!p) throw wbError({ code: "PRS_UNSUPPORTED", message: "This source has no pull requests." });
    return p;
  }
  function repo() {
    return state.repo?.slug ?? "";
  }
  function reviewHidden(e) {
    return HIDDEN.has(e.code);
  }
  async function fetchPr(id) {
    return prs().get(repo(), id);
  }
  async function fetchComments(id) {
    return prs().comments(repo(), id);
  }
  async function sendVerdict(id, approve) {
    await prs().verdict(repo(), id, approve);
  }
  async function postComment(id, at, body) {
    try {
      await prs().comment(repo(), id, composeComment(at.quote, body), { path: at.path, line: at.line });
      return { pinned: true };
    } catch (caught) {
      const e = wbError(caught);
      if (NO_RETRY.has(e.code)) throw e;
    }
    await prs().comment(repo(), id, composeComment(at.quote, body, { path: at.path, line: at.line }));
    return { pinned: false };
  }

  // src/js/drafts-model.ts
  var DRAFT_CHARS = 8e3;
  var DRAFTS_BYTES = 48 * 1024;
  var DRAFTS_MAX = 30;
  function draftDoc(slug, pr, path) {
    return slug + "#" + pr + ":" + path;
  }
  function draftKey(doc, d) {
    return doc + "\n" + (d.reply ? "r" + d.reply : "n" + d.line + ":" + d.quote);
  }
  function isDraft(v) {
    return isRecord(v) && typeof v.text === "string" && v.text.trim() !== "" && typeof v.quote === "string" && typeof v.line === "number" && typeof v.reply === "number" && typeof v.at === "number";
  }
  function draftsOf(v) {
    const out = {};
    if (!isRecord(v)) return out;
    for (const [k, d] of Object.entries(v)) if (k.includes("\n") && isDraft(d)) out[k] = { text: d.text, quote: d.quote, line: d.line, reply: d.reply, at: d.at };
    return out;
  }
  function draftsFor(map, doc) {
    return Object.entries(map).filter(([k]) => k.startsWith(doc + "\n")).sort((a, b) => a[1].at - b[1].at);
  }
  function keepable(text3) {
    return text3.length <= DRAFT_CHARS;
  }
  var bytes = (v) => new TextEncoder().encode(JSON.stringify(v)).length;
  function fitDrafts(map, keep, limit = DRAFTS_BYTES, max = DRAFTS_MAX) {
    const dropped = [];
    const oldest = Object.keys(map).filter((k) => k !== keep).sort((a, b) => (map[a]?.at ?? 0) - (map[b]?.at ?? 0));
    while (oldest.length && (Object.keys(map).length > max || bytes(map) > limit)) {
      const k = oldest.shift();
      if (k === void 0) break;
      delete map[k];
      dropped.push(k);
    }
    return dropped;
  }
  function putDraft(map, key, d, now) {
    if (!d.text.trim()) {
      delete map[key];
      return "cleared";
    }
    if (!keepable(d.text)) {
      delete map[key];
      return "long";
    }
    map[key] = { ...d, at: now };
    fitDrafts(map, key);
    return "kept";
  }

  // src/js/review.ts
  var PR_WORDS = { changed: ["block added or changed", "blocks added or changed"], none: "No changes" };
  var current3 = null;
  var fab = null;
  var pending = null;
  var threadCards = [];
  var drafts = null;
  var draftsLoad = null;
  var draftsTimer;
  async function loadDrafts() {
    if (drafts) return drafts;
    draftsLoad ??= (async () => {
      try {
        return draftsOf(await host()?.store.get("drafts"));
      } catch {
        return {};
      }
    })();
    drafts = await draftsLoad;
    return drafts;
  }
  function saveDrafts(now) {
    clearTimeout(draftsTimer);
    const write = () => {
      if (drafts) host()?.store.set("drafts", drafts).catch(() => {
      });
    };
    if (now) write();
    else draftsTimer = setTimeout(write, 400);
  }
  function flushDrafts() {
    if (draftsTimer !== void 0) saveDrafts(true);
    draftsTimer = void 0;
  }
  function docDrafts() {
    const r = current3;
    return r && drafts ? draftsFor(drafts, draftDoc(r.slug, r.pr.id, r.path)) : [];
  }
  function keyOf(at) {
    const r = current3;
    return r ? draftKey(draftDoc(r.slug, r.pr.id, r.path), at) : "";
  }
  var threadIndex = -1;
  function slot3() {
    let s = els.doc.querySelector(".review-slot");
    if (!s) {
      s = h("div", { class: "review-slot" });
      const after = els.doc.querySelector(".hist-slot") ?? els.doc.querySelector(".doc-bar");
      if (after) after.after(s);
      else els.doc.prepend(s);
    }
    return s;
  }
  function clearThreads() {
    for (const el2 of els.doc.querySelectorAll(".thread, .cmt-extra")) el2.remove();
    for (const el2 of els.doc.querySelectorAll(".cmt-anchor")) el2.classList.remove("cmt-anchor");
  }
  async function decorateReview(path, session, sigs) {
    hideFab();
    const slug = state.repo?.slug;
    const ref = state.ref;
    if (!slug || !ref || state.version || isMainRef()) {
      current3 = null;
      return;
    }
    await loadPrs();
    if (!session.live()) return;
    const entry = state.prs.get(slug);
    if (!entry || entry === "hidden" || entry === "loading") return;
    const row = entry.prs.find((p) => p.source === ref);
    const s = slot3();
    if (entry.error) {
      current3 = null;
      const retry = h("button", { type: "button", class: "btn sm", text: "Try again" });
      retry.addEventListener("click", () => {
        void decorateReview(path, session, sigs);
      });
      s.replaceChildren(h("div", { class: "pr-strip quiet", role: "status" }, [
        iconEl("pr", 16),
        h("span", { text: "Couldn’t load the pull requests for this repository. " + friendly(entry.error) }),
        retry
      ]));
      return;
    }
    if (!row) {
      current3 = null;
      s.replaceChildren(h("div", { class: "pr-strip quiet", role: "status" }, [
        iconEl("pr", 16),
        h("span", { text: "No open pull request for " + ref + ". Open one in Bitbucket to review this doc here." })
      ]));
      return;
    }
    let pr;
    let comments;
    try {
      [pr, comments] = await Promise.all([fetchPr(row.id), fetchComments(row.id), loadDrafts()]);
    } catch (caught) {
      const e = wbError(caught);
      if (!session.live()) return;
      if (reviewHidden(e)) {
        s.replaceChildren();
        return;
      }
      s.replaceChildren(h("div", { class: "pr-strip warn", role: "status" }, [iconEl("warn", 16), h("span", { text: "Couldn’t load pull request #" + row.id + ": " + friendly(e) })]));
      return;
    }
    if (!session.live()) return;
    current3 = { key: slug + "@" + ref + ":" + path, slug, path, session, sigs, pr, comments };
    renderBar();
    renderThreads();
    if (state.prefs.diff) void showChanges(true);
  }
  function renderBar() {
    const r = current3;
    if (!r) return;
    const pr = r.pr;
    const here = commentsOn(r.comments, r.path);
    const toggle = h("button", { type: "button", class: "btn ghost sm pr-diff", "aria-pressed": String(state.prefs.diff), html: svg("hash", 14) + "<span>Changes vs " + pr.destination + "</span>" });
    toggle.addEventListener("click", () => {
      const on = !state.prefs.diff;
      setPref("diff", on);
      toggle.setAttribute("aria-pressed", String(on));
      void showChanges(on);
    });
    const approve = h("button", { type: "button", class: "btn sm", html: svg("check", 14) + "<span>Approve</span>" });
    approve.addEventListener("click", () => {
      void verdict(true, approve);
    });
    const changes = h("button", { type: "button", class: "btn sm", text: "Request changes" });
    changes.addEventListener("click", () => {
      void verdict(false, changes);
    });
    const copy = h("button", { type: "button", class: "icon-btn ghost sm", "aria-label": "Copy pull request link", title: "Copy pull request link", html: svg("link", 14) });
    copy.addEventListener("click", () => {
      void copyLink(pr.url);
    });
    const who = pr.reviewers.map((x) => (x.approved ? "✓ " : "· ") + x.name).join("\n");
    slot3().replaceChildren(h("div", { class: "pr-strip", role: "region", "aria-label": "Pull request review" }, [
      h("div", { class: "pr-row" }, [
        iconEl("pr", 16),
        h("b", { text: "PR #" + pr.id }),
        h("span", { class: "pr-title", text: pr.title, title: pr.title }),
        h("span", { class: "pr-meta", title: who || "No reviewers yet", text: approvals(pr) }),
        h("span", { class: "pr-meta pr-count", text: here + (here === 1 ? " comment" : " comments") + " on this doc" }),
        h("span", { class: "grow" }),
        toggle,
        approve,
        changes,
        copy
      ]),
      h("div", { class: "pr-note", hidden: true }),
      checksRow(),
      h("div", { class: "pr-hint", text: "Select text in the doc to comment on it. Press ] and [ to move between comment threads." })
    ]));
  }
  function note(text3) {
    const n = els.doc.querySelector(".pr-note");
    if (!n) return;
    n.hidden = !text3;
    n.textContent = text3;
  }
  async function showChanges(on) {
    const r = current3;
    if (!r) return;
    if (!on) {
      markChanged(els.doc, [], "pr-chg");
      note("");
      return;
    }
    note("Comparing with " + r.pr.destination + "…");
    let d;
    try {
      d = await changesSince(r.path, r.pr.destination, r.sigs);
    } catch (caught) {
      if (current3 !== r || !state.prefs.diff) return;
      const e = wbError(caught);
      note(e.code === "NOT_FOUND" ? "New in this pull request: " + r.pr.destination + " has no " + r.path + " yet." : "Couldn’t compare with " + r.pr.destination + ": " + friendly(e));
      return;
    }
    if (current3 !== r || !state.prefs.diff) return;
    markChanged(els.doc, d.changed, "pr-chg");
    note(changeText(d, PR_WORDS) + " compared with " + r.pr.destination + " as it is now.");
  }
  async function verdict(approve, btn2) {
    const r = current3;
    if (!r) return;
    btn2.disabled = true;
    try {
      await sendVerdict(r.pr.id, approve);
    } catch (caught) {
      btn2.disabled = false;
      toast({ title: approve ? "Couldn’t approve" : "Couldn’t request changes", note: friendly(wbError(caught)) });
      return;
    }
    toast({ title: approve ? "Approved PR #" + r.pr.id : "Requested changes on PR #" + r.pr.id });
    try {
      r.pr = await fetchPr(r.pr.id);
    } catch {
      return;
    }
    if (current3 === r) renderBar();
  }
  function blocks() {
    return Array.from(els.doc.querySelectorAll(".doc-head [data-line], .prose [data-line]")).filter((el2) => !el2.closest(".thread"));
  }
  function innermost(list2) {
    return list2.filter((el2) => !list2.some((o) => o !== el2 && el2.contains(o)));
  }
  function lineOf(el2) {
    return Number(el2.getAttribute("data-line")) || 0;
  }
  function anchorFor(c, all3) {
    return anchorAt(c.quote, c.line, all3);
  }
  function anchorAt(quote, line, all3) {
    if (quote) {
      const hits = innermost(all3.filter((el2) => quoteMatches(el2.textContent ?? "", quote)));
      hits.sort((a, b) => Math.abs(lineOf(a) - line) - Math.abs(lineOf(b) - line));
      return hits[0] ?? null;
    }
    return line ? blockAtLine(all3, line) : null;
  }
  function blockAtLine(all3, line) {
    let best = null;
    for (const el2 of all3) {
      const n = lineOf(el2);
      if (n <= line && (!best || n >= lineOf(best))) best = el2;
    }
    return best;
  }
  function flash3(el2) {
    el2.scrollIntoView({ block: "center" });
    el2.classList.remove("flash");
    void el2.offsetWidth;
    el2.classList.add("flash");
    setTimeout(() => el2.classList.remove("flash"), 1700);
  }
  function jumpToLine(line) {
    const el2 = blockAtLine(blocks(), line) ?? els.doc.querySelector(".doc-head");
    if (el2) flash3(el2);
  }
  function checksRow() {
    const c = docChecks(state.currentRaw ?? "");
    const row = h("div", { class: "pr-checks", role: "group", "aria-label": "Doc checks" });
    if (!checkCount(c)) {
      row.append(iconEl("check", 14), h("span", { text: "No TBDs, empty sections, draft status or @user placeholders." }), namesCheck());
      return row;
    }
    const chip2 = (label, lines2, title) => {
      let i = -1;
      const count = h("span", { class: "n" });
      const b = h("button", { type: "button", class: "chk", title }, [h("span", { text: label }), count]);
      b.addEventListener("click", () => {
        i = (i + 1) % lines2.length;
        count.textContent = lines2.length > 1 ? " · " + (i + 1) + "/" + lines2.length : "";
        jumpToLine(lines2[i] ?? 1);
      });
      return b;
    };
    const plural5 = (n, one, many) => n + " " + (n === 1 ? one : many);
    row.append(h("span", { class: "pr-meta", text: "Checks" }));
    if (c.open.length) row.append(chip2(plural5(c.open.length, "TBD or TODO", "TBDs or TODOs"), c.open, "Lines with TBD, TBC, TODO or FIXME. Click again for the next one."));
    if (c.empty.length) row.append(chip2(plural5(c.empty.length, "empty section", "empty sections"), c.empty.map((e) => e.line), "Headings with nothing under them, including headings with no text."));
    if (c.draft) row.append(chip2("Status is DRAFT", [c.draft], "The doc still says DRAFT while its pull request is open for review."));
    if (c.placeholderCount) row.append(chip2(plural5(c.placeholderCount, "@user placeholder", "@user placeholders"), c.placeholders, "Names written as @user, usually left over from an export. Click again for the next line."));
    row.append(namesCheck());
    return row;
  }
  function place3(card, el2) {
    if (el2.tagName === "LI") {
      el2.append(card);
      return false;
    }
    const outer = el2.closest(".oa, .table-wrap, .code, figure.mm, details") ?? el2;
    outer.after(card);
    return outer !== el2;
  }
  function renderBody(text3) {
    const box2 = h("div", { class: "c-body" });
    try {
      box2.innerHTML = purifier().sanitize(new (markedLib()).Marked({ gfm: true }).parse(text3.replace(/@\{[^}]+\}/g, "@mention")), { ...PURIFY, ALLOW_DATA_ATTR: false });
    } catch {
      box2.textContent = text3;
    }
    for (const a of box2.querySelectorAll("a")) a.removeAttribute("target");
    for (const hd of box2.querySelectorAll("h1, h2, h3, h4, h5, h6")) {
      const p = h("p", { class: "c-h c-" + hd.tagName.toLowerCase() });
      p.append(...hd.childNodes);
      hd.replaceWith(p);
    }
    for (const t of box2.querySelectorAll("table")) {
      const wrap = h("div", { class: "c-table" });
      t.replaceWith(wrap);
      wrap.append(t);
    }
    return box2;
  }
  function commentEl(c, withQuote) {
    return h("div", { class: "c-item" }, [
      h("div", { class: "c-head" }, [h("b", { text: c.author }), h("span", { class: "muted", text: relativeTime(c.created).replace(/^Updated /, "") })]),
      withQuote && c.quote ? h("blockquote", { class: "c-quote", text: c.quote }) : null,
      renderBody(c.body || c.text)
    ]);
  }
  function threadCard(list2, el2) {
    const card = h("div", { class: "thread", role: "group", "aria-label": list2.length + (list2.length === 1 ? " comment" : " comments") });
    const toggle = h("button", { type: "button", class: "t-toggle", "aria-expanded": "true", html: svg("hash", 13) + "<span>" + list2.length + (list2.length === 1 ? " comment" : " comments") + "</span>" });
    const [root, ...replies] = oldestFirst(list2);
    const thread = h("div", { class: "c-replies", role: "list", "aria-label": replies.length ? replies.length + (replies.length === 1 ? " reply" : " replies") : "Replies" }, replies.map((c) => commentEl(c, false)));
    const body = h("div", { class: "t-body" }, [root ? commentEl(root, false) : null, thread]);
    toggle.addEventListener("click", () => {
      const open2 = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open2));
      body.hidden = !open2;
    });
    const quote = root?.quote || quoteOf(el2.textContent ?? "");
    const reply = h("button", { type: "button", class: "btn ghost sm t-reply", text: "Reply" });
    const at = { reply: root?.id ?? 0, quote, line: lineOf(el2) };
    const openReply = (focus) => {
      const box2 = composerBox(el2, at, "Reply", () => {
        box2.replaceWith(reply);
        reply.focus();
      });
      reply.replaceWith(box2);
      if (focus) box2.querySelector("textarea")?.focus();
    };
    reply.addEventListener("click", () => openReply(true));
    thread.append(reply);
    if (at.reply && drafts?.[keyOf(at)]) openReply(false);
    card.append(toggle, body);
    return card;
  }
  function renderThreads() {
    const r = current3;
    if (!r) return;
    if (slidesOpen()) {
      afterSlides(renderThreads);
      return;
    }
    clearThreads();
    const all3 = blocks();
    const { groups, lost, general } = groupComments(r.comments, r.path, (c) => anchorFor(c, all3));
    const entries = [];
    for (const [el2, list2] of groups) {
      el2.classList.add("cmt-anchor");
      const card = threadCard(list2, el2);
      if (place3(card, el2)) card.querySelector(".t-body")?.prepend(h("blockquote", { class: "c-quote", text: list2[0]?.quote || quoteOf(el2.textContent ?? "") }));
      entries.push({ card, anchor: el2, list: list2 });
    }
    entries.sort((a, b) => a.card.compareDocumentPosition(b.card) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
    const unsent = restoreNewDrafts(all3);
    const prose2 = els.doc.querySelector(".prose");
    const extra = (title, list2) => h("section", { class: "cmt-extra" }, [
      h("h2", { class: "eyebrow", text: title + " (" + list2.length + ")" }),
      ...list2.map((c) => commentEl(c, true))
    ]);
    if (prose2 && lost.length) prose2.after(extra("Comments on text that has changed", lost));
    if (prose2 && general.length) (els.doc.querySelector(".cmt-extra") ?? prose2).after(extra("General comments on the pull request", general));
    if (prose2 && unsent.length) prose2.after(lostDrafts(unsent));
    renderRail(entries, lost.length, general.length);
  }
  function goToThread(i) {
    const n = threadCards.length;
    if (!n) return;
    threadIndex = (i % n + n) % n;
    const card = threadCards[threadIndex];
    if (!card) return;
    flash3(card);
    els.toc.querySelectorAll(".cmt-row").forEach((row, k) => row.classList.toggle("current", k === threadIndex));
  }
  function renderRail(entries, lost, general) {
    const toc = els.toc;
    toc.querySelector(".rail-tabs")?.remove();
    toc.querySelector(".cmt-panel")?.remove();
    threadCards = entries.map((e) => e.card);
    threadIndex = -1;
    const total = entries.reduce((n, e) => n + e.list.length, 0) + lost + general;
    const tocTab = h("button", { type: "button", role: "tab", text: "On this page" });
    const cTab = h("button", { type: "button", role: "tab" }, ["Comments", h("span", { class: "count", text: String(total) })]);
    const panel2 = h("div", { class: "cmt-panel", role: "tabpanel", "aria-label": "Comments" });
    entries.forEach((e, i) => {
      const [first, ...rest] = oldestFirst(e.list);
      const row = h("button", { type: "button", class: "cmt-row" }, [
        h("span", { class: "q", text: excerpt(first?.quote || e.anchor.textContent || "", 70) }),
        h("span", { class: "w" }, [h("b", { text: first?.author ?? "" }), " " + excerpt(plainMarkdown(first?.body || first?.text || ""), 90)]),
        rest.length ? h("span", { class: "m", text: rest.length + (rest.length === 1 ? " reply" : " replies") }) : null
      ]);
      row.addEventListener("click", () => goToThread(i));
      panel2.append(row);
    });
    const jump2 = (label, sel) => {
      const b = h("button", { type: "button", class: "cmt-row more", text: label });
      b.addEventListener("click", () => {
        const target2 = Array.from(els.doc.querySelectorAll(".cmt-extra")).find((s) => (s.querySelector("h2")?.textContent ?? "").startsWith(sel));
        if (target2) flash3(target2);
      });
      panel2.append(b);
    };
    if (lost) jump2(lost + (lost === 1 ? " comment" : " comments") + " on text that has changed", "Comments on text");
    if (general) jump2(general + " general " + (general === 1 ? "comment" : "comments") + " on the pull request", "General comments");
    if (!total) panel2.append(h("p", { class: "cmt-empty", text: "No comments on this doc yet. Select text to start one." }));
    else if (entries.length > 1) panel2.append(h("p", { class: "cmt-empty", text: "Press ] and [ to move between threads." }));
    const set = (tab) => {
      toc.classList.toggle("rail-comments", tab === "comments");
      tocTab.setAttribute("aria-selected", String(tab === "toc"));
      cTab.setAttribute("aria-selected", String(tab === "comments"));
    };
    tocTab.addEventListener("click", () => {
      setPref("rail", "toc");
      set("toc");
    });
    cTab.addEventListener("click", () => {
      setPref("rail", "comments");
      set("comments");
    });
    toc.prepend(h("div", { class: "rail-tabs", role: "tablist", "aria-label": "Side panel" }, [tocTab, cTab]));
    toc.append(panel2);
    set(toc.querySelector("ol") ? state.prefs.rail : "comments");
  }
  function onThreadKey(e) {
    if (!current3 || !current3.session.live() || e.metaKey || e.ctrlKey || e.altKey || isTyping(e.target)) return;
    if (e.key !== "]" && e.key !== "[") return;
    if (!threadCards.length || !els.viewer.hidden || !els.slides.hidden) return;
    e.preventDefault();
    goToThread(e.key === "]" ? threadIndex + 1 : threadIndex < 0 ? threadCards.length - 1 : threadIndex - 1);
  }
  var DRAFT_NOTE = { kept: "Draft kept", cleared: "", long: "Too long to keep as a draft" };
  function setDraft(at, text3, key = keyOf(at)) {
    if (!drafts || !key) return "cleared";
    const had = key in drafts;
    const res = putDraft(drafts, key, { text: text3, quote: at.quote, line: at.line, reply: at.reply }, Date.now());
    if (res === "kept" || had) saveDrafts(false);
    return res;
  }
  function composerBox(el2, at, label, onCancel) {
    const input = h("textarea", { class: "c-input", rows: 2, placeholder: label === "Reply" ? "Reply…" : "Comment on this text…", "aria-label": label });
    const saved = drafts?.[keyOf(at)]?.text ?? "";
    input.value = saved;
    const status = h("span", { class: "c-draft", "aria-live": "polite", text: saved ? DRAFT_NOTE.kept : "" });
    const post = h("button", { type: "button", class: "btn primary sm", text: label === "Reply" ? "Reply" : "Comment" });
    const cancel = h("button", { type: "button", class: "btn ghost sm", text: "Cancel" });
    const actions = h("div", { class: "c-actions" }, [status, cancel, post]);
    const dismiss = () => {
      setDraft(at, "");
      flushDrafts();
      onCancel();
    };
    cancel.addEventListener("click", dismiss);
    const send = () => {
      void submit(el2, at, input, post);
    };
    post.addEventListener("click", send);
    input.addEventListener("input", () => {
      status.textContent = DRAFT_NOTE[setDraft(at, input.value)];
    });
    input.addEventListener("blur", flushDrafts);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        send();
      }
      if (e.key === "Escape") {
        e.preventDefault();
        dismiss();
      }
    });
    return h("div", { class: "c-compose" }, [input, actions]);
  }
  function newCard(el2, at) {
    const card = h("div", { class: "thread new", role: "group", "aria-label": "New comment", "data-draft": keyOf(at) });
    card.append(h("blockquote", { class: "c-quote", text: at.quote }), composerBox(el2, at, "Comment", () => card.remove()));
    place3(card, el2);
    return card;
  }
  function openComposer(el2, quote) {
    const at = { reply: 0, quote, line: lineOf(el2) };
    for (const c of els.doc.querySelectorAll(".thread.new")) {
      if (!c.querySelector("textarea")?.value.trim()) c.remove();
    }
    const same2 = Array.from(els.doc.querySelectorAll(".thread.new")).find((c) => c.getAttribute("data-draft") === keyOf(at));
    (same2 ?? newCard(el2, at)).querySelector("textarea")?.focus();
  }
  function restoreNewDrafts(all3) {
    const lost = [];
    for (const [key, d] of docDrafts()) {
      if (d.reply) continue;
      const el2 = anchorAt(d.quote, d.line, all3);
      if (el2) newCard(el2, { reply: 0, quote: d.quote, line: d.line });
      else lost.push([key, d]);
    }
    return lost;
  }
  function lostDrafts(list2) {
    const box2 = h("section", { class: "cmt-extra drafts-lost" }, [
      h("h2", { class: "eyebrow", text: "Your unsent comments on text that has changed (" + list2.length + ")" })
    ]);
    for (const [key, d] of list2) {
      const copy = h("button", { type: "button", class: "btn ghost sm", text: "Copy text" });
      copy.addEventListener("click", () => {
        void copyText(d.text).then((ok) => toast({ title: ok ? "Draft copied" : "Couldn’t copy the draft" }));
      });
      const discard = h("button", { type: "button", class: "btn ghost sm", text: "Discard" });
      const item = h("div", { class: "c-item" }, [
        d.quote ? h("blockquote", { class: "c-quote", text: d.quote }) : null,
        h("div", { class: "c-body c-plain", text: d.text }),
        h("div", { class: "c-actions" }, [copy, discard])
      ]);
      discard.addEventListener("click", () => {
        if (drafts) delete drafts[key];
        saveDrafts(true);
        item.remove();
        const left2 = box2.querySelectorAll(".c-item").length;
        if (!left2) box2.remove();
        else box2.querySelector("h2")?.replaceChildren("Your unsent comments on text that has changed (" + left2 + ")");
      });
      box2.append(item);
    }
    return box2;
  }
  async function submit(el2, at, input, btn2) {
    const quote = at.quote;
    const key = keyOf(at);
    const r = current3;
    const body = input.value.trim();
    if (!r || !body) {
      input.focus();
      return;
    }
    const lines2 = (state.currentRaw ?? "").split("\n");
    const line = refineLine(lines2, lineOf(el2), quote);
    btn2.disabled = true;
    input.disabled = true;
    let pinned;
    try {
      ({ pinned } = await postComment(r.pr.id, { path: r.path, line, quote }, body));
    } catch (caught) {
      btn2.disabled = false;
      input.disabled = false;
      toast({ title: "Couldn’t post the comment", note: friendly(wbError(caught)) });
      return;
    }
    setDraft(at, "", key);
    flushDrafts();
    if (current3 !== r) return;
    toast(!pinned ? { title: "Posted as a general comment", note: "Bitbucket wouldn’t pin it to line " + line + ", which this pull request doesn’t change. It still shows next to the text here." } : { title: "Comment posted to PR #" + r.pr.id });
    try {
      r.comments = await fetchComments(r.pr.id);
    } catch {
      toast({ title: "The comment list didn’t refresh", note: "Your comment was posted. Reopen the doc to see it here." });
    }
    if (current3 !== r) return;
    renderBar();
    renderThreads();
    if (state.prefs.diff) void showChanges(true);
  }
  function hideFab() {
    pending = null;
    if (fab) fab.hidden = true;
  }
  function selectionTarget() {
    if (!current3 || !current3.session.live()) return null;
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return null;
    const range = sel.getRangeAt(0);
    const start2 = range.startContainer instanceof Element ? range.startContainer : range.startContainer.parentElement;
    if (!start2 || !els.doc.contains(start2) || start2.closest(".thread, .cmt-extra, .review-slot, .hist-slot, .doc-bar")) return null;
    const el2 = start2.closest("[data-line]");
    if (!el2) return null;
    const own4 = range.cloneRange();
    if (!el2.contains(own4.endContainer)) own4.setEnd(el2, el2.childNodes.length);
    const quote = quoteOf(own4.toString());
    if (!quote) return null;
    return { el: el2, quote, rect: own4.getBoundingClientRect() };
  }
  function onSelection() {
    const t = selectionTarget();
    if (!t) {
      hideFab();
      return;
    }
    if (!fab) {
      fab = h("button", { type: "button", class: "cmt-fab", html: svg("hash", 14) + "<span>Comment</span>" });
      fab.addEventListener("mousedown", (e) => e.preventDefault());
      fab.addEventListener("click", () => {
        const p = pending;
        hideFab();
        if (p) openComposer(p.el, p.quote);
        window.getSelection()?.removeAllRanges();
      });
      els.app.append(fab);
    }
    pending = { el: t.el, quote: t.quote };
    fab.hidden = false;
    docSession().onEnd(hideFab);
    fab.style.top = Math.max(8, t.rect.top - 40) + "px";
    fab.style.left = Math.min(window.innerWidth - 120, Math.max(8, t.rect.left + t.rect.width / 2 - 50)) + "px";
  }
  function initReview() {
    document.addEventListener("mouseup", () => {
      setTimeout(onSelection, 0);
    });
    document.addEventListener("keyup", (e) => {
      if (e.shiftKey || e.key.startsWith("Arrow")) onSelection();
    });
    els.main.addEventListener("scroll", hideFab, { passive: true });
    document.addEventListener("keydown", onThreadKey);
    window.addEventListener("pagehide", flushDrafts);
  }

  // src/js/doc-view.ts
  async function siblingsOf(path) {
    const dir = path.includes("/") ? path.slice(0, path.lastIndexOf("/")) : "";
    const node = state.nodes.get(dir);
    if (node && !node.loaded && !node.error) await loadDir(dir, true);
    const now = state.nodes.get(dir);
    return [...now?.children ?? [], ...now?.extra ?? []];
  }
  function showDoc2(path, source2, opts) {
    const o = opts || {};
    const raw = o.redraw ? source2 : diagramFileDoc(path, source2) ?? source2;
    const session = docShown(path, raw, o.version ?? null);
    addKnown2(path, "file");
    revealPath(path);
    renderTree();
    const doc = renderDoc(raw, path);
    const article = els.doc;
    article.textContent = "";
    article.removeAttribute("aria-busy");
    const bar = docBar(path);
    bar.querySelector(".actions")?.prepend(historyButton(path), presentButton());
    if (o.version) doc.head.prepend(versionBadge(o.version));
    article.append(bar, doc.head, doc.content);
    buildToc(article);
    fixImages(doc.content, path, session);
    void renderMermaidSlots(doc.content, doc.diagrams, doc.nonce, session, {
      shown: o.version ?? null,
      all: doc.diagrams,
      branch: state.ref ?? "",
      base: () => {
        if (isMainRef()) return null;
        const entry = state.prs.get(state.repo?.slug ?? "");
        const pr = entry && typeof entry === "object" ? entry.prs.find((p) => p.source === state.ref) : void 0;
        const name = pr?.destination ?? state.repo?.mainbranch ?? "master";
        return { name, ref: name };
      },
      commits: () => docCommits(path),
      textAt: (hash) => fileAt(path, hash),
      diagrams: (text3) => diagramsOf(text3, path),
      live: () => session.live()
    });
    void renderApiBlocks(doc.content, session, SPEC_RE.test(path) ? { path, head: doc.head, siblings: () => siblingsOf(path) } : void 0);
    markLinks(doc.content);
    void applyGlossary(doc.content, path, session);
    void applyTermPeek(doc.content, path, doc.diagrams, session);
    void decorateHistory(path, session, doc.signatures);
    void decorateReview(path, session, doc.signatures);
    const title = doc.title;
    const slug = state.repo?.slug ?? "";
    if (slug && state.ref && !o.version) {
      setLastDoc(slug, state.ref, path);
      pushRecentDoc(slug, state.ref, path, title);
      savePrefs();
    }
    hideLinkStatus();
    document.title = basename(path) + " · " + slug;
    if (typeof o.keepScroll === "number") els.main.scrollTop = o.keepScroll;
    else els.main.scrollTop = 0;
    if (o.hash) {
      scrollToAnchor(o.hash);
      const heading = findHeading(els.doc, o.hash);
      if (heading) holdInView(heading, session, "start");
    }
    if (!o.version && !o.redraw) noteDocRead(path, source2);
    if (o.find) revealFind(o.find, session);
    updateProgress();
  }
  function markIn(root, query2) {
    const needle = normalizeQuery(query2);
    if (!needle) return null;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const at = [];
    let norm = "";
    let space = true;
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (!(n instanceof Text) || n.parentElement?.closest("button, .thread, .sq-ctl, [hidden], svg, style")) continue;
      const text3 = n.data;
      for (let i = 0; i < text3.length; i++) {
        const ch = text3.charAt(i);
        if (/\s/.test(ch)) {
          if (space) continue;
          space = true;
          norm += " ";
        } else {
          space = false;
          norm += normalizeQuery(ch) || ch;
        }
        at.push({ node: n, offset: i });
      }
    }
    const start2 = norm.indexOf(needle);
    const first = at[start2];
    const last = at[start2 + needle.length - 1];
    if (start2 < 0 || !first || !last) return null;
    const range = document.createRange();
    range.setStart(first.node, first.offset);
    range.setEnd(last.node, last.offset + 1);
    const mark = h("mark", { class: "find-hit" });
    try {
      range.surroundContents(mark);
    } catch {
      return null;
    }
    return mark;
  }
  function revealFind(find, session) {
    let best = null;
    let bestLine = -1;
    for (const el2 of els.doc.querySelectorAll(".doc-head [data-line], .prose [data-line]")) {
      const n = Number(el2.getAttribute("data-line"));
      if (n <= find.line && n >= bestLine) {
        best = el2;
        bestLine = n;
      }
    }
    const block2 = best?.closest(".oa, .code, figure.mm") ?? best ?? els.doc.querySelector(".doc-head");
    const mark = block2 ? markIn(block2, find.query) : null;
    if (!mark && !block2?.matches("figure.mm")) toast({ title: "Line " + find.line + " isn’t shown as text on the page", note: "“" + find.query + "” is in this doc’s source, in a part the page doesn’t show as text: a comment, a link address or a diagram’s source. The nearest part of the page is highlighted.", long: true });
    const target2 = mark ?? block2;
    if (!target2 || !block2) return;
    target2.scrollIntoView({ block: "center" });
    block2.classList.add("flash");
    setTimeout(() => block2.classList.remove("flash"), 1700);
    holdInView(target2, session, "center");
  }
  function holdInView(el2, session, where) {
    const prose2 = els.doc.querySelector(".prose");
    if (!prose2 || !("ResizeObserver" in window)) return;
    const events = ["wheel", "touchstart", "pointerdown"];
    let live4 = true;
    function stop() {
      if (!live4) return;
      live4 = false;
      watcher.disconnect();
      clearTimeout(timer);
      for (const ev of events) els.main.removeEventListener(ev, stop);
      document.removeEventListener("keydown", stop, true);
    }
    const watcher = new ResizeObserver(() => {
      if (!session.live()) {
        stop();
        return;
      }
      el2.scrollIntoView({ behavior: "auto", block: where });
    });
    const timer = setTimeout(stop, 6e3);
    for (const ev of events) els.main.addEventListener(ev, stop, { passive: true });
    document.addEventListener("keydown", stop, true);
    watcher.observe(prose2);
  }
  var progressRaf = 0;
  function updateProgress() {
    if (progressRaf) return;
    progressRaf = requestAnimationFrame(() => {
      progressRaf = 0;
      const bar = els.progress;
      if (!bar) return;
      const m = els.main;
      const max = m.scrollHeight - m.clientHeight;
      const show = !!state.current && max > 40;
      bar.hidden = !show;
      const fill3 = bar.firstElementChild;
      if (show && fill3 instanceof HTMLElement) fill3.style.transform = "scaleX(" + clamp(m.scrollTop / max, 0, 1).toFixed(4) + ")";
      spyToc();
    });
  }
  function presentButton() {
    const b = h("button", { type: "button", class: "icon-btn ghost sm", "aria-label": "Present as slides (P)", title: "Present as slides (P)", html: svg("present", 15) });
    b.addEventListener("click", openSlides);
    return b;
  }
  function versionBadge(hash) {
    const back = h("button", { type: "button", class: "btn sm", text: "Back to latest" });
    back.addEventListener("click", () => {
      void showVersion(state.current ?? "", 0);
    });
    return h("div", { class: "version-badge", role: "status" }, [iconEl("clock", 15), h("span", null, ["Viewing an older version at ", h("span", { class: "mono", text: hash.slice(0, 7) })]), back]);
  }
  function docBar(path) {
    const parts = path.split("/");
    const ref = state.ref ?? "";
    const ol = h("ol", { class: "crumbs" });
    const rootBtn = h("button", { type: "button", text: state.repo?.slug ?? "" });
    rootBtn.addEventListener("click", () => revealFolder(""));
    ol.append(h("li", null, [rootBtn]));
    if (!isMainRef()) {
      const refBtn = h("button", { type: "button", class: "ref-chip mono", title: "Switch branch", "aria-label": "Branch " + ref + ". Switch branch" }, [iconEl("branch", 12, ""), h("span", { text: ref })]);
      refBtn.addEventListener("click", () => openBranchMenu());
      ol.append(h("li", null, [refBtn]));
    }
    for (let i = 0; i < parts.length; i++) {
      ol.append(h("li", { class: "sep", "aria-hidden": "true", text: "/" }));
      if (i === parts.length - 1) {
        ol.append(h("li", { "aria-current": "page", text: parts[i] }));
      } else {
        const folder = parts.slice(0, i + 1).join("/");
        const b = h("button", { type: "button", text: parts[i] });
        b.addEventListener("click", () => revealFolder(folder));
        ol.append(h("li", null, [b]));
      }
    }
    const copyPath = h("button", { type: "button", class: "icon-btn ghost sm", "aria-label": "Copy file path", title: "Copy file path", html: svg("copy", 15) });
    copyPath.addEventListener("click", async () => {
      const ok = await copyText(path);
      toast({ title: ok ? "Path copied" : "Copy blocked", note: ok ? path : "Select the path in the breadcrumb to copy it." });
    });
    const bb = h("button", { type: "button", class: "btn ghost sm", html: "<span>Bitbucket URL</span>" + svg("link", 14) });
    bb.addEventListener("click", () => toastLink("Open in Bitbucket", webUrl(path)));
    const mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
    const backBtn = h("button", {
      type: "button",
      class: "icon-btn ghost sm",
      html: svg("chevL", 16),
      "aria-label": "Back",
      title: "Back (" + (mac ? "⌘[" : "Alt+←") + ")",
      disabled: !state.hist.back.length
    });
    const fwdBtn = h("button", {
      type: "button",
      class: "icon-btn ghost sm",
      html: svg("chevR", 16),
      "aria-label": "Forward",
      title: "Forward (" + (mac ? "⌘]" : "Alt+→") + ")",
      disabled: !state.hist.fwd.length
    });
    backBtn.addEventListener("click", goBack);
    fwdBtn.addEventListener("click", goForward);
    const lead = h("div", { class: "bar-lead" }, [h("div", { class: "hist", role: "group", "aria-label": "History" }, [backBtn, fwdBtn]), h("nav", { "aria-label": "Breadcrumb" }, [ol])]);
    return h("div", { class: "doc-bar" }, [lead, h("div", { class: "actions" }, [copyPath, bb])]);
  }
  function toggleTheme() {
    setPref("theme", state.prefs.theme === "dark" ? "light" : "dark");
    applyTheme();
    const themed = Array.from(els.doc.querySelectorAll("figure.mm")).some((f) => !f.querySelector("svg.c4"));
    if (state.current && state.currentRaw && themed && els.doc.querySelector(".prose")) {
      const top = els.main.scrollTop;
      holdApiState(els.doc, els.main);
      showDoc2(state.current, state.currentRaw, state.version ? { keepScroll: top, version: state.version, redraw: true } : { keepScroll: top, redraw: true });
    }
  }
  function cycleSize() {
    setPref("textSize", nextSize(state.prefs.textSize));
    applySize();
    updateProgress();
  }
  function refreshDocExtras() {
    const content = els.doc.querySelector(".prose");
    if (!content || !state.current) return;
    markLinks(content);
    void applyGlossary(content, state.current, docSession());
    void applyTermPeek(content, state.current, [], docSession());
  }

  // src/js/repo.ts
  function updateHeader() {
    const r = state.repo;
    els.repoSlug.textContent = r ? r.slug : "Choose a repository";
    els.repoBtn.setAttribute("aria-label", r ? "Switch repository. Current: " + r.slug : "Choose a repository");
    els.branchChip.hidden = !r;
    els.branchChip.classList.toggle("alt", !isMainRef());
    const ref = state.ref ?? "";
    els.branchName.textContent = r ? ref : "";
    els.branchChip.setAttribute("aria-label", r ? "Branch: " + ref + ". Switch branch" : "Switch branch");
    els.sideFoot.textContent = "";
    if (r) els.sideFoot.append(iconEl("branch", 14), h("span", { class: isMainRef() ? "" : "ref-alt", text: ref }), h("span", { text: "· " + r.slug }));
  }
  function currentEntry() {
    if (!state.repo || !state.ref || !state.current) return null;
    return { slug: state.repo.slug, ref: state.ref, path: state.current, scrollTop: els.main.scrollTop };
  }
  function recordNav2() {
    const cur = currentEntry();
    if (!cur) return;
    const back = writable.hist.back;
    const last = back[back.length - 1];
    if (last && last.slug === cur.slug && last.ref === cur.ref && last.path === cur.path) last.scrollTop = cur.scrollTop;
    else back.push(cur);
    if (back.length > 50) back.shift();
    writable.hist.fwd = [];
  }
  function goTo(entry) {
    if (!state.repo || state.repo.slug !== entry.slug || state.ref !== entry.ref) {
      openRepo3(entry.slug, { ref: entry.ref, path: entry.path, scrollTop: entry.scrollTop });
    } else {
      void openDoc2(entry.path, { keepScroll: entry.scrollTop, fromHistory: true });
    }
  }
  function goBack3() {
    const entry = writable.hist.back.pop();
    if (!entry) return;
    const cur = currentEntry();
    if (cur) writable.hist.fwd.push(cur);
    goTo(entry);
  }
  function goForward2() {
    const entry = writable.hist.fwd.pop();
    if (!entry) return;
    const cur = currentEntry();
    if (cur) writable.hist.back.push(cur);
    goTo(entry);
  }
  function openRepo3(slug, opts) {
    const o = opts || {};
    const repo2 = state.repos.find((r) => r.slug === slug);
    if (!repo2) return;
    const ref = o.ref || repo2.mainbranch || "master";
    writable.repo = repo2;
    writable.ref = ref;
    writable.rev = ref.includes("/") ? null : ref;
    writable.repoKey = slug + "@" + ref + "#" + ++writable.seq;
    resetTree();
    resetIndex();
    startDoc(null);
    resetProgress(state.repoKey);
    els.filter.value = "";
    ensureNode2("", "dir");
    updateHeader();
    closeOverlays("branchMenu");
    rememberRepo(slug, ref, ref === (repo2.mainbranch || "master"));
    renderDocLoading();
    updateProgress();
    const key = state.repoKey;
    const start2 = () => {
      void Promise.all([loadDir(""), track(indexDocs(key))]).then(([, idx]) => {
        if (key !== state.repoKey) return;
        if (idx && idx.hard) {
          if (state.nodes.get("")?.loaded) disableIndex();
        } else if (idx) {
          if (applyIndex(key, idx)) {
            showIndexed([...idx.paths, ...idx.specs]);
            refreshDocExtras();
          }
          return;
        }
        return probeHidden(key).then(() => crawlDocDirs(key));
      });
      const preferred = o.path || state.prefs.lastDoc[refKey(slug, ref)] || null;
      void openFirstDoc(key, preferred, o.path ? o.scrollTop : void 0, o.path ? o.hash : void 0);
    };
    if (state.rev) return start2();
    const resolve = () => source().resolveRev(slug, ref).then((hash) => {
      if (key !== state.repoKey) return;
      writable.rev = hash;
      start2();
    }, (caught) => {
      const e = wbError(caught);
      if (key !== state.repoKey) return;
      if (e.code === "NOT_CONNECTED") return renderNotConnected();
      if (e.code === "NOT_FOUND" && !isMainRef()) {
        forgetRef(slug);
        renderBranchGone(ref, repo2.mainbranch || "master", () => openRepo3(slug));
        return;
      }
      renderDocError(e.code === "NOT_FOUND" ? wbError({ code: "BRANCH_NOT_FOUND", message: "Branch " + ref + " was not found." }) : e, "", () => {
        void resolve();
      });
    });
    void resolve();
  }
  async function openFirstDoc(key, preferred, scrollTop, hash) {
    const session = startDoc(null);
    const list2 = preferred ? [preferred].concat(FIRST_DOCS.filter((p) => p !== preferred)) : FIRST_DOCS;
    for (const p of list2) {
      if (key !== state.repoKey || !session.live()) return;
      try {
        const text3 = await getFile(p);
        if (key !== state.repoKey || !session.live()) return;
        showDoc2(p, text3, p !== preferred ? {} : typeof scrollTop === "number" ? { keepScroll: scrollTop } : hash ? { hash } : {});
        return;
      } catch (caught) {
        const e = wbError(caught);
        if (key !== state.repoKey || !session.live()) return;
        if (e.code === "NOT_CONNECTED") {
          renderNotConnected();
          return;
        }
        if (e.code === "BB_RATE_LIMITED" || e.code !== "NOT_FOUND" && p !== preferred) {
          renderDocError(e, p, () => openFirstDoc(key, preferred, scrollTop, hash));
          return;
        }
      }
    }
    const root = state.nodes.get("");
    if (root?.promise) await root.promise;
    if (key !== state.repoKey || !session.live()) return;
    const repo2 = state.repo;
    const ref = state.ref;
    if (!repo2 || !ref || isMainRef() || root?.error?.code !== "NOT_FOUND") {
      renderEmptyDoc(() => revealFolder(""));
      return;
    }
    forgetRef(repo2.slug);
    renderBranchGone(ref, repo2.mainbranch || "master", () => openRepo3(repo2.slug));
  }
  async function openDoc2(path, opts) {
    const o = opts || {};
    if (!state.repo) return;
    if (!o.fromHistory && path !== state.current) recordNav2();
    const session = startDoc(path);
    addKnown2(path, "file");
    revealPath(path);
    renderTree();
    renderDocLoading();
    closeDrawer();
    try {
      const text3 = o.text ?? await getFile(path);
      if (!session.live()) return;
      showDoc2(path, text3, o);
    } catch (caught) {
      const e = wbError(caught);
      if (!session.live()) return;
      if (e.code === "NOT_CONNECTED") renderNotConnected();
      else renderDocError(e, path, () => openDoc2(path, o));
    }
  }
  function leaveRepo2() {
    writable.repo = null;
  }

  // src/js/fuzzy.ts
  function fuzzy(q2, s) {
    const lq = q2.toLowerCase().replace(/\s+/g, "");
    if (!lq) return { score: 0, idx: [] };
    const ls = s.toLowerCase();
    const base = ls.lastIndexOf("/") + 1;
    const at = ls.indexOf(lq, base) >= 0 ? ls.indexOf(lq, base) : ls.indexOf(lq);
    if (at >= 0) {
      const idx2 = [];
      for (let k = 0; k < lq.length; k++) idx2.push(at + k);
      return { score: 1e3 - at * 0.5 - s.length * 0.3 + (at >= base ? 300 : 0) + (at === base ? 100 : 0), idx: idx2 };
    }
    const idx = [];
    let j = 0;
    let runs = 0;
    for (let i = 0; i < ls.length && j < lq.length; i++) {
      if (ls[i] === lq[j]) {
        if (idx.length && idx[idx.length - 1] === i - 1) runs++;
        idx.push(i);
        j++;
      }
    }
    if (j < lq.length) return null;
    const gaps2 = (idx[idx.length - 1] ?? 0) - (idx[0] ?? 0) - idx.length + 1;
    const inBase = idx.filter((i) => i >= base).length;
    return { score: 400 + runs * 12 + inBase * 8 - gaps2 * 3 - s.length * 0.3, idx };
  }
  function markText(text3, idxs, offset) {
    const span = h("span");
    const set = new Set(idxs.map((i) => i - offset).filter((i) => i >= 0 && i < text3.length));
    let buf = "";
    let inMark = false;
    const flush = () => {
      if (!buf) return;
      span.append(inMark ? h("mark", { text: buf }) : buf);
      buf = "";
    };
    for (let i = 0; i < text3.length; i++) {
      const m = set.has(i);
      if (m !== inMark) {
        flush();
        inMark = m;
      }
      buf += text3[i];
    }
    flush();
    return span;
  }
  function knownFiles() {
    const out = [];
    for (const n of state.nodes.values()) if (n.type === "file" && n.path) out.push(n);
    return out;
  }
  function docHeadings() {
    return Array.from(els.doc.querySelectorAll(".doc-head h1, .prose h1, .prose h2, .prose h3, .prose h4")).filter((el2) => el2.id);
  }

  // src/js/search.ts
  var DOCS_SHOWN = 40;
  var LOOSE_SHOWN = 10;
  var NAMES_ALONE = 80;
  var FILES_WITH_TEXT = 3;
  var HEADINGS_SHOWN = 30;
  var HEADINGS_WITH_TEXT = 2;
  var rows = [];
  var active2 = 0;
  var lastFocus = null;
  function plural4(n, one, many) {
    return n + " " + (n === 1 ? one : many);
  }
  function allDocs(n) {
    return (n === 1 ? "the 1 doc" : "all " + n + " docs") + " in " + (state.repo?.slug ?? "this repository");
  }
  function action(label, primary, fn) {
    const b = h("button", { type: "button", class: "btn sm" + (primary ? " primary" : ""), text: label });
    b.addEventListener("click", () => {
      fn();
      els.searchInput.focus();
    });
    return b;
  }
  function renderStatus2(matches3, docCount, q2, tooShort) {
    const box2 = $("searchStatus");
    const count = $("searchCount");
    box2.textContent = "";
    const s = current2();
    const said = q2 && !tooShort ? plural4(matches3, "text match", "text matches") + " in " + plural4(docCount, "doc", "docs") : "";
    if (!s) {
      const want = wantedDocs();
      const est = estimate(want.paths);
      count.textContent = said && openedCount() ? said + " you’ve opened" : "";
      if (!want.paths.length) {
        box2.append(h("span", { text: "No docs have been found in this repository yet." }));
        return;
      }
      const cost = est.bulk ? "about " + plural4(est.calls, "call", "calls") + " to Bitbucket" + (est.setup ? ", plus up to " + est.setup + " the first time for this repository" : "") : plural4(est.calls, "call", "calls") + " to Bitbucket, one per doc";
      const sofar = openedCount() ? "Text matches so far are only from the " + plural4(openedCount(), "doc", "docs") + " you’ve opened. " : "No text is searched yet. ";
      const all3 = allDocs(want.paths.length);
      box2.append(
        h("span", { text: sofar + all3.charAt(0).toUpperCase() + all3.slice(1) + (want.paths.length === 1 ? " takes " : " take ") + cost + "." }),
        action("Search " + all3, true, download)
      );
      return;
    }
    const total = s.wanted.length - s.skipped.size;
    const rest = left(s);
    const head2 = shortHead(s);
    const at = head2 ? " at " + head2 : "";
    count.textContent = said;
    if (s.busy) {
      box2.append(
        h("span", { text: "Downloading docs: " + s.docs.size + " of " + total + " · " + plural4(s.calls, "call", "calls") + " so far" }),
        action("Stop", false, () => stopDownload(s))
      );
      return;
    }
    const links = s.skipped.size ? " " + plural4(s.skipped.size, "file that only links to another was", "files that only link to another were") + " left out." : "";
    const more = links + (s.listComplete ? "" : " The list of docs for this repository is incomplete, so there may be others.");
    if (!rest.length) {
      box2.append(h("span", { text: "Searched " + allDocs(total) + at + " · " + plural4(s.calls, "call", "calls") + " used." + more }), action("Refresh", false, download));
      return;
    }
    const bulk = rest.filter((p) => !s.single.has(p)).length;
    const why = s.error ? " " + friendly(s.error) : "";
    box2.append(h("span", { class: s.error ? "warn" : "", text: "Searched " + s.docs.size + " of " + plural4(total, "doc", "docs") + at + ". " + plural4(rest.length, "doc was", "docs were") + " not searched." + why + more }));
    if (bulk || s.error) box2.append(action("Try again", true, () => {
      void resume(s, false);
    }));
    else box2.append(action("Fetch the other " + rest.length + " (" + plural4(rest.length, "call", "calls") + ")", true, () => {
      void resume(s, true);
    }));
  }
  function hover(btn2, i) {
    btn2.addEventListener("click", () => choose2(i));
    btn2.addEventListener("mousemove", () => {
      if (active2 !== i) {
        active2 = i;
        renderSearch(true);
      }
    });
  }
  function hitRow(hit, i) {
    const on = i === active2;
    const btn2 = h("button", { type: "button", class: "sr-hit" + (on ? " active" : ""), id: "sr-" + i, role: "option", "aria-selected": String(on), tabindex: "-1" }, [
      h("span", { class: "sr-line mono", text: String(hit.line) }),
      h("span", { class: "sr-text" }, [hit.before, h("mark", { text: hit.match }), hit.after])
    ]);
    hover(btn2, i);
    return btn2;
  }
  function nameRow(row, i) {
    if (row.kind === "hit") return null;
    const on = i === active2;
    let main;
    let sub;
    if (row.kind === "heading") {
      main = h("span", { class: "pk-name" }, ["# ", row.m ? markText(row.text, row.m.idx, 0) : row.text]);
      sub = h("span", { class: "pk-sub", text: "In this doc" });
    } else {
      const p = row.node.path;
      const cut = p.lastIndexOf("/") + 1;
      main = h("span", { class: "pk-name" }, [row.m ? markText(p.slice(cut), row.m.idx, cut) : p.slice(cut)]);
      const dir = p.slice(0, Math.max(0, cut - 1));
      const note2 = p === state.current ? "open now" : row.node.linked ? row.node.found ? "found by name" : "linked" : "";
      sub = h("span", { class: "pk-sub" }, [dir ? row.m ? markText(dir, row.m.idx, 0) : dir : "repository root", note2 ? " · " + note2 : ""]);
    }
    const btn2 = h("button", { type: "button", class: "pk-row compact" + (on ? " active" : ""), id: "sr-" + i, role: "option", "aria-selected": String(on), tabindex: "-1" }, [
      h("span", { class: "pk-ico", "aria-hidden": "true", html: svg(row.kind === "heading" ? "hash" : "file", 15) }),
      h("span", { class: "pk-text" }, [main, sub]),
      on ? h("kbd", { text: "↵" }) : null
    ]);
    hover(btn2, i);
    return btn2;
  }
  function unbroken(m) {
    return !m.idx.length || (m.idx[m.idx.length - 1] ?? 0) - (m.idx[0] ?? 0) === m.idx.length - 1;
  }
  function names(q2, headingOnly, typed, strict) {
    const known = knownFiles();
    const out = { files: [], headings: [] };
    if (!headingOnly) {
      if (q2) {
        const scored2 = [];
        const words2 = q2.toLowerCase().split(/\s+/);
        for (const n of known) {
          const lower = n.path.toLowerCase();
          if (words2.length > 1 && !words2.every((w) => lower.includes(w))) continue;
          const m = fuzzy(q2, n.path);
          if (m && (!strict || unbroken(m))) scored2.push({ row: { kind: "file", node: n, m }, score: m.score + (DOC_RE.test(n.name) ? 60 : 0) });
        }
        out.files = scored2.sort((a, b) => b.score - a.score).map((x) => x.row);
      } else {
        out.files = known.filter((n) => DOC_RE.test(n.name)).sort((a, b) => a.path < b.path ? -1 : 1).map((n) => ({ kind: "file", node: n, m: null }));
      }
    }
    if (!typed) return out;
    const scored = [];
    for (const el2 of docHeadings()) {
      const text3 = (el2.textContent ?? "").trim();
      if (!text3) continue;
      if (!q2) {
        scored.push({ row: { kind: "heading", el: el2, text: text3, m: null }, score: 0 });
        continue;
      }
      const m = fuzzy(q2, text3);
      if (m && (!strict || unbroken(m))) scored.push({ row: { kind: "heading", el: el2, text: text3, m }, score: m.score });
    }
    if (q2) scored.sort((a, b) => b.score - a.score);
    out.headings = scored.map((x) => x.row);
    return out;
  }
  function nameGroup(list2, title, group, shown2, what) {
    if (!group.length) return;
    list2.append(h("div", { class: "pk-group", role: "presentation", text: title }));
    for (const row of group.slice(0, shown2)) {
      const btn2 = nameRow(row, rows.length);
      if (!btn2) continue;
      list2.append(btn2);
      rows.push(row);
    }
    const more = moreLine(group.length, shown2, what);
    if (more) list2.append(h("div", { class: "sr-more names", text: more }));
  }
  function docBlock(list2, d) {
    list2.append(h("div", { class: "sr-doc" }, [
      h("span", { class: "sr-ico", "aria-hidden": "true", html: svg("file", 14) }),
      h("span", { class: "sr-title", text: d.title }),
      h("span", { class: "sr-path mono", text: d.path }),
      d.exact ? h("span", { class: "sr-n", text: String(d.count) }) : null
    ]));
    for (const hit of d.hits) {
      list2.append(hitRow(hit, rows.length));
      rows.push({ kind: "hit", path: d.path, hit });
    }
    if (d.exact && d.count > d.hits.length) list2.append(h("div", { class: "sr-more", text: "and " + (d.count - d.hits.length) + " more in this doc" }));
  }
  function plainHeading(text3) {
    return text3.replace(/[*_`]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
  }
  function typedParts() {
    const typed = els.searchInput.value.trim();
    const headingOnly = typed.startsWith("#");
    return { typed, headingOnly, nameQuery: headingOnly ? typed.slice(1).trim() : typed };
  }
  function renderSearch(keepScroll) {
    if (els.search.hidden) return;
    const list2 = els.searchList;
    const scroll = list2.scrollTop;
    list2.textContent = "";
    rows = [];
    const s = current2();
    const raw = els.searchInput.value;
    const t = typedParts();
    const pool = s ? s.docs : openedDocs();
    const r = searchDocs(t.headingOnly ? [] : pool.values(), t.headingOnly ? "" : raw);
    const textShown = r.exact.length + r.words.length > 0;
    const found2 = names(t.nameQuery, t.headingOnly, t.typed, textShown);
    $("searchScope").textContent = (state.repo?.slug ?? "") + " @ " + (state.ref ?? "");
    if (t.headingOnly) {
      $("searchStatus").textContent = "";
      $("searchCount").textContent = "";
    } else renderStatus2(r.matches, r.exact.length, r.query, r.tooShort);
    $("searchAllKey").hidden = !!s || t.headingOnly;
    const shownDocs = r.exact.slice(0, DOCS_SHOWN).concat(r.words.slice(0, LOOSE_SHOWN));
    const listed2 = /* @__PURE__ */ new Set();
    for (const d of shownDocs) {
      if (d.path !== state.current) continue;
      for (const hit of d.hits) {
        const m = /^\s*#{1,6}\s+(.*?)\s*#*\s*$/.exec(hit.before + hit.match + hit.after);
        if (m) listed2.add(plainHeading(m[1] ?? ""));
      }
    }
    const headings = found2.headings.filter((row) => row.kind !== "heading" || !listed2.has(plainHeading(row.text)));
    nameGroup(list2, t.nameQuery ? "Files by name" : "Docs in this repository", found2.files, textShown ? FILES_WITH_TEXT : NAMES_ALONE, "file");
    nameGroup(list2, "Headings in this doc", headings, textShown ? HEADINGS_WITH_TEXT : HEADINGS_SHOWN, "heading");
    if (t.headingOnly && !rows.length) list2.append(h("div", { class: "pk-note", text: t.nameQuery ? "No heading in this doc matches “" + t.nameQuery + "”" : "This doc has no headings." }));
    if (r.query && r.tooShort && !rows.length) list2.append(h("div", { class: "pk-note", text: "Type at least 2 characters." }));
    if (textShown && rows.length) list2.append(h("div", { class: "pk-group", role: "presentation", text: "Text in docs" }));
    for (const d of r.exact.slice(0, DOCS_SHOWN)) docBlock(list2, d);
    if (r.exact.length > DOCS_SHOWN) list2.append(h("div", { class: "sr-more", text: "and " + (r.exact.length - DOCS_SHOWN) + " more docs. Add a word to narrow it down." }));
    if (r.words.length) {
      list2.append(h("div", { class: "pk-group", role: "presentation", text: "Has all the words, but not as this exact phrase" }));
      for (const d of r.words.slice(0, LOOSE_SHOWN)) docBlock(list2, d);
    }
    if (r.query && !r.tooShort && !textShown && !(s && s.busy)) {
      const whole = s && !left(s).length && s.listComplete;
      const scope = !s ? "the docs you’ve opened" : whole ? "any of the " + plural4(s.docs.size, "doc", "docs") : "the " + plural4(s.docs.size, "doc", "docs") + " searched";
      list2.append(h("div", { class: "pk-note" }, [
        h("div", { class: "pk-note-title", text: "“" + raw.trim() + "” isn’t in " + scope }),
        h("div", { text: whole ? "That is every doc in the app’s list for this branch, searched for that exact text." : "That is not every doc, so it may still be in one that wasn’t searched." })
      ]));
    }
    if (active2 >= rows.length) active2 = Math.max(0, rows.length - 1);
    els.searchInput.setAttribute("aria-activedescendant", rows.length ? "sr-" + active2 : "");
    if (keepScroll) list2.scrollTop = scroll;
  }
  function choose2(i) {
    const row = rows[i];
    if (!row) return;
    if (row.kind === "heading") {
      closeSearch();
      scrollToEl(row.el);
      return;
    }
    if (row.kind === "file") {
      closeSearch();
      const path = row.node.path;
      if (opensInApp(row.node.path)) {
        void openDoc(path);
        return;
      }
      revealPath(path);
      renderTree();
      void copyLink(webUrl(path));
      return;
    }
    const s = current2();
    const doc = (s ? s.docs : openedDocs()).get(row.path);
    const find = { line: row.hit.line, query: row.hit.match };
    closeSearch();
    void openDoc(row.path, doc ? { text: doc.text, find } : { find });
  }
  function openSearch(query2) {
    if (!state.repo) {
      openPicker();
      return;
    }
    if (els.search.hidden) {
      closeOverlays("picker", "branchMenu");
      lastFocus = document.activeElement;
      els.search.hidden = false;
    }
    if (typeof query2 === "string") els.searchInput.value = query2;
    els.searchInput.placeholder = "Search " + state.repo.slug + ": a file, text in its docs, or # for headings";
    active2 = 0;
    renderSearch();
    els.searchInput.focus();
    els.searchInput.select();
  }
  function closeSearch() {
    if (els.search.hidden) return;
    els.search.hidden = true;
    if (lastFocus instanceof HTMLElement && document.contains(lastFocus)) lastFocus.focus();
    else els.searchBtn.focus();
  }
  function move2(delta) {
    if (!rows.length) return;
    active2 = (active2 + delta + rows.length) % rows.length;
    renderSearch(true);
    $("sr-" + active2).scrollIntoView({ block: "nearest" });
  }
  function onSearchKey(e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      move2(1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      move2(-1);
    } else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      closeSearch();
    } else if (e.key === "Tab") {
      e.preventDefault();
    } else if (e.key === "Enter") {
      e.preventDefault();
      const fresh = !current2() && !typedParts().headingOnly;
      if (fresh && (e.shiftKey || !rows.length)) {
        download();
        return;
      }
      if (!e.shiftKey) choose2(active2);
    }
  }
  function bindSearch() {
    $("searchDlgIcon").innerHTML = svg("search", 18);
    $("searchIcon").innerHTML = svg("search", 16);
    $("filterIcon").innerHTML = svg("filter", 14);
    els.searchBtn.addEventListener("click", () => openSearch());
    els.searchInput.addEventListener("input", () => {
      active2 = 0;
      renderSearch();
    });
    watchDownloads(renderSearch);
    els.searchInput.addEventListener("keydown", onSearchKey);
    els.search.addEventListener("mousedown", (e) => {
      if (e.target === els.search) closeSearch();
      else if (e.target !== els.searchInput) e.preventDefault();
    });
  }

  // src/js/shortcuts.ts
  var MAC = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  var MOD = MAC ? "⌘" : "Ctrl";
  var GROUPS = [
    ["Find", [
      [[MOD, "K"], "Switch repository, or reopen a recent doc"],
      [["S"], "Search: files by name, headings in this doc (type #), text in docs"],
      [[MOD, "P"], "The same search"],
      [["/"], "Filter the sidebar’s file list by name"]
    ]],
    ["Read", [
      [["["], "Hide or show the sidebar"],
      [["W"], "Wide or narrow reading width"],
      [["P"], "Present the doc as slides"],
      [MAC ? ["⌘", "["] : ["Alt", "←"], "Back"],
      [MAC ? ["⌘", "]"] : ["Alt", "→"], "Forward"]
    ]],
    ["In a diagram, after selecting part of it", [
      [["J"], "Sequence diagram: previous step"],
      [["L"], "Sequence diagram: next step"],
      [["K"], "Sequence diagram: play or pause"],
      [["D"], "Flowchart: everything downstream of the selected box"],
      [["U"], "Flowchart: everything upstream of it"],
      [["Esc"], "Back to the plain diagram"]
    ]],
    ["Review a branch with a pull request", [
      [["]"], "Next comment thread"],
      [["["], "Previous comment thread"]
    ]],
    ["Anywhere", [
      [["?"], "Show this list"],
      [["Esc"], "Close a dialog, diagram or slides"]
    ]]
  ];
  var dialog = null;
  var opener = null;
  function build() {
    const close2 = h("button", { type: "button", class: "icon-btn ghost sm", "aria-label": "Close shortcuts (Esc)", html: svg("x", 16) });
    close2.addEventListener("click", closeShortcuts);
    const body = h("div", { class: "dialog-list keys-list" });
    for (const [title, rows2] of GROUPS) {
      body.append(h("div", { class: "pk-group", text: title }));
      const dl = h("dl", { class: "keys-rows" });
      for (const [keys, what] of rows2) {
        dl.append(h("div", null, [h("dt", null, keys.map((k) => h("kbd", { text: k }))), h("dd", { text: what })]));
      }
      body.append(dl);
    }
    const box2 = h("div", { class: "dialog keys-dialog", role: "dialog", "aria-modal": "true", "aria-labelledby": "keysTitle" }, [
      h("div", { class: "keys-head" }, [h("h2", { id: "keysTitle", text: "Keyboard shortcuts" }), close2]),
      body
    ]);
    const overlay = h("div", { class: "overlay", id: "keys", hidden: true }, [box2]);
    overlay.addEventListener("mousedown", (e) => {
      if (e.target === overlay) closeShortcuts();
    });
    els.app.append(overlay);
    return overlay;
  }
  function shortcutsOpen() {
    return !!dialog && !dialog.hidden;
  }
  function openShortcuts() {
    dialog ??= build();
    if (!dialog.hidden) return;
    opener = document.activeElement;
    dialog.hidden = false;
    dialog.querySelector("button")?.focus();
  }
  function closeShortcuts() {
    if (!dialog || dialog.hidden) return;
    dialog.hidden = true;
    if (opener instanceof HTMLElement && document.contains(opener)) opener.focus();
  }
  function onShortcutsKey(e) {
    if (!shortcutsOpen()) return false;
    if (e.key === "Escape" || e.key === "?") {
      e.preventDefault();
      closeShortcuts();
    } else if (e.key === "Tab") {
      e.preventDefault();
      dialog?.querySelector("button")?.focus();
    }
    return true;
  }

  // src/js/main.ts
  function bindUI() {
    els.menuBtn.innerHTML = svg("menu", 18);
    $("repoIcon").innerHTML = svg("book", 16);
    $("repoChev").innerHTML = svg("chevD", 16);
    $("branchIcon").innerHTML = svg("branch", 12, 2);
    $("pickerIcon").innerHTML = svg("search", 18);
    bindViewer();
    bindSlides();
    bindGlossary();
    bindTermPeek();
    initReview();
    bindSearch();
    document.addEventListener("click", onDocumentClick, true);
    document.addEventListener("auxclick", (e) => {
      if (e.target.closest && e.target.closest("a")) e.preventDefault();
    }, true);
    document.addEventListener("submit", (e) => e.preventDefault(), true);
    document.addEventListener("mouseover", (e) => {
      const a = e.target instanceof Element ? e.target.closest("a") : null;
      if (a && els.doc.contains(a)) showLinkStatus(a);
    });
    document.addEventListener("mouseout", (e) => {
      const a = e.target instanceof Element ? e.target.closest("a") : null;
      if (a && (!e.relatedTarget || !a.contains(e.relatedTarget))) hideLinkStatus();
    });
    document.addEventListener("focusin", (e) => {
      const a = e.target instanceof Element ? e.target.closest("a") : null;
      if (a && els.doc.contains(a)) showLinkStatus(a);
      else hideLinkStatus();
    });
    document.addEventListener("mousedown", (e) => {
      if (!els.branchMenu.hidden && !els.branchMenu.contains(e.target) && !els.branchChip.contains(e.target)) closeBranchMenu();
    });
    document.addEventListener("keydown", (e) => {
      if (e.defaultPrevented) return;
      if (!els.viewer.hidden) {
        onViewerKey(e);
        return;
      }
      if (onShortcutsKey(e)) return;
      if (onSlidesKey(e)) return;
      if (onBranchMenuKey(e)) return;
      const mod = e.metaKey || e.ctrlKey;
      const key = e.key.toLowerCase();
      if (mod && key === "k") {
        e.preventDefault();
        closeSearch();
        if (els.picker.hidden) openPicker();
        else closePicker();
        return;
      }
      if (mod && !e.altKey && (key === "p" && !e.shiftKey || key === "f" && e.shiftKey)) {
        e.preventDefault();
        closePicker();
        if (els.search.hidden) openSearch();
        else closeSearch();
        return;
      }
      const overlayOpen2 = !els.picker.hidden || !els.search.hidden;
      if (key === "s" && !mod && !e.altKey && !isTyping(e.target) && !overlayOpen2 && state.repo) {
        e.preventDefault();
        openSearch();
        return;
      }
      if (!overlayOpen2 && !isTyping(e.target)) {
        if (e.altKey && !mod && e.key === "ArrowLeft" || e.metaKey && e.key === "[") {
          e.preventDefault();
          goBack3();
          return;
        }
        if (e.altKey && !mod && e.key === "ArrowRight" || e.metaKey && e.key === "]") {
          e.preventDefault();
          goForward2();
          return;
        }
      }
      if (e.key === "/" && !isTyping(e.target) && !overlayOpen2) {
        e.preventDefault();
        if (window.matchMedia("(max-width: 760px)").matches) openDrawer();
        else if (state.prefs.sideCollapsed) setSideCollapsed(false, false);
        els.filter.focus();
        return;
      }
      if (e.key === "?" && !mod && !e.altKey && !isTyping(e.target) && !overlayOpen2) {
        e.preventDefault();
        openShortcuts();
        return;
      }
      if (e.key === "[" && !mod && !e.altKey && !isTyping(e.target) && !overlayOpen2) {
        e.preventDefault();
        toggleSide(false);
        return;
      }
      if ((e.key === "w" || e.key === "W") && !mod && !e.altKey && !isTyping(e.target) && !overlayOpen2) {
        e.preventDefault();
        toggleWidth();
        return;
      }
      if ((e.key === "p" || e.key === "P") && !mod && !e.altKey && !isTyping(e.target) && !overlayOpen2 && state.current) {
        e.preventDefault();
        openSlides();
        return;
      }
      if (e.key === "Escape") {
        if (!els.search.hidden) closeSearch();
        else if (!els.picker.hidden) closePicker();
        else if (els.app.classList.contains("side-open")) closeDrawer();
      }
    });
    els.repoBtn.addEventListener("click", openPicker);
    els.branchChip.addEventListener("click", () => {
      if (els.branchMenu.hidden) openBranchMenu();
      else closeBranchMenu(true);
    });
    els.branchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        void applyOtherRef();
      }
    });
    els.branchInput.addEventListener("input", () => {
      els.branchErr.textContent = "";
    });
    window.addEventListener("resize", () => {
      if (!els.branchMenu.hidden) placeBranchMenu();
    });
    els.sizeBtn.addEventListener("click", cycleSize);
    els.main.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    source().subscribe(renderStatus);
    els.themeBtn.addEventListener("click", toggleTheme);
    els.widthBtn.addEventListener("click", toggleWidth);
    els.bannerClose.addEventListener("click", () => {
      els.banner.hidden = true;
    });
    els.menuBtn.addEventListener("click", () => toggleSide(true));
    els.sideHide.addEventListener("click", () => setSideCollapsed(true, true));
    bindResizer();
    window.addEventListener("resize", applySide);
    els.scrim.addEventListener("click", closeDrawer);
    els.filter.addEventListener("input", () => {
      setFilter(els.filter.value.trim().toLowerCase());
      renderTree();
    });
    for (const b of els.side.querySelectorAll(".seg button")) {
      b.addEventListener("click", () => {
        setMode(b.getAttribute("data-mode") === "all" ? "all" : "docs");
        if (state.mode === "all") loadOpenDirs();
        renderTree();
      });
    }
    els.pickerInput.addEventListener("input", () => {
      picker.active = 0;
      renderPicker();
    });
    els.pickerInput.addEventListener("keydown", onPickerKey);
    els.picker.addEventListener("mousedown", (e) => {
      if (e.target === els.picker) closePicker();
    });
    window.addEventListener("error", (e) => showBanner(e.message || "Script error"));
    window.addEventListener("unhandledrejection", (e) => {
      const r = e.reason;
      showBanner(describe(r));
    });
  }
  function run2(workspace) {
    els.repoWs.textContent = workspace + " /";
    els.pickerWs.textContent = workspace;
    applyTheme();
    applyWidth();
    applySize();
    bindUI();
    applySide();
    registerOverlay("search", closeSearch);
    registerOverlay("picker", closePicker);
    registerOverlay("branchMenu", () => closeBranchMenu());
    registerSearch(openSearch);
    wireNavigation({ openDoc: openDoc2, openRepo: openRepo3, leaveRepo: leaveRepo2, recordNav: recordNav2, goBack: goBack3, goForward: goForward2, restart: () => void start(), reloadRepos: () => void loadRepos(), showDoc: showDoc2 });
    void start();
  }
  async function runDemo() {
    const snap2 = await loadSnapshot("./snapshot.json");
    const only = snap2.repos.length === 1 ? snap2.repos[0]?.repo.slug : void 0;
    const demoHost = localHost(demoStorage(), "repo-docs-demo:", snap2.viewer, only ? { prefs: { lastRepo: only } } : {});
    setHost(() => demoHost);
    setSource(snapshotSource(snap2, { parseLink: parseBitbucketUrl }));
    run2(snap2.workspace);
  }
  if (true) {
    runDemo().catch((e) => showBanner(describe(e)));
  } else {
    setHost(() => window.workbench ?? null);
    setSource(bitbucketSource({ workspace: "Example", memo: sourceMemo }));
    run2("Example");
  }
})();

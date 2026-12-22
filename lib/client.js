window.__ModuleLoader__.load({id:"dsh-plugin-sidebar-categories",factory:require=>{var module={exports:{}};var exports=module.exports;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client.jsx
var client_exports = {};
__export(client_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(client_exports);
var import_react = __toESM(require("react"), 1);
var import_dsh_client_ui_slots = null;
try {
  import_dsh_client_ui_slots = require("@deepseek-ai/dsh-client-ui-slots");
} catch {
  import_dsh_client_ui_slots = null;
}

// src/model.mjs
var GROUPS = Object.freeze(["work", "manage", "develop"]);
var STORAGE_KEY = "dsh-sidebar-categories:v1";
var API_BASE = "/api/dsh-sidebar-categories";
var FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);
function sanitizeAssignments(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  return Object.fromEntries(
    Object.entries(raw).filter(([key, group]) => key && !FORBIDDEN_KEYS.has(key) && GROUPS.includes(group))
  );
}
function defaultGroup(panel) {
  const text = `${panel.id} ${panel.label}`.toLowerCase();
  if (/forge|terminal|debug|developer|开发|终端|调试/.test(text)) return "develop";
  if (/^(plugins|skills|skill-center)$/.test(panel.id) || /插件|技能中心|skill center/.test(text)) return "manage";
  return "work";
}
function groupFor(panel, assignments) {
  const value = Object.hasOwn(assignments, panel.id) ? assignments[panel.id] : void 0;
  return GROUPS.includes(value) ? value : defaultGroup(panel);
}
function parsePreferences(raw) {
  const fallback = { selected: "work", assignments: {}, revision: 0 };
  try {
    const value = JSON.parse(raw);
    if (!value || typeof value !== "object") return fallback;
    const revision = typeof value.revision === "number" && Number.isInteger(value.revision) && value.revision >= 0 ? value.revision : 0;
    return {
      selected: GROUPS.includes(value.selected) ? value.selected : "work",
      assignments: sanitizeAssignments(value.assignments),
      revision
    };
  } catch {
    return fallback;
  }
}
function writeLocalCache(selected, assignments, revision) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ selected, assignments, revision }));
    return true;
  } catch {
    return false;
  }
}
function hiddenLabels(panels, preferences) {
  const counts = /* @__PURE__ */ new Map();
  for (const panel of panels) counts.set(panel.label, (counts.get(panel.label) ?? 0) + 1);
  return panels.filter((panel) => counts.get(panel.label) === 1 && groupFor(panel, preferences.assignments) !== preferences.selected).map((panel) => panel.label);
}
function cssString(value) {
  return '"' + String(value).replace(/[\x00-\x1f\x7f"\\]/g, (character) => "\\" + character.charCodeAt(0).toString(16) + " ") + '"';
}
function panelHideRule(label) {
  const q = cssString(label);
  return [
    `[data-sidebar-scrollport] > nav > div:has(button[aria-label=${q}])`,
    `[data-sidebar-scrollport] > nav > div:has(a[aria-label=${q}])`,
    `[data-sidebar-scrollport] > nav > div:has(button[title=${q}])`,
    `[data-sidebar-scrollport] > nav > button[aria-label=${q}]`,
    `[data-sidebar-scrollport] > nav > a[aria-label=${q}]`,
    `[data-sidebar-scrollport] nav > div:has(> button[aria-label=${q}])`,
    `[data-sidebar-scrollport] nav > div:has(> a[aria-label=${q}])`,
    `[data-sidebar-scrollport] nav li:has(> button[aria-label=${q}])`,
    `[data-sidebar-scrollport] nav li:has(> a[aria-label=${q}])`
  ].join(",") + "{display:none!important}";
}

// src/style.css
var style_default = ".dsc-session-stack { display:flex; flex:1 1 auto; flex-direction:column; width:100%; min-width:0; gap:9px; }\n.dsc-original-session { display:flex; align-items:center; gap:6px; width:100%; }\n.dsc-original-session > [data-slot] { display:flex; flex:1; min-width:0; gap:6px; }\n.dsc-categories { display:flex; align-items:center; gap:4px; width:100%; }\n.dsc-tabs { display:flex; flex:1; min-width:0; padding:3px; gap:2px; border-radius:12px; background:var(--dsw-alias-interactive-bg-hover, var(--dsw-alias-bg-subtle, rgba(127,127,127,0.1))); }\n.dsc-tabs button, .dsc-config { border:0; background:transparent; color:var(--dsw-alias-label-secondary, var(--dsw-alias-text-secondary, rgba(127,127,127,0.85))); cursor:pointer; }\n.dsc-tabs button { display:flex; flex:1; align-items:center; justify-content:center; gap:5px; min-width:0; padding:7px 3px; border-radius:9px; font:inherit; font-size:13px; white-space:nowrap; }\n.dsc-tabs button[aria-pressed=true] { background:var(--dsw-alias-button-elevated-fill, var(--dsw-alias-bg-layer, var(--dsw-alias-bg-elevated, Canvas))); color:var(--dsw-alias-label-primary, var(--dsw-alias-text-primary, inherit)); box-shadow:0 1px 3px var(--dsw-alias-border-l3, var(--dsw-alias-border-subtle, var(--dsw-alias-border-default, rgba(127,127,127,0.2)))); font-weight:550; }\n.dsc-tabs button:hover, .dsc-config:hover { color:var(--dsw-alias-label-primary, var(--dsw-alias-text-primary, inherit)); background:var(--dsw-alias-interactive-bg-hover, var(--dsw-alias-bg-subtle, rgba(127,127,127,0.1))); }\n.dsc-config { flex:none; display:grid; place-items:center; width:27px; height:30px; border-radius:8px; }\n.dsc-session-stack button:focus-visible, .dsc-dialog select:focus-visible { outline:2px solid var(--dsw-alias-label-primary, var(--dsw-alias-text-primary, currentColor)); outline-offset:2px; }\n.dsc-empty { padding:6px 8px; color:var(--dsw-alias-label-secondary, var(--dsw-alias-text-secondary, rgba(127,127,127,0.85))); font-size:12px; }\n.dsc-dialog { box-sizing:border-box; width:min(460px,calc(100vw - 32px)); max-height:80vh; padding:24px; border:1px solid var(--dsw-alias-border-l3, var(--dsw-alias-border-subtle, var(--dsw-alias-border-default, rgba(127,127,127,0.2)))); border-radius:18px; background:var(--dsw-alias-button-elevated-fill, var(--dsw-alias-bg-layer, var(--dsw-alias-bg-elevated, Canvas))); color:var(--dsw-alias-label-primary, var(--dsw-alias-text-primary, inherit)); font:inherit; }\n.dsc-dialog::backdrop { background:rgb(0 0 0 / 30%); }\n.dsc-dialog h2 { margin:0 0 12px; font-size:19px; font-weight:600; }\n.dsc-dialog p { margin:0 0 20px; font-size:13px; line-height:1.65; color:var(--dsw-alias-label-secondary, var(--dsw-alias-text-secondary, rgba(127,127,127,0.85))); }\n.dsc-assignments { max-height:45vh; overflow:auto; }\n.dsc-assignment { display:flex; align-items:center; justify-content:space-between; gap:16px; padding:10px 0; font-size:14px; }\n.dsc-assignment span { overflow:hidden; text-overflow:ellipsis; }\n.dsc-dialog select { flex:none; padding:6px 12px; border:1px solid var(--dsw-alias-border-l3, var(--dsw-alias-border-subtle, var(--dsw-alias-border-default, rgba(127,127,127,0.2)))); border-radius:8px; color:inherit; background:var(--dsw-alias-button-elevated-fill, var(--dsw-alias-bg-layer, var(--dsw-alias-bg-elevated, Canvas))); font:inherit; }\n.dsc-sync-row { display:flex; align-items:center; justify-content:space-between; gap:12px; margin:14px 0 0; font-size:12px; line-height:1.5; color:var(--dsw-alias-label-secondary, var(--dsw-alias-text-secondary, rgba(127,127,127,0.85))); }\n.dsc-sync-row.dsc-sync-error { color:#dc2626; }\n.dsc-sync-row button { flex:none; padding:4px 10px; border:1px solid var(--dsw-alias-border-l3, var(--dsw-alias-border-subtle, var(--dsw-alias-border-default, rgba(127,127,127,0.2)))); border-radius:7px; font:inherit; font-size:12px; background:transparent; color:var(--dsw-alias-label-primary, var(--dsw-alias-text-primary, inherit)); cursor:pointer; }\n.dsc-dialog-actions { display:flex; justify-content:space-between; gap:12px; padding-top:22px; }\n.dsc-dialog-actions button { padding:8px 14px; border:1px solid var(--dsw-alias-border-l3, var(--dsw-alias-border-subtle, var(--dsw-alias-border-default, rgba(127,127,127,0.2)))); border-radius:9px; font:inherit; font-size:13px; background:transparent; color:inherit; cursor:pointer; }\n.dsc-dialog-actions .dsc-done { background:var(--dsw-alias-interactive-bg-hover, var(--dsw-alias-bg-subtle, rgba(127,127,127,0.1))); font-weight:550; }\n";

// src/client.jsx
var import_jsx_runtime = require("react/jsx-runtime");
var NS = "sidebar-categories";
var zh = {
  work: "工作",
  manage: "个人",
  develop: "开发",
  categories: "功能分类",
  settings: "设置入口分类",
  title: "入口分类",
  hint: "为每个入口选择分类。分类归属保存在服务端并在多端同步；当前选中标签页保留在本浏览器。",
  done: "完成",
  reset: "恢复默认分类",
  storage: "浏览器未允许写入本地缓存，分类仍会通过服务端同步。",
  syncing: "正在与服务端同步…",
  synced: "已与服务端同步（多端一致）",
  migrated: "已将原浏览器分类自动迁移至服务端。",
  syncError: "同步到服务端失败，请确认插件后端已重启加载；修改未保存到其他设备。",
  retry: "重试同步"
};
var en = {
  work: "Work",
  manage: "Personal",
  develop: "Develop",
  categories: "Navigation categories",
  settings: "Organize entries",
  title: "Organize entries",
  hint: "Choose a category for each entry. Category assignments sync across devices via the server; the active tab stays local to this browser.",
  done: "Done",
  reset: "Reset categories",
  storage: "Local cache is unavailable. Assignments still sync via the server.",
  syncing: "Syncing with server…",
  synced: "Synced with server",
  migrated: "Migrated existing browser categories to the server.",
  syncError: "Failed to sync with the server. Make sure the plugin backend has restarted; changes were not saved across devices.",
  retry: "Retry sync"
};
var inject = ["slots", "locale"];
function apply(ctx) {
  const noop = () => {};
  const subscribeLocale = (listener) => typeof ctx.locale?.subscribe === "function" ? ctx.locale.subscribe(listener) : noop;
  const localeSnapshot = () => typeof ctx.locale?.getSnapshot === "function" ? ctx.locale.getSnapshot() : "";
  if (typeof ctx.locale?.register === "function") {
    const registerLocale = () => ctx.locale.register(NS, { zh, en });
    if (typeof ctx.effect === "function") ctx.effect(registerLocale, "sidebar-categories:locale");
    else registerLocale();
  }
  const boundT = typeof ctx.locale?.bind === "function" ? ctx.locale.bind(NS) : null;
  const t = (key) => {
    if (boundT) {
      try {
        const val = boundT(key);
        if (typeof val === "string" && val && val !== `${NS}.${key}` && val !== key) return val;
      } catch {
      }
    }
    const rawLang = localeSnapshot();
    const langStr = typeof rawLang === "string" ? rawLang : rawLang?.locale ?? rawLang?.lang ?? (typeof navigator !== "undefined" ? navigator.language : "zh");
    const dict = String(langStr || "zh").toLowerCase().startsWith("en") ? en : zh;
    return dict[key] ?? zh[key] ?? key;
  };
  ctx.slots.inject("sidebar.session.action", () => {
    let snapshot = [];
    const listeners = /* @__PURE__ */ new Set();
    const resolveLabel = (options) => {
      const fn = import_dsh_client_ui_slots && import_dsh_client_ui_slots.resolveSlotLabel;
      if (typeof fn === "function") {
        try {
          const resolved = fn(options.label);
          if (resolved != null && resolved !== "") return resolved;
        } catch {
        }
      }
      return typeof options.label === "string" && options.label ? options.label : options.id;
    };
    const sync = () => {
      const entries = typeof ctx.slots?.entriesOfSlot === "function" ? ctx.slots.entriesOfSlot("sidebar.panellist") ?? [] : [];
      const next = entries.map((entry) => {
        const options = entry?.options ?? entry ?? {};
        if (!options.id) return null;
        return {
          id: options.id,
          label: resolveLabel(options),
          order: options.order ?? 0
        };
      }).filter(Boolean).sort((a, b) => a.order - b.order);
      if (JSON.stringify(snapshot) === JSON.stringify(next)) return;
      snapshot = next;
      for (const listener of listeners) listener();
    };
    const panelsSource = { subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }, getSnapshot: () => snapshot };
    sync();
    const unsubscribePanels = typeof ctx.slots?.subscribe === "function" ? ctx.slots.subscribe("sidebar.panellist", sync) : noop;
    const unsubscribeLocale = subscribeLocale(sync);
    function CategoryNavigation({ children, wide, collapsed, usePanelInfo }) {
      const isWide = typeof wide === "boolean" ? wide : typeof collapsed === "boolean" ? !collapsed : true;
      (0, import_react.useSyncExternalStore)(subscribeLocale, localeSnapshot);
      const allPanels = (0, import_react.useSyncExternalStore)(panelsSource.subscribe, panelsSource.getSnapshot);
      const activePanel = typeof usePanelInfo === "function" ? usePanelInfo((info) => info?.activePanelId) : void 0;
      const initialPrefsRef = (0, import_react.useRef)(null);
      if (!initialPrefsRef.current) {
        try {
          initialPrefsRef.current = parsePreferences(localStorage.getItem(STORAGE_KEY));
        } catch {
          initialPrefsRef.current = parsePreferences(null);
        }
      }
      const [preferences, setPreferences] = (0, import_react.useState)(() => ({
        selected: initialPrefsRef.current.selected,
        assignments: initialPrefsRef.current.assignments
      }));
      const [storageFailed, setStorageFailed] = (0, import_react.useState)(false);
      const [syncState, setSyncState] = (0, import_react.useState)("idle");
      const [editing, setEditing] = (0, import_react.useState)(false);
      const dialog = (0, import_react.useRef)(null);
      const launcher = (0, import_react.useRef)(null);
      const mountedRef = (0, import_react.useRef)(true);
      const selectedRef = (0, import_react.useRef)(initialPrefsRef.current.selected);
      const assignmentsRef = (0, import_react.useRef)(initialPrefsRef.current.assignments);
      const lastConfirmedRef = (0, import_react.useRef)(initialPrefsRef.current.assignments);
      const revisionRef = (0, import_react.useRef)(initialPrefsRef.current.revision);
      const epochRef = (0, import_react.useRef)(0);
      const writeSeqRef = (0, import_react.useRef)(0);
      const inFlightWritesRef = (0, import_react.useRef)(0);
      const writeChainRef = (0, import_react.useRef)(Promise.resolve());
      const pullPromiseRef = (0, import_react.useRef)(null);
      const lastPullAtRef = (0, import_react.useRef)(0);
      const migrationDoneRef = (0, import_react.useRef)(false);
      const group = preferences.selected;
      selectedRef.current = preferences.selected;
      assignmentsRef.current = preferences.assignments;
      (0, import_react.useEffect)(() => {
        mountedRef.current = true;
        return () => {
          mountedRef.current = false;
        };
      }, []);
      const applyServerAssignments = (0, import_react.useCallback)((serverData, nextSyncState = "synced") => {
        const nextAssignments = sanitizeAssignments(serverData?.assignments);
        const nextRevision = typeof serverData?.revision === "number" && Number.isInteger(serverData.revision) && serverData.revision >= 0 ? serverData.revision : revisionRef.current;
        lastConfirmedRef.current = nextAssignments;
        assignmentsRef.current = nextAssignments;
        revisionRef.current = nextRevision;
        const ok = writeLocalCache(selectedRef.current, nextAssignments, nextRevision);
        if (mountedRef.current) {
          setStorageFailed(!ok);
          setSyncState(nextSyncState);
          setPreferences((previous) => {
            if (JSON.stringify(previous.assignments) === JSON.stringify(nextAssignments)) return previous;
            return { ...previous, assignments: nextAssignments };
          });
        }
      }, []);
      const pullFromServer = (0, import_react.useCallback)(async (force = false) => {
        if (inFlightWritesRef.current > 0) return;
        const now = Date.now();
        if (!force && now - lastPullAtRef.current < 1e3) return;
        if (pullPromiseRef.current) return pullPromiseRef.current;
        const fetchEpoch = epochRef.current;
        const task = (async () => {
          try {
            const resp = await fetch(`${API_BASE}/state`, {
              credentials: "same-origin",
              cache: "no-store"
            });
            const json = await resp.json().catch(() => null);
            if (!resp.ok || !json?.ok || !json.data) {
              throw new Error(json?.error || `HTTP ${resp.status}`);
            }
            if (fetchEpoch !== epochRef.current || inFlightWritesRef.current > 0) return;
            lastPullAtRef.current = Date.now();
            const serverData = json.data;
            if (!serverData.initialized && !migrationDoneRef.current && Object.keys(assignmentsRef.current).length > 0) {
              migrationDoneRef.current = true;
              const importResp = await fetch(`${API_BASE}/import`, {
                method: "POST",
                credentials: "same-origin",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ assignments: assignmentsRef.current })
              });
              const importJson = await importResp.json().catch(() => null);
              if (!importResp.ok || !importJson?.ok || !importJson.data) {
                migrationDoneRef.current = false;
                throw new Error(importJson?.error || `HTTP ${importResp.status}`);
              }
              if (fetchEpoch !== epochRef.current || inFlightWritesRef.current > 0) return;
              applyServerAssignments(importJson.data, importJson.imported ? "migrated" : "synced");
              return;
            }
            if (serverData.initialized) {
              migrationDoneRef.current = true;
              applyServerAssignments(serverData, "synced");
            } else if (mountedRef.current) {
              setSyncState("synced");
            }
          } catch {
            if (fetchEpoch === epochRef.current && inFlightWritesRef.current === 0 && mountedRef.current) {
              setSyncState("error");
            }
          } finally {
            pullPromiseRef.current = null;
          }
        })();
        pullPromiseRef.current = task;
        return task;
      }, [applyServerAssignments]);
      const enqueueServerWrite = (0, import_react.useCallback)((endpoint, payload, optimisticAssignments) => {
        epochRef.current += 1;
        const seq = ++writeSeqRef.current;
        inFlightWritesRef.current += 1;
        assignmentsRef.current = optimisticAssignments;
        if (mountedRef.current) {
          setSyncState("syncing");
          setPreferences((previous) => ({ ...previous, assignments: optimisticAssignments }));
        }
        const run = async () => {
          try {
            const resp = await fetch(`${API_BASE}${endpoint}`, {
              method: "POST",
              credentials: "same-origin",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload)
            });
            const json = await resp.json().catch(() => null);
            if (!resp.ok || !json?.ok || !json.data) {
              throw new Error(json?.error || `HTTP ${resp.status}`);
            }
            migrationDoneRef.current = true;
            lastPullAtRef.current = Date.now();
            if (seq === writeSeqRef.current) {
              applyServerAssignments(json.data, "synced");
            } else {
              const confirmed = sanitizeAssignments(json.data.assignments);
              lastConfirmedRef.current = confirmed;
              if (typeof json.data.revision === "number") revisionRef.current = json.data.revision;
            }
          } catch {
            if (seq === writeSeqRef.current) {
              const fallbackAssignments = lastConfirmedRef.current;
              assignmentsRef.current = fallbackAssignments;
              const ok = writeLocalCache(selectedRef.current, fallbackAssignments, revisionRef.current);
              if (mountedRef.current) {
                setStorageFailed(!ok);
                setSyncState("error");
                setPreferences((previous) => ({ ...previous, assignments: fallbackAssignments }));
              }
            }
          } finally {
            inFlightWritesRef.current = Math.max(0, inFlightWritesRef.current - 1);
          }
        };
        writeChainRef.current = writeChainRef.current.catch(() => {}).then(run);
        return writeChainRef.current;
      }, [applyServerAssignments]);
      (0, import_react.useEffect)(() => {
        const ok = writeLocalCache(preferences.selected, lastConfirmedRef.current, revisionRef.current);
        setStorageFailed(!ok);
      }, [preferences.selected]);
      (0, import_react.useEffect)(() => {
        pullFromServer(true);
        const onFocus = () => pullFromServer(false);
        const onVisibility = () => {
          if (document.visibilityState === "visible") pullFromServer(false);
        };
        const timer = window.setInterval(() => {
          if (document.visibilityState !== "hidden") pullFromServer(false);
        }, 2e4);
        window.addEventListener("focus", onFocus);
        document.addEventListener("visibilitychange", onVisibility);
        return () => {
          window.clearInterval(timer);
          window.removeEventListener("focus", onFocus);
          document.removeEventListener("visibilitychange", onVisibility);
        };
      }, [pullFromServer]);
      (0, import_react.useEffect)(() => {
        const syncStorage = (event) => {
          if (event.key !== STORAGE_KEY || inFlightWritesRef.current > 0) return;
          const parsed = parsePreferences(event.newValue);
          if (parsed.revision >= revisionRef.current) {
            lastConfirmedRef.current = parsed.assignments;
            assignmentsRef.current = parsed.assignments;
            revisionRef.current = parsed.revision;
            setPreferences((previous) => {
              if (JSON.stringify(previous.assignments) === JSON.stringify(parsed.assignments)) return previous;
              return { ...previous, assignments: parsed.assignments };
            });
          }
        };
        window.addEventListener("storage", syncStorage);
        return () => window.removeEventListener("storage", syncStorage);
      }, []);
      (0, import_react.useEffect)(() => {
        const panel = allPanels.find((panel2) => panel2.id === activePanel);
        if (panel) setPreferences((previous) => ({ ...previous, selected: groupFor(panel, previous.assignments) }));
      }, [activePanel]);
      (0, import_react.useEffect)(() => {
        if (editing) {
          dialog.current?.showModal();
          pullFromServer(true);
        }
      }, [editing, pullFromServer]);
      (0, import_react.useEffect)(() => {
        if (!isWide) {
          dialog.current?.close();
          setEditing(false);
        }
      }, [isWide]);
      const closeEditor = () => {
        dialog.current?.close();
        setEditing(false);
        launcher.current?.focus();
      };
      const selectGroup = (selected) => setPreferences((previous) => ({ ...previous, selected }));
      const filterCss = isWide ? hiddenLabels(allPanels, preferences).map(panelHideRule).join("\n") : "";
      if (!isWide) return children;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsc-session-stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: style_default + "\n" + filterCss }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsc-original-session", children }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsc-categories", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsc-tabs", role: "group", "aria-label": t("categories"), children: GROUPS.map((key, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              type: "button",
              "aria-pressed": key === group,
              "data-category": key,
              onClick: () => selectGroup(key),
              onKeyDown: (event) => {
                if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
                event.preventDefault();
                const next = event.key === "Home" ? 0 : event.key === "End" ? 2 : (index + (event.key === "ArrowRight" ? 1 : 2)) % 3;
                selectGroup(GROUPS[next]);
                event.currentTarget.parentElement?.querySelectorAll("button")?.[next]?.focus();
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": "true", children: ["\u2637", "\u25A6", "\u2039\u203A"][index] }),
                t(key)
              ]
            },
            key
          )) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "dsc-config", ref: launcher, "aria-label": t("settings"), title: t("settings"), onClick: () => setEditing(true), children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: "15", height: "15", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", "aria-hidden": "true", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 7h16M4 17h16" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "9", cy: "7", r: "3", fill: "var(--dsw-alias-button-elevated-fill, var(--dsw-alias-bg-layer, Canvas))" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "15", cy: "17", r: "3", fill: "var(--dsw-alias-button-elevated-fill, var(--dsw-alias-bg-layer, Canvas))" })
          ] }) })
        ] }),
        editing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dialog", { ref: dialog, className: "dsc-dialog", "aria-labelledby": "dsc-title", onCancel: (event) => {
          event.preventDefault();
          closeEditor();
        }, onClose: () => {
          setEditing(false);
          launcher.current?.focus();
        }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { id: "dsc-title", children: t("title") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t("hint") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dsc-assignments", children: allPanels.map((panel) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "dsc-assignment", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { title: panel.id, children: panel.label }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", { "aria-label": panel.label, value: groupFor(panel, preferences.assignments), onChange: (event) => {
              const value = event.target.value;
              enqueueServerWrite("/assign", { panelId: panel.id, group: value }, { ...assignmentsRef.current, [panel.id]: value });
            }, children: GROUPS.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: key, children: t(key) }, key)) })
          ] }, panel.id)) }),
          syncState !== "idle" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: syncState === "error" ? "dsc-sync-row dsc-sync-error" : "dsc-sync-row", role: "status", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t(syncState === "error" ? "syncError" : syncState) }),
            syncState === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", onClick: () => pullFromServer(true), children: t("retry") })
          ] }),
          storageFailed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { role: "status", children: t("storage") }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsc-dialog-actions", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", onClick: () => enqueueServerWrite("/reset", {}, {}), children: t("reset") }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "dsc-done", onClick: closeEditor, children: t("done") })
          ] })
        ] })
      ] });
    }
    let unregister;
    try {
      unregister = ctx.slots.register({ name: "sidebar.session.action", id: "sidebar-categories", order: -100, locale: NS }, CategoryNavigation);
    } catch (error) {
      if (typeof unsubscribePanels === "function") unsubscribePanels();
      if (typeof unsubscribeLocale === "function") unsubscribeLocale();
      throw error;
    }
    return () => {
      if (typeof unregister === "function") unregister();
      if (typeof unsubscribePanels === "function") unsubscribePanels();
      if (typeof unsubscribeLocale === "function") unsubscribeLocale();
      listeners.clear();
    };
  });
}
return module.exports;}});

(() => {
  "use strict";

  // Storage keys are version-agnostic; the schema version lives in the
  // stored value's `version` field instead.
  const STORAGE_KEY = "local_tile_board_data";
  const SETTINGS_KEY = "local_tile_board_settings";
  const DRAFTS_KEY = "local_tile_board_drafts";
  const BOARD_VERSION = 1;
  const SETTINGS_VERSION = 1;
  const DRAFTS_VERSION = 1;
  const GRID_SIZE = 24;
  const MIN_TILE_WIDTH = 200;
  const MIN_TILE_HEIGHT = 92;
  const CANVAS_MIN_PADDING = 12;

  const TILE_COLORS = [
    {
      id: "orange",
      label: "Orange",
      hex: "#f97316",
      bg: "#261a13",
      border: "rgba(251, 146, 60, 0.28)",
      headerBg: "rgba(249, 115, 22, 0.08)"
    },
    {
      id: "amber",
      label: "Amber",
      hex: "#f59e0b",
      bg: "#231d13",
      border: "rgba(251, 191, 36, 0.28)",
      headerBg: "rgba(245, 158, 11, 0.08)"
    },
    {
      id: "yellow",
      label: "Yellow",
      hex: "#facc15",
      bg: "#232112",
      border: "rgba(250, 204, 21, 0.28)",
      headerBg: "rgba(250, 204, 21, 0.08)"
    },
    {
      id: "lime",
      label: "Lime",
      hex: "#84cc16",
      bg: "#1b2213",
      border: "rgba(163, 230, 53, 0.26)",
      headerBg: "rgba(132, 204, 22, 0.08)"
    },
    {
      id: "sage",
      label: "Sage",
      hex: "#6b9e7e",
      bg: "#151f1a",
      border: "rgba(134, 184, 152, 0.25)",
      headerBg: "rgba(107, 158, 126, 0.08)"
    },
    {
      id: "emerald",
      label: "Emerald",
      hex: "#10b981",
      bg: "#12221d",
      border: "rgba(52, 211, 153, 0.26)",
      headerBg: "rgba(16, 185, 129, 0.08)"
    },
    {
      id: "mint",
      label: "Mint",
      hex: "#6ee7b7",
      bg: "#13231e",
      border: "rgba(110, 231, 183, 0.26)",
      headerBg: "rgba(110, 231, 183, 0.08)"
    },
    {
      id: "teal",
      label: "Teal",
      hex: "#14b8a6",
      bg: "#112222",
      border: "rgba(45, 212, 191, 0.26)",
      headerBg: "rgba(20, 184, 166, 0.08)"
    },
    {
      id: "cyan",
      label: "Cyan",
      hex: "#06b6d4",
      bg: "#122029",
      border: "rgba(34, 211, 238, 0.26)",
      headerBg: "rgba(6, 182, 212, 0.08)"
    },
    {
      id: "sky",
      label: "Sky",
      hex: "#0ea5e9",
      bg: "#121e2b",
      border: "rgba(56, 189, 248, 0.26)",
      headerBg: "rgba(14, 165, 233, 0.08)"
    },
    {
      id: "ice",
      label: "Ice",
      hex: "#7dd3fc",
      bg: "#13202a",
      border: "rgba(125, 211, 252, 0.26)",
      headerBg: "rgba(125, 211, 252, 0.08)"
    },
    {
      id: "steel",
      label: "Steel",
      hex: "#5c7c99",
      bg: "#151c24",
      border: "rgba(124, 156, 186, 0.24)",
      headerBg: "rgba(92, 124, 153, 0.08)"
    },
    {
      id: "blue",
      label: "Blue",
      hex: "#3b82f6",
      bg: "#131c2e",
      border: "rgba(96, 165, 250, 0.28)",
      headerBg: "rgba(59, 130, 246, 0.09)"
    },
    {
      id: "indigo",
      label: "Indigo",
      hex: "#6366f1",
      bg: "#161b2e",
      border: "rgba(99, 102, 241, 0.3)",
      headerBg: "rgba(99, 102, 241, 0.09)"
    },
    {
      id: "violet",
      label: "Violet",
      hex: "#8b5cf6",
      bg: "#1c172b",
      border: "rgba(167, 139, 250, 0.28)",
      headerBg: "rgba(139, 92, 246, 0.09)"
    },
    {
      id: "lavender",
      label: "Lavender",
      hex: "#b8a8e8",
      bg: "#1c1929",
      border: "rgba(184, 168, 232, 0.26)",
      headerBg: "rgba(184, 168, 232, 0.08)"
    },
    {
      id: "fuchsia",
      label: "Fuchsia",
      hex: "#d946ef",
      bg: "#221629",
      border: "rgba(232, 121, 249, 0.28)",
      headerBg: "rgba(217, 70, 239, 0.09)"
    },
    {
      id: "pink",
      label: "Pink",
      hex: "#ec4899",
      bg: "#241624",
      border: "rgba(244, 114, 182, 0.28)",
      headerBg: "rgba(236, 72, 153, 0.08)"
    },
    {
      id: "rose",
      label: "Rose",
      hex: "#f43f5e",
      bg: "#25161b",
      border: "rgba(251, 113, 133, 0.28)",
      headerBg: "rgba(244, 63, 94, 0.09)"
    },
    {
      id: "red",
      label: "Red",
      hex: "#ef4444",
      bg: "#261617",
      border: "rgba(248, 113, 113, 0.28)",
      headerBg: "rgba(239, 68, 68, 0.09)"
    },
    {
      id: "silver",
      label: "Silver",
      hex: "#94a3b8",
      bg: "#191e28",
      border: "rgba(186, 198, 214, 0.24)",
      headerBg: "rgba(148, 163, 184, 0.07)"
    },
    {
      id: "slate",
      label: "Slate",
      hex: "#64748b",
      bg: "#171b26",
      border: "rgba(148, 163, 184, 0.22)",
      headerBg: "rgba(148, 163, 184, 0.05)"
    },
    {
      id: "graphite",
      label: "Graphite",
      hex: "#52525b",
      bg: "#15161a",
      border: "rgba(113, 113, 122, 0.28)",
      headerBg: "rgba(113, 113, 122, 0.07)"
    },
    {
      id: "stone",
      label: "Stone",
      hex: "#857f78",
      bg: "#1d1b19",
      border: "rgba(168, 162, 158, 0.24)",
      headerBg: "rgba(133, 127, 120, 0.07)"
    }
  ];

  const TILE_COLOR_MAP = new Map(TILE_COLORS.map((c) => [c.id, c]));
  const VALID_COLOR_IDS = new Set(TILE_COLORS.map((c) => c.id));
  const PORT_SIDES = ["top", "right", "bottom", "left"];
  const VALID_SIDES = new Set(PORT_SIDES);
  const VALID_CONN_TYPES = new Set(["arrow", "solid", "dotted-arrow", "dotted"]);
  const ARROW_CONN_TYPES = new Set(["arrow", "dotted-arrow"]);
  const DOTTED_CONN_TYPES = new Set(["dotted", "dotted-arrow"]);
  const SVG_NS = "http://www.w3.org/2000/svg";

  // ==================== DOM REFERENCES ====================
  const tabsBarWrap = document.getElementById("tabsBarWrap");
  const tabsBar = document.getElementById("tabsBar");
  const tabsScrollLeftBtn = document.getElementById("tabsScrollLeftBtn");
  const tabsScrollRightBtn = document.getElementById("tabsScrollRightBtn");
  const tabsMenuWrap = document.getElementById("tabsMenuWrap");
  const tabsMenuBtn = document.getElementById("tabsMenuBtn");
  const tabsMenuPopover = document.getElementById("tabsMenuPopover");
  const addTabBtn = document.getElementById("addTabBtn");
  const autoSaveToggleBtn = document.getElementById("autoSaveToggleBtn");
  const manualSaveBtn = document.getElementById("manualSaveBtn");
  const manualSaveLabel = document.getElementById("manualSaveLabel");
  const discardChangesBtn = document.getElementById("discardChangesBtn");
  const snapToggleBtn = document.getElementById("snapToggleBtn");
  const exportPngBtn = document.getElementById("exportPngBtn");
  const exportBtn = document.getElementById("exportBtn");
  const importBtn = document.getElementById("importBtn");
  const importFileInput = document.getElementById("importFileInput");
  const resetBtn = document.getElementById("resetBtn");
  const newTileBtn = document.getElementById("newTileBtn");
  const helpBtn = document.getElementById("helpBtn");

  const canvasViewport = document.getElementById("canvasViewport");
  const canvasSurface = document.getElementById("canvasSurface");
  const connectionsLayer = document.getElementById("connectionsLayer");
  const canvasEmpty = document.getElementById("canvasEmpty");
  const statusStats = document.getElementById("statusStats");
  const savedIndicator = document.getElementById("savedIndicator");

  // Tile Modal
  const tileModalBackdrop = document.getElementById("tileModalBackdrop");
  const tileModalTitle = document.getElementById("tileModalTitle");
  const tileModalCloseBtn = document.getElementById("tileModalCloseBtn");
  const tileModalCancelBtn = document.getElementById("tileModalCancelBtn");
  const tileModalSubmitBtn = document.getElementById("tileModalSubmitBtn");
  const modalDraftMeta = document.getElementById("modalDraftMeta");
  const tileForm = document.getElementById("tileForm");
  const tileTitleInput = document.getElementById("tileTitleInput");
  const tileBodyInput = document.getElementById("tileBodyInput");
  const modalColorPicker = document.getElementById("modalColorPicker");
  const modalSizeRow = document.getElementById("modalSizeRow");
  const modalSizeMeta = document.getElementById("modalSizeMeta");
  const resetAutoSizeBtn = document.getElementById("resetAutoSizeBtn");
  const insertCheckboxBtn = document.getElementById("insertCheckboxBtn");
  const insertBoldBtn = document.getElementById("insertBoldBtn");
  const insertCodeBtn = document.getElementById("insertCodeBtn");

  // Help Modal
  const helpModalBackdrop = document.getElementById("helpModalBackdrop");
  const helpModalCloseBtn = document.getElementById("helpModalCloseBtn");
  const helpModalDoneBtn = document.getElementById("helpModalDoneBtn");

  // Confirm Modal
  const confirmModalBackdrop = document.getElementById("confirmModalBackdrop");
  const confirmModalTitle = document.getElementById("confirmModalTitle");
  const confirmModalMessage = document.getElementById("confirmModalMessage");
  const confirmModalCloseBtn = document.getElementById("confirmModalCloseBtn");
  const confirmCancelBtn = document.getElementById("confirmCancelBtn");
  const confirmAcceptBtn = document.getElementById("confirmAcceptBtn");

  // Color Popover, Connection Toolbar & Toast
  const colorPopover = document.getElementById("colorPopover");
  const connToolbar = document.getElementById("connToolbar");
  const connTypeButtons = Array.from(connToolbar.querySelectorAll(".conn-type-btn"));
  const connFlipBtn = document.getElementById("connFlipBtn");
  const connDeleteBtn = document.getElementById("connDeleteBtn");
  const toastContainer = document.getElementById("toastContainer");

  const isFirstVisit = (() => {
    try {
      return localStorage.getItem(SETTINGS_KEY) === null;
    } catch (err) {
      // Storage unavailable — treat as first visit so the intro is shown
      return true;
    }
  })();

  const settings = loadSettings();
  let board = loadBoard();
  let tileDrafts = loadDrafts();
  let editingTileId = null;
  let pendingCoords = null;
  let modalSelectedColor = "slate";
  let modalResetAutoSize = false;
  let renamingTabId = null;
  let activeColorPopoverTileId = null;
  let selectedConnId = null;
  let hasUnsavedChanges = false;
  let confirmCallback = null;
  let saveIndicatorTimeout = null;

  // ==================== UTILITIES ====================
  function uid(prefix = "id") {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return `${prefix}-${window.crypto.randomUUID().slice(0, 8)}`;
    }
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function snapValue(value) {
    return Math.round(value / GRID_SIZE) * GRID_SIZE;
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function getActiveTab() {
    let tab = board.tabs.find((t) => t.id === board.activeTabId);
    if (!tab && board.tabs.length > 0) {
      tab = board.tabs[0];
      board.activeTabId = tab.id;
    }
    return tab || null;
  }

  function getMaxZIndex(tab) {
    if (!tab || !tab.tiles.length) return 1;
    return tab.tiles.reduce((max, tile) => Math.max(max, tile.zIndex || 1), 1);
  }

  function formatTimestamp(ms) {
    const date = new Date(ms);
    if (Number.isNaN(date.getTime())) return "Unknown";
    return date.toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit"
    });
  }

  function formatFullTimestamp(ms) {
    const date = new Date(ms);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short"
    });
  }

  function getTileFooterText(tile) {
    const created = tile.createdAt || Date.now();
    const updated = tile.updatedAt || created;
    const isUpdated = updated - created >= 1000;
    return {
      label: isUpdated
        ? `Updated ${formatTimestamp(updated)}`
        : `Created ${formatTimestamp(created)}`,
      tooltip: `Created: ${formatFullTimestamp(created)}\nUpdated: ${formatFullTimestamp(updated)}`
    };
  }

  // Compute smart default width based on header & body content length
  function computeDefaultWidth(title, body) {
    const titleLen = (title || "").trim().length;
    const bodyText = (body || "").trim();

    if (!bodyText) {
      // Compact header-only tile
      return clamp(Math.round(140 + titleLen * 7.5), 210, 330);
    }

    const lines = bodyText.split(/\r?\n/);
    const maxLineLen = lines.reduce((m, line) => Math.max(m, line.length), 0);
    const totalLen = bodyText.length + titleLen;

    const fromLines = 150 + Math.min(maxLineLen, 55) * 4.6;
    const fromLength = 215 + Math.sqrt(totalLen) * 8.5;
    const fromTitle = 140 + titleLen * 6.5;

    return clamp(Math.round(Math.max(fromLines, fromLength, fromTitle)), 230, 420);
  }

  // ==================== PERSISTENCE ====================
  // Settings (auto-save & snap-to-grid) live in their own storage key so they
  // survive board clears and are not part of JSON exports/imports.
  function loadSettings() {
    try {
      const saved = localStorage.getItem(SETTINGS_KEY);
      if (!saved) return { snapToGrid: false, autoSave: true };
      const parsed = JSON.parse(saved);
      // Future schema migrations would branch on parsed.version here
      return {
        snapToGrid: Boolean(parsed?.snapToGrid),
        autoSave: parsed?.autoSave === undefined ? true : Boolean(parsed.autoSave)
      };
    } catch (err) {
      console.error("Failed to load settings:", err);
      return { snapToGrid: false, autoSave: true };
    }
  }

  function saveSettings() {
    try {
      localStorage.setItem(
        SETTINGS_KEY,
        JSON.stringify({
          version: SETTINGS_VERSION,
          snapToGrid: settings.snapToGrid,
          autoSave: settings.autoSave
        })
      );
    } catch (err) {
      console.error("Failed to save settings:", err);
    }
  }

  function loadDrafts() {
    try {
      const saved = localStorage.getItem(DRAFTS_KEY);
      if (!saved) return {};
      const parsed = JSON.parse(saved);
      const rawDrafts = parsed && typeof parsed.drafts === "object" ? parsed.drafts : {};
      const clean = {};
      Object.entries(rawDrafts).forEach(([tileId, draft]) => {
        if (!draft || typeof draft !== "object") return;
        clean[tileId] = {
          title: typeof draft.title === "string" ? draft.title : "",
          body: typeof draft.body === "string" ? draft.body : "",
          color: VALID_COLOR_IDS.has(draft.color) ? draft.color : "slate",
          resetAutoSize: Boolean(draft.resetAutoSize),
          updatedAt: typeof draft.updatedAt === "number" ? draft.updatedAt : Date.now()
        };
      });
      return clean;
    } catch (err) {
      console.error("Failed to load drafts:", err);
      return {};
    }
  }

  function saveDrafts() {
    try {
      if (Object.keys(tileDrafts).length === 0) {
        localStorage.removeItem(DRAFTS_KEY);
        return;
      }
      localStorage.setItem(
        DRAFTS_KEY,
        JSON.stringify({
          version: DRAFTS_VERSION,
          drafts: tileDrafts
        })
      );
    } catch (err) {
      console.error("Failed to save drafts:", err);
    }
  }

  function findTileById(tileId) {
    if (!tileId) return null;
    for (const tab of board.tabs) {
      const tile = tab.tiles.find((t) => t.id === tileId);
      if (tile) return tile;
    }
    return null;
  }

  function isDraftDirty(tile, draft) {
    if (!tile || !draft) return false;
    const hasCustomSize = tile.width !== null || tile.height !== null;
    return (
      draft.title !== tile.title ||
      draft.body !== (tile.body || "") ||
      draft.color !== (tile.color || "slate") ||
      (Boolean(draft.resetAutoSize) && hasCustomSize)
    );
  }

  function getDraftForTile(tile) {
    if (!tile) return null;
    const draft = tileDrafts[tile.id];
    if (!draft) return null;
    if (!isDraftDirty(tile, draft)) {
      delete tileDrafts[tile.id];
      saveDrafts();
      return null;
    }
    return draft;
  }

  function updateTileDraftBadge(tileId) {
    const tileEl = canvasSurface.querySelector(`.tile[data-tile-id="${tileId}"]`);
    if (!tileEl) return;
    const header = tileEl.querySelector(".tile-header");
    if (!header) return;
    const existingBadge = header.querySelector(".tile-draft-badge");
    const tile = findTileById(tileId);
    const hasDraft = Boolean(tile && getDraftForTile(tile));

    if (hasDraft && !existingBadge) {
      const badge = document.createElement("span");
      badge.className = "tile-draft-badge";
      badge.textContent = "Draft";
      badge.title = "Uncommitted changes saved — open to resume editing";
      header.insertBefore(badge, header.querySelector(".tile-actions"));
    } else if (!hasDraft && existingBadge) {
      existingBadge.remove();
    }
  }

  function syncTileDraft() {
    if (!editingTileId) return;
    const tile = findTileById(editingTileId);
    if (!tile) return;

    const draft = {
      title: tileTitleInput.value,
      body: tileBodyInput.value,
      color: modalSelectedColor,
      resetAutoSize: Boolean(modalResetAutoSize),
      updatedAt: Date.now()
    };

    const dirty = isDraftDirty(tile, draft);

    if (dirty) {
      tileDrafts[editingTileId] = draft;
      saveDrafts();
      modalDraftMeta.textContent = "Unsaved changes";
      modalDraftMeta.hidden = false;
    } else if (tileDrafts[editingTileId]) {
      delete tileDrafts[editingTileId];
      saveDrafts();
      modalDraftMeta.hidden = true;
    } else {
      modalDraftMeta.hidden = true;
    }
    updateTileDraftBadge(editingTileId);
  }

  function clearTileDraft(tileId) {
    if (!tileId || !tileDrafts[tileId]) return;
    delete tileDrafts[tileId];
    saveDrafts();
    updateTileDraftBadge(tileId);
  }

  function clearAllDrafts() {
    tileDrafts = {};
    try {
      localStorage.removeItem(DRAFTS_KEY);
    } catch (err) {
      console.error("Failed to clear drafts:", err);
    }
  }

  function createDefaultBoard() {
    const tab1Id = uid("tab");
    return {
      version: BOARD_VERSION,
      activeTabId: tab1Id,
      tabs: [
        {
          id: tab1Id,
          name: "Board 1",
          tiles: [],
          connections: []
        }
      ]
    };
  }

  function normalizeBoard(raw) {
    if (!raw || typeof raw !== "object" || !Array.isArray(raw.tabs) || raw.tabs.length === 0) {
      return createDefaultBoard();
    }

    const tabs = raw.tabs
      .filter((t) => t && typeof t === "object")
      .map((t, idx) => {
        const tiles = Array.isArray(t.tiles)
          ? t.tiles
              .filter((tile) => tile && typeof tile === "object")
              .map((tile, tIdx) => {
                const created = Number(tile.createdAt) || Date.now();
                const updated = Number(tile.updatedAt) || created;
                return {
                  id: typeof tile.id === "string" && tile.id ? tile.id : uid("tile"),
                  title: typeof tile.title === "string" && tile.title.trim() ? tile.title.trim() : "Untitled tile",
                  body: typeof tile.body === "string" ? tile.body : "",
                  color: VALID_COLOR_IDS.has(tile.color) ? tile.color : "slate",
                  x: Number.isFinite(Number(tile.x)) ? Math.max(CANVAS_MIN_PADDING, Number(tile.x)) : 48,
                  y: Number.isFinite(Number(tile.y)) ? Math.max(CANVAS_MIN_PADDING, Number(tile.y)) : 48,
                  width:
                    tile.width !== null && Number.isFinite(Number(tile.width))
                      ? Math.max(MIN_TILE_WIDTH, Number(tile.width))
                      : null,
                  height:
                    tile.height !== null && Number.isFinite(Number(tile.height))
                      ? Math.max(MIN_TILE_HEIGHT, Number(tile.height))
                      : null,
                  zIndex: Number.isFinite(Number(tile.zIndex)) ? Number(tile.zIndex) : tIdx + 1,
                  createdAt: created,
                  updatedAt: updated
                };
              })
          : [];

        const tileIdSet = new Set(tiles.map((tile) => tile.id));
        const connections = Array.isArray(t.connections)
          ? t.connections
              .filter(
                (c) =>
                  c &&
                  typeof c === "object" &&
                  tileIdSet.has(c.fromTileId) &&
                  tileIdSet.has(c.toTileId) &&
                  c.fromTileId !== c.toTileId
              )
              .map((c) => ({
                id: typeof c.id === "string" && c.id ? c.id : uid("conn"),
                fromTileId: c.fromTileId,
                fromSide: VALID_SIDES.has(c.fromSide) ? c.fromSide : "right",
                toTileId: c.toTileId,
                toSide: VALID_SIDES.has(c.toSide) ? c.toSide : "left",
                type: VALID_CONN_TYPES.has(c.type) ? c.type : "arrow"
              }))
          : [];

        return {
          id: typeof t.id === "string" && t.id ? t.id : uid("tab"),
          name: typeof t.name === "string" && t.name.trim() ? t.name.trim() : `Tab ${idx + 1}`,
          tiles,
          connections
        };
      });

    if (tabs.length === 0) {
      return createDefaultBoard();
    }

    const activeTabId = tabs.some((t) => t.id === raw.activeTabId) ? raw.activeTabId : tabs[0].id;
    return {
      version: BOARD_VERSION,
      activeTabId,
      tabs
    };
  }

  function loadBoard() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        const fresh = createDefaultBoard();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
        return fresh;
      }
      return normalizeBoard(JSON.parse(saved));
    } catch (err) {
      console.error("Failed to load board:", err);
      return createDefaultBoard();
    }
  }

  function updateSaveUI() {
    autoSaveToggleBtn.setAttribute("aria-pressed", String(settings.autoSave));
    manualSaveBtn.hidden = settings.autoSave;
    discardChangesBtn.hidden = settings.autoSave;

    savedIndicator.classList.remove("unsaved", "manual-clean");

    if (settings.autoSave) {
      savedIndicator.textContent = "Auto-saved locally";
      return;
    }

    manualSaveBtn.classList.toggle("has-changes", hasUnsavedChanges);
    manualSaveBtn.disabled = !hasUnsavedChanges;
    discardChangesBtn.disabled = !hasUnsavedChanges;
    manualSaveLabel.textContent = hasUnsavedChanges ? "Save*" : "Saved";

    if (hasUnsavedChanges) {
      savedIndicator.textContent = "Unsaved changes";
      savedIndicator.classList.add("unsaved");
      savedIndicator.style.opacity = "1";
    } else {
      savedIndicator.textContent = "Manual save • Up to date";
      savedIndicator.classList.add("manual-clean");
      savedIndicator.style.opacity = "0.85";
    }
  }

  function commitBoardToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(board));
      hasUnsavedChanges = false;
      updateSaveUI();
      savedIndicator.style.opacity = "1";
      clearTimeout(saveIndicatorTimeout);
      saveIndicatorTimeout = setTimeout(() => {
        if (!hasUnsavedChanges) {
          savedIndicator.style.opacity = "0.75";
        }
      }, 1200);
      return true;
    } catch (err) {
      console.error("Failed to save board:", err);
      savedIndicator.textContent = "Storage error";
      showToast("Could not save to localStorage (quota exceeded or blocked).");
      return false;
    }
  }

  function saveBoard() {
    if (settings.autoSave) {
      commitBoardToStorage();
    } else {
      hasUnsavedChanges = true;
      updateSaveUI();
    }
  }

  // ==================== SAFE MARKDOWN RENDERER ====================
  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeUrl(url) {
    const trimmed = url.trim();
    if (/^(https?:\/\/|mailto:|\/|#)/i.test(trimmed)) {
      return escapeHtml(trimmed);
    }
    return "#";
  }

  function formatInlineMarkdown(rawText) {
    // Protect inline code spans first
    const codeTokens = [];
    let text = rawText.replace(/`([^`]+)`/g, (_, code) => {
      const idx = codeTokens.length;
      codeTokens.push(`<code>${escapeHtml(code)}</code>`);
      return `\u0000CODE${idx}\u0000`;
    });

    // Protect links [label](url)
    const linkTokens = [];
    text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
      const idx = linkTokens.length;
      const safeUrl = sanitizeUrl(url);
      linkTokens.push(
        `<a href="${safeUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`
      );
      return `\u0000LINK${idx}\u0000`;
    });

    text = escapeHtml(text);

    // Bold, italic, strikethrough
    text = text.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    text = text.replace(/__([^_]+)__/g, "<strong>$1</strong>");
    text = text.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    text = text.replace(/_([^_]+)_/g, "<em>$1</em>");
    text = text.replace(/~~([^~]+)~~/g, "<del>$1</del>");

    // Restore links and inline code
    text = text.replace(/\u0000LINK(\d+)\u0000/g, (_, i) => linkTokens[Number(i)]);
    text = text.replace(/\u0000CODE(\d+)\u0000/g, (_, i) => codeTokens[Number(i)]);

    return text;
  }

  function renderMarkdown(markdownText) {
    if (!markdownText || !markdownText.trim()) return "";

    const lines = markdownText.replace(/\r\n/g, "\n").split("\n");
    const htmlParts = [];
    let i = 0;
    let checkboxIndex = 0;

    while (i < lines.length) {
      const line = lines[i];

      // Fenced code block ```
      if (/^```/.test(line.trim())) {
        const codeLines = [];
        i++;
        while (i < lines.length && !/^```/.test(lines[i].trim())) {
          codeLines.push(escapeHtml(lines[i]));
          i++;
        }
        i++; // skip closing ```
        htmlParts.push(`<pre><code>${codeLines.join("\n")}</code></pre>`);
        continue;
      }

      // Blank line
      if (!line.trim()) {
        i++;
        continue;
      }

      // Headings
      const headingMatch = line.match(/^(#{1,3})\s+(.+)$/);
      if (headingMatch) {
        const level = headingMatch[1].length;
        htmlParts.push(`<h${level}>${formatInlineMarkdown(headingMatch[2])}</h${level}>`);
        i++;
        continue;
      }

      // Blockquote
      if (/^>\s?/.test(line)) {
        const quoteLines = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) {
          quoteLines.push(formatInlineMarkdown(lines[i].replace(/^>\s?/, "")));
          i++;
        }
        htmlParts.push(`<blockquote>${quoteLines.join("<br />")}</blockquote>`);
        continue;
      }

      // Checklist items: - [ ] or - [x] (or * [ ])
      if (/^\s*[-*]\s+\[( |x|X)\]\s*(.*)$/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*[-*]\s+\[( |x|X)\]\s*(.*)$/.test(lines[i])) {
          const match = lines[i].match(/^\s*[-*]\s+\[( |x|X)\]\s*(.*)$/);
          const checked = match[1].toLowerCase() === "x";
          const content = formatInlineMarkdown(match[2]);
          const idx = checkboxIndex++;
          items.push(
            `<li class="task-item${checked ? " checked" : ""}">` +
              `<input type="checkbox" class="task-checkbox" data-cb-index="${idx}"${checked ? " checked" : ""} aria-label="Toggle checklist item" />` +
              `<span>${content}</span>` +
              `</li>`
          );
          i++;
        }
        htmlParts.push(`<ul class="checklist">${items.join("")}</ul>`);
        continue;
      }

      // Unordered list
      if (/^\s*[-*]\s+(.+)$/.test(line)) {
        const items = [];
        while (
          i < lines.length &&
          /^\s*[-*]\s+(.+)$/.test(lines[i]) &&
          !/^\s*[-*]\s+\[( |x|X)\]\s*/.test(lines[i])
        ) {
          const match = lines[i].match(/^\s*[-*]\s+(.+)$/);
          items.push(`<li>${formatInlineMarkdown(match[1])}</li>`);
          i++;
        }
        htmlParts.push(`<ul>${items.join("")}</ul>`);
        continue;
      }

      // Ordered list
      if (/^\s*\d+\.\s+(.+)$/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*\d+\.\s+(.+)$/.test(lines[i])) {
          const match = lines[i].match(/^\s*\d+\.\s+(.+)$/);
          items.push(`<li>${formatInlineMarkdown(match[1])}</li>`);
          i++;
        }
        htmlParts.push(`<ol>${items.join("")}</ol>`);
        continue;
      }

      // Paragraph (collect consecutive non-block lines)
      const paraLines = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^```/.test(lines[i].trim()) &&
        !/^(#{1,3})\s+/.test(lines[i]) &&
        !/^>\s?/.test(lines[i]) &&
        !/^\s*[-*]\s+/.test(lines[i]) &&
        !/^\s*\d+\.\s+/.test(lines[i])
      ) {
        paraLines.push(formatInlineMarkdown(lines[i]));
        i++;
      }
      htmlParts.push(`<p>${paraLines.join("<br />")}</p>`);
    }

    return htmlParts.join("");
  }

  // Toggle the N-th checkbox outside fenced code blocks in markdown source
  function toggleCheckboxInMarkdown(markdownText, targetIndex) {
    const lines = markdownText.replace(/\r\n/g, "\n").split("\n");
    let inFence = false;
    let cbIdx = 0;

    for (let i = 0; i < lines.length; i++) {
      if (/^```/.test(lines[i].trim())) {
        inFence = !inFence;
        continue;
      }
      if (inFence) continue;

      const match = lines[i].match(/^(\s*[-*]\s+\[)( |x|X)(\]\s*.*)$/);
      if (match) {
        if (cbIdx === targetIndex) {
          const nextMark = match[2].toLowerCase() === "x" ? " " : "x";
          lines[i] = `${match[1]}${nextMark}${match[3]}`;
          return lines.join("\n");
        }
        cbIdx++;
      }
    }
    return markdownText;
  }

  // ==================== RENDERING: TABS ====================
  function updateTabsOverflow() {
    const maxScroll = Math.max(0, tabsBar.scrollWidth - tabsBar.clientWidth);
    const isOverflowing = maxScroll > 1;
    const atStart = tabsBar.scrollLeft <= 1;
    const atEnd = tabsBar.scrollLeft >= maxScroll - 1;

    tabsScrollLeftBtn.hidden = !isOverflowing;
    tabsScrollRightBtn.hidden = !isOverflowing;
    tabsMenuWrap.hidden = !isOverflowing;

    tabsScrollLeftBtn.disabled = atStart;
    tabsScrollRightBtn.disabled = atEnd;

    tabsBarWrap.classList.toggle("has-overflow-left", isOverflowing && !atStart);
    tabsBarWrap.classList.toggle("has-overflow-right", isOverflowing && !atEnd);

    if (!isOverflowing && !tabsMenuPopover.hidden) {
      closeTabsMenu();
    }
  }

  function scrollTabIntoView(tabId, { behavior = "auto" } = {}) {
    if (!tabId) return;
    const escapedId =
      typeof CSS !== "undefined" && typeof CSS.escape === "function"
        ? CSS.escape(tabId)
        : tabId.replace(/"/g, '\\"');
    const targetEl = tabsBar.querySelector(`.tab-item[data-tab-id="${escapedId}"]`);
    if (!targetEl) return;

    const barRect = tabsBar.getBoundingClientRect();
    const tabRect = targetEl.getBoundingClientRect();
    const margin = 12;

    if (tabRect.left < barRect.left + margin) {
      tabsBar.scrollBy({ left: tabRect.left - barRect.left - margin, behavior });
    } else if (tabRect.right > barRect.right - margin) {
      tabsBar.scrollBy({ left: tabRect.right - barRect.right + margin, behavior });
    }
    updateTabsOverflow();
  }

  function renderTabsMenu() {
    tabsMenuPopover.innerHTML = "";
    board.tabs.forEach((tab) => {
      const isActive = tab.id === board.activeTabId;
      const item = document.createElement("button");
      item.type = "button";
      item.className = `tabs-menu-item${isActive ? " active" : ""}`;
      item.setAttribute("role", "menuitem");
      if (isActive) item.setAttribute("aria-current", "true");

      const nameSpan = document.createElement("span");
      nameSpan.className = "tabs-menu-item-name";
      nameSpan.textContent = tab.name;
      item.appendChild(nameSpan);

      const countSpan = document.createElement("span");
      countSpan.className = "tabs-menu-item-count";
      countSpan.textContent = String(tab.tiles.length);
      item.appendChild(countSpan);

      item.addEventListener("click", () => {
        closeTabsMenu();
        if (board.activeTabId !== tab.id) {
          board.activeTabId = tab.id;
          closeColorPopover();
          closeConnToolbar();
          saveBoard();
          renderAll();
        }
        requestAnimationFrame(() => scrollTabIntoView(tab.id, { behavior: "smooth" }));
      });

      tabsMenuPopover.appendChild(item);
    });
  }

  function openTabsMenu() {
    renderTabsMenu();
    tabsMenuPopover.hidden = false;
    tabsMenuBtn.setAttribute("aria-expanded", "true");
  }

  function closeTabsMenu() {
    tabsMenuPopover.hidden = true;
    tabsMenuBtn.setAttribute("aria-expanded", "false");
  }

  function renderTabs() {
    const prevScrollLeft = tabsBar.scrollLeft;
    tabsBar.innerHTML = "";

    board.tabs.forEach((tab) => {
      const isActive = tab.id === board.activeTabId;
      const isRenaming = tab.id === renamingTabId;

      const tabEl = document.createElement("div");
      tabEl.className = `tab-item${isActive ? " active" : ""}`;
      tabEl.setAttribute("role", "tab");
      tabEl.setAttribute("aria-selected", String(isActive));
      tabEl.dataset.tabId = tab.id;

      if (isRenaming) {
        const input = document.createElement("input");
        input.type = "text";
        input.className = "tab-rename-input";
        input.value = tab.name;
        input.maxLength = 40;
        input.setAttribute("aria-label", "Rename tab");

        let committed = false;
        const commitRename = () => {
          if (committed) return;
          committed = true;
          const nextName = input.value.trim();
          if (nextName && nextName !== tab.name) {
            tab.name = nextName;
            saveBoard();
          }
          renamingTabId = null;
          renderTabs();
        };

        input.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            commitRename();
          } else if (e.key === "Escape") {
            e.preventDefault();
            renamingTabId = null;
            renderTabs();
          }
        });
        input.addEventListener("blur", commitRename);
        input.addEventListener("click", (e) => e.stopPropagation());

        tabEl.appendChild(input);
        tabsBar.appendChild(tabEl);
        requestAnimationFrame(() => {
          scrollTabIntoView(tab.id, { behavior: "auto" });
          input.focus();
          input.select();
        });
        return;
      }

      const labelSpan = document.createElement("span");
      labelSpan.className = "tab-label";
      labelSpan.textContent = tab.name;
      labelSpan.title =
        board.tabs.length > 1
          ? `${tab.name} (double-click to rename, drag to reorder)`
          : `${tab.name} (double-click to rename)`;
      tabEl.appendChild(labelSpan);

      const countSpan = document.createElement("span");
      countSpan.className = "tab-count";
      countSpan.textContent = String(tab.tiles.length);
      tabEl.appendChild(countSpan);

      const actions = document.createElement("span");
      actions.className = "tab-actions";

      const renameBtn = document.createElement("button");
      renameBtn.type = "button";
      renameBtn.className = "tab-action-btn";
      renameBtn.title = "Rename tab";
      renameBtn.setAttribute("aria-label", `Rename ${tab.name}`);
      renameBtn.innerHTML = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"></path></svg>`;
      renameBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        renamingTabId = tab.id;
        renderTabs();
      });
      actions.appendChild(renameBtn);

      if (board.tabs.length > 1) {
        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "tab-action-btn delete";
        delBtn.title = "Delete tab";
        delBtn.setAttribute("aria-label", `Delete ${tab.name}`);
        delBtn.innerHTML = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
        delBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          handleDeleteTab(tab.id);
        });
        actions.appendChild(delBtn);
      }

      tabEl.appendChild(actions);

      tabEl.addEventListener("click", () => {
        if (board.activeTabId !== tab.id) {
          board.activeTabId = tab.id;
          closeColorPopover();
          closeConnToolbar();
          saveBoard();
          renderAll();
        }
        requestAnimationFrame(() => scrollTabIntoView(tab.id, { behavior: "smooth" }));
      });

      tabEl.addEventListener("dblclick", (e) => {
        e.stopPropagation();
        renamingTabId = tab.id;
        renderTabs();
      });

      if (board.tabs.length > 1) {
        attachTabReorderBehavior(tabEl, tab);
      }

      tabsBar.appendChild(tabEl);
    });

    tabsBar.scrollLeft = prevScrollLeft;
    if (!tabsMenuPopover.hidden) renderTabsMenu();
    updateTabsOverflow();
  }

  function attachTabReorderBehavior(tabEl, tab) {
    tabEl.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      if (e.target.closest(".tab-action-btn")) return;

      const startX = e.clientX;
      const startY = e.clientY;
      const sourceIndex = board.tabs.findIndex((t) => t.id === tab.id);
      if (sourceIndex === -1) return;

      let hasDragged = false;
      let dropIndex = null;

      const clearIndicators = () => {
        tabsBar.querySelectorAll(".tab-item.drop-before, .tab-item.drop-after").forEach((el) => {
          el.classList.remove("drop-before", "drop-after");
        });
      };

      const onPointerMove = (moveEvent) => {
        const dx = moveEvent.clientX - startX;
        const dy = moveEvent.clientY - startY;

        if (!hasDragged) {
          if (Math.hypot(dx, dy) < 5) return;
          hasDragged = true;
          tabEl.classList.add("dragging");
          tabsBar.classList.add("is-reordering-tabs");
          window.getSelection()?.removeAllRanges();
        }

        // Gently auto-scroll tabs bar when dragging near overflowing edges
        const barRect = tabsBar.getBoundingClientRect();
        const edgeThreshold = 24;
        if (moveEvent.clientX < barRect.left + edgeThreshold) {
          tabsBar.scrollLeft -= 8;
        } else if (moveEvent.clientX > barRect.right - edgeThreshold) {
          tabsBar.scrollLeft += 8;
        }

        const items = Array.from(tabsBar.querySelectorAll(".tab-item"));
        let insertBeforeIdx = items.length;
        for (let i = 0; i < items.length; i++) {
          const rect = items[i].getBoundingClientRect();
          if (moveEvent.clientX < rect.left + rect.width / 2) {
            insertBeforeIdx = i;
            break;
          }
        }

        clearIndicators();
        dropIndex = insertBeforeIdx;

        if (dropIndex !== sourceIndex && dropIndex !== sourceIndex + 1) {
          if (dropIndex < items.length) {
            items[dropIndex].classList.add("drop-before");
          } else if (items.length > 0) {
            items[items.length - 1].classList.add("drop-after");
          }
        }
      };

      const onPointerUp = (upEvent) => {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("pointercancel", onPointerUp);

        if (!hasDragged) return;

        tabEl.classList.remove("dragging");
        tabsBar.classList.remove("is-reordering-tabs");
        clearIndicators();

        // Suppress the trailing click fired right after dragging
        const suppressClick = (clickEvent) => {
          clickEvent.stopPropagation();
          clickEvent.preventDefault();
        };
        tabEl.addEventListener("click", suppressClick, { capture: true, once: true });
        setTimeout(() => {
          tabEl.removeEventListener("click", suppressClick, { capture: true });
        }, 0);

        if (
          upEvent.type === "pointerup" &&
          dropIndex !== null &&
          dropIndex !== sourceIndex &&
          dropIndex !== sourceIndex + 1
        ) {
          const [moved] = board.tabs.splice(sourceIndex, 1);
          const adjustedIndex = dropIndex > sourceIndex ? dropIndex - 1 : dropIndex;
          board.tabs.splice(adjustedIndex, 0, moved);
          saveBoard();
          renderTabs();
        }
      };

      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
      window.addEventListener("pointercancel", onPointerUp);
    });
  }

  // ==================== RENDERING: CANVAS & TILES ====================
  function updateSnapUI() {
    snapToggleBtn.setAttribute("aria-pressed", String(settings.snapToGrid));
    canvasSurface.classList.toggle("snap-active", settings.snapToGrid);
  }

  function updateStatusBar(tab) {
    const count = tab ? tab.tiles.length : 0;
    const connCount = tab && Array.isArray(tab.connections) ? tab.connections.length : 0;
    const tilePart = `${count} ${count === 1 ? "tile" : "tiles"}`;
    const linkPart = connCount > 0 ? ` • ${connCount} ${connCount === 1 ? "link" : "links"}` : "";
    statusStats.textContent = `${tilePart}${linkPart} in "${tab ? tab.name : ""}"`;
  }

  function updateCanvasBounds() {
    const tiles = canvasSurface.querySelectorAll(".tile");
    let maxRight = 0;
    let maxBottom = 0;

    tiles.forEach((el) => {
      const right = el.offsetLeft + el.offsetWidth;
      const bottom = el.offsetTop + el.offsetHeight;
      if (right > maxRight) maxRight = right;
      if (bottom > maxBottom) maxBottom = bottom;
    });

    const targetW = Math.max(canvasViewport.clientWidth, maxRight + 220);
    const targetH = Math.max(canvasViewport.clientHeight, maxBottom + 220);
    canvasSurface.style.width = `${targetW}px`;
    canvasSurface.style.height = `${targetH}px`;
  }

  function createTileElement(tile) {
    const hasBody = Boolean(tile.body && tile.body.trim());
    const el = document.createElement("article");
    el.className = `tile${hasBody ? "" : " no-body"}`;
    el.dataset.tileId = tile.id;
    el.dataset.color = tile.color || "slate";
    el.tabIndex = 0;

    const widthPx = tile.width !== null ? tile.width : computeDefaultWidth(tile.title, tile.body);
    el.style.left = `${tile.x}px`;
    el.style.top = `${tile.y}px`;
    el.style.width = `${widthPx}px`;
    if (tile.height !== null) {
      el.style.height = `${tile.height}px`;
    } else {
      el.style.height = "auto";
    }
    el.style.zIndex = String(tile.zIndex || 1);

    // Header
    const header = document.createElement("header");
    header.className = "tile-header";

    const titleEl = document.createElement("h3");
    titleEl.className = "tile-title";
    titleEl.textContent = tile.title;
    header.appendChild(titleEl);

    if (getDraftForTile(tile)) {
      const draftBadge = document.createElement("span");
      draftBadge.className = "tile-draft-badge";
      draftBadge.textContent = "Draft";
      draftBadge.title = "Uncommitted changes saved — open to resume editing";
      header.appendChild(draftBadge);
    }

    const actions = document.createElement("div");
    actions.className = "tile-actions";

    const colorBtn = document.createElement("button");
    colorBtn.type = "button";
    colorBtn.className = "tile-btn";
    colorBtn.title = "Change color";
    colorBtn.setAttribute("aria-label", "Change tile color");
    colorBtn.innerHTML = `<span class="color-dot-indicator"></span>`;
    colorBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openColorPopover(tile.id, colorBtn);
    });
    actions.appendChild(colorBtn);

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "tile-btn";
    editBtn.title = "Edit tile";
    editBtn.setAttribute("aria-label", "Edit tile");
    editBtn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"></path></svg>`;
    editBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openEditTileModal(tile.id);
    });
    actions.appendChild(editBtn);

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "tile-btn";
    copyBtn.title = "Duplicate tile";
    copyBtn.setAttribute("aria-label", "Duplicate tile");
    copyBtn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`;
    copyBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      duplicateTile(tile.id);
    });
    actions.appendChild(copyBtn);

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "tile-btn delete";
    deleteBtn.title = "Delete tile";
    deleteBtn.setAttribute("aria-label", "Delete tile");
    deleteBtn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path></svg>`;
    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteTile(tile.id);
    });
    actions.appendChild(deleteBtn);

    header.appendChild(actions);
    el.appendChild(header);

    // Optional Body
    if (hasBody) {
      const bodyEl = document.createElement("div");
      bodyEl.className = "tile-body";
      bodyEl.innerHTML = renderMarkdown(tile.body);

      // Interactive checkboxes inside body
      bodyEl.addEventListener("change", (e) => {
        const target = e.target;
        if (target && target.classList.contains("task-checkbox")) {
          const cbIndex = Number(target.dataset.cbIndex);
          const tab = getActiveTab();
          const currentTile = tab?.tiles.find((t) => t.id === tile.id);
          if (!currentTile) return;

          currentTile.body = toggleCheckboxInMarkdown(currentTile.body, cbIndex);
          currentTile.updatedAt = Date.now();
          saveBoard();
          renderCanvas();
        }
      });

      el.appendChild(bodyEl);
    }

    // Footer (Timestamp + Resize Handle)
    const footer = document.createElement("footer");
    footer.className = "tile-footer";

    const footerMeta = getTileFooterText(tile);
    const timeEl = document.createElement("span");
    timeEl.className = "tile-timestamp";
    timeEl.textContent = footerMeta.label;
    timeEl.title = footerMeta.tooltip;
    footer.appendChild(timeEl);

    const resizeHandle = document.createElement("div");
    resizeHandle.className = "resize-handle";
    resizeHandle.title = "Drag to resize (double-click to auto-fit)";
    resizeHandle.setAttribute("aria-label", "Resize tile");
    resizeHandle.innerHTML = `<svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><line x1="11" y1="5" x2="5" y2="11"></line><line x1="11" y1="9" x2="9" y2="11"></line></svg>`;
    attachResizeHandlers(resizeHandle, el, tile.id);
    footer.appendChild(resizeHandle);

    el.appendChild(footer);

    // Edge connection ports (top, right, bottom, left)
    PORT_SIDES.forEach((side) => {
      const portBtn = document.createElement("button");
      portBtn.type = "button";
      portBtn.className = "tile-port";
      portBtn.dataset.side = side;
      portBtn.dataset.tileId = tile.id;
      portBtn.title = "Drag to connect to another tile";
      portBtn.setAttribute("aria-label", `Connect from ${side} edge`);
      attachPortHandlers(portBtn, el, tile.id, side);
      el.appendChild(portBtn);
    });

    // Double click tile to edit (unless clicking interactive elements)
    el.addEventListener("dblclick", (e) => {
      if (e.target.closest("button, a, input, .resize-handle, .tile-port")) return;
      e.stopPropagation();
      openEditTileModal(tile.id);
    });

    attachDragHandlers(el, tile.id);
    return el;
  }

  function renderCanvas() {
    // Preserve canvasEmpty element inside canvasSurface
    const existingTiles = canvasSurface.querySelectorAll(".tile");
    existingTiles.forEach((node) => node.remove());

    const tab = getActiveTab();
    if (!tab || tab.tiles.length === 0) {
      canvasEmpty.hidden = false;
      updateStatusBar(tab);
      updateCanvasBounds();
      renderConnections();
      return;
    }

    canvasEmpty.hidden = true;
    const sorted = [...tab.tiles].sort((a, b) => (a.zIndex || 1) - (b.zIndex || 1));
    const fragment = document.createDocumentFragment();
    sorted.forEach((tile) => {
      fragment.appendChild(createTileElement(tile));
    });
    canvasSurface.appendChild(fragment);

    updateStatusBar(tab);
    updateCanvasBounds();
    renderConnections();
  }

  // ==================== TILE CONNECTIONS (SVG + PORT DRAG) ====================
  function createSvgEl(tag, attrs = {}) {
    const node = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
    return node;
  }

  function getPortCoords(tileEl, side) {
    const left = tileEl.offsetLeft;
    const top = tileEl.offsetTop;
    const w = tileEl.offsetWidth;
    const h = tileEl.offsetHeight;
    switch (side) {
      case "top":
        return { x: left + w / 2, y: top };
      case "right":
        return { x: left + w, y: top + h / 2 };
      case "bottom":
        return { x: left + w / 2, y: top + h };
      case "left":
      default:
        return { x: left, y: top + h / 2 };
    }
  }

  function getClosestSide(tileEl, canvasX, canvasY) {
    let bestSide = "left";
    let bestDist = Infinity;
    PORT_SIDES.forEach((side) => {
      const pt = getPortCoords(tileEl, side);
      const dist = Math.hypot(pt.x - canvasX, pt.y - canvasY);
      if (dist < bestDist) {
        bestDist = dist;
        bestSide = side;
      }
    });
    return bestSide;
  }

  function getSideVector(side, amount) {
    switch (side) {
      case "top":
        return { dx: 0, dy: -amount };
      case "right":
        return { dx: amount, dy: 0 };
      case "bottom":
        return { dx: 0, dy: amount };
      case "left":
      default:
        return { dx: -amount, dy: 0 };
    }
  }

  function buildBezierPath(p1, side1, p2, side2) {
    const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
    const offset = clamp(dist * 0.45, 42, 160);
    const v1 = getSideVector(side1, offset);
    const v2 = side2
      ? getSideVector(side2, offset)
      : { dx: (p1.x - p2.x) * 0.3, dy: (p1.y - p2.y) * 0.3 };

    const cx1 = p1.x + v1.dx;
    const cy1 = p1.y + v1.dy;
    const cx2 = p2.x + v2.dx;
    const cy2 = p2.y + v2.dy;

    const d = `M ${p1.x} ${p1.y} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${p2.x} ${p2.y}`;
    const mx = 0.125 * p1.x + 0.375 * cx1 + 0.375 * cx2 + 0.125 * p2.x;
    const my = 0.125 * p1.y + 0.375 * cy1 + 0.375 * cy2 + 0.125 * p2.y;
    return { d, cp1: { x: cx1, y: cy1 }, cp2: { x: cx2, y: cy2 }, mx, my };
  }

  function createArrowMarker(id, color) {
    const marker = createSvgEl("marker", {
      id,
      viewBox: "0 0 10 10",
      refX: "8.5",
      refY: "5",
      markerWidth: "7",
      markerHeight: "7",
      orient: "auto-start-reverse"
    });
    marker.appendChild(
      createSvgEl("path", {
        d: "M 1 1.5 L 9 5 L 1 8.5 z",
        fill: color
      })
    );
    return marker;
  }

  function createDotMarker(id, color) {
    const marker = createSvgEl("marker", {
      id,
      viewBox: "0 0 8 8",
      refX: "4",
      refY: "4",
      markerWidth: "5",
      markerHeight: "5"
    });
    marker.appendChild(
      createSvgEl("circle", {
        cx: "4",
        cy: "4",
        r: "2.8",
        fill: color
      })
    );
    return marker;
  }

  function renderConnections(preview = null) {
    connectionsLayer.innerHTML = "";
    const tab = getActiveTab();
    if (!tab) return;
    if (!Array.isArray(tab.connections)) tab.connections = [];

    const defs = createSvgEl("defs");
    TILE_COLORS.forEach((c) => {
      defs.appendChild(createArrowMarker(`arrow-color-${c.id}`, c.hex));
    });
    defs.appendChild(createDotMarker("dot-endpoint", "rgba(148, 163, 184, 0.85)"));
    defs.appendChild(createDotMarker("dot-endpoint-selected", "#cbd5e1"));
    connectionsLayer.appendChild(defs);

    const tileElMap = new Map();
    canvasSurface.querySelectorAll(".tile").forEach((el) => {
      tileElMap.set(el.dataset.tileId, el);
    });

    tab.connections.forEach((conn) => {
      const fromEl = tileElMap.get(conn.fromTileId);
      const toEl = tileElMap.get(conn.toTileId);
      if (!fromEl || !toEl) return;

      const p1 = getPortCoords(fromEl, conn.fromSide);
      const p2 = getPortCoords(toEl, conn.toSide);
      const { d, mx, my } = buildBezierPath(p1, conn.fromSide, p2, conn.toSide);
      const isSelected = conn.id === selectedConnId;
      const connType = VALID_CONN_TYPES.has(conn.type) ? conn.type : "arrow";
      const hasArrow = ARROW_CONN_TYPES.has(connType);
      const sourceTheme = TILE_COLOR_MAP.get(fromEl.dataset.color) || TILE_COLOR_MAP.get("slate");

      const group = createSvgEl("g", {
        class: `conn-group${isSelected ? " selected" : ""}`,
        "data-conn-id": conn.id
      });

      const line = createSvgEl("path", {
        class: `conn-line ${connType}`,
        d
      });
      if (hasArrow) {
        line.style.stroke = sourceTheme.hex;
        line.setAttribute("marker-end", `url(#arrow-color-${sourceTheme.id})`);
      } else {
        const dotId = isSelected ? "dot-endpoint-selected" : "dot-endpoint";
        line.setAttribute("marker-start", `url(#${dotId})`);
        line.setAttribute("marker-end", `url(#${dotId})`);
      }

      const hit = createSvgEl("path", { class: "conn-hit", d });
      hit.addEventListener("pointerdown", (e) => e.stopPropagation());
      hit.addEventListener("click", (e) => {
        e.stopPropagation();
        closeColorPopover();
        openConnToolbar(conn.id, mx, my);
      });

      group.appendChild(line);
      group.appendChild(hit);
      connectionsLayer.appendChild(group);
    });

    if (preview) {
      const { d } = buildBezierPath(preview.p1, preview.fromSide, preview.p2, preview.toSide);
      const previewTheme = TILE_COLOR_MAP.get(preview.colorId) || TILE_COLOR_MAP.get("slate");
      const previewPath = createSvgEl("path", {
        class: "conn-preview",
        d,
        "marker-end": `url(#arrow-color-${previewTheme.id})`
      });
      previewPath.style.stroke = previewTheme.hex;
      connectionsLayer.appendChild(previewPath);
    }
  }

  function openConnToolbar(connId, canvasMx, canvasMy) {
    const tab = getActiveTab();
    const conn = tab?.connections?.find((c) => c.id === connId);
    if (!conn) return;

    selectedConnId = connId;
    const connType = VALID_CONN_TYPES.has(conn.type) ? conn.type : "arrow";
    const hasArrow = ARROW_CONN_TYPES.has(connType);
    connTypeButtons.forEach((btn) => {
      const isActive = btn.dataset.connType === connType;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
    connFlipBtn.hidden = !hasArrow;

    const surfaceRect = canvasSurface.getBoundingClientRect();
    connToolbar.hidden = false;

    const tbRect = connToolbar.getBoundingClientRect();
    const halfW = tbRect.width / 2;
    const halfH = tbRect.height / 2;
    const left = clamp(surfaceRect.left + canvasMx, halfW + 10, window.innerWidth - halfW - 10);
    const top = clamp(surfaceRect.top + canvasMy - 24, halfH + 62, window.innerHeight - halfH - 36);

    connToolbar.style.left = `${left}px`;
    connToolbar.style.top = `${top}px`;
    renderConnections();
  }

  function closeConnToolbar() {
    if (!connToolbar.hidden || selectedConnId !== null) {
      connToolbar.hidden = true;
      selectedConnId = null;
      renderConnections();
    }
  }

  function deleteConnection(connId) {
    const tab = getActiveTab();
    if (!tab || !Array.isArray(tab.connections)) return;
    const idx = tab.connections.findIndex((c) => c.id === connId);
    if (idx === -1) return;

    const [removed] = tab.connections.splice(idx, 1);
    if (selectedConnId === connId) {
      selectedConnId = null;
      connToolbar.hidden = true;
    }
    saveBoard();
    updateStatusBar(tab);
    renderConnections();

    showToast("Connection removed", {
      undoLabel: "Undo",
      onUndo: () => {
        if (!board.tabs.some((t) => t.id === tab.id)) return;
        tab.connections.splice(Math.min(idx, tab.connections.length), 0, removed);
        board.activeTabId = tab.id;
        saveBoard();
        renderAll();
      }
    });
  }

  function attachPortHandlers(portEl, tileEl, tileId, side) {
    portEl.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      e.stopPropagation();
      e.preventDefault();

      closeColorPopover();
      closeConnToolbar();

      const tab = getActiveTab();
      if (!tab) return;

      canvasSurface.classList.add("is-connecting");
      tileEl.classList.add("conn-source");
      portEl.classList.add("active-source");

      try {
        portEl.setPointerCapture(e.pointerId);
      } catch (_) {}

      let hoveredTarget = null;
      let snapPortEl = null;

      const clearSnapHighlight = () => {
        if (snapPortEl) {
          snapPortEl.classList.remove("snap-target");
          snapPortEl = null;
        }
      };

      const onPointerMove = (moveEvent) => {
        const surfaceRect = canvasSurface.getBoundingClientRect();
        const cursorX = moveEvent.clientX - surfaceRect.left;
        const cursorY = moveEvent.clientY - surfaceRect.top;
        const p1 = getPortCoords(tileEl, side);

        clearSnapHighlight();
        hoveredTarget = null;

        const elemUnder = document.elementFromPoint(moveEvent.clientX, moveEvent.clientY);
        const targetPort = elemUnder?.closest(".tile-port");

        if (targetPort && targetPort.dataset.tileId !== tileId) {
          const toTileId = targetPort.dataset.tileId;
          const toSide = targetPort.dataset.side;
          const toTileEl = targetPort.closest(".tile");
          if (toTileEl) {
            snapPortEl = targetPort;
            snapPortEl.classList.add("snap-target");
            hoveredTarget = { toTileId, toSide, p2: getPortCoords(toTileEl, toSide) };
          }
        } else {
          const targetTileEl = elemUnder?.closest(".tile");
          if (targetTileEl && targetTileEl.dataset.tileId !== tileId) {
            const toTileId = targetTileEl.dataset.tileId;
            const toSide = getClosestSide(targetTileEl, cursorX, cursorY);
            const candidatePort = targetTileEl.querySelector(`.tile-port[data-side="${toSide}"]`);
            if (candidatePort) {
              snapPortEl = candidatePort;
              snapPortEl.classList.add("snap-target");
            }
            hoveredTarget = { toTileId, toSide, p2: getPortCoords(targetTileEl, toSide) };
          }
        }

        renderConnections({
          p1,
          fromSide: side,
          p2: hoveredTarget ? hoveredTarget.p2 : { x: cursorX, y: cursorY },
          toSide: hoveredTarget ? hoveredTarget.toSide : null,
          colorId: tileEl.dataset.color || "slate"
        });
      };

      const onPointerUp = () => {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("pointercancel", onPointerUp);

        clearSnapHighlight();
        canvasSurface.classList.remove("is-connecting");
        tileEl.classList.remove("conn-source");
        portEl.classList.remove("active-source");

        if (hoveredTarget) {
          if (!Array.isArray(tab.connections)) tab.connections = [];
          const existing = tab.connections.find(
            (c) => c.fromTileId === tileId && c.toTileId === hoveredTarget.toTileId
          );
          if (existing) {
            existing.fromSide = side;
            existing.toSide = hoveredTarget.toSide;
            saveBoard();
            renderConnections();
            showToast("Updated connection anchor");
            return;
          }

          const conn = {
            id: uid("conn"),
            fromTileId: tileId,
            fromSide: side,
            toTileId: hoveredTarget.toTileId,
            toSide: hoveredTarget.toSide,
            type: "arrow"
          };
          tab.connections.push(conn);
          saveBoard();
          updateStatusBar(tab);
          renderConnections();
          showToast("Connected tiles (click line to change style)");
        } else {
          renderConnections();
        }
      };

      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
      window.addEventListener("pointercancel", onPointerUp);
    });
  }

  function renderAll() {
    updateSnapUI();
    updateSaveUI();
    renderTabs();
    renderCanvas();
  }

  // ==================== DRAG & RESIZE INTERACTIONS ====================
  function bringTileToFront(tileId, el) {
    const tab = getActiveTab();
    if (!tab) return;
    const tile = tab.tiles.find((t) => t.id === tileId);
    if (!tile) return;

    const maxZ = getMaxZIndex(tab);
    if ((tile.zIndex || 1) < maxZ || tab.tiles.length === 1) {
      tile.zIndex = maxZ + 1;
      if (el) el.style.zIndex = String(tile.zIndex);
      saveBoard();
    }
  }

  function attachDragHandlers(el, tileId) {
    el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      if (e.target.closest("button, a, input, .resize-handle, .tile-port")) return;

      closeColorPopover();
      closeConnToolbar();
      bringTileToFront(tileId, el);

      const tab = getActiveTab();
      const tile = tab?.tiles.find((t) => t.id === tileId);
      if (!tile) return;

      const startClientX = e.clientX;
      const startClientY = e.clientY;
      const startX = tile.x;
      const startY = tile.y;
      let isDragging = false;

      const onPointerMove = (moveEvent) => {
        const dx = moveEvent.clientX - startClientX;
        const dy = moveEvent.clientY - startClientY;

        if (!isDragging && Math.hypot(dx, dy) < 4) {
          return;
        }

        if (!isDragging) {
          isDragging = true;
          el.classList.add("dragging");
          try {
            el.setPointerCapture(e.pointerId);
          } catch (_) {}
        }

        let nextX = Math.max(CANVAS_MIN_PADDING, startX + dx);
        let nextY = Math.max(CANVAS_MIN_PADDING, startY + dy);

        if (settings.snapToGrid) {
          nextX = Math.max(GRID_SIZE, snapValue(nextX));
          nextY = Math.max(GRID_SIZE, snapValue(nextY));
        }

        tile.x = nextX;
        tile.y = nextY;
        el.style.left = `${nextX}px`;
        el.style.top = `${nextY}px`;
        updateCanvasBounds();
        renderConnections();
      };

      const onPointerUp = () => {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("pointercancel", onPointerUp);

        if (isDragging) {
          el.classList.remove("dragging");
          saveBoard();
          updateCanvasBounds();
        }
      };

      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
      window.addEventListener("pointercancel", onPointerUp);
    });
  }

  function attachResizeHandlers(handleEl, tileEl, tileId) {
    handleEl.addEventListener("dblclick", (e) => {
      e.stopPropagation();
      const tab = getActiveTab();
      const tile = tab?.tiles.find((t) => t.id === tileId);
      if (!tile) return;

      tile.width = null;
      tile.height = null;
      saveBoard();
      renderCanvas();
      showToast("Tile reset to auto-fit size");
    });

    handleEl.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      e.stopPropagation();
      e.preventDefault();

      closeColorPopover();
      closeConnToolbar();
      bringTileToFront(tileId, tileEl);

      const tab = getActiveTab();
      const tile = tab?.tiles.find((t) => t.id === tileId);
      if (!tile) return;

      const rect = tileEl.getBoundingClientRect();
      const startW = rect.width;
      const startH = rect.height;
      const startClientX = e.clientX;
      const startClientY = e.clientY;
      let resized = false;

      tileEl.classList.add("resizing");
      try {
        handleEl.setPointerCapture(e.pointerId);
      } catch (_) {}

      const onPointerMove = (moveEvent) => {
        const dx = moveEvent.clientX - startClientX;
        const dy = moveEvent.clientY - startClientY;

        if (!resized && Math.hypot(dx, dy) < 2) return;
        resized = true;

        let nextW = Math.max(MIN_TILE_WIDTH, Math.round(startW + dx));
        let nextH = Math.max(MIN_TILE_HEIGHT, Math.round(startH + dy));

        if (settings.snapToGrid) {
          nextW = Math.max(MIN_TILE_WIDTH, snapValue(nextW));
          nextH = Math.max(MIN_TILE_HEIGHT, snapValue(nextH));
        }

        tile.width = nextW;
        tile.height = nextH;
        tileEl.style.width = `${nextW}px`;
        tileEl.style.height = `${nextH}px`;
        updateCanvasBounds();
        renderConnections();
      };

      const onPointerUp = () => {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("pointercancel", onPointerUp);
        tileEl.classList.remove("resizing");

        if (resized) {
          saveBoard();
          updateCanvasBounds();
        }
      };

      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
      window.addEventListener("pointercancel", onPointerUp);
    });
  }

  // ==================== TILE CRUD ACTIONS ====================
  function openCreateTileModal(coords = null) {
    editingTileId = null;
    pendingCoords = coords;
    modalSelectedColor = "slate";
    modalResetAutoSize = false;

    tileModalTitle.textContent = "New Tile";
    tileModalCancelBtn.textContent = "Cancel";
    tileModalSubmitBtn.textContent = "Create";
    tileModalSubmitBtn.disabled = false;
    tileTitleInput.value = "";
    tileBodyInput.value = "";
    modalSizeRow.hidden = true;
    modalDraftMeta.hidden = true;
    renderModalColorPicker();

    tileModalBackdrop.hidden = false;
    requestAnimationFrame(() => tileTitleInput.focus());
  }

  function openEditTileModal(tileId) {
    const tab = getActiveTab();
    const tile = tab?.tiles.find((t) => t.id === tileId);
    if (!tile) return;

    editingTileId = tile.id;
    pendingCoords = null;
    const draft = getDraftForTile(tile);
    const hasCustomSize = tile.width !== null || tile.height !== null;
    modalSelectedColor = draft ? draft.color : tile.color || "slate";
    modalResetAutoSize = Boolean(draft && draft.resetAutoSize && hasCustomSize);

    tileModalTitle.textContent = "Edit Tile";
    tileModalCancelBtn.textContent = "Discard Changes";
    tileModalSubmitBtn.textContent = "Save Changes";
    tileModalSubmitBtn.disabled = false;
    tileTitleInput.value = draft ? draft.title : tile.title;
    tileBodyInput.value = draft ? draft.body : tile.body || "";

    if (draft) {
      modalDraftMeta.textContent = "Unsaved changes";
      modalDraftMeta.hidden = false;
    } else {
      modalDraftMeta.hidden = true;
    }

    if (hasCustomSize) {
      modalSizeRow.hidden = false;
      if (modalResetAutoSize) {
        modalSizeMeta.textContent = "Will auto-fit on save";
        resetAutoSizeBtn.disabled = true;
      } else {
        modalSizeMeta.textContent = `Custom size: ${Math.round(tile.width || 0)} × ${Math.round(tile.height || 0)} px`;
        resetAutoSizeBtn.disabled = false;
      }
      resetAutoSizeBtn.textContent = "Reset to Auto-fit";
    } else {
      modalSizeRow.hidden = true;
    }

    renderModalColorPicker();
    tileModalBackdrop.hidden = false;
    requestAnimationFrame(() => {
      tileTitleInput.focus();
      tileTitleInput.select();
    });
  }

  function closeTileModal({ notifyDraft = false } = {}) {
    if (notifyDraft && editingTileId) {
      syncTileDraft();
      if (tileDrafts[editingTileId]) {
        showToast("Draft saved — reopen tile to continue");
      }
    }
    tileModalBackdrop.hidden = true;
    editingTileId = null;
    pendingCoords = null;
    modalDraftMeta.hidden = true;
  }

  function renderModalColorPicker() {
    modalColorPicker.innerHTML = "";
    TILE_COLORS.forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `color-swatch${modalSelectedColor === c.id ? " selected" : ""}`;
      btn.style.backgroundColor = c.hex;
      btn.title = c.label;
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(modalSelectedColor === c.id));
      btn.setAttribute("aria-label", c.label);
      btn.addEventListener("click", () => {
        modalSelectedColor = c.id;
        renderModalColorPicker();
        syncTileDraft();
      });
      modalColorPicker.appendChild(btn);
    });
  }

  function getDefaultSpawnPosition(tab) {
    const step = settings.snapToGrid ? GRID_SIZE : 28;
    const baseX = canvasViewport.scrollLeft + 48;
    const baseY = canvasViewport.scrollTop + 48;

    let x = settings.snapToGrid ? Math.max(GRID_SIZE, snapValue(baseX)) : baseX;
    let y = settings.snapToGrid ? Math.max(GRID_SIZE, snapValue(baseY)) : baseY;

    // Avoid stacking directly on top of an existing tile at exact same coordinates
    let attempts = 0;
    while (
      attempts < 12 &&
      tab.tiles.some((t) => Math.abs(t.x - x) < 16 && Math.abs(t.y - y) < 16)
    ) {
      x += step;
      y += step;
      attempts++;
    }
    return { x, y };
  }

  function handleTileFormSubmit(e) {
    e.preventDefault();
    const title = tileTitleInput.value.trim();
    if (!title) {
      tileTitleInput.focus();
      return;
    }

    const body = tileBodyInput.value;
    const tab = getActiveTab();
    if (!tab) return;
    const now = Date.now();

    if (editingTileId) {
      const tile = tab.tiles.find((t) => t.id === editingTileId);
      const hasRealChanges = Boolean(
        tile &&
          isDraftDirty(tile, {
            title,
            body,
            color: modalSelectedColor,
            resetAutoSize: Boolean(modalResetAutoSize)
          })
      );
      if (tile && hasRealChanges) {
        tile.title = title;
        tile.body = body;
        tile.color = modalSelectedColor;
        tile.updatedAt = now;
        if (modalResetAutoSize) {
          tile.width = null;
          tile.height = null;
        }
      }
      clearTileDraft(editingTileId);
      if (!hasRealChanges) {
        closeTileModal();
        return;
      }
    } else {
      let spawn = pendingCoords;
      if (!spawn) {
        spawn = getDefaultSpawnPosition(tab);
      } else if (settings.snapToGrid) {
        spawn = {
          x: Math.max(GRID_SIZE, snapValue(spawn.x)),
          y: Math.max(GRID_SIZE, snapValue(spawn.y))
        };
      }

      tab.tiles.push({
        id: uid("tile"),
        title,
        body,
        color: modalSelectedColor,
        x: Math.max(CANVAS_MIN_PADDING, spawn.x),
        y: Math.max(CANVAS_MIN_PADDING, spawn.y),
        width: null,
        height: null,
        zIndex: getMaxZIndex(tab) + 1,
        createdAt: now,
        updatedAt: now
      });
    }

    saveBoard();
    closeTileModal();
    renderAll();
  }

  function duplicateTile(tileId) {
    const tab = getActiveTab();
    const orig = tab?.tiles.find((t) => t.id === tileId);
    if (!orig) return;

    const now = Date.now();
    const offset = settings.snapToGrid ? GRID_SIZE : 28;
    const copy = {
      ...orig,
      id: uid("tile"),
      x: orig.x + offset,
      y: orig.y + offset,
      zIndex: getMaxZIndex(tab) + 1,
      createdAt: now,
      updatedAt: now
    };

    tab.tiles.push(copy);
    saveBoard();
    renderAll();
    showToast("Tile duplicated");
  }

  function deleteTile(tileId) {
    const tab = getActiveTab();
    if (!tab) return;
    const index = tab.tiles.findIndex((t) => t.id === tileId);
    if (index === -1) return;

    const [removed] = tab.tiles.splice(index, 1);
    const removedDraft = tileDrafts[tileId] || null;
    if (removedDraft) {
      delete tileDrafts[tileId];
      saveDrafts();
    }
    const removedConns = Array.isArray(tab.connections)
      ? tab.connections.filter((c) => c.fromTileId === tileId || c.toTileId === tileId)
      : [];
    if (removedConns.length > 0) {
      tab.connections = tab.connections.filter(
        (c) => c.fromTileId !== tileId && c.toTileId !== tileId
      );
    }
    closeConnToolbar();
    saveBoard();
    renderAll();

    showToast(`Deleted "${removed.title}"`, {
      undoLabel: "Undo",
      onUndo: () => {
        if (!board.tabs.some((t) => t.id === tab.id)) {
          board.tabs.push(tab);
        }
        tab.tiles.splice(Math.min(index, tab.tiles.length), 0, removed);
        if (removedDraft) {
          tileDrafts[tileId] = removedDraft;
          saveDrafts();
        }
        if (removedConns.length > 0) {
          if (!Array.isArray(tab.connections)) tab.connections = [];
          removedConns.forEach((c) => {
            if (!tab.connections.some((existing) => existing.id === c.id)) {
              tab.connections.push(c);
            }
          });
        }
        board.activeTabId = tab.id;
        saveBoard();
        renderAll();
      }
    });
  }

  // ==================== QUICK COLOR POPOVER ====================
  function openColorPopover(tileId, anchorEl) {
    if (activeColorPopoverTileId === tileId && !colorPopover.hidden) {
      closeColorPopover();
      return;
    }

    const tab = getActiveTab();
    const tile = tab?.tiles.find((t) => t.id === tileId);
    if (!tile) return;

    activeColorPopoverTileId = tileId;
    colorPopover.innerHTML = "";

    TILE_COLORS.forEach((c) => {
      const swatch = document.createElement("button");
      swatch.type = "button";
      swatch.className = `color-swatch${tile.color === c.id ? " selected" : ""}`;
      swatch.style.backgroundColor = c.hex;
      swatch.title = c.label;
      swatch.setAttribute("aria-label", c.label);
      swatch.addEventListener("click", (e) => {
        e.stopPropagation();
        tile.color = c.id;
        tile.updatedAt = Date.now();
        saveBoard();
        closeColorPopover();
        renderCanvas();
      });
      colorPopover.appendChild(swatch);
    });

    const rect = anchorEl.getBoundingClientRect();
    colorPopover.hidden = false;

    const popRect = colorPopover.getBoundingClientRect();
    const left = clamp(rect.right - popRect.width, 8, window.innerWidth - popRect.width - 8);
    const top = clamp(rect.bottom + 6, 8, window.innerHeight - popRect.height - 8);

    colorPopover.style.left = `${left}px`;
    colorPopover.style.top = `${top}px`;
  }

  function closeColorPopover() {
    colorPopover.hidden = true;
    activeColorPopoverTileId = null;
  }

  // ==================== TAB MANAGEMENT ====================
  function handleAddTab() {
    const newId = uid("tab");
    const newTab = {
      id: newId,
      name: `Board ${board.tabs.length + 1}`,
      tiles: [],
      connections: []
    };
    board.tabs.push(newTab);
    board.activeTabId = newId;
    renamingTabId = newId;
    saveBoard();
    renderAll();
  }

  function handleDeleteTab(tabId) {
    if (board.tabs.length <= 1) {
      showToast("At least one tab is required.");
      return;
    }

    const idx = board.tabs.findIndex((t) => t.id === tabId);
    if (idx === -1) return;
    const targetTab = board.tabs[idx];

    const performDelete = () => {
      const deletedIndex = board.tabs.findIndex((t) => t.id === tabId);
      if (deletedIndex === -1) return;
      const [removed] = board.tabs.splice(deletedIndex, 1);

      if (board.activeTabId === tabId) {
        const nextTab = board.tabs[Math.max(0, deletedIndex - 1)] || board.tabs[0];
        board.activeTabId = nextTab.id;
      }
      saveBoard();
      renderAll();

      showToast(`Deleted tab "${removed.name}"`, {
        undoLabel: "Undo",
        onUndo: () => {
          board.tabs.splice(Math.min(deletedIndex, board.tabs.length), 0, removed);
          board.activeTabId = removed.id;
          saveBoard();
          renderAll();
          requestAnimationFrame(() => scrollTabIntoView(removed.id, { behavior: "smooth" }));
        }
      });
    };

    if (targetTab.tiles.length > 0) {
      openConfirmModal(
        "Delete Tab",
        `Delete "${targetTab.name}" and its ${targetTab.tiles.length} ${targetTab.tiles.length === 1 ? "tile" : "tiles"}?`,
        "Delete Tab",
        performDelete
      );
    } else {
      performDelete();
    }
  }

  // ==================== CONFIRM MODAL ====================
  function openConfirmModal(title, message, acceptLabel, onAccept) {
    confirmModalTitle.textContent = title;
    confirmModalMessage.textContent = message;
    confirmAcceptBtn.textContent = acceptLabel;
    confirmCallback = onAccept;
    confirmModalBackdrop.hidden = false;
    requestAnimationFrame(() => confirmAcceptBtn.focus());
  }

  function closeConfirmModal() {
    confirmModalBackdrop.hidden = true;
    confirmCallback = null;
  }

  // ==================== HELP MODAL ====================
  function openHelpModal() {
    helpModalBackdrop.hidden = false;
    requestAnimationFrame(() => helpModalDoneBtn.focus());
  }

  function closeHelpModal() {
    helpModalBackdrop.hidden = true;
  }

  // ==================== EXPORT / IMPORT (JSON & PNG) ====================
  function drawRoundedRectPath(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  function wrapCanvasText(ctx, text, maxWidth) {
    if (!text) return [""];
    const words = text.split(/\s+/);
    const lines = [];
    let current = "";

    const pushWordWithCharWrap = (word) => {
      let chunk = "";
      for (const ch of word) {
        if (ctx.measureText(chunk + ch).width > maxWidth && chunk) {
          lines.push(chunk);
          chunk = ch;
        } else {
          chunk += ch;
        }
      }
      return chunk;
    };

    for (const word of words) {
      if (!word) continue;
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        if (ctx.measureText(word).width > maxWidth) {
          current = pushWordWithCharWrap(word);
        } else {
          current = word;
        }
      }
    }
    if (current) lines.push(current);
    return lines.length ? lines : [""];
  }

  function stripInlineMarkdown(str) {
    return str
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/__([^_]+)__/g, "$1")
      .replace(/\*([^*]+)\*/g, "$1")
      .replace(/_([^_]+)_/g, "$1")
      .replace(/~~([^~]+)~~/g, "$1");
  }

  function exportTabPng() {
    const tab = getActiveTab();
    if (!tab || tab.tiles.length === 0) {
      showToast("Add at least one tile before exporting an image.");
      return;
    }

    const tileEls = Array.from(canvasSurface.querySelectorAll(".tile"));
    const tileRectMap = new Map();
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    tileEls.forEach((el) => {
      const rect = {
        x: el.offsetLeft,
        y: el.offsetTop,
        w: el.offsetWidth,
        h: el.offsetHeight
      };
      tileRectMap.set(el.dataset.tileId, rect);
      minX = Math.min(minX, rect.x);
      minY = Math.min(minY, rect.y);
      maxX = Math.max(maxX, rect.x + rect.w);
      maxY = Math.max(maxY, rect.y + rect.h);
    });

    const connections = Array.isArray(tab.connections) ? tab.connections : [];
    const getRectPort = (rect, side) => {
      switch (side) {
        case "top":
          return { x: rect.x + rect.w / 2, y: rect.y };
        case "right":
          return { x: rect.x + rect.w, y: rect.y + rect.h / 2 };
        case "bottom":
          return { x: rect.x + rect.w / 2, y: rect.y + rect.h };
        case "left":
        default:
          return { x: rect.x, y: rect.y + rect.h / 2 };
      }
    };

    const renderedConns = [];
    connections.forEach((conn) => {
      const r1 = tileRectMap.get(conn.fromTileId);
      const r2 = tileRectMap.get(conn.toTileId);
      if (!r1 || !r2) return;
      const p1 = getRectPort(r1, conn.fromSide);
      const p2 = getRectPort(r2, conn.toSide);
      const bezier = buildBezierPath(p1, conn.fromSide, p2, conn.toSide);
      renderedConns.push({ conn, p1, p2, ...bezier });

      // Sample curve points so curved lines aren't clipped at edges
      for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const mt = 1 - t;
        const bx =
          mt * mt * mt * p1.x +
          3 * mt * mt * t * bezier.cp1.x +
          3 * mt * t * t * bezier.cp2.x +
          t * t * t * p2.x;
        const by =
          mt * mt * mt * p1.y +
          3 * mt * mt * t * bezier.cp1.y +
          3 * mt * t * t * bezier.cp2.y +
          t * t * t * p2.y;
        minX = Math.min(minX, bx - 10);
        minY = Math.min(minY, by - 10);
        maxX = Math.max(maxX, bx + 10);
        maxY = Math.max(maxY, by + 10);
      }
    });

    const EXPORT_PAD = 24;
    const width = Math.max(1, Math.ceil(maxX - minX + EXPORT_PAD * 2));
    const height = Math.max(1, Math.ceil(maxY - minY + EXPORT_PAD * 2));
    const scale = width * 2 <= 16000 && height * 2 <= 16000 ? 2 : 1;

    const canvas = document.createElement("canvas");
    canvas.width = width * scale;
    canvas.height = height * scale;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      showToast("Could not create image canvas.");
      return;
    }

    ctx.scale(scale, scale);
    // Transparent background (no fillRect), shifted so trimmed bounds start at EXPORT_PAD
    ctx.translate(EXPORT_PAD - minX, EXPORT_PAD - minY);

    // 1. Draw connections behind tiles
    const tileColorMap = new Map(tab.tiles.map((t) => [t.id, t.color || "slate"]));
    renderedConns.forEach(({ conn, p1, cp1, cp2, p2 }) => {
      const connType = VALID_CONN_TYPES.has(conn.type) ? conn.type : "arrow";
      const hasArrow = ARROW_CONN_TYPES.has(connType);
      const isDotted = DOTTED_CONN_TYPES.has(connType);
      const sourceTheme = TILE_COLOR_MAP.get(tileColorMap.get(conn.fromTileId)) || TILE_COLOR_MAP.get("slate");
      const strokeColor = hasArrow ? sourceTheme.hex : "rgba(148, 163, 184, 0.8)";

      ctx.save();
      ctx.strokeStyle = strokeColor;
      ctx.fillStyle = strokeColor;
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.setLineDash(isDotted ? [2, 6] : []);

      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.bezierCurveTo(cp1.x, cp1.y, cp2.x, cp2.y, p2.x, p2.y);
      ctx.stroke();
      ctx.setLineDash([]);

      if (hasArrow) {
        let tx = p2.x - cp2.x;
        let ty = p2.y - cp2.y;
        if (Math.hypot(tx, ty) < 0.01) {
          tx = p2.x - p1.x;
          ty = p2.y - p1.y;
        }
        const angle = Math.atan2(ty, tx);
        const headLen = 9;
        ctx.save();
        ctx.translate(p2.x, p2.y);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-headLen, -4.2);
        ctx.lineTo(-headLen, 4.2);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      } else {
        [p1, p2].forEach((pt) => {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 2.8, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      ctx.restore();
    });

    // 2. Draw tiles in z-order
    const sansFont = '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    const monoFont = '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
    const sortedTiles = [...tab.tiles].sort((a, b) => (a.zIndex || 1) - (b.zIndex || 1));

    sortedTiles.forEach((tile) => {
      const rect = tileRectMap.get(tile.id);
      if (!rect) return;
      const theme = TILE_COLOR_MAP.get(tile.color) || TILE_COLOR_MAP.get("slate");
      const { x, y, w, h } = rect;
      const hasBody = Boolean(tile.body && tile.body.trim());

      ctx.save();

      // Drop shadow + background
      ctx.shadowColor = "rgba(0, 0, 0, 0.38)";
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 6;
      drawRoundedRectPath(ctx, x, y, w, h, 10);
      ctx.fillStyle = theme.bg;
      ctx.fill();

      // Clear shadow for crisp inner elements & border
      ctx.shadowColor = "transparent";
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;

      // Clip interior for header tint & top accent strip
      ctx.save();
      drawRoundedRectPath(ctx, x, y, w, h, 10);
      ctx.clip();

      // Header text layout
      ctx.font = `600 14px ${sansFont}`;
      const titleLines = wrapCanvasText(ctx, tile.title, w - 28);
      const titleLineH = 19;
      const headerHeight = 13 + titleLines.length * titleLineH + (hasBody ? 9 : 10);

      // Header tint
      ctx.fillStyle = theme.headerBg;
      ctx.fillRect(x, y, w, headerHeight);

      // Top 3px accent bar
      ctx.fillStyle = theme.hex;
      ctx.fillRect(x, y, w, 3);

      // Header title text
      ctx.fillStyle = "#eef2f7";
      ctx.textBaseline = "top";
      titleLines.forEach((line, idx) => {
        ctx.fillText(line, x + 14, y + 13 + idx * titleLineH);
      });

      if (hasBody) {
        ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, y + headerHeight);
        ctx.lineTo(x + w, y + headerHeight);
        ctx.stroke();
      }

      // Footer geometry
      const footerH = 28;
      const footerY = y + h - footerH;

      // Body text (clipped between header and footer)
      if (hasBody && footerY > y + headerHeight + 8) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(x + 1, y + headerHeight + 1, w - 2, footerY - (y + headerHeight + 2));
        ctx.clip();

        let cursorY = y + headerHeight + 10;
        const bodyLines = tile.body.replace(/\r\n/g, "\n").split("\n");
        let inCode = false;

        for (const rawLine of bodyLines) {
          if (cursorY > footerY) break;
          const trimmed = rawLine.trim();

          if (/^```/.test(trimmed)) {
            inCode = !inCode;
            continue;
          }

          if (!trimmed) {
            cursorY += 7;
            continue;
          }

          if (inCode) {
            ctx.font = `400 11.8px ${monoFont}`;
            ctx.fillStyle = "#e2e8f0";
            const wrapped = wrapCanvasText(ctx, rawLine, w - 34);
            wrapped.forEach((wl) => {
              if (cursorY <= footerY) {
                ctx.fillText(wl, x + 18, cursorY);
                cursorY += 17;
              }
            });
            continue;
          }

          const cbMatch = rawLine.match(/^\s*[-*]\s+\[( |x|X)\]\s*(.*)$/);
          if (cbMatch) {
            const checked = cbMatch[1].toLowerCase() === "x";
            const text = stripInlineMarkdown(cbMatch[2]);
            ctx.font = `400 13px ${sansFont}`;
            const wrapped = wrapCanvasText(ctx, text, w - 50);

            // Checkbox square
            const cbX = x + 16;
            const cbY = cursorY + 2;
            drawRoundedRectPath(ctx, cbX, cbY, 13, 13, 3.5);
            if (checked) {
              ctx.fillStyle = theme.hex;
              ctx.fill();
              ctx.strokeStyle = "#ffffff";
              ctx.lineWidth = 1.6;
              ctx.beginPath();
              ctx.moveTo(cbX + 3.2, cbY + 6.5);
              ctx.lineTo(cbX + 5.6, cbY + 9.2);
              ctx.lineTo(cbX + 9.8, cbY + 4);
              ctx.stroke();
            } else {
              ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
              ctx.fill();
              ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
              ctx.lineWidth = 1.3;
              ctx.stroke();
            }

            ctx.fillStyle = checked ? "#687387" : "#cbd5e1";
            wrapped.forEach((wl) => {
              if (cursorY <= footerY) {
                ctx.fillText(wl, x + 36, cursorY);
                if (checked) {
                  const tw = ctx.measureText(wl).width;
                  ctx.strokeStyle = "#687387";
                  ctx.lineWidth = 1.1;
                  ctx.beginPath();
                  ctx.moveTo(x + 36, cursorY + 7.5);
                  ctx.lineTo(x + 36 + tw, cursorY + 7.5);
                  ctx.stroke();
                }
                cursorY += 19;
              }
            });
            continue;
          }

          const headingMatch = rawLine.match(/^(#{1,3})\s+(.+)$/);
          if (headingMatch) {
            const level = headingMatch[1].length;
            const fontSize = level === 1 ? 15 : level === 2 ? 14 : 13.5;
            ctx.font = `600 ${fontSize}px ${sansFont}`;
            ctx.fillStyle = "#eef2f7";
            const wrapped = wrapCanvasText(ctx, stripInlineMarkdown(headingMatch[2]), w - 28);
            wrapped.forEach((wl) => {
              if (cursorY <= footerY) {
                ctx.fillText(wl, x + 14, cursorY);
                cursorY += 20;
              }
            });
            continue;
          }

          const bulletMatch = rawLine.match(/^\s*[-*]\s+(.+)$/);
          if (bulletMatch) {
            ctx.font = `400 13px ${sansFont}`;
            ctx.fillStyle = "#cbd5e1";
            const wrapped = wrapCanvasText(ctx, stripInlineMarkdown(bulletMatch[1]), w - 42);
            wrapped.forEach((wl, idx) => {
              if (cursorY <= footerY) {
                if (idx === 0) ctx.fillText("•", x + 16, cursorY);
                ctx.fillText(wl, x + 28, cursorY);
                cursorY += 19;
              }
            });
            continue;
          }

          const quoteMatch = rawLine.match(/^>\s?(.*)$/);
          if (quoteMatch) {
            ctx.font = `400 13px ${sansFont}`;
            const wrapped = wrapCanvasText(ctx, stripInlineMarkdown(quoteMatch[1]), w - 42);
            const blockH = wrapped.length * 19;
            ctx.fillStyle = theme.hex;
            ctx.fillRect(x + 14, cursorY + 1, 2.5, Math.max(14, blockH - 2));
            ctx.fillStyle = "#9aa5b8";
            wrapped.forEach((wl) => {
              if (cursorY <= footerY) {
                ctx.fillText(wl, x + 24, cursorY);
                cursorY += 19;
              }
            });
            continue;
          }

          // Standard paragraph / numbered line
          ctx.font = `400 13px ${sansFont}`;
          ctx.fillStyle = "#cbd5e1";
          const wrapped = wrapCanvasText(ctx, stripInlineMarkdown(rawLine), w - 28);
          wrapped.forEach((wl) => {
            if (cursorY <= footerY) {
              ctx.fillText(wl, x + 14, cursorY);
              cursorY += 19;
            }
          });
        }

        ctx.restore();
      }

      // Footer divider & timestamp
      ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, footerY);
      ctx.lineTo(x + w, footerY);
      ctx.stroke();

      const footerMeta = getTileFooterText(tile);
      ctx.font = `400 11px ${sansFont}`;
      ctx.fillStyle = "#687387";
      ctx.textBaseline = "middle";
      ctx.fillText(footerMeta.label, x + 14, footerY + footerH / 2);

      ctx.restore(); // End tile interior clip

      // Tile border
      drawRoundedRectPath(ctx, x, y, w, h, 10);
      ctx.strokeStyle = theme.border;
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.restore();
    });

    canvas.toBlob((blob) => {
      if (!blob) {
        showToast("Could not generate PNG image.");
        return;
      }
      const url = URL.createObjectURL(blob);
      const safeTabName =
        tab.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "") || "board";
      const dateStr = new Date().toISOString().slice(0, 10);

      const a = document.createElement("a");
      a.href = url;
      a.download = `${safeTabName}-${dateStr}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast(`Exported "${tab.name}" as PNG`);
    }, "image/png");
  }

  function exportBoardJson() {
    const payload = JSON.stringify(board, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const dateStr = new Date().toISOString().slice(0, 10);

    const a = document.createElement("a");
    a.href = url;
    a.download = `local-tile-board-backup-${dateStr}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);

    showToast("Exported board backup JSON");
  }

  function handleImportFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || !Array.isArray(parsed.tabs) || parsed.tabs.length === 0) {
          showToast("Invalid backup file: missing tabs.");
          return;
        }
        const normalized = normalizeBoard(parsed);
        const tileTotal = normalized.tabs.reduce((sum, t) => sum + t.tiles.length, 0);

        openConfirmModal(
          "Import Board Backup",
          `Replace your current workspace with ${normalized.tabs.length} ${normalized.tabs.length === 1 ? "tab" : "tabs"} and ${tileTotal} ${tileTotal === 1 ? "tile" : "tiles"}?`,
          "Import",
          () => {
            clearAllDrafts();
            board = normalized;
            saveBoard();
            renderAll();
            showToast("Board imported successfully");
          }
        );
      } catch (err) {
        console.error("Import failed:", err);
        showToast("Could not parse JSON backup file.");
      }
    };
    reader.readAsText(file);
  }

  // ==================== TOASTS ====================
  function showToast(message, options = {}) {
    const toast = document.createElement("div");
    toast.className = "toast";

    const msgSpan = document.createElement("span");
    msgSpan.textContent = message;
    toast.appendChild(msgSpan);

    if (options.undoLabel && typeof options.onUndo === "function") {
      const undoBtn = document.createElement("button");
      undoBtn.type = "button";
      undoBtn.className = "toast-undo-btn";
      undoBtn.textContent = options.undoLabel;
      undoBtn.addEventListener("click", () => {
        options.onUndo();
        toast.remove();
      });
      toast.appendChild(undoBtn);
    }

    toastContainer.appendChild(toast);

    setTimeout(() => {
      if (toast.isConnected) toast.remove();
    }, options.onUndo ? 5500 : 3000);
  }

  // ==================== TEXTAREA INSERT HELPERS ====================
  function insertAroundSelection(textarea, prefix, suffix = "", placeholder = "") {
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const value = textarea.value;
    const selected = value.slice(start, end) || placeholder;
    const next = value.slice(0, start) + prefix + selected + suffix + value.slice(end);
    textarea.value = next;
    textarea.focus();
    const cursorStart = start + prefix.length;
    const cursorEnd = cursorStart + selected.length;
    textarea.setSelectionRange(cursorStart, cursorEnd);
  }

  // ==================== EVENT WIRING ====================
  addTabBtn.addEventListener("click", handleAddTab);

  tabsScrollLeftBtn.addEventListener("click", () => {
    const step = Math.max(160, Math.round(tabsBar.clientWidth * 0.6));
    tabsBar.scrollBy({ left: -step, behavior: "smooth" });
  });

  tabsScrollRightBtn.addEventListener("click", () => {
    const step = Math.max(160, Math.round(tabsBar.clientWidth * 0.6));
    tabsBar.scrollBy({ left: step, behavior: "smooth" });
  });

  tabsBar.addEventListener("scroll", updateTabsOverflow, { passive: true });

  tabsBar.addEventListener(
    "wheel",
    (e) => {
      if (tabsBar.scrollWidth <= tabsBar.clientWidth + 1) return;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && e.deltaY !== 0) {
        e.preventDefault();
        tabsBar.scrollBy({ left: e.deltaY, behavior: "auto" });
      }
    },
    { passive: false }
  );

  tabsMenuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (tabsMenuPopover.hidden) {
      openTabsMenu();
    } else {
      closeTabsMenu();
    }
  });

  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(updateTabsOverflow).observe(tabsBar);
  }

  newTileBtn.addEventListener("click", () => openCreateTileModal(null));

  autoSaveToggleBtn.addEventListener("click", () => {
    settings.autoSave = !settings.autoSave;
    saveSettings();
    if (commitBoardToStorage()) {
      showToast(
        settings.autoSave
          ? "Auto-save enabled"
          : "Auto-save disabled — use Save (Ctrl+S) to keep changes"
      );
    }
  });

  manualSaveBtn.addEventListener("click", () => {
    if (commitBoardToStorage()) {
      showToast("Saved board to localStorage");
    }
  });

  discardChangesBtn.addEventListener("click", () => {
    if (!hasUnsavedChanges) return;
    openConfirmModal(
      "Discard Unsaved Changes",
      "Discard all unsaved changes and reload the last saved board from localStorage?",
      "Discard Changes",
      () => {
        closeColorPopover();
        closeConnToolbar();
        hasUnsavedChanges = false;
        board = loadBoard();
        renderAll();
        showToast("Discarded unsaved changes");
      }
    );
  });

  snapToggleBtn.addEventListener("click", () => {
    settings.snapToGrid = !settings.snapToGrid;
    saveSettings();
    saveBoard();
    updateSnapUI();
    showToast(settings.snapToGrid ? "Snap to grid enabled" : "Snap to grid disabled");
  });

  exportPngBtn.addEventListener("click", exportTabPng);
  exportBtn.addEventListener("click", exportBoardJson);
  importBtn.addEventListener("click", () => {
    importFileInput.value = "";
    importFileInput.click();
  });
  importFileInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (file) handleImportFile(file);
  });

  resetBtn.addEventListener("click", () => {
    openConfirmModal(
      "Clear Board",
      "Delete all tabs, tiles, and connections and start with an empty board? This cannot be undone.",
      "Clear Board",
      () => {
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch (err) {
          console.error("Failed to clear localStorage:", err);
        }
        clearAllDrafts();
        closeColorPopover();
        closeConnToolbar();
        hasUnsavedChanges = false;
        board = createDefaultBoard();
        commitBoardToStorage();
        renderAll();
        showToast("Board cleared");
      }
    );
  });

  // Double-click empty canvas to create tile right at cursor position
  canvasSurface.addEventListener("dblclick", (e) => {
    if (e.target !== canvasSurface && !e.target.closest(".canvas-empty")) return;
    const rect = canvasSurface.getBoundingClientRect();
    const x = Math.max(CANVAS_MIN_PADDING, e.clientX - rect.left - 120);
    const y = Math.max(CANVAS_MIN_PADDING, e.clientY - rect.top - 30);
    openCreateTileModal({ x, y });
  });

  // Tile modal events
  tileForm.addEventListener("submit", handleTileFormSubmit);
  tileTitleInput.addEventListener("input", syncTileDraft);
  tileBodyInput.addEventListener("input", syncTileDraft);
  tileModalCloseBtn.addEventListener("click", () => closeTileModal({ notifyDraft: true }));
  tileModalCancelBtn.addEventListener("click", () => {
    if (editingTileId) {
      const hadDraft = Boolean(tileDrafts[editingTileId]);
      clearTileDraft(editingTileId);
      closeTileModal();
      if (hadDraft) showToast("Draft discarded");
    } else {
      closeTileModal();
    }
  });
  tileModalBackdrop.addEventListener("click", (e) => {
    if (e.target === tileModalBackdrop) closeTileModal({ notifyDraft: true });
  });

  resetAutoSizeBtn.addEventListener("click", () => {
    modalResetAutoSize = true;
    modalSizeMeta.textContent = "Will auto-fit on save";
    resetAutoSizeBtn.disabled = true;
    syncTileDraft();
  });

  insertCheckboxBtn.addEventListener("click", () => {
    const needsNewline =
      tileBodyInput.selectionStart > 0 &&
      tileBodyInput.value[tileBodyInput.selectionStart - 1] !== "\n";
    insertAroundSelection(tileBodyInput, `${needsNewline ? "\n" : ""}- [ ] `, "", "Checklist item");
    syncTileDraft();
  });
  insertBoldBtn.addEventListener("click", () => {
    insertAroundSelection(tileBodyInput, "**", "**", "bold text");
    syncTileDraft();
  });
  insertCodeBtn.addEventListener("click", () => {
    insertAroundSelection(tileBodyInput, "`", "`", "code");
    syncTileDraft();
  });

  tileBodyInput.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      tileForm.requestSubmit();
    }
  });

  // Help modal events
  helpBtn.addEventListener("click", openHelpModal);
  helpModalCloseBtn.addEventListener("click", closeHelpModal);
  helpModalDoneBtn.addEventListener("click", closeHelpModal);
  helpModalBackdrop.addEventListener("click", (e) => {
    if (e.target === helpModalBackdrop) closeHelpModal();
  });

  // Confirm modal events
  confirmModalCloseBtn.addEventListener("click", closeConfirmModal);
  confirmCancelBtn.addEventListener("click", closeConfirmModal);
  confirmModalBackdrop.addEventListener("click", (e) => {
    if (e.target === confirmModalBackdrop) closeConfirmModal();
  });
  confirmAcceptBtn.addEventListener("click", () => {
    const cb = confirmCallback;
    closeConfirmModal();
    if (cb) cb();
  });

  // Connection toolbar events
  connTypeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = getActiveTab();
      const conn = tab?.connections?.find((c) => c.id === selectedConnId);
      const nextType = btn.dataset.connType;
      if (!conn || !VALID_CONN_TYPES.has(nextType)) return;
      conn.type = nextType;
      saveBoard();

      const fromEl = canvasSurface.querySelector(`.tile[data-tile-id="${conn.fromTileId}"]`);
      const toEl = canvasSurface.querySelector(`.tile[data-tile-id="${conn.toTileId}"]`);
      if (fromEl && toEl) {
        const { mx, my } = buildBezierPath(
          getPortCoords(fromEl, conn.fromSide),
          conn.fromSide,
          getPortCoords(toEl, conn.toSide),
          conn.toSide
        );
        openConnToolbar(conn.id, mx, my);
      } else {
        renderConnections();
      }
    });
  });

  connFlipBtn.addEventListener("click", () => {
    const tab = getActiveTab();
    const conn = tab?.connections?.find((c) => c.id === selectedConnId);
    if (!conn) return;
    [conn.fromTileId, conn.toTileId] = [conn.toTileId, conn.fromTileId];
    [conn.fromSide, conn.toSide] = [conn.toSide, conn.fromSide];
    saveBoard();
    renderConnections();
  });

  connDeleteBtn.addEventListener("click", () => {
    if (selectedConnId) deleteConnection(selectedConnId);
  });

  canvasViewport.addEventListener("scroll", () => {
    if (!connToolbar.hidden) closeConnToolbar();
  });

  // Close color popover / connection toolbar / tabs menu when clicking outside
  document.addEventListener("pointerdown", (e) => {
    if (!colorPopover.hidden && !colorPopover.contains(e.target) && !e.target.closest(".tile-btn")) {
      closeColorPopover();
    }
    if (!tabsMenuPopover.hidden && !tabsMenuWrap.contains(e.target)) {
      closeTabsMenu();
    }
    if (
      selectedConnId !== null &&
      !connToolbar.contains(e.target) &&
      !e.target.closest(".conn-hit")
    ) {
      closeConnToolbar();
    }
  });

  // Global keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
      e.preventDefault();
      if (settings.autoSave) {
        showToast("Auto-save is active — changes are already saved");
      } else if (commitBoardToStorage()) {
        showToast("Saved board to localStorage");
      }
      return;
    }

    if (e.key === "Escape") {
      if (!tabsMenuPopover.hidden) closeTabsMenu();
      if (!colorPopover.hidden) closeColorPopover();
      if (selectedConnId !== null) closeConnToolbar();
      if (!tileModalBackdrop.hidden) closeTileModal({ notifyDraft: true });
      if (!confirmModalBackdrop.hidden) closeConfirmModal();
      if (!helpModalBackdrop.hidden) closeHelpModal();
      return;
    }

    const activeTag = document.activeElement?.tagName;
    const isTyping = activeTag === "INPUT" || activeTag === "TEXTAREA" || document.activeElement?.isContentEditable;
    if (isTyping || !tileModalBackdrop.hidden || !confirmModalBackdrop.hidden || !helpModalBackdrop.hidden) return;

    if ((e.key === "Delete" || e.key === "Backspace") && selectedConnId !== null) {
      e.preventDefault();
      deleteConnection(selectedConnId);
      return;
    }

    if (e.key.toLowerCase() === "n" && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      openCreateTileModal(null);
    } else if (e.key.toLowerCase() === "g" && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      snapToggleBtn.click();
    }
  });

  window.addEventListener("beforeunload", (e) => {
    if (!settings.autoSave && hasUnsavedChanges) {
      e.preventDefault();
      e.returnValue = "";
    }
  });

  window.addEventListener("resize", () => {
    updateCanvasBounds();
    updateTabsOverflow();
  });

  // Initial Render
  renderAll();

  // First-time visitors get the intro dialog automatically.
  // saveSettings() writes SETTINGS_KEY immediately, so the dialog only ever
  // shows once per browser profile.
  if (isFirstVisit) {
    saveSettings();
    openHelpModal();
  }
})();

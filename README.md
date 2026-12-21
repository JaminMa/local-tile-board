# local-tile-board

A zero-build, dark-themed free-form tile board designed to run directly on **GitHub Pages** and keep all of your data locally in browser `localStorage`.

## Local Persistence

This app is **local-first**—there is no backend, database, or login required. Everything is stored directly in your browser's `localStorage` and can be exported or imported anytime as a local `.json` backup. You can also toggle **Auto-Save** off in the toolbar and save manually with **Save** (`Ctrl/Cmd + S`).

> [!WARNING]
> **Your board can be lost if Chrome is configured to clear site data on exit.** If Chrome's *"Delete data sites have saved to your device when you close all windows"* option is enabled, everything stored in `localStorage` — including all of your tabs and tiles — is permanently deleted when you close your browser. To avoid data loss, do one of the following:
>
> - Go to **Settings → Site settings → On-device site data** (`chrome://settings/content/siteData`) and select **"Allow sites to save data on your device"**, **or**
> - Add your GitHub Pages URL to the **Allowed to save data** exception list on the same `chrome://settings/content/siteData` page.
>
> As a safety net regardless of these settings, use **Export JSON** regularly to keep a local `.json` backup you can re-import at any time.

## Features

- **Free-form Canvas**: Drag and arrange tiles anywhere on an expandable dot-grid canvas (`Snap Grid` toggle included).
- **Flexible Tiles**:
  - **Header**: Tile title with quick action buttons (color dot, edit, duplicate, delete).
  - **Optional Body**: Supports Markdown (`**bold**`, `*italic*`, `` `code` ``, code blocks, lists, headings, blockquotes, links) and **interactive checkboxes** (`- [ ] Item`).
  - **Footer**: Automatic `Created` / `Updated` timestamps with full-date tooltips.
- **Content-Aware Auto-Sizing & Manual Resize**: New/unresized tiles size themselves automatically from header and body length; drag the bottom-right corner handle to resize manually (double-click the handle to reset to auto-fit).
- **Color Coding**: 8 dark-mode-friendly color themes selectable on creation, edit, or directly from a tile's color dot.
- **Tile Connections**: Hover any tile to reveal edge connection dots (`top`, `right`, `bottom`, `left`), then drag a line to another tile. Click any connection line to switch between **Solid Arrow**, **Solid Line**, **Dotted Arrow**, and **Dotted Line**, flip arrow direction, or remove it.
- **Category Tabs**: Create, switch, rename (double-click or pencil icon), and delete tabs to organize boards by category.
- **Export PNG & JSON Backup**: Export the active tab as a trimmed, transparent-background `.png` image (cropped tightly around tiles and curves), or export/import full board backups as `.json`.
- **Auto-Save Toggle, Manual Save & Discard**: Auto-save is on by default and persists in `localStorage`. Toggle **Auto-Save** off to edit freely, commit changes manually with **Save** (`Ctrl/Cmd + S`) or **Discard** unsaved changes back to the last saved state, or use **Clear** to wipe the board and start with an empty canvas (your Auto-Save and Snap Grid settings are kept).
- **Built-in Help**: First-time visitors automatically see the intro dialog; afterwards, click the **?** button in the toolbar for a quick guide to what the app is and how to use it.

## Keyboard Shortcuts

- `N` — Create a new tile
- `G` — Toggle Snap-to-Grid
- `Ctrl/Cmd + S` — Save changes to `localStorage` (when Auto-Save is off)
- `Double-click canvas` — Create a new tile at the clicked position
- `Double-click tile` — Edit tile
- `Ctrl/Cmd + Enter` (in tile modal) — Save tile
- `Delete / Backspace` (with connection selected) — Remove selected connection
- `Esc` — Close modal, popover, or connection toolbar

## Deploying to GitHub Pages

1. Push `index.html`, `styles.css`, `app.js`, and `.nojekyll` to your GitHub repository.
2. Go to **Settings → Pages** in your repository.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch** and select your main branch (`/ (root)`).
4. Save—your board will be live in about a minute with no build step required.


const isMac =
	typeof navigator !== "undefined" &&
	navigator.platform.toLowerCase().includes("mac");

// Cmd/Meta and Shift are claimed by Pierre's tree (toggle-select / range-select)
// so we use Alt/Option and Ctrl as the sidebar-wide click contract instead.
// Heads-up for Mac users: Ctrl-click also fires the system contextmenu, so
// the FilesTab capture handler also intercepts contextmenu when Ctrl is held.
export const ALT_CLICK_LABEL = isMac ? "⌥ click" : "Alt+click";
export const CTRL_CLICK_LABEL = isMac ? "^ click" : "Ctrl+click";

export const CLICK_HINT_TOOLTIP = `${ALT_CLICK_LABEL}: new tab · ${CTRL_CLICK_LABEL}: editor`;

export type SidebarClickIntent = "openInEditor" | "openInNewTab" | "select";

export type OpenTargetClickIntent =
	| "openExternally"
	| "openInNewTab"
	| "openInCurrentTab";

export interface ModifierClickEvent {
	altKey: boolean;
	ctrlKey: boolean;
	metaKey: boolean;
	shiftKey: boolean;
}

// Cmd/Meta and Shift are claimed by Pierre's tree (toggle-select / range-select),
// so we use Alt and Ctrl as the sidebar-wide click contract.
export function getOpenTargetClickIntent(
	e: ModifierClickEvent,
): OpenTargetClickIntent {
	if (e.ctrlKey) return "openExternally";
	if (e.altKey) return "openInNewTab";
	return "openInCurrentTab";
}

export function getSidebarClickIntent(
	e: ModifierClickEvent,
): SidebarClickIntent {
	const intent = getOpenTargetClickIntent(e);
	if (intent === "openExternally") return "openInEditor";
	if (intent === "openInNewTab") return "openInNewTab";
	return "select";
}

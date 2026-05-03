import { describe, expect, it } from "bun:test";
import {
	getOpenTargetClickIntent,
	getSidebarClickIntent,
	type ModifierClickEvent,
} from "./getSidebarClickIntent";

function event(init: Partial<ModifierClickEvent> = {}): ModifierClickEvent {
	return {
		altKey: init.altKey ?? false,
		ctrlKey: init.ctrlKey ?? false,
		metaKey: init.metaKey ?? false,
		shiftKey: init.shiftKey ?? false,
	};
}

describe("getOpenTargetClickIntent", () => {
	it("maps plain, alt, and ctrl clicks to shared open targets", () => {
		expect(getOpenTargetClickIntent(event())).toBe("openInCurrentTab");
		expect(getOpenTargetClickIntent(event({ altKey: true }))).toBe(
			"openInNewTab",
		);
		expect(getOpenTargetClickIntent(event({ ctrlKey: true }))).toBe(
			"openExternally",
		);
	});

	it("ignores meta and shift (claimed by Pierre's tree selection model)", () => {
		expect(getOpenTargetClickIntent(event({ metaKey: true }))).toBe(
			"openInCurrentTab",
		);
		expect(getOpenTargetClickIntent(event({ shiftKey: true }))).toBe(
			"openInCurrentTab",
		);
	});
});

describe("getSidebarClickIntent", () => {
	it("preserves file-sidebar labels over the shared open targets", () => {
		expect(getSidebarClickIntent(event())).toBe("select");
		expect(getSidebarClickIntent(event({ altKey: true }))).toBe("openInNewTab");
		expect(getSidebarClickIntent(event({ ctrlKey: true }))).toBe(
			"openInEditor",
		);
	});
});

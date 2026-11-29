import { afterEach, describe, expect, it, vi } from "vitest";

import { pickListColor } from "../src/api/endpoints/misc.js";

// Shape verified against a live frame 2026-11-29.
const colors = [
  { name: "Deep River", hex: "#00526D" },
  { name: "Sunflower", hex: "#F2B705" },
  { name: "Broken" },
];

describe("pickListColor", () => {
  it("passes a hex value straight through", () => {
    expect(pickListColor(colors, "#abcdef")).toBe("#abcdef");
  });

  it("resolves a color name to its hex, ignoring case and stray spaces", () => {
    expect(pickListColor(colors, "deep river")).toBe("#00526D");
    expect(pickListColor(colors, " Sunflower ")).toBe("#F2B705");
  });

  it("falls back to the first color with a hex when none is given", () => {
    expect(pickListColor(colors)).toBe("#00526D");
    expect(pickListColor([{ name: "Broken" }, colors[1]])).toBe("#F2B705");
  });

  it("names the valid colors when the name is unknown", () => {
    expect(() => pickListColor(colors, "purple")).toThrow(/Unknown color "purple".*Deep River, Sunflower/);
  });

  it("refuses a named color that has no hex rather than sending a blank", () => {
    expect(() => pickListColor(colors, "Broken")).toThrow(/Unknown color/);
  });

  it("throws when there is nothing to fall back to", () => {
    expect(() => pickListColor([])).toThrow(/no colors/i);
  });
});

describe("list create/update request bodies", () => {
  afterEach(() => {
    vi.resetModules();
    vi.restoreAllMocks();
  });

  async function withFakeClient() {
    const post = vi.fn().mockResolvedValue({ data: { id: "1", type: "list", attributes: {} } });
    const request = vi.fn().mockResolvedValue({ data: { id: "1", type: "list", attributes: {} } });
    vi.doMock("../src/api/client.js", () => ({ getClient: () => ({ post, request }) }));
    const lists = await import("../src/api/endpoints/lists.js");
    return { post, request, lists };
  }

  it("createList sends a flat body with the color (the API 422s on the JSON:API wrapper)", async () => {
    const { post, lists } = await withFakeClient();
    await lists.createList("Camping", "to_do", "#00526D");
    expect(post).toHaveBeenCalledWith("/api/frames/{frameId}/lists", {
      label: "Camping",
      kind: "to_do",
      color: "#00526D",
    });
  });

  it("updateList sends a flat body", async () => {
    const { request, lists } = await withFakeClient();
    await lists.updateList("42", { label: "Renamed" });
    expect(request).toHaveBeenCalledWith("/api/frames/{frameId}/lists/42", {
      method: "PUT",
      body: { label: "Renamed" },
    });
  });
});

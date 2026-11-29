import { getClient } from "../client.js";

export interface AvatarResource {
  type: "avatar";
  id: string;
  attributes: {
    name?: string;
    url?: string;
    [key: string]: unknown;
  };
}

/**
 * /api/colors returns `{ data: [{ name, hex }, ...] }` — plain objects with no
 * JSON:API type/id/attributes wrapper. Verified live 2026-11-29
 * (first entry: {"name":"Deep River","hex":"#00526D"}).
 */
export interface ColorResource {
  name?: string;
  hex?: string;
}

interface AvatarsResponse {
  data: AvatarResource[];
}

interface ColorsResponse {
  data: ColorResource[];
}

/**
 * Get available avatar options
 */
export async function getAvatars(): Promise<AvatarResource[]> {
  const client = getClient();
  const response = await client.get<AvatarsResponse>("/api/avatars");
  return response.data;
}

/**
 * Get available color options
 */
export async function getColors(): Promise<ColorResource[]> {
  const client = getClient();
  const response = await client.get<ColorsResponse>("/api/colors");
  return response.data;
}

const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;

/**
 * Turn a caller's color (a hex value, a name from get_colors, or nothing) into
 * the hex value the lists API requires. Pure, so it can be tested without a frame.
 *
 * - hex in  -> same hex out
 * - name in -> that color's hex (case-insensitive); unknown name throws and lists the valid ones
 * - nothing -> the first available color (the API rejects a list with no color)
 *
 * Approach from @ryancollier (fergbrain/skylight-mcp PR #16).
 */
export function pickListColor(colors: ColorResource[], color?: string): string {
  if (color && HEX_COLOR.test(color)) return color;

  if (color) {
    const wanted = color.trim().toLowerCase();
    const match = colors.find((c) => c.name?.toLowerCase() === wanted);
    if (!match?.hex) {
      const names = colors.map((c) => c.name).filter(Boolean).join(", ");
      throw new Error(
        `Unknown color "${color}". Use a hex value like #00526D or one of: ${names || "(no colors returned by Skylight)"}`
      );
    }
    return match.hex;
  }

  const fallback = colors.find((c) => c.hex);
  if (!fallback?.hex) {
    throw new Error("Skylight returned no colors to use as a default; pass a hex color like #00526D.");
  }
  return fallback.hex;
}

/** pickListColor against the live color list. Skips the lookup when given a hex value. */
export async function resolveListColor(color?: string): Promise<string> {
  if (color && HEX_COLOR.test(color)) return color;
  return pickListColor(await getColors(), color);
}

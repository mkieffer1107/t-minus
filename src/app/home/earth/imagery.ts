/**
 * One day's true-colour picture of the whole Earth from NASA GIBS (Global Imagery Browse Services):
 * VIIRS on NOAA-20, corrected reflectance, one equirectangular JPEG from the public WMS endpoint.
 * No key; the server answers with `Access-Control-Allow-Origin: *`, so the image can be a WebGL texture.
 *
 * The server forbids HTTP caching (`no-store`), so the picture is kept in the Cache Storage API,
 * one entry per day and size; older days are dropped. The request carries nothing but the image's
 * own parameters: no credentials and no referrer.
 */

const CACHE = "tminus-earth-v1";
const LAYER = "VIIRS_NOAA20_CorrectedReflectance_TrueColor";
const ENDPOINT = "https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi";

export interface EarthImage {
  bitmap: ImageBitmap;
  /** The UTC day the passes were made, "2026-11-14". */
  day: string;
}

/**
 * The newest day whose mosaic is complete: the UTC day as it was 30 hours ago. A day's last passes
 * arrive a few hours after it ends, so this is yesterday from mid-morning UTC on and the day before until then.
 */
export function imageryDay(now = Date.now(), back = 0): string {
  return new Date(now - 30 * 3_600_000 - back * 86_400_000).toISOString().slice(0, 10);
}

export function imageryUrl(day: string, width: 2048 | 4096): string {
  const q = new URLSearchParams({
    SERVICE: "WMS",
    REQUEST: "GetMap",
    VERSION: "1.3.0",
    LAYERS: LAYER,
    STYLES: "",
    CRS: "EPSG:4326",
    BBOX: "-90,-180,90,180",
    WIDTH: String(width),
    HEIGHT: String(width / 2),
    FORMAT: "image/jpeg",
    TIME: day,
  });
  return `${ENDPOINT}?${q}`;
}

async function openCache(): Promise<Cache | null> {
  try {
    return typeof caches === "undefined" ? null : await caches.open(CACHE);
  } catch {
    return null;
  }
}

/** A complete day is about 2 MB at 4096 px and 0.55 MB at 2048; a partial one is mostly black and far smaller. */
const plausible = (bytes: number, width: number) => bytes > (width * width) / 2 / 45;

async function fetchDay(day: string, width: 2048 | 4096, signal: AbortSignal, cache: Cache | null): Promise<Blob | null> {
  const url = imageryUrl(day, width);
  const hit = await cache?.match(url).catch(() => undefined);
  if (hit) return hit.blob();
  const res = await fetch(url, { mode: "cors", credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", signal });
  if (!res.ok || !(res.headers.get("content-type") ?? "").startsWith("image/")) return null;
  const blob = await res.blob();
  if (!plausible(blob.size, width)) return null;
  if (cache) {
    try {
      await cache.put(url, new Response(blob, { headers: { "content-type": blob.type } }));
      for (const key of await cache.keys()) if (key.url !== new Request(url).url) await cache.delete(key);
    } catch {
      /* storage full or refused: the picture still shows today */
    }
  }
  return blob;
}

/** Yesterday's Earth (or the day before's), from the cache when it is there. Null when it cannot be had. */
export async function loadEarthImage(width: 2048 | 4096, signal: AbortSignal): Promise<EarthImage | null> {
  if (typeof fetch === "undefined" || typeof createImageBitmap === "undefined") return null;
  const cache = await openCache();
  for (let back = 0; back < 2; back++) {
    const day = imageryDay(Date.now(), back);
    try {
      const blob = await fetchDay(day, width, signal, cache);
      if (!blob) continue;
      const bitmap = await createImageBitmap(blob);
      return { bitmap, day };
    } catch (e) {
      if (signal.aborted) return null;
      void e;
    }
  }
  return null;
}

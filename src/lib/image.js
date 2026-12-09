// Serve ImageKit images at the size they are displayed, in WebP/AVIF where
// the browser supports it (f-auto). Other URLs are returned unchanged.
export function optimizeImage(url, width) {
  if (!url || typeof url !== "string") return url;

  try {
    const parsed = new URL(url);
    if (parsed.hostname !== "ik.imagekit.io") return url;
    // Respect transformations that are already set on the URL.
    if (parsed.searchParams.has("tr") || parsed.pathname.includes("/tr:")) {
      return url;
    }
    parsed.searchParams.set("tr", `w-${Math.round(width)},f-auto,q-80`);
    return parsed.toString();
  } catch {
    return url;
  }
}

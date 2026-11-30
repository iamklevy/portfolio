import { getProject } from "@/content/projects";

const previewMaxAge = 24 * 60 * 60;
const imageTypes = new Set(["image/png", "image/jpeg", "image/webp", "image/gif"]);

function youtubeVideoId(url: URL) {
  const host = url.hostname.replace(/^(www|m)\./, "");
  const [, section, pathId] = url.pathname.split("/");
  const id =
    host === "youtu.be" ? section
      : host === "youtube.com" && section === "watch" ? url.searchParams.get("v")
      : host === "youtube.com" && ["embed", "shorts", "live"].includes(section) ? pathId
      : null;

  return id && /^[\w-]{11}$/.test(id) ? id : null;
}

function screenshotUrl(page: URL, delayMs?: number) {
  if (delayMs) {
    const url = new URL("https://api.microlink.io/");
    url.search = new URLSearchParams({
      url: page.href,
      screenshot: "true",
      meta: "false",
      waitForTimeout: String(delayMs),
      "viewport.width": "1200",
      "viewport.height": "675",
      embed: "screenshot.url",
    }).toString();
    return url;
  }

  const url = new URL("https://image.thum.io/get/width/1000/crop/675/maxAge/24/noanimate/");
  url.searchParams.set("url", page.href);
  return url;
}

async function resolveImageUrl(page: URL, delayMs: number | undefined, options: RequestInit) {
  const videoId = youtubeVideoId(page);
  if (videoId) return new URL(`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`);

  // The game listing exposes cover art separately from the click-to-run player.
  if (page.hostname.endsWith(".itch.io")) {
    const response = await fetch(page, { ...options, redirect: "error" });
    if (!response.ok) return null;

    const html = await response.text();
    const tag = html.match(/<meta\b[^>]*\sproperty\s*=\s*(["'])og:image\1[^>]*>/i)?.[0];
    const cover = tag?.match(/\scontent\s*=\s*(["'])(.*?)\1/i)?.[2];
    if (!cover || !URL.canParse(cover)) return null;

    const url = new URL(cover);
    return url.origin === "https://img.itch.zone" ? url : null;
  }

  return screenshotUrl(page, delayMs);
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  const target = project?.live || project?.demo?.href;
  const page = target && URL.canParse(target) ? new URL(target) : null;
  const noCache = { "Cache-Control": "no-store" };
  if (!page || !["http:", "https:"].includes(page.protocol)) {
    return new Response(null, { status: 404, headers: noCache });
  }

  const options = {
    next: { revalidate: previewMaxAge },
    signal: AbortSignal.timeout(9_000),
  };

  try {
    const imageUrl = await resolveImageUrl(page, project?.previewDelayMs, options);
    const response = imageUrl ? await fetch(imageUrl, { ...options, redirect: "error" }) : null;
    const type = response?.headers.get("content-type")?.split(";")[0];
    if (response?.ok && response.body && type && imageTypes.has(type)) {
      return new Response(response.body, {
        headers: {
          "Content-Type": type,
          "Cache-Control": `public, max-age=3600, s-maxage=${previewMaxAge}, stale-while-revalidate=${previewMaxAge}`,
        },
      });
    }
    await response?.body?.cancel();
  } catch {
    // The cover component displays the saved image if the preview request fails.
  }

  return new Response(null, { status: 502, headers: noCache });
}

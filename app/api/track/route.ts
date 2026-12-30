import { createHash } from "crypto";
import { NextRequest, NextResponse, userAgent } from "next/server";
import { supabaseAdmin } from "@/utils/supabaseAdmin";

const BOT_PATTERN =
  /bot|crawler|spider|crawling|headless|lighthouse|pingdom|uptime|slurp|facebookexternalhit|linkedinbot|whatsapp|twitterbot|discordbot|curl|wget|python-requests|go-http-client/i;

function safeDecode(value: string | null): string | null {
  if (!value) return null;
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "127.0.0.1";
}

function isPrivateIp(ip: string): boolean {
  return (
    ip === "127.0.0.1" ||
    ip === "::1" ||
    ip === "::ffff:127.0.0.1" ||
    ip.startsWith("10.") ||
    ip.startsWith("192.168.") ||
    /^172\.(1[6-9]|2\d|3[0-1])\./.test(ip) ||
    ip.startsWith("fc") ||
    ip.startsWith("fd")
  );
}

type GeoInfo = {
  country: string | null;
  region: string | null;
  city: string | null;
  timezone: string | null;
  latitude: number | null;
  longitude: number | null;
};

async function resolveGeo(request: NextRequest, ip: string): Promise<GeoInfo> {
  // 1. Free built-in Vercel Edge Geo headers (zero latency, no rate limit)
  const vercelCountry = request.headers.get("x-vercel-ip-country");
  if (vercelCountry) {
    const lat = Number(request.headers.get("x-vercel-ip-latitude"));
    const lon = Number(request.headers.get("x-vercel-ip-longitude"));
    return {
      country: vercelCountry,
      region: safeDecode(request.headers.get("x-vercel-ip-country-region")),
      city: safeDecode(request.headers.get("x-vercel-ip-city")),
      timezone: safeDecode(request.headers.get("x-vercel-ip-timezone")),
      latitude: Number.isFinite(lat) ? lat : null,
      longitude: Number.isFinite(lon) ? lon : null,
    };
  }

  // 2. Local development fallback
  if (isPrivateIp(ip)) {
    return {
      country: "LOCAL",
      region: "Local",
      city: "Localhost",
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || null,
      latitude: null,
      longitude: null,
    };
  }

  // 3. Free HTTPS geo lookup fallback when self-hosted off Vercel
  try {
    const res = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}`, {
      signal: AbortSignal.timeout(1500),
      cache: "no-store",
    });
    if (res.ok) {
      const data = (await res.json()) as {
        success?: boolean;
        country_code?: string;
        region?: string;
        city?: string;
        timezone?: { id?: string };
        latitude?: number;
        longitude?: number;
      };
      if (data.success) {
        return {
          country: data.country_code ?? null,
          region: data.region ?? null,
          city: data.city ?? null,
          timezone: data.timezone?.id ?? null,
          latitude: typeof data.latitude === "number" ? data.latitude : null,
          longitude: typeof data.longitude === "number" ? data.longitude : null,
        };
      }
    }
  } catch {
    // Never fail tracking if external geo API times out
  }

  return {
    country: null,
    region: null,
    city: null,
    timezone: null,
    latitude: null,
    longitude: null,
  };
}

function cleanReferrer(rawReferrer: string | undefined, currentHost: string | null): string | null {
  if (!rawReferrer) return null;
  try {
    const url = new URL(rawReferrer);
    if (currentHost && url.host === currentHost) return null;
    return `${url.host}${url.pathname === "/" ? "" : url.pathname}`.slice(0, 240);
  } catch {
    return null;
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => ({}))) as {
      path?: string;
      referrer?: string;
      screenWidth?: number;
    };

    const rawPath = typeof body.path === "string" ? body.path.trim() : "/";
    const path = rawPath.startsWith("/") ? rawPath.slice(0, 200) : "/";

    // Never track admin or API routes
    if (path.startsWith("/admin") || path.startsWith("/api")) {
      return new NextResponse(null, { status: 204 });
    }

    const ua = userAgent(request);
    const rawUa = request.headers.get("user-agent") ?? ua.ua ?? "";
    const isBot = Boolean(ua.isBot || BOT_PATTERN.test(rawUa));

    const ip = getClientIp(request);
    const salt = process.env.SUPABASE_SECRET_KEY?.slice(0, 16) || "portfolio-analytics";
    const visitorHash = createHash("sha256")
      .update(`${ip}|${rawUa}|${salt}`)
      .digest("hex")
      .slice(0, 24);

    const geo = await resolveGeo(request, ip);
    const referrer = cleanReferrer(body.referrer, request.headers.get("host"));
    const screenWidth =
      typeof body.screenWidth === "number" && body.screenWidth > 0 && body.screenWidth < 10000
        ? Math.round(body.screenWidth)
        : null;

    const { error } = await supabaseAdmin.from("page_visits").insert({
      path,
      referrer,
      visitor_hash: visitorHash,
      country: geo.country,
      region: geo.region,
      city: geo.city,
      timezone: geo.timezone,
      latitude: geo.latitude,
      longitude: geo.longitude,
      browser: ua.browser.name ?? "Unknown",
      browser_version: ua.browser.version ?? null,
      os: ua.os.name ?? "Unknown",
      os_version: ua.os.version ?? null,
      device_type: ua.device.type ?? "desktop",
      device_vendor: ua.device.vendor ?? null,
      user_agent: rawUa.slice(0, 400),
      is_bot: isBot,
      screen_width: screenWidth,
    });

    if (error) {
      console.error("Analytics insert failed:", error.message);
    }

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("Analytics tracking error:", error);
    return new NextResponse(null, { status: 204 });
  }
}

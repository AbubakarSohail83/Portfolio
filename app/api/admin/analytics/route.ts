import { NextResponse } from "next/server";
import { requireAdmin } from "@/utils/requireAdmin";
import { supabaseAdmin } from "@/utils/supabaseAdmin";

type VisitRow = {
  id: string;
  visited_at: string;
  path: string;
  referrer: string | null;
  visitor_hash: string;
  country: string | null;
  region: string | null;
  city: string | null;
  timezone: string | null;
  browser: string | null;
  browser_version: string | null;
  os: string | null;
  os_version: string | null;
  device_type: string | null;
  device_vendor: string | null;
  user_agent: string | null;
  is_bot: boolean;
  screen_width: number | null;
};

function topCounts(map: Map<string, number>, limit = 10) {
  return Array.from(map.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([name, count]) => ({ name, count }));
}

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const daysParam = searchParams.get("days") ?? "30";
  const includeBots = searchParams.get("includeBots") === "true";

  let query = supabaseAdmin
    .from("page_visits")
    .select(
      "id,visited_at,path,referrer,visitor_hash,country,region,city,timezone,browser,browser_version,os,os_version,device_type,device_vendor,user_agent,is_bot,screen_width"
    )
    .order("visited_at", { ascending: false })
    .limit(5000);

  if (daysParam !== "all") {
    const days = Math.min(365, Math.max(1, Number(daysParam) || 30));
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
    query = query.gte("visited_at", since);
  }

  if (!includeBots) {
    query = query.eq("is_bot", false);
  }

  const { data, error } = await query;

  if (error) {
    const missing =
      error.message.includes("does not exist") ||
      error.message.includes("Could not find the table") ||
      error.code === "42P01" ||
      error.code === "PGRST205";

    if (missing) {
      return NextResponse.json({ tableMissing: true, error: error.message }, { status: 200 });
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const rows = (data ?? []) as VisitRow[];

  const uniqueVisitorsSet = new Set<string>();
  const countryVisitors = new Map<string, Set<string>>();
  const countryCounts = new Map<string, number>();
  const cityCounts = new Map<string, { city: string; country: string; count: number }>();
  const pageCounts = new Map<string, number>();
  const referrerCounts = new Map<string, number>();
  const browserCounts = new Map<string, number>();
  const osCounts = new Map<string, number>();
  const deviceCounts = new Map<string, number>();
  const dailyMap = new Map<string, { views: number; visitors: Set<string> }>();

  let mobileCount = 0;

  for (const row of rows) {
    uniqueVisitorsSet.add(row.visitor_hash);

    const country = row.country || "Unknown";
    countryCounts.set(country, (countryCounts.get(country) ?? 0) + 1);
    if (!countryVisitors.has(country)) countryVisitors.set(country, new Set());
    countryVisitors.get(country)!.add(row.visitor_hash);

    if (row.city) {
      const cityKey = `${row.city}|${country}`;
      const existing = cityCounts.get(cityKey);
      if (existing) {
        existing.count += 1;
      } else {
        cityCounts.set(cityKey, { city: row.city, country, count: 1 });
      }
    }

    pageCounts.set(row.path, (pageCounts.get(row.path) ?? 0) + 1);

    const ref = row.referrer || "Direct / None";
    referrerCounts.set(ref, (referrerCounts.get(ref) ?? 0) + 1);

    const browser = row.browser || "Unknown";
    browserCounts.set(browser, (browserCounts.get(browser) ?? 0) + 1);

    const os = row.os || "Unknown";
    osCounts.set(os, (osCounts.get(os) ?? 0) + 1);

    const device = row.device_type || "desktop";
    deviceCounts.set(device, (deviceCounts.get(device) ?? 0) + 1);
    if (device === "mobile" || device === "tablet") mobileCount += 1;

    const dayKey = row.visited_at.slice(0, 10);
    if (!dailyMap.has(dayKey)) {
      dailyMap.set(dayKey, { views: 0, visitors: new Set() });
    }
    const dayEntry = dailyMap.get(dayKey)!;
    dayEntry.views += 1;
    dayEntry.visitors.add(row.visitor_hash);
  }

  const dailySeries = Array.from(dailyMap.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .slice(-30)
    .map(([date, info]) => ({
      date,
      views: info.views,
      visitors: info.visitors.size,
    }));

  const topCountries = Array.from(countryCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([country, views]) => ({
      country,
      views,
      visitors: countryVisitors.get(country)?.size ?? 0,
    }));

  const topCities = Array.from(cityCounts.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  return NextResponse.json({
    tableMissing: false,
    totals: {
      pageViews: rows.length,
      uniqueVisitors: uniqueVisitorsSet.size,
      countriesCount: Array.from(countryCounts.keys()).filter((c) => c !== "Unknown").length,
      mobilePercent: rows.length > 0 ? Math.round((mobileCount / rows.length) * 100) : 0,
    },
    dailySeries,
    topCountries,
    topCities,
    topPages: topCounts(pageCounts, 10),
    topReferrers: topCounts(referrerCounts, 10),
    browsers: topCounts(browserCounts, 8),
    operatingSystems: topCounts(osCounts, 8),
    devices: topCounts(deviceCounts, 6),
    recentVisits: rows.slice(0, 50),
  });
}

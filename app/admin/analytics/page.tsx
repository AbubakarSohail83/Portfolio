"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BarChart3,
  Bot,
  FileText,
  Globe2,
  Monitor,
  RefreshCw,
  Smartphone,
  Users,
} from "lucide-react";
import { getSupabaseBrowser } from "@/utils/supabaseBrowser";

type CountItem = { name: string; count: number };
type CountryItem = { country: string; views: number; visitors: number };
type CityItem = { city: string; country: string; count: number };
type DailyPoint = { date: string; views: number; visitors: number };

type RecentVisit = {
  id: string;
  visited_at: string;
  path: string;
  referrer: string | null;
  country: string | null;
  region: string | null;
  city: string | null;
  browser: string | null;
  browser_version: string | null;
  os: string | null;
  device_type: string | null;
  is_bot: boolean;
  screen_width: number | null;
};

type AnalyticsPayload = {
  tableMissing?: boolean;
  error?: string;
  totals?: {
    pageViews: number;
    uniqueVisitors: number;
    countriesCount: number;
    mobilePercent: number;
  };
  dailySeries?: DailyPoint[];
  topCountries?: CountryItem[];
  topCities?: CityItem[];
  topPages?: CountItem[];
  topReferrers?: CountItem[];
  browsers?: CountItem[];
  operatingSystems?: CountItem[];
  devices?: CountItem[];
  recentVisits?: RecentVisit[];
};

const SETUP_SQL = `create table if not exists public.page_visits (
  id uuid primary key default gen_random_uuid(),
  visited_at timestamptz not null default now(),
  path text not null,
  referrer text,
  visitor_hash text not null,
  country text,
  region text,
  city text,
  timezone text,
  latitude double precision,
  longitude double precision,
  browser text,
  browser_version text,
  os text,
  os_version text,
  device_type text,
  device_vendor text,
  user_agent text,
  is_bot boolean not null default false,
  screen_width integer
);

create index if not exists idx_page_visits_visited_at on public.page_visits (visited_at desc);
create index if not exists idx_page_visits_visitor_hash on public.page_visits (visitor_hash);
create index if not exists idx_page_visits_country on public.page_visits (country);
create index if not exists idx_page_visits_path on public.page_visits (path);

alter table public.page_visits enable row level security;`;

function formatCountry(code: string | null) {
  if (!code) return "Unknown";
  if (code === "LOCAL") return "Localhost";
  if (code.length === 2) {
    try {
      const names = new Intl.DisplayNames(["en"], { type: "region" });
      return `${names.of(code) ?? code} (${code})`;
    } catch {
      return code;
    }
  }
  return code;
}

function formatTime(iso: string) {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 16);
  }
}

function BreakdownCard({
  title,
  items,
  emptyText = "No data yet",
}: {
  title: string;
  items: CountItem[];
  emptyText?: string;
}) {
  const max = Math.max(1, ...items.map((item) => item.count));
  return (
    <section className="card analytics-card">
      <h3>{title}</h3>
      {items.length === 0 ? (
        <p className="analytics-empty">{emptyText}</p>
      ) : (
        <ul className="analytics-bars">
          {items.map((item) => (
            <li key={item.name}>
              <div className="analytics-bars__head">
                <span title={item.name}>{item.name}</span>
                <strong>{item.count}</strong>
              </div>
              <div className="analytics-bars__track">
                <div style={{ width: `${Math.max(4, Math.round((item.count / max) * 100))}%` }} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default function AdminAnalyticsPage() {
  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [days, setDays] = useState<"7" | "30" | "90" | "all">("30");
  const [includeBots, setIncludeBots] = useState(false);
  const [data, setData] = useState<AnalyticsPayload | null>(null);
  const [message, setMessage] = useState("");
  const [isBusy, setIsBusy] = useState(false);

  const loadAnalytics = useCallback(
    async (token = sessionToken, range = days, bots = includeBots) => {
      if (!token) return;
      setIsBusy(true);
      setMessage("");
      try {
        const res = await fetch(
          `/api/admin/analytics?days=${encodeURIComponent(range)}&includeBots=${bots}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const json = (await res.json()) as AnalyticsPayload;
        if (!res.ok) {
          setMessage(json.error || "Failed to load analytics");
          return;
        }
        setData(json);
      } catch {
        setMessage("Unable to reach analytics endpoint");
      } finally {
        setIsBusy(false);
      }
    },
    [sessionToken, days, includeBots]
  );

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const supabase = getSupabaseBrowser();
        const { data: sessionData } = await supabase.auth.getSession();
        if (!active) return;
        const token = sessionData.session?.access_token ?? null;
        setSessionToken(token);
        if (token) await loadAnalytics(token, days, includeBots);
      } catch (err) {
        if (active) {
          setMessage(err instanceof Error ? err.message : "Missing Supabase config");
        }
      }
    })();
    return () => {
      active = false;
    };
  }, [loadAnalytics, days, includeBots]);

  const signIn = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");
    setIsBusy(true);
    try {
      const { data: authData, error } = await getSupabaseBrowser().auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        setMessage(error.message);
        return;
      }
      const token = authData.session?.access_token ?? null;
      setSessionToken(token);
      if (token) await loadAnalytics(token, days, includeBots);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Sign-in failed");
    } finally {
      setIsBusy(false);
    }
  };

  const signOut = async () => {
    await getSupabaseBrowser().auth.signOut();
    setSessionToken(null);
    setData(null);
  };

  if (!sessionToken) {
    return (
      <main className="section min-h-screen bg-[var(--background)]">
        <div className="container">
          <div className="content-wrapper">
            <Link href="/" className="btn-secondary inline-flex" style={{ marginBottom: "24px" }}>
              <ArrowLeft className="w-4 h-4" />
              Back to site
            </Link>
            <div className="card" style={{ padding: "32px" }}>
              <h1 className="section-title" style={{ marginBottom: "12px" }}>
                Admin Analytics
              </h1>
              <p className="text-body text-[var(--text-tertiary)]" style={{ marginBottom: "24px" }}>
                Sign in with your Supabase admin account to view visitor traffic, geography, and
                device telemetry.
              </p>

              <form onSubmit={signIn} className="blog-form">
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="blog-input"
                  placeholder="Email"
                  type="email"
                  required
                />
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="blog-input"
                  placeholder="Password"
                  type="password"
                  required
                />
                <button className="btn-primary justify-center" type="submit" disabled={isBusy}>
                  {isBusy ? "Signing in..." : "Sign In"}
                </button>
              </form>

              {message ? (
                <p className="text-body text-[var(--error)]" style={{ marginTop: "16px" }}>
                  {message}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </main>
    );
  }

  const daily = data?.dailySeries ?? [];
  const maxDailyViews = Math.max(1, ...daily.map((d) => d.views));

  return (
    <main className="section min-h-screen bg-[var(--background)]">
      <div className="container" style={{ maxWidth: "1140px" }}>
        <div className="content-wrapper">
          <div className="admin-topbar">
            <div>
              <Link
                href="/"
                className="text-body text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
              >
                ← Back to site
              </Link>
              <h1 className="section-title" style={{ margin: "6px 0 0" }}>
                Visitor Analytics
              </h1>
            </div>

            <div className="admin-tabs">
              <Link href="/admin/blog" className="btn-secondary">
                <FileText size={16} aria-hidden="true" />
                Blog Posts
              </Link>
              <Link href="/admin/analytics" className="btn-primary">
                <BarChart3 size={16} aria-hidden="true" />
                Analytics
              </Link>
              <button onClick={signOut} className="btn-secondary" type="button">
                Sign Out
              </button>
            </div>
          </div>

          <div className="analytics-toolbar">
            <div className="analytics-range-group" role="group" aria-label="Time range">
              {(["7", "30", "90", "all"] as const).map((range) => (
                <button
                  key={range}
                  type="button"
                  className={days === range ? "btn-primary" : "btn-secondary"}
                  onClick={() => setDays(range)}
                >
                  {range === "all" ? "All time" : `${range}d`}
                </button>
              ))}
            </div>

            <div className="analytics-toolbar__right">
              <label className="analytics-bot-toggle">
                <input
                  type="checkbox"
                  checked={includeBots}
                  onChange={(e) => setIncludeBots(e.target.checked)}
                />
                <Bot size={15} aria-hidden="true" />
                Include bots
              </label>

              <button
                type="button"
                className="btn-secondary"
                onClick={() => loadAnalytics(sessionToken, days, includeBots)}
                disabled={isBusy}
              >
                <RefreshCw size={15} aria-hidden="true" />
                {isBusy ? "Refreshing..." : "Refresh"}
              </button>
            </div>
          </div>

          {message ? (
            <p className="text-body text-[var(--error)]" style={{ marginBottom: "20px" }}>
              {message}
            </p>
          ) : null}

          {data?.tableMissing ? (
            <div className="card analytics-card" style={{ marginBottom: "24px" }}>
              <h2 style={{ margin: "0 0 8px", fontFamily: "var(--font-display)" }}>
                One-time Supabase table setup needed
              </h2>
              <p style={{ margin: "0 0 14px", color: "var(--copy)" }}>
                Run this SQL once in your Supabase SQL Editor (also saved in{" "}
                <code>supabase/page_visits.sql</code>), then click Refresh:
              </p>
              <pre className="analytics-sql">{SETUP_SQL}</pre>
            </div>
          ) : null}

          {data && !data.tableMissing ? (
            <>
              <div className="analytics-kpi-grid">
                <article className="card analytics-kpi">
                  <span>
                    <BarChart3 size={15} aria-hidden="true" /> Page Views
                  </span>
                  <strong>{data.totals?.pageViews ?? 0}</strong>
                </article>
                <article className="card analytics-kpi">
                  <span>
                    <Users size={15} aria-hidden="true" /> Unique Visitors
                  </span>
                  <strong>{data.totals?.uniqueVisitors ?? 0}</strong>
                </article>
                <article className="card analytics-kpi">
                  <span>
                    <Globe2 size={15} aria-hidden="true" /> Countries
                  </span>
                  <strong>{data.totals?.countriesCount ?? 0}</strong>
                </article>
                <article className="card analytics-kpi">
                  <span>
                    <Smartphone size={15} aria-hidden="true" /> Mobile / Tablet
                  </span>
                  <strong>{data.totals?.mobilePercent ?? 0}%</strong>
                </article>
              </div>

              <section className="card analytics-card" style={{ marginTop: "20px" }}>
                <h3>Daily Traffic (last {daily.length} active days)</h3>
                {daily.length === 0 ? (
                  <p className="analytics-empty">No visits recorded in this period yet.</p>
                ) : (
                  <div className="analytics-chart" role="img" aria-label="Daily page views chart">
                    {daily.map((point) => (
                      <div
                        key={point.date}
                        className="analytics-chart__col"
                        title={`${point.date}: ${point.views} views, ${point.visitors} unique`}
                      >
                        <span className="analytics-chart__val">{point.views}</span>
                        <div
                          className="analytics-chart__bar"
                          style={{
                            height: `${Math.max(8, Math.round((point.views / maxDailyViews) * 120))}px`,
                          }}
                        />
                        <small>{point.date.slice(5)}</small>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              <div className="analytics-grid-2">
                <section className="card analytics-card">
                  <h3>Top Countries</h3>
                  {(data.topCountries ?? []).length === 0 ? (
                    <p className="analytics-empty">No geographic data yet.</p>
                  ) : (
                    <ul className="analytics-bars">
                      {(data.topCountries ?? []).map((item) => {
                        const max = Math.max(1, ...(data.topCountries ?? []).map((c) => c.views));
                        return (
                          <li key={item.country}>
                            <div className="analytics-bars__head">
                              <span>{formatCountry(item.country)}</span>
                              <strong>
                                {item.views} views · {item.visitors} unique
                              </strong>
                            </div>
                            <div className="analytics-bars__track">
                              <div
                                style={{
                                  width: `${Math.max(4, Math.round((item.views / max) * 100))}%`,
                                }}
                              />
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </section>

                <BreakdownCard
                  title="Top Cities"
                  items={(data.topCities ?? []).map((c) => ({
                    name: `${c.city}, ${c.country}`,
                    count: c.count,
                  }))}
                />

                <BreakdownCard title="Top Pages" items={data.topPages ?? []} />
                <BreakdownCard title="Top Referrers" items={data.topReferrers ?? []} />
              </div>

              <div className="analytics-grid-3">
                <BreakdownCard title="Browsers" items={data.browsers ?? []} />
                <BreakdownCard title="Operating Systems" items={data.operatingSystems ?? []} />
                <BreakdownCard title="Devices" items={data.devices ?? []} />
              </div>

              <section className="card analytics-card" style={{ marginTop: "20px" }}>
                <h3>Recent Visits (latest 50)</h3>
                {(data.recentVisits ?? []).length === 0 ? (
                  <p className="analytics-empty">No visits recorded yet.</p>
                ) : (
                  <div className="analytics-table-wrap">
                    <table className="analytics-table">
                      <thead>
                        <tr>
                          <th>Time</th>
                          <th>Page</th>
                          <th>Location</th>
                          <th>Browser / OS</th>
                          <th>Device</th>
                          <th>Referrer</th>
                        </tr>
                      </thead>
                      <tbody>
                        {(data.recentVisits ?? []).map((visit) => (
                          <tr key={visit.id}>
                            <td>{formatTime(visit.visited_at)}</td>
                            <td>
                              <code>{visit.path}</code>
                              {visit.is_bot ? (
                                <span className="analytics-bot-pill">BOT</span>
                              ) : null}
                            </td>
                            <td>
                              {[visit.city, visit.country].filter(Boolean).join(", ") || "Unknown"}
                            </td>
                            <td>
                              {visit.browser || "Unknown"} / {visit.os || "Unknown"}
                            </td>
                            <td>
                              <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                                {visit.device_type === "mobile" || visit.device_type === "tablet" ? (
                                  <Smartphone size={13} aria-hidden="true" />
                                ) : (
                                  <Monitor size={13} aria-hidden="true" />
                                )}
                                {visit.device_type || "desktop"}
                              </span>
                            </td>
                            <td>{visit.referrer || "Direct"}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </>
          ) : null}
        </div>
      </div>
    </main>
  );
}

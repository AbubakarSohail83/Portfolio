"use client";

import {
  Activity,
  Bot,
  CheckCircle2,
  Cpu,
  Flame,
  Gauge,
  Play,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";
import { useState } from "react";
import { portfolio } from "@/utils/portfolioContent";
import { SectionHeading } from "./SectionHeading";
import { useStudio } from "./StudioProvider";

type LabMode = "agents" | "backpressure";
type TaskShape = "parallel" | "sequential";
type AgentPattern = "independent" | "coordinator" | "deterministic";

export function ArchitectureChapter() {
  const { unlockStamp } = useStudio();
  const [lab, setLab] = useState<LabMode>("agents");
  const [testing, setTesting] = useState(false);

  // Lab 1: Multi-Agent Scaling Simulator (grounded in Abubakar's LinkedIn analysis)
  const [agentCount, setAgentCount] = useState(4);
  const [taskShape, setTaskShape] = useState<TaskShape>("parallel");
  const [pattern, setPattern] = useState<AgentPattern>("independent");

  // Lab 2: Backpressure Traffic Controller (API -> Kafka -> Worker -> DB)
  const [incomingRps, setIncomingRps] = useState(1000);
  const dbCapacity = 400;
  const [boundedQueue, setBoundedQueue] = useState(false);
  const [rateLimit429, setRateLimit429] = useState(false);
  const [concurrencyCap, setConcurrencyCap] = useState(false);
  const [backoff, setBackoff] = useState(false);

  // Compute Lab 1 telemetry
  const computeAgentMetrics = () => {
    if (agentCount === 1) {
      return {
        errorAmp: 1.0,
        latencyMs: 620,
        tokenCost: "1.0x",
        grade: "Baseline · Single Agent",
        status: "good" as const,
        note:
          "One well-prompted agent with clean tools is often the best default. Only scale out when the task genuinely decomposes.",
      };
    }

    if (taskShape === "sequential") {
      const amp =
        pattern === "independent"
          ? Number((3.4 * agentCount).toFixed(1))
          : pattern === "coordinator"
            ? Number((1.6 * agentCount).toFixed(1))
            : Number((1.15 + agentCount * 0.12).toFixed(1));
      const latencyMs = 650 * agentCount + (pattern === "independent" ? 180 : 420);
      const tokenCost = `${(agentCount * (pattern === "independent" ? 1.3 : 1.7)).toFixed(1)}x`;
      return {
        errorAmp: amp,
        latencyMs,
        tokenCost,
        grade:
          pattern === "deterministic"
            ? "B-Rank · Safe but Over-Engineered"
            : "Warning · Coordination Drag",
        status: pattern === "deterministic" ? ("warn" as const) : ("bad" as const),
        note:
          "Strictly sequential tasks usually get worse with multiple agents—you pay extra latency and token overhead without parallel speedup. Collapse this into a single deterministic workflow!",
      };
    }

    // Parallel decomposable task
    if (pattern === "independent") {
      const amp = Number((2.8 + agentCount * 3.15).toFixed(1));
      return {
        errorAmp: amp,
        latencyMs: 920,
        tokenCost: `${(agentCount * 1.15).toFixed(1)}x`,
        grade: "Cascade Risk · 15x+ Error Trap",
        status: "bad" as const,
        note:
          "Without a validation gate between agents, early hallucinations cascade forward—matching the 15x+ error amplification finding. Try adding a coordinator + deterministic validator!",
      };
    }

    if (pattern === "coordinator") {
      const amp = Number((1.8 + agentCount * 0.65).toFixed(1));
      return {
        errorAmp: amp,
        latencyMs: 1180,
        tokenCost: `${(agentCount * 1.45).toFixed(1)}x`,
        grade: "B+ Rank · Better, Still Stochastic",
        status: "warn" as const,
        note:
          "A centralized coordinator filters obvious errors down toward ~4.4x amplification, but asking another LLM 'does this look right?' still lets schema and logic bugs slip through.",
      };
    }

    return {
      errorAmp: 1.2,
      latencyMs: 1090,
      tokenCost: `${(agentCount * 1.28).toFixed(1)}x`,
      grade: "S-Rank · Production Ready",
      status: "good" as const,
      note:
        "This is the sweet spot: parallelizable work + centralized synthesis + deterministic schema/rule checks before moving forward. High throughput, bounded failure modes.",
    };
  };

  // Compute Lab 2 telemetry
  const computeBackpressureMetrics = () => {
    const excess = Math.max(0, incomingRps - dbCapacity);
    const activeDefenses = [boundedQueue, rateLimit429, concurrencyCap, backoff].filter(Boolean).length;

    if (excess === 0) {
      return {
        queueFill: 24,
        dbLoad: Math.round((incomingRps / dbCapacity) * 100),
        droppedOr429: "0 req/s",
        grade: "Healthy · Within Capacity",
        status: "good" as const,
        note:
          "Incoming traffic sits below the 400 req/s database ceiling. Try cranking the slider to 1,000+ req/s to simulate a real traffic spike!",
      };
    }

    const mitigation =
      (boundedQueue ? 0.34 : 0) +
      (rateLimit429 ? 0.36 : 0) +
      (concurrencyCap ? 0.2 : 0) +
      (backoff ? 0.14 : 0);

    const pressure = Math.max(12, Math.min(100, Math.round((excess / 800) * 100 * (1 - mitigation * 0.85))));
    const dbLoad = concurrencyCap
      ? Math.min(92, Math.round(72 + (1 - mitigation) * 20))
      : Math.min(145, Math.round((incomingRps / dbCapacity) * 62 * (1 - mitigation * 0.5)));

    const shedRate = rateLimit429 ? `${excess} req/s → 429` : boundedQueue ? `${Math.round(excess * 0.6)} req/s shed` : "0 (Piling in RAM!)";

    if (activeDefenses >= 3 && boundedQueue && rateLimit429) {
      return {
        queueFill: Math.min(58, pressure),
        dbLoad: Math.min(88, dbLoad),
        droppedOr429: shedRate,
        grade: "S-Rank · Graceful Backpressure",
        status: "good" as const,
        note:
          "Safe throughput is limited by the slowest essential component (400 req/s DB). Bounded queues + 429 load shedding + capped workers keep latency steady and prevent cascading OOMs.",
      };
    }

    if (activeDefenses >= 2) {
      return {
        queueFill: Math.min(82, Math.max(55, pressure)),
        dbLoad: Math.min(108, Math.max(92, dbLoad)),
        droppedOr429: shedRate,
        grade: "Degraded · Partial Protection",
        status: "warn" as const,
        note:
          "Better, but under sustained spikes you still risk retry storms or connection-pool exhaustion. Combine bounded queues, HTTP 429s, concurrency caps, and exponential backoff.",
      };
    }

    return {
      queueFill: 100,
      dbLoad: Math.max(118, dbLoad),
      droppedOr429: shedRate,
      grade: "Incident! · Unbounded Queue Meltdown",
      status: "bad" as const,
      note:
        `The API accepts ${incomingRps} req/s while the DB handles ${dbCapacity}. Those extra ${excess} req/s don't disappear—they pile into Kafka lag, memory, connection pools, and retry storms!`,
    };
  };

  const agentStats = computeAgentMetrics();
  const bpStats = computeBackpressureMetrics();

  const triggerStressTest = () => {
    setTesting(true);
    unlockStamp("ship-sandbox");
    window.setTimeout(() => setTesting(false), 1100);
  };

  return (
    <section
      id="sandbox"
      className="studio-section studio-section--tinted"
      aria-labelledby="sandbox-title"
    >
      <div className="studio-shell">
        <SectionHeading
          id="sandbox-title"
          chapter="Interactive Sandbox"
          title="Play with how I think about systems."
          description="Two quick interactive labs based on real things I write about: keeping multi-agent AI reliable and stopping traffic spikes from melting databases."
        />

        <div className="tactile-card sandbox-console">
          <div className="sandbox-bar">
            <div className="sandbox-tabs" role="tablist" aria-label="Choose a systems simulation">
              <button
                type="button"
                role="tab"
                aria-selected={lab === "agents"}
                className="sandbox-tab"
                data-active={lab === "agents"}
                onClick={() => setLab("agents")}
              >
                <Bot size={16} aria-hidden="true" />
                Lab 01: Multi-Agent Guardrails
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={lab === "backpressure"}
                className="sandbox-tab"
                data-active={lab === "backpressure"}
                onClick={() => setLab("backpressure")}
              >
                <Gauge size={16} aria-hidden="true" />
                Lab 02: Backpressure Control
              </button>
            </div>

            <button
              type="button"
              className="studio-btn studio-btn--sm studio-btn--emerald"
              onClick={triggerStressTest}
            >
              <Play size={14} aria-hidden="true" />
              {testing ? "Running burst..." : "Run Production Stress Test"}
            </button>
          </div>

          {lab === "agents" ? (
            <div className="sandbox-grid">
              <div className="sandbox-controls">
                <div className="control-group">
                  <label className="control-label" htmlFor="agent-slider">
                    <span>Active Agents</span>
                    <span>{agentCount} {agentCount === 1 ? "agent" : "agents"}</span>
                  </label>
                  <input
                    id="agent-slider"
                    type="range"
                    min={1}
                    max={5}
                    value={agentCount}
                    onChange={(event) => setAgentCount(Number(event.target.value))}
                    className="studio-range"
                  />
                </div>

                <div className="control-group">
                  <span className="control-label">
                    <span>Task Shape</span>
                    <span>{taskShape === "parallel" ? "Decomposable" : "Ordered Steps"}</span>
                  </span>
                  <div className="segmented-choices">
                    <button
                      type="button"
                      className="choice-chip"
                      data-active={taskShape === "parallel"}
                      onClick={() => setTaskShape("parallel")}
                    >
                      Parallel Research
                    </button>
                    <button
                      type="button"
                      className="choice-chip"
                      data-active={taskShape === "sequential"}
                      onClick={() => setTaskShape("sequential")}
                    >
                      Strictly Sequential
                    </button>
                  </div>
                </div>

                <div className="control-group">
                  <span className="control-label">
                    <span>Orchestration Pattern</span>
                    <span>Validation Layer</span>
                  </span>
                  <div className="segmented-choices segmented-choices--3">
                    <button
                      type="button"
                      className="choice-chip"
                      data-active={pattern === "independent"}
                      onClick={() => setPattern("independent")}
                    >
                      1. Independent Agents (No Gate)
                    </button>
                    <button
                      type="button"
                      className="choice-chip"
                      data-active={pattern === "coordinator"}
                      onClick={() => setPattern("coordinator")}
                    >
                      2. Centralized LLM Coordinator
                    </button>
                    <button
                      type="button"
                      className="choice-chip"
                      data-active={pattern === "deterministic"}
                      onClick={() => setPattern("deterministic")}
                    >
                      3. Coordinator + Deterministic Checks
                    </button>
                  </div>
                </div>
              </div>

              <div className="sandbox-stage" aria-live="polite">
                <div className="stage-header">
                  <span className="studio-pill">Topology Preview</span>
                  <span className={`grade-badge grade-badge--${agentStats.status}`}>
                    {agentStats.status === "good" ? (
                      <CheckCircle2 size={15} aria-hidden="true" />
                    ) : agentStats.status === "warn" ? (
                      <TriangleAlert size={15} aria-hidden="true" />
                    ) : (
                      <Flame size={15} aria-hidden="true" />
                    )}
                    {agentStats.grade}
                  </span>
                </div>

                <div className="pipeline-board">
                  <div className="agent-nodes-grid">
                    {Array.from({ length: agentCount }, (_, idx) => (
                      <div
                        key={idx}
                        className={`sim-node ${testing ? "sim-node--pulsing" : ""} ${
                          agentStats.status === "bad" ? "sim-node--stressed" : ""
                        }`}
                      >
                        <strong>Agent {idx + 1}</strong>
                        <small>{taskShape === "parallel" ? "Slice" : `Step ${idx + 1}`}</small>
                      </div>
                    ))}

                    {pattern !== "independent" ? (
                      <>
                        <span className="sim-arrow" aria-hidden="true">→</span>
                        <div className={`sim-node sim-node--coordinator ${testing ? "sim-node--pulsing" : ""}`}>
                          <strong>Coordinator</strong>
                          <small>Filter &amp; merge</small>
                        </div>
                      </>
                    ) : null}

                    {pattern === "deterministic" ? (
                      <>
                        <span className="sim-arrow" aria-hidden="true">→</span>
                        <div className={`sim-node sim-node--validator ${testing ? "sim-node--pulsing" : ""}`}>
                          <strong>Schema Check</strong>
                          <small>Deterministic</small>
                        </div>
                      </>
                    ) : null}

                    <span className="sim-arrow" aria-hidden="true">→</span>
                    <div className="sim-node">
                      <strong>Output</strong>
                      <small>Customer UI</small>
                    </div>
                  </div>
                </div>

                <div className="metrics-row">
                  <div className="metric-box" data-status={agentStats.status}>
                    <span>Error Amplification</span>
                    <strong>{agentStats.errorAmp}x</strong>
                  </div>
                  <div className="metric-box" data-status={agentStats.latencyMs > 2000 ? "bad" : "good"}>
                    <span>P95 Latency</span>
                    <strong>{agentStats.latencyMs}ms</strong>
                  </div>
                  <div className="metric-box" data-status={agentCount >= 4 && taskShape === "sequential" ? "warn" : "good"}>
                    <span>Token Budget</span>
                    <strong>{agentStats.tokenCost}</strong>
                  </div>
                </div>

                <div className="field-note-callout">
                  <ShieldCheck size={18} style={{ flexShrink: 0, marginTop: "2px" }} aria-hidden="true" />
                  <div>
                    <strong>Abubakar&apos;s Field Note:</strong> {agentStats.note}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="sandbox-grid">
              <div className="sandbox-controls">
                <div className="control-group">
                  <label className="control-label" htmlFor="rps-slider">
                    <span>Incoming API Traffic</span>
                    <span>{incomingRps} req/s (DB cap: {dbCapacity})</span>
                  </label>
                  <input
                    id="rps-slider"
                    type="range"
                    min={200}
                    max={1400}
                    step={50}
                    value={incomingRps}
                    onChange={(event) => setIncomingRps(Number(event.target.value))}
                    className="studio-range"
                  />
                </div>

                <div className="control-group">
                  <span className="control-label">
                    <span>Production Defenses</span>
                    <span>Toggle to stabilize</span>
                  </span>
                  <div className="defense-switches">
                    <button
                      type="button"
                      className="switch-card"
                      data-on={boundedQueue}
                      aria-pressed={boundedQueue}
                      onClick={() => setBoundedQueue((v) => !v)}
                    >
                      <span>Bounded Queue</span>
                      <span className="switch-dot" aria-hidden="true"><i /></span>
                    </button>
                    <button
                      type="button"
                      className="switch-card"
                      data-on={rateLimit429}
                      aria-pressed={rateLimit429}
                      onClick={() => setRateLimit429((v) => !v)}
                    >
                      <span>HTTP 429 Shed</span>
                      <span className="switch-dot" aria-hidden="true"><i /></span>
                    </button>
                    <button
                      type="button"
                      className="switch-card"
                      data-on={concurrencyCap}
                      aria-pressed={concurrencyCap}
                      onClick={() => setConcurrencyCap((v) => !v)}
                    >
                      <span>Worker Cap</span>
                      <span className="switch-dot" aria-hidden="true"><i /></span>
                    </button>
                    <button
                      type="button"
                      className="switch-card"
                      data-on={backoff}
                      aria-pressed={backoff}
                      onClick={() => setBackoff((v) => !v)}
                    >
                      <span>Exp. Backoff</span>
                      <span className="switch-dot" aria-hidden="true"><i /></span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="sandbox-stage" aria-live="polite">
                <div className="stage-header">
                  <span className="studio-pill">Pipeline: API → Kafka → Worker → DB</span>
                  <span className={`grade-badge grade-badge--${bpStats.status}`}>
                    {bpStats.status === "good" ? (
                      <CheckCircle2 size={15} aria-hidden="true" />
                    ) : bpStats.status === "warn" ? (
                      <TriangleAlert size={15} aria-hidden="true" />
                    ) : (
                      <Flame size={15} aria-hidden="true" />
                    )}
                    {bpStats.grade}
                  </span>
                </div>

                <div className="pipeline-board">
                  <div className="agent-nodes-grid">
                    <div className={`sim-node ${testing ? "sim-node--pulsing" : ""}`}>
                      <strong>API Gate</strong>
                      <small>{incomingRps} req/s</small>
                    </div>
                    <span className="sim-arrow" aria-hidden="true">→</span>
                    <div className={`sim-node ${bpStats.queueFill >= 90 ? "sim-node--stressed" : "sim-node--coordinator"}`}>
                      <strong>Kafka Queue</strong>
                      <small>{boundedQueue ? "Bounded" : "Unbounded"}</small>
                    </div>
                    <span className="sim-arrow" aria-hidden="true">→</span>
                    <div className={`sim-node ${concurrencyCap ? "sim-node--validator" : ""}`}>
                      <strong>Workers</strong>
                      <small>{concurrencyCap ? "Capped pool" : "Unthrottled"}</small>
                    </div>
                    <span className="sim-arrow" aria-hidden="true">→</span>
                    <div className={`sim-node ${bpStats.dbLoad > 100 ? "sim-node--stressed" : ""}`}>
                      <strong>Postgres</strong>
                      <small>400 req/s max</small>
                    </div>
                  </div>

                  <div className="queue-gauge">
                    <div className="queue-gauge__head">
                      <span>Queue / Memory Saturation</span>
                      <span>{bpStats.queueFill}%</span>
                    </div>
                    <div className="queue-gauge__bar">
                      <div
                        className="queue-gauge__fill"
                        style={{
                          width: `${bpStats.queueFill}%`,
                          background:
                            bpStats.status === "good"
                              ? "var(--emerald)"
                              : bpStats.status === "warn"
                                ? "var(--marigold)"
                                : "var(--danger)",
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="metrics-row">
                  <div className="metric-box" data-status={bpStats.status}>
                    <span>DB Pressure</span>
                    <strong>{bpStats.dbLoad}%</strong>
                  </div>
                  <div className="metric-box" data-status={bpStats.status}>
                    <span>Excess Handling</span>
                    <strong style={{ fontSize: "1.02rem" }}>{bpStats.droppedOr429}</strong>
                  </div>
                  <div className="metric-box" data-status="good">
                    <span>Safe Ceiling</span>
                    <strong>400 req/s</strong>
                  </div>
                </div>

                <div className="field-note-callout">
                  <Activity size={18} style={{ flexShrink: 0, marginTop: "2px" }} aria-hidden="true" />
                  <div>
                    <strong>Abubakar&apos;s Field Note:</strong> {bpStats.note}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* End-to-End Architecture Blueprint */}
        <div style={{ marginTop: "3rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", marginBottom: "1rem" }}>
            <Cpu size={18} color="var(--coral)" aria-hidden="true" />
            <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: "1.35rem", fontWeight: 800 }}>
              How I architect production systems end-to-end
            </h3>
          </div>

          <ol className="blueprint-rail">
            {portfolio.architecture.map((layer, index) => (
              <li key={layer.id} className="tactile-card blueprint-step">
                <div className="blueprint-step__num">
                  <span>LAYER 0{index + 1}</span>
                </div>
                <h3>{layer.label}</h3>
                <p>{layer.purpose}</p>
                <ul className="chip-list">
                  {layer.technologies.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>

        {/* Measurable Impact Strip */}
        <div className="impact-strip" aria-label="Selected production impact">
          {portfolio.impact.map((item) => (
            <article key={item.label} className="tactile-card impact-tile">
              <p className="impact-tile__val">{item.value}</p>
              <h3>{item.label}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

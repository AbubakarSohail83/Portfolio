"use client";

import { useState, type PointerEvent } from "react";

const signals = [
  {
    id: "product",
    label: "Product",
    title: "Clarity at the surface",
    detail: "Interfaces that expose the right system state and keep complex workflows understandable.",
  },
  {
    id: "backend",
    label: "Backend",
    title: "Boundaries that hold",
    detail: "APIs, data models, and services shaped around real product responsibilities.",
  },
  {
    id: "ai",
    label: "AI",
    title: "Intelligence with guardrails",
    detail: "Observable workflows that treat models as uncertain dependencies, not magic.",
  },
  {
    id: "cloud",
    label: "Cloud",
    title: "Operations by design",
    detail: "Delivery, observability, and recovery considered before a system reaches production.",
  },
] as const;

export function SystemSignal() {
  const [activeSignal, setActiveSignal] = useState<(typeof signals)[number]["id"]>("backend");
  const active = signals.find((signal) => signal.id === activeSignal) ?? signals[1];

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.setProperty("--signal-x", `${x * 8}deg`);
    event.currentTarget.style.setProperty("--signal-y", `${y * -8}deg`);
  };

  const resetPointer = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--signal-x", "0deg");
    event.currentTarget.style.setProperty("--signal-y", "0deg");
  };

  return (
    <div
      className="system-signal"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      aria-label="Explore the four engineering perspectives"
    >
      <div className="system-signal__topline">
        <span>System model / interactive</span>
        <span className="system-status">Operational</span>
      </div>

      <div className="system-signal__map">
        <div className="system-signal__orbit" aria-hidden="true" />
        <div className="system-signal__core">
          <span>01</span>
          <strong>Engineering</strong>
          <small>as a connected system</small>
        </div>
        {signals.map((signal, index) => (
          <button
            key={signal.id}
            type="button"
            className={`signal-node signal-node--${index + 1}`}
            data-active={signal.id === activeSignal}
            onClick={() => setActiveSignal(signal.id)}
            aria-pressed={signal.id === activeSignal}
          >
            <span>{signal.label}</span>
          </button>
        ))}
      </div>

      <div className="system-signal__readout" aria-live="polite">
        <span>{active.label}</span>
        <div>
          <strong>{active.title}</strong>
          <p>{active.detail}</p>
        </div>
      </div>
    </div>
  );
}

"use client";

import { Clock, Compass, Layers, MapPin, Shuffle } from "lucide-react";
import { useEffect, useState } from "react";
import { portfolio, type FocusKey } from "@/utils/portfolioContent";
import { useStudio } from "./StudioProvider";

export function SystemSignal() {
  const [offDuty, setOffDuty] = useState(false);
  const [activeFocusId, setActiveFocusId] = useState<FocusKey>("solutions");
  const [sgTime, setSgTime] = useState<string>("SGT");
  const { unlockStamp } = useStudio();

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Singapore",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setSgTime(`${formatted} SGT`);
      } catch {
        setSgTime("UTC+8");
      }
    };
    updateClock();
    const interval = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(interval);
  }, []);

  const activeFocus =
    portfolio.focusModes.find((mode) => mode.id === activeFocusId) ?? portfolio.focusModes[0];

  const handleFlipVibe = () => {
    setOffDuty((prev) => !prev);
    unlockStamp("flip-vibe");
  };

  const handleSelectFocus = (id: FocusKey) => {
    setActiveFocusId(id);
    unlockStamp("check-region");
  };

  return (
    <aside className="tactile-card character-card" aria-label="Abubakar Sohail Field Card">
      <div className="character-card__topbar">
        <span className="character-card__id">
          <Compass size={14} aria-hidden="true" />
          Builder Card
        </span>

        <button
          type="button"
          className="vibe-flip-btn"
          onClick={handleFlipVibe}
          aria-pressed={offDuty}
        >
          <Shuffle size={12} aria-hidden="true" />
          {offDuty ? "Work Photo" : "Off-Duty"}
        </button>
      </div>

      <div className="character-portrait-row">
        <div className="character-portrait-frame">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={offDuty ? portfolio.person.offDutyPortrait : portfolio.person.portrait}
            alt={
              offDuty
                ? "Illustrated lakeside portrait of Abubakar Sohail"
                : "Portrait of Abubakar Sohail"
            }
          />
          <span className="character-portrait-tag">{offDuty ? "OFF-DUTY" : "STUDIO"}</span>
        </div>

        <div className="character-identity">
          <h2>{portfolio.person.name}</h2>
          <p className="character-identity__role">Solutions Engineer @ Google</p>
          <div className="character-identity__meta">
            <span>
              <MapPin size={12} aria-hidden="true" />
              Singapore
            </span>
            <span>
              <Clock size={12} aria-hidden="true" />
              {sgTime}
            </span>
          </div>
        </div>
      </div>

      <div className="character-stats" aria-label="Core skills">
        {portfolio.builderAttributes.map((attr) => (
          <div className="stat-meter" key={attr.name}>
            <div className="stat-meter__head">
              <strong>{attr.name}</strong>
              <small>{attr.tag}</small>
            </div>
            <div
              className="stat-meter__track"
              role="progressbar"
              aria-valuenow={attr.level}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={attr.name}
            >
              <div
                className={`stat-meter__fill stat-meter__fill--${attr.tone}`}
                style={{ width: `${attr.level}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="region-dock">
        <div className="region-dock__label">
          <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
            <Layers size={13} aria-hidden="true" />
            What I Work On
          </span>
          <span>Tap to explore</span>
        </div>

        <div className="region-tabs" role="tablist" aria-label="Focus areas">
          {portfolio.focusModes.map((mode) => (
            <button
              key={mode.id}
              type="button"
              role="tab"
              aria-selected={mode.id === activeFocusId}
              className="region-tab"
              data-active={mode.id === activeFocusId}
              onClick={() => handleSelectFocus(mode.id)}
            >
              {mode.label}
            </button>
          ))}
        </div>

        <div className="region-card" role="tabpanel" aria-live="polite">
          <div className="region-card__top">
            <strong>{activeFocus.label}</strong>
            <span>{activeFocus.badge}</span>
          </div>
          <p>{activeFocus.summary}</p>
          <ul>
            {activeFocus.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}

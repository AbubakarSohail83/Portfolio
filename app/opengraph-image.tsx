import { ImageResponse } from "next/og";
import { portfolio } from "@/utils/portfolioContent";

export const alt = `${portfolio.person.name}, Senior Software Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#0c0d0d",
          color: "#f1efe8",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            opacity: 0.1,
            backgroundImage:
              "linear-gradient(#f1efe8 1px, transparent 1px), linear-gradient(90deg, #f1efe8 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              width: 52,
              height: 52,
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid #d8a657",
              color: "#efbd69",
              fontSize: 18,
            }}
          >
            {portfolio.person.initials}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 24, fontWeight: 700 }}>{portfolio.person.name}</span>
            <span style={{ marginTop: 5, color: "#8d938c", fontSize: 15 }}>
              Systems / Product / AI
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              marginBottom: 22,
              color: "#efbd69",
              fontSize: 16,
              letterSpacing: 4,
              textTransform: "uppercase",
            }}
          >
            Senior Software Engineer
          </span>
          <span
            style={{
              maxWidth: 980,
              fontSize: 72,
              fontWeight: 500,
              letterSpacing: -4,
              lineHeight: 1.02,
            }}
          >
            Scalable products. Intelligent systems. Reliable platforms.
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#8d938c",
            fontSize: 16,
          }}
        >
          <span>Engineering the journey</span>
          <span>Glasgow, United Kingdom</span>
        </div>
      </div>
    ),
    size
  );
}

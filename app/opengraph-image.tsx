import { ImageResponse } from "next/og";
import { portfolio } from "@/utils/portfolioContent";

export const alt = `${portfolio.person.name} — Solutions Engineer @ Google | AI & Forward Deployed Architecture`;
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
          padding: "56px 68px",
          background: "#faf6ee",
          color: "#1c1917",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 20,
            border: "3px solid #1c1917",
            borderRadius: 28,
            background: "#fffdf8",
            boxShadow: "10px 10px 0px #1c1917",
            display: "flex",
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "8px 16px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                display: "flex",
                width: 54,
                height: 54,
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 16,
                border: "3px solid #1c1917",
                background: "#e05a3f",
                color: "#fffdf8",
                fontSize: 22,
                fontWeight: 800,
              }}
            >
              {portfolio.person.initials}
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 26, fontWeight: 800 }}>{portfolio.person.name}</span>
              <span style={{ marginTop: 4, color: "#57534e", fontSize: 16, fontWeight: 600 }}>
                Solutions Engineer @ Google · Singapore
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 18px",
              borderRadius: 999,
              border: "2px solid #1c1917",
              background: "#e7f6f1",
              color: "#0f6a58",
              fontSize: 15,
              fontWeight: 700,
            }}
          >
            Singapore · Global Systems
          </div>
        </div>

        <div style={{ position: "relative", display: "flex", flexDirection: "column", padding: "0 16px" }}>
          <span
            style={{
              marginBottom: 16,
              color: "#e05a3f",
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            Solutions Engineering · Applied AI · Architecture
          </span>
          <span
            style={{
              maxWidth: 980,
              fontSize: 60,
              fontWeight: 800,
              letterSpacing: -2,
              lineHeight: 1.06,
            }}
          >
            Bridging frontier AI, enterprise systems, and real business impact.
          </span>
        </div>

        <div
          style={{
            position: "relative",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "8px 16px",
            color: "#57534e",
            fontSize: 16,
            fontWeight: 700,
          }}
        >
          <span>Python · TypeScript · Java/SAP · Agentic AI · Cloud</span>
          <span style={{ color: "#1c1917" }}>abubakarsohail.online</span>
        </div>
      </div>
    ),
    size
  );
}

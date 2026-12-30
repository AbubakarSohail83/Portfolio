import { ImageResponse } from "next/og";
import { getPublishedPost } from "@/utils/blogData";
import { portfolio } from "@/utils/portfolioContent";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ArticleOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);

  const title = post?.title ?? `${portfolio.person.name} — Engineering Notes`;
  const category = post?.category ?? "Engineering";
  const readTime = post?.read_time ?? "Technical Note";
  const tags = (post?.tags ?? []).slice(0, 4);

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
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "8px 18px",
              borderRadius: 999,
              border: "2px solid #1c1917",
              background: "#fef3d1",
              color: "#7d4e00",
              fontSize: 16,
              fontWeight: 800,
              textTransform: "uppercase",
            }}
          >
            {category} · {readTime}
          </div>

          <span style={{ fontSize: 18, fontWeight: 700, color: "#57534e" }}>
            abubakarsohail.com
          </span>
        </div>

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            padding: "0 16px",
            gap: 22,
          }}
        >
          <span
            style={{
              maxWidth: 1000,
              fontSize: title.length > 64 ? 46 : 56,
              fontWeight: 800,
              letterSpacing: -1.5,
              lineHeight: 1.08,
            }}
          >
            {title}
          </span>

          {tags.length > 0 ? (
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    padding: "6px 14px",
                    borderRadius: 10,
                    border: "2px solid #1c1917",
                    background: "#f6efe1",
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "8px 16px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                display: "flex",
                width: 44,
                height: 44,
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 12,
                border: "2px solid #1c1917",
                background: "#e05a3f",
                color: "#fffdf8",
                fontSize: 18,
                fontWeight: 800,
              }}
            >
              {portfolio.person.initials}
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 22, fontWeight: 800 }}>{portfolio.person.name}</span>
              <span style={{ fontSize: 15, color: "#57534e", fontWeight: 600 }}>
                Solutions Engineer @ Google · Singapore
              </span>
            </div>
          </div>

          <span style={{ fontSize: 16, fontWeight: 700, color: "#137a63" }}>
            Engineering Notes
          </span>
        </div>
      </div>
    ),
    size
  );
}

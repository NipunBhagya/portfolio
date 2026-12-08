import { ImageResponse } from "next/og";
import { portfolioData } from "@/data/portfolio";

export const alt = portfolioData.meta.title;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#050507",
          backgroundImage:
            "radial-gradient(circle at 20% 15%, rgba(52, 211, 153, 0.18), transparent 45%), radial-gradient(circle at 85% 75%, rgba(56, 189, 248, 0.15), transparent 45%)",
          color: "#f4f5f8",
          padding: "68px 76px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "9999px",
              backgroundColor: "#10b981",
            }}
          />
          <span
            style={{
              fontSize: "22px",
              color: "#a1a8b8",
              letterSpacing: "-0.01em",
            }}
          >
            {portfolioData.personal.statusBadge}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div
            style={{
              fontSize: "76px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#ffffff",
            }}
          >
            {portfolioData.personal.name}
          </div>
          <div
            style={{
              fontSize: "30px",
              lineHeight: 1.4,
              color: "#949ba8",
              maxWidth: "960px",
            }}
          >
            {portfolioData.personal.subHeadline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
          }}
        >
          {[
            "Android · Kotlin / Java",
            "iOS · Swift",
            "Flutter",
            "Compose Multiplatform",
          ].map((tag) => (
            <div
              key={tag}
              style={{
                padding: "10px 20px",
                borderRadius: "9999px",
                backgroundColor: "#0d0e12",
                border: "1px solid rgba(255,255,255,0.12)",
                fontSize: "20px",
                color: "#d4fae5",
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

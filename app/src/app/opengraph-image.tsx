import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "JEEsociety Careers";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#090909",
          backgroundImage:
            "radial-gradient(circle at 50% 0%, rgba(230,57,70,0.35), transparent 60%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 4,
            color: "#E63946",
            textTransform: "uppercase",
            marginBottom: 24,
          }}
        >
          JEEsociety
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            color: "white",
            textAlign: "center",
            maxWidth: 900,
            lineHeight: 1.15,
          }}
        >
          Build the Future of JEE Education
        </div>
        <div style={{ fontSize: 26, color: "#A1A1A1", marginTop: 28 }}>
          Careers at JEEsociety
        </div>
      </div>
    ),
    { ...size }
  );
}

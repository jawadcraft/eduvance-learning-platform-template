import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "EDUVANCE · Learn with intent";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#10121B",
          color: "#F0F1E8",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: "#F0F1E8",
                color: "#10121B",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
                fontWeight: 800,
              }}
            >
              E
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: "0.16em" }}>EDUVANCE</span>
              <span style={{ fontSize: 12, color: "#A2A8BC", letterSpacing: "0.12em" }}>LEARNING PLATFORM</span>
            </div>
          </div>
          <span style={{ fontSize: 14, color: "#A2A8BC" }}>eduvance.example.com</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ width: 48, height: 4, background: "#85BC97" }} />
          <div style={{ fontSize: 92, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 0.98 }}>
            Learn with intent.
          </div>
          <div style={{ fontSize: 24, color: "#A2A8BC", maxWidth: 760, lineHeight: 1.4 }}>
            Serious courses, honest assessment, and the tools to teach them, in one calm platform.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 40, fontSize: 15, color: "#767E94" }}>
          <span>Students</span>
          <span style={{ color: "#2C352A" }}>/</span>
          <span>Instructors</span>
          <span style={{ color: "#2C352A" }}>/</span>
          <span>Institutions</span>
          <span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 8, height: 8, background: "#7FC79F", display: "flex" }} />
            Winter term 2026
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}

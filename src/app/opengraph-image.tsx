import { ImageResponse } from "next/og";

export const alt = "Prabhat Namdharani · Product";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#07080a", color: "#f4f5f7", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: "#8b7bff", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, fontWeight: 700 }}>P</div>
          <span style={{ opacity: 0.7 }}>Prabhat OS v27.0</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>Prabhat Namdharani</div>
          <div style={{ fontSize: 40, marginTop: 24, color: "#8b7bff" }}>Product Manager in the making</div>
          <div style={{ fontSize: 28, marginTop: 16, opacity: 0.65 }}>Now available for PM roles · 68M data syncs · XAT 99.97</div>
        </div>
      </div>
    ),
    size,
  );
}

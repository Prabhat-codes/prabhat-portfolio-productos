import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Link preview card (WhatsApp, LinkedIn, iMessage, X): name, line, proof points and the photo.
export const alt = "Prabhat Namdharani, engineer turned product manager, ex-Wells Fargo, MBA at XLRI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const photo = `data:image/png;base64,${(await readFile(join(process.cwd(), "public/prabhat.png"))).toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#07080a", color: "#f4f5f7" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26 }}>
            <div style={{ width: 52, height: 52, borderRadius: 14, background: "#8b7bff", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, fontWeight: 700 }}>P</div>
            <span style={{ opacity: 0.7 }}>Prabhat OS · v27.0</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>Prabhat</div>
            <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>Namdharani</div>
            <div style={{ fontSize: 36, marginTop: 22, color: "#8b7bff" }}>Product Manager in the making</div>
            <div style={{ fontSize: 24, marginTop: 14, opacity: 0.65 }}>Ex-Wells Fargo engineer · MBA, XLRI · 4 PRDs inside</div>
          </div>
        </div>
        <div style={{ width: 420, display: "flex", alignItems: "center", justifyContent: "center", paddingRight: 64 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo} width={340} height={420} style={{ objectFit: "cover", borderRadius: 28, border: "6px solid #8b7bff" }} alt="" />
        </div>
      </div>
    ),
    size,
  );
}

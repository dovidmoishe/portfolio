import { ImageResponse } from "next/og";
import { OgFrame, ogFonts, ogImage, ogSize } from "@/lib/og";

export const alt = "Dave Baiye, software engineer building mobile apps, AI agents and products on Solana";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  const [fonts, avatar, oren] = await Promise.all([ogFonts(), ogImage("/dave.jpg"), ogImage("/og/oren.jpg")]);
  return new ImageResponse(
    (
      <OgFrame>
        <div style={{ display: "flex", flexDirection: "column", padding: "72px 104px", width: 1000 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            {avatar && <img src={avatar} width={56} height={56} style={{ borderRadius: 999, objectFit: "cover" }} alt="" />}
            <div style={{ fontSize: 26 }}>Dave Baiye</div>
          </div>
          <div style={{ display: "flex", marginTop: 44, alignSelf: "flex-start", alignItems: "center", gap: 10, padding: "6px 16px", borderRadius: 999, background: "rgba(16,185,129,0.12)", color: "#065f46", fontSize: 20 }}>
            <div style={{ width: 10, height: 10, borderRadius: 999, background: "#10b981" }} />
            Open to new roles
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 26, fontFamily: "Serif", fontSize: 64, lineHeight: 1.04, letterSpacing: -1 }}>
            <span>I build mobile apps, AI agents</span>
            <span style={{ color: "rgba(28,26,22,0.4)" }}>and products on Solana.</span>
          </div>
        </div>
        {oren && (
          <img
            src={oren}
            width={520}
            height={325}
            alt=""
            style={{ position: "absolute", right: -70, bottom: -110, borderRadius: 18, border: "2px solid rgba(60,45,20,0.14)", objectFit: "cover", objectPosition: "top" }}
          />
        )}
      </OgFrame>
    ),
    { ...size, fonts }
  );
}

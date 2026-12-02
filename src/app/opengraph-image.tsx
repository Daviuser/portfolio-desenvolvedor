import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} | Soluções digitais para empresas`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", background: "#050505", color: "#fff", padding: 72, border: "1px solid #17243a" }}>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 770 }}>
        <div style={{ display: "flex", color: "#00a6ff", fontSize: 22, letterSpacing: 5, marginBottom: 25 }}>SANTIAGOTECH</div>
        <div style={{ display: "flex", fontSize: 64, fontWeight: 600, lineHeight: 1.05, fontFamily: "sans-serif" }}>{site.headline}</div>
        <div style={{ display: "flex", fontSize: 23, color: "#9299a5", marginTop: 28 }}>Sites profissionais e sistemas personalizados</div>
      </div>
      <div style={{ display: "flex", width: 12, height: 360, borderRadius: 12, background: "linear-gradient(90deg, #00a6ff 0%, #075bff 100%)" }} />
    </div>,
    size,
  );
}

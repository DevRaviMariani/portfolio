import { ImageResponse } from "next/og";
import { researchAuthor, researchTitle } from "@/lib/research-content";

export const alt = researchTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function ResearchSocialImage() {
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", flexDirection: "column",
      justifyContent: "space-between", padding: "70px 83px", background: "#fff", color: "#18181b",
      borderLeft: "22px solid #2563eb",
    }}>
      <span style={{ color: "#2563eb", fontSize: 28, fontWeight: 600 }}>RM. / ARTIGO CIENTÍFICO · 2026</span>
      <span style={{ fontSize: 75, fontWeight: 700, lineHeight: 1.04, letterSpacing: "-3px" }}>{researchTitle}</span>
      <span style={{ fontSize: 30 }}>{researchAuthor}</span>
    </div>,
    size,
  );
}

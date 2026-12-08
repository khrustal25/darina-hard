import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "DARINA HARD — Дарина Линкина-Хард";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#F7F4EF",
        color: "#343438",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px",
      }}
    >
      <div style={{ display: "flex", fontSize: 18, letterSpacing: 6 }}>
        BEAUTY / EDUCATION / INNOVATION
      </div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 84, lineHeight: 0.92 }}>
        <div style={{ display: "flex" }}>DARINA</div>
        <div style={{ display: "flex" }}>HARD</div>
      </div>
      <div style={{ display: "flex", fontSize: 22, letterSpacing: 8, color: "#78685D" }}>
        PERMANENT / EDUCATION / NEIRO
      </div>
    </div>,
    size,
  );
}

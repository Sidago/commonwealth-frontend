import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        background: "#000000",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 2,
      }}>
      <span
        style={{
          color: "#FFD200",
          fontWeight: 900,
          fontSize: 20,
          lineHeight: 1,
          fontFamily: "sans-serif",
          letterSpacing: "-1px",
        }}>
        EC
      </span>
    </div>,
    { ...size },
  );
}

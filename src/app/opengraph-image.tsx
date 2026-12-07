import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const alt = "Contrast desk. A WCAG text contrast checker.";
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        background: "#e2efad",
        color: "#24362e",
        fontSize: 126,
      }}
    >
      Contrast desk.
    </div>,
    size,
  );
}

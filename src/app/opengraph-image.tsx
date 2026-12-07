import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const alt = "React Next Starter with the Contrast desk example.";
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
      React Next Starter
    </div>,
    size,
  );
}

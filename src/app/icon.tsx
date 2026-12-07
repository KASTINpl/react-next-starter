import { ImageResponse } from "next/og";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";
export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: 64,
        height: 64,
        background: "#24362e",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          width: 36,
          height: 36,
          borderRadius: 18,
          background: "#e2efad",
        }}
      />
    </div>,
    size,
  );
}

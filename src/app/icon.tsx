import { ImageResponse } from "next/og";

// The browser tab icon. Drawn from the same shape as the in-page Logo so the
// mark in the tab matches the mark in the header.
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0f6b4f",
          borderRadius: 9,
        }}
      >
        {/* Sunrise: a half-disc sitting on the horizon line. */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-end",
            width: 18,
            height: 11,
            marginTop: 5,
          }}
        >
          <div
            style={{
              width: 18,
              height: 9,
              background: "#ffffff",
              borderTopLeftRadius: 9,
              borderTopRightRadius: 9,
            }}
          />
          <div style={{ width: 18, height: 2, background: "#ffffff" }} />
        </div>
      </div>
    ),
    size,
  );
}

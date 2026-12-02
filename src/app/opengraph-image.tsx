import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 20,
          padding: 80,
          background: "#0a0f14",
          color: "#e6edf3",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#2dd4bf", fontWeight: 600 }}>
          {profile.location}
        </div>
        <div style={{ fontSize: 64, fontWeight: 700 }}>{profile.name}</div>
        <div style={{ fontSize: 34, color: "#94a3b8" }}>
          {`${profile.title} · ${profile.subtitle}`}
        </div>
      </div>
    ),
    { ...size },
  );
}

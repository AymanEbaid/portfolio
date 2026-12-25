import { ImageResponse } from "next/og";

export const alt = "Ayman Mohamed — Full-Stack Developer";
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
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#0B0B10",
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          color: "#F7F7FA",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 24,
            letterSpacing: 2,
            color: "#9A9AAE",
          }}
        >
          <div style={{ display: "flex" }}>aymanmohamed.dev</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                display: "flex",
                width: 10,
                height: 10,
                borderRadius: 10,
                backgroundColor: "#8B7CFF",
              }}
            />
            <div style={{ display: "flex" }}>FULL-STACK DEVELOPER</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              fontSize: 96,
              fontWeight: 700,
              letterSpacing: -3,
              lineHeight: 1,
            }}
          >
            Ayman Mohamed
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 40,
              fontWeight: 500,
              letterSpacing: -0.5,
              color: "#A99BFF",
            }}
          >
            Building scalable digital products
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 28,
            borderTop: "1px solid #262632",
            fontSize: 26,
            color: "#9A9AAE",
          }}
        >
          <div style={{ display: "flex", letterSpacing: 1 }}>
            React · Next.js · Laravel
          </div>
          <div style={{ display: "flex", color: "#A99BFF" }}>
            aymanmohamed.dev
          </div>
        </div>
      </div>
    ),
    size
  );
}

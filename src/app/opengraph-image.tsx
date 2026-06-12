import { ImageResponse } from "next/og";

// Branded social-share card rendered at request time. Replaces the missing
// static /og-image.png referenced in metadata. Served at /opengraph-image.
export const alt = "DevIt — Software Without Limits";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BRAND = "#fcbd1c";
const BG = "#0a0a0a";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundColor: BG,
          padding: "80px",
          // Subtle dotted grid echoing the hero background.
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #1f1f1f 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            color: BRAND,
            fontSize: "32px",
            fontWeight: 700,
            letterSpacing: "0.18em",
          }}
        >
          <div
            style={{
              width: "20px",
              height: "20px",
              backgroundColor: BRAND,
              borderRadius: "4px",
              display: "flex",
            }}
          />
          DEVIT
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: "40px",
            color: BRAND,
            fontSize: "118px",
            fontWeight: 800,
            lineHeight: 1.02,
            letterSpacing: "-0.02em",
          }}
        >
          <span>SOFTWARE</span>
          <span>WITHOUT LIMITS</span>
        </div>

        <div
          style={{
            display: "flex",
            marginTop: "44px",
            color: "#ECECEC",
            fontSize: "34px",
            fontWeight: 500,
          }}
        >
          Premium web, mobile app &amp; software development studio.
        </div>
      </div>
    ),
    { ...size },
  );
}

import { ImageResponse } from "next/og";
import { site } from "@/lib/data";

export const alt = `${site.name} — Data Analyst / BI & Web Developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#130a2a",
          color: "#f4efff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 30,
            fontWeight: 700,
            color: "#c3b8e3",
          }}
        >
          {site.name}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 100,
            fontWeight: 800,
            letterSpacing: -4,
            lineHeight: 1.1,
            marginTop: 20,
            color: "#ff4fd8",
          }}
        >
          Data Analyst / BI
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 42,
            color: "#f4efff",
            marginTop: 16,
          }}
        >
          Power BI · DAX · Web development
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "100%",
            height: 18,
            background: "#ff4fd8",
          }}
        />
      </div>
    ),
    size,
  );
}

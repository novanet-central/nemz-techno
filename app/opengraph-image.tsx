import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Nemzeti Technokrata: geopolitika magyar szemmel";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const displayFont = await readFile(
  join(process.cwd(), "app/fonts/big-shoulders-display-black.ttf"),
);
const skyline = await readFile(join(process.cwd(), "app/fonts/og-latkep.png"), "base64");

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#b2f014",
          color: "#101014",
          display: "flex",
          fontFamily: "Big Shoulders Display",
          height: "100%",
          position: "relative",
          width: "100%",
        }}
      >
        <img
          alt=""
          height={410}
          src={`data:image/png;base64,${skyline}`}
          style={{ bottom: 72, left: 0, position: "absolute" }}
          width={1200}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 142,
            left: 52,
            lineHeight: 0.9,
            position: "absolute",
            top: 34,
          }}
        >
          <span>GEOPOLITIKA</span>
          <span>MAGYAR SZEMMEL</span>
        </div>
        <div
          style={{
            alignItems: "center",
            background: "#101014",
            bottom: 0,
            color: "#ffffff",
            display: "flex",
            fontSize: 38,
            height: 72,
            left: 0,
            paddingLeft: 52,
            position: "absolute",
            width: "100%",
          }}
        >
          <svg height="36" viewBox="0 0 190 180" width="38">
            <path
              d="M0 0H49L118 116.07V38H84.59L62 0H190V38H156V180H107L38 63.93V180H0Z"
              fill="#b2f014"
            />
          </svg>
          <span style={{ marginLeft: 18 }}>nemzetitechnokrata.hu</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ data: displayFont, name: "Big Shoulders Display", style: "normal", weight: 900 }],
    },
  );
}

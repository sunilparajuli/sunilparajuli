import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { profile } from "@/data/profile";

export const ogSize = { width: 1200, height: 630 };

const fontDir = path.join(process.cwd(), "assets", "fonts");
const font = (file) => readFile(path.join(fontDir, file));

/** Social preview card in the site's editorial style. */
export async function renderOgImage({
  eyebrow = "Solution Architect · Social protection · Kathmandu",
  title = "Public systems",
  subtitle = "that protect.",
  footer = "openIMIS · HL7 FHIR · Digital public infrastructure",
} = {}) {
  const [serif, serifItalic, sans, mono, photo] = await Promise.all([
    font("instrument-serif-latin-400-normal.woff"),
    font("instrument-serif-latin-400-italic.woff"),
    font("instrument-sans-latin-400-normal.woff"),
    font("jetbrains-mono-latin-400-normal.woff"),
    readFile(path.join(process.cwd(), "public", profile.photo)),
  ]);
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;
  const long = title.length > 34;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#fafaf9",
          color: "#080503",
          fontFamily: "Instrument Sans",
          backgroundImage:
            "linear-gradient(to right, rgba(8,5,3,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(8,5,3,0.06) 1px, transparent 1px)",
          backgroundSize: "100px 105px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
            <span style={{ fontFamily: "Instrument Serif", fontSize: 40 }}>Sunil Parajuli</span>
            <span style={{ fontFamily: "JetBrains Mono", fontSize: 16, color: "#5e534a" }}>NP</span>
          </div>
          <img
            src={photoSrc}
            width={96}
            height={96}
            style={{ borderRadius: 999, objectFit: "cover", filter: "grayscale(1)" }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              fontFamily: "JetBrains Mono",
              fontSize: 22,
              color: "#5e534a",
              marginBottom: 28,
            }}
          >
            <div style={{ width: 40, height: 1, background: "rgba(8,5,3,0.35)" }} />
            {eyebrow}
          </div>
          <div
            style={{
              fontFamily: "Instrument Serif",
              fontSize: long ? 76 : 116,
              lineHeight: 0.95,
              letterSpacing: "-0.02em",
              maxWidth: 1050,
            }}
          >
            {title}
          </div>
          {subtitle && (
            <div
              style={{
                fontFamily: "Instrument Serif",
                fontStyle: "italic",
                fontSize: long ? 48 : 72,
                lineHeight: 1,
                color: "#5e534a",
                marginTop: 10,
              }}
            >
              {subtitle}
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #dad7d0",
            paddingTop: 22,
            fontFamily: "JetBrains Mono",
            fontSize: 18,
            color: "#5e534a",
          }}
        >
          <span>{footer}</span>
          <span>sunilparajuli.com</span>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Instrument Serif", data: serif, style: "normal", weight: 400 },
        { name: "Instrument Serif", data: serifItalic, style: "italic", weight: 400 },
        { name: "Instrument Sans", data: sans, style: "normal", weight: 400 },
        { name: "JetBrains Mono", data: mono, style: "normal", weight: 400 },
      ],
    },
  );
}

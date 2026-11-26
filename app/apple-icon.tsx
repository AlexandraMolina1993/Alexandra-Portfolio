import { ImageResponse } from "next/og";
import { SITE_IDENTITY } from "@/data/profile";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

/**
 * Ícono Apple Touch (`180×180`) generado estáticamente en build a partir
 * del monograma `AM` y la paleta Dark Professional del portfolio.
 */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#09090b",
          padding: 16,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 28,
            background: "#111114",
            border: "3px solid rgba(143, 180, 223, 0.35)",
          }}
        >
          <span
            style={{
              color: "#f4f4f5",
              fontSize: 66,
              fontWeight: 600,
              letterSpacing: 4,
              fontFamily: "monospace",
              lineHeight: 1,
            }}
          >
            {SITE_IDENTITY.initials}
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

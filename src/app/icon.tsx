import { ImageResponse } from "next/og";
import { businessConfig } from "@/config/business";
import { getBrandMonogram } from "@/lib/business";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/**
 * Favicon automático: genera un PNG con el monograma que sale de
 * businessConfig.name (p. ej. "TR" para Taller de Reparaciones) y los colores de
 * businessConfig.theme. Para usar un icono propio, borra este archivo y
 * coloca tu imagen como src/app/icon.svg o src/app/icon.png.
 */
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
          borderRadius: 16,
          background: businessConfig.theme.faviconBackground,
          color: businessConfig.theme.faviconForeground,
          fontSize: 24,
          fontWeight: 800,
          letterSpacing: -1.5,
        }}
      >
        {getBrandMonogram()}
      </div>
    ),
    size,
  );
}

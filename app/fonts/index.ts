import localFont from "next/font/local";

/* Ugyanaz a két betű, mint a videókban és a bélyegképeken (SIL Open Font License). */
export const displayFont = localFont({
  src: "./big-shoulders-display.woff2",
  variable: "--font-display",
  weight: "600 900",
  display: "swap",
});

export const textFont = localFont({
  src: "./archivo.woff2",
  variable: "--font-text",
  weight: "100 900",
  display: "swap",
});

import localFont from "next/font/local";
export const archivo = localFont({ src: [
  { path: "../fonts/Archivo-SemiBold.ttf", weight: "600", style: "normal" },
  { path: "../fonts/Archivo-Bold.ttf", weight: "700", style: "normal" } ], variable: "--font-archivo", display: "swap" });
export const dmSans = localFont({ src: [
  { path: "../fonts/DMSans_24pt-Regular.ttf", weight: "400", style: "normal" },
  { path: "../fonts/DMSans_24pt-Medium.ttf", weight: "500", style: "normal" },
  { path: "../fonts/DMSans_24pt-SemiBold.ttf", weight: "600", style: "normal" } ], variable: "--font-dm", display: "swap" });
// Editorial accent only (italic, a few words). Not preloaded.
export const fraunces = localFont({ src: [{ path: "../fonts/Fraunces_72pt-Italic.ttf", weight: "400", style: "italic" }], variable: "--font-fraunces", display: "swap", preload: false });

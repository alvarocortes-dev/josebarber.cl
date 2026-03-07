import { Bebas_Neue, Instrument_Serif } from "next/font/google";

export const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const instrumentSerif = Instrument_Serif({
  weight: ["400", "400"], // Instrument Serif usually has 400.
  // Note: Instrument Serif in Google Fonts might only have 400 regular and italic.
  // Checking docs or assuming standard.
  // Actually, let's just use weight 400 for now.
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

import {
  Instrument_Serif,
  Inter,
  Plus_Jakarta_Sans,
} from "next/font/google";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  // Variable font: one file per subset instead of four static weights.
  subsets: ["latin", "latin-ext"],
  variable: "--font-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const siteFontClassName = `${inter.variable} ${jakarta.variable} ${instrumentSerif.variable}`;

import { Plus_Jakarta_Sans, Pacifico } from "next/font/google";

/**
 * Primary UI font — Plus Jakarta Sans
 * Variable font: one file covers every weight (200–800).
 */
export const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
});

/**
 * Display / wordmark font — Pacifico
 * Used exclusively for the "Coloured Icons" logo mark.
 */
export const pacifico = Pacifico({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

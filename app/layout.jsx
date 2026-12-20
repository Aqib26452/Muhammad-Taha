import "./globals.css";
import { Archivo, Instrument_Serif, Inter } from "next/font/google";

const display = Archivo({ subsets: ["latin"], weight: ["800", "900"], variable: "--font-display" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["italic", "normal"], variable: "--font-serif" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  title: "Muhammad Taha — Mechanical Engineer",
  description: "Portfolio of Muhammad Taha, mechanical engineer and SolidWorks designer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}

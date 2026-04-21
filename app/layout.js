import { Playfair_Display, Lora } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata = {
  title: "SANJURJO — Joyería de Alta Distinción",
  description:
    "Joyas que trascienden el tiempo. Creaciones únicas en oro y diamantes desde 1960. Bergondo, La Coruña.",
  keywords: "joyería lujo, anillos compromiso, diamantes, oro, La Coruña, Galicia, joyería artesanal",
  openGraph: {
    title: "SANJURJO — Joyería de Alta Distinción",
    description: "Joyas que trascienden el tiempo.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${playfair.variable} ${lora.variable}`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}

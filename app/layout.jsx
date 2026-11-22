import { Mukta, Yatra_One } from "next/font/google";
import "./globals.css";
const body = Mukta({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});
const display = Yatra_One({
  subsets: ["devanagari", "latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

export const metadata = {
  title: "Sajilosathi — सम्पूर्ण सरकारी सेवाको जानकारी एकै ठाउँमा",
  description:
    "राष्ट्रिय परिचयपत्र, लाइसेन्स, प्यान, प्रहरी रिपोर्ट जस्ता सरकारी सेवाका लागि चाहिने कागजात र अनलाइन फारमको जानकारी।",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ne" className={`${body.variable} ${display.variable}`}>
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}

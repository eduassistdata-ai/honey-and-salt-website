import type { Metadata } from "next";
import {
  Marcellus,
  PT_Serif,
  Plus_Jakarta_Sans,
  Noto_Nastaliq_Urdu,
} from "next/font/google";
import "./globals.css";
import { CityOrderProvider } from "@/context/CityOrderContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BoxDrawer } from "@/components/BoxDrawer";

const marcellus = Marcellus({
  variable: "--font-marcellus",
  subsets: ["latin"],
  weight: ["400"],
});

const ptSerif = PT_Serif({
  variable: "--font-pt-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const urdu = Noto_Nastaliq_Urdu({
  variable: "--font-urdu",
  subsets: ["arabic"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "Honey & Salt | Lahore DHA 6, Dubai & Houston — Halal Bakery & Catering",
    template: "%s | Honey & Salt",
  },
  description:
    "Small-batch, 100% halal cookies, brownies, Kashmiri chai & luxury grazing tables rooted in Lahori hospitality across DHA Phase 6 Lahore, Dubai, and Houston.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${marcellus.variable} ${ptSerif.variable} ${jakarta.variable} ${urdu.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#47161C] text-[#FCF2E1]">
        <CityOrderProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <BoxDrawer />
        </CityOrderProvider>
      </body>
    </html>
  );
}

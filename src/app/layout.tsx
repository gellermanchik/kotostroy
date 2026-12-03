import type { Metadata } from "next";
import { Onest, Wix_Madefor_Display } from "next/font/google";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import "./globals.css";

const onest = Onest({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-onest",
  display: "swap",
});

const wixDisplay = Wix_Madefor_Display({
  subsets: ["cyrillic", "latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-wix",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kotostroy.ru"),
  title: "Котострой: дизайнерские башни для котов из гнутой фанеры",
  description:
    "Архитектурные домики и башни для котов из гнутой берёзовой фанеры 15 мм и мериносового войлока 6 мм. Тест нагрузки 14 кг, сборка за 7 минут и 14 дней тест-драйва дома.",
  openGraph: {
    title: "Котострой: дом бизнес-класса для кота без плюша и ипотеки",
    description:
      "Дизайнерские башни для котов из гнутой фанеры 15 мм и мериносового войлока. От 11 900 ₽, доставка по всей России.",
    locale: "ru_RU",
    type: "website",
    images: [{ url: "/images/hero-tower.jpg", width: 1376, height: 768, alt: "Котострой" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${onest.variable} ${wixDisplay.variable}`}>
      <body className="min-h-screen bg-[#FFFDF9] font-sans text-[#19231B] antialiased selection:bg-[#D94E2A] selection:text-white">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}

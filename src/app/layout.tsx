import type { Metadata } from "next";
import { Onest, Wix_Madefor_Display } from "next/font/google";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { withBasePath } from "@/lib/asset-path";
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

const siteOrigin = (
  process.env.NEXT_PUBLIC_SITE_ORIGIN ?? "https://kotostroy.ru"
).trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: "котострой. Архитектурная мебель для котов из гнутой фанеры",
  description:
    "Московская столярная мастерская мебели для котов: башни, настенные маршруты, капсулы и сменные блоки из гнутой берёзы 15 мм и мериносового войлока 6 мм.",
  openGraph: {
    title: "котострой. Не прячьте домик кота за шторой",
    description:
      "Гнутая берёзовая фанера 15 мм, мериносовый войлок 6 мм, тест нагрузки до 16 кг и 14 дней тест-драйва дома.",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: withBasePath("/images/hero-editorial.jpg"),
        width: 1376,
        height: 768,
        alt: "котострой.",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${onest.variable} ${wixDisplay.variable}`}>
      <body className="min-h-screen bg-[#F6F3EC] font-sans text-[#141311] antialiased selection:bg-[#B84426] selection:text-white">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}

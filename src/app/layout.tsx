import type { Metadata } from "next";
import { Golos_Text, Martian_Mono, Unbounded } from "next/font/google";
import { ClientShell } from "@/components/providers/ClientShell";
import "./globals.css";

const unbounded = Unbounded({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-unbounded",
  display: "swap",
});

const golos = Golos_Text({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-golos",
  display: "swap",
});

const martianMono = Martian_Mono({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-martian-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kotostroy.ru"),
  title: "КОТОСТРОЙ: архитектурные домики и башни для котов из фанеры",
  description:
    "Кошачьи башни бизнес-класса из гнутой берёзовой фанеры 15 мм и войлока 6 мм. Тест нагрузки 14 кг, сборка за 7 минут, шоурум на Хлебозаводе и доставка СДЭК.",
  openGraph: {
    title: "КОТОСТРОЙ: ЖК бизнес-класса для кота без плюша и ипотеки",
    description:
      "Архитектурные башни из гнутой берёзовой фанеры 15 мм и мериносового войлока 6 мм. Партия #04, тест нагрузки 14 кг, сборка за 7 минут.",
    locale: "ru_RU",
    type: "website",
    images: [{ url: "/images/hero-tower.jpg", width: 1376, height: 768, alt: "КОТОСТРОЙ башня для кота" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ООО «КОТОСТРОЙ ДЕВЕЛОПМЕНТ»",
  description: "Архитектурные башни для котов из гнутой берёзовой фанеры 15 мм и мериносового войлока 6 мм.",
  email: "sales@kotostroy.ru",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Москва",
    streetAddress: "ул. Новодмитровская, 1с23, Хлебозавод, павильон 4",
    addressCountry: "RU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${unbounded.variable} ${golos.variable} ${martianMono.variable}`}
    >
      <body className="min-h-screen bg-[var(--color-plaster)] font-sans text-[var(--color-ink)] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}

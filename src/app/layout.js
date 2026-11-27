import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Sora Sushi Заказать суши и роллы по Бухаре",
  description: "Sora Sushi - закажите доставку суши и роллов в Бухаре. Мы предлагаем широкий ассортимент свежих и вкусных блюд японской кухни, приготовленных из качественных ингредиентов. Закажите свои любимые суши и роллы прямо сейчас и наслаждайтесь вкусом Японии у себя дома!",
  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
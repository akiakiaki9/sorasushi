import ThemeProvider from '@/components/ThemeProvider';
import './globals.css';

export const metadata = {
  title: 'Sora Sushi — Доставка суши в Бухаре',
  description: 'Свежайшие ингредиенты, авторские роллы. Доставка по Бухаре.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
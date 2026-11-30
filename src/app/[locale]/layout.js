import { getDictionary } from '@/lib/dictionaries';
import Footer from '@/components/Footer/Footer';
import CartDrawer from '@/components/CartDrawer/CartDrawer';
import CheckoutModal from '@/components/CheckoutModal/CheckoutModal';
import LangSetter from '@/components/LangSetter/LangSetter';
// ИСПРАВЛЕНО: Добавил /CartProvider и /Header в конце
import Header from '@/components/Header/Header';
import CartProvider from '@/components/CartProvider';

export function generateStaticParams() {
    return [{ locale: 'ru' }, { locale: 'uz' }, { locale: 'en' }];
}

export default async function LocaleLayout({ children, params }) {
    const { locale } = await params;

    const validLocales = ['ru', 'uz', 'en'];
    const currentLocale = validLocales.includes(locale) ? locale : 'ru';
    const dict = getDictionary(currentLocale);

    return (
        <CartProvider>
            <LangSetter locale={currentLocale} />
            <Header locale={currentLocale} dict={dict} />
            <CartDrawer locale={currentLocale} dict={dict} />
            <CheckoutModal locale={currentLocale} dict={dict} />
            <main style={{ minHeight: 'calc(100vh - 80px - 300px)', paddingTop: '80px' }}>
                {children}
            </main>
            <Footer locale={currentLocale} dict={dict} />
        </CartProvider>
    );
}
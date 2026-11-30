import { getDictionary } from '@/lib/dictionaries';
import MenuClient from './MenuClient';

export default async function MenuPage({ params, searchParams }) {
    const { locale } = await params;
    const { category } = await searchParams;
    const dict = getDictionary(locale);
    return <MenuClient locale={locale} dict={dict} initialCategory={category || 'all'} />;
}
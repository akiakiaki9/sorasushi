import Link from 'next/link';
import { getDictionary } from '@/lib/dictionaries';
import { menuData, CATEGORIES } from '@/data/menu';
import ProductCard from '@/components/ProductCard/ProductCard';
import { FaTruck, FaLeaf, FaAward, FaPhoneAlt } from 'react-icons/fa';
import { GiSushis, GiChopsticks, GiNoodles, GiFrenchFries } from 'react-icons/gi';
import { MdLocalDrink, MdOutlineRiceBowl } from 'react-icons/md';
import { TbSalad } from 'react-icons/tb';
import './page.css';

// Маппинг ID категории → иконка
const CATEGORY_ICONS = {
    rolls: GiSushis,
    sets: GiChopsticks,
    snacks: GiFrenchFries,
    soups: GiNoodles,
    wok: MdOutlineRiceBowl,
    salads: TbSalad,
    drinks: MdLocalDrink,
};

const formatDishCount = (count, locale) => {
    if (locale === 'ru') {
        const lastDigit = count % 10;
        const lastTwoDigits = count % 100;
        const noun = lastDigit === 1 && lastTwoDigits !== 11
            ? 'блюдо'
            : lastDigit >= 2 && lastDigit <= 4 && (lastTwoDigits < 12 || lastTwoDigits > 14)
                ? 'блюда'
                : 'блюд';
        return `${count} ${noun}`;
    }

    if (locale === 'uz') return `${count} taom`;
    return `${count} ${count === 1 ? 'dish' : 'dishes'}`;
};

const features = [
    { Icon: FaTruck, title: 'Быстрая доставка', text: 'Привезем ваш заказ по Бухаре в течение 60 минут.' },
    { Icon: FaLeaf, title: 'Свежие ингредиенты', text: 'Готовим только из свежайших продуктов каждый день.' },
    { Icon: FaAward, title: 'Высокое качество', text: 'Наши повара — профессионалы своего дела.' },
];

export default async function HomePage({ params }) {
    const { locale } = await params;
    const dict = getDictionary(locale);
    const bestSellers = menuData.slice(0, 4);

    // Убираем "all" из домашних категорий
    const homeCategories = CATEGORIES.filter(cat => cat.id !== 'all');

    return (
        <div className="home">
            {/* ================= HERO ================= */}
            <section className="hero">
                <div className="hero-bg" style={{ backgroundImage: "url('/images/hero-bg.png')" }} />
                <div className="hero-overlay" />
                <div className="container hero-inner">
                    <div className="hero-content">
                        <span className="hero-badge">寿司 · Sora Sushi · Бухара</span>
                        <h1 className="hero-title">{dict.hero.title}</h1>
                        <p className="hero-subtitle">{dict.hero.subtitle}</p>
                        <div className="hero-actions">
                            <Link href={`/${locale}/menu`} className="btn btn-primary">
                                {dict.hero.btnMenu}
                            </Link>
                            <a href="tel:+998701659966" className="btn btn-glass">
                                <FaPhoneAlt style={{ marginRight: 8 }} /> {dict.hero.btnCall}
                            </a>
                        </div>
                        <div className="hero-stats">
                            <div><strong>50+</strong><span>блюд</span></div>
                            <div className="divider" />
                            <div><strong>Быстрая</strong><span> доставка</span></div>
                            <div className="divider" />
                            <div><strong>5.0</strong><span>рейтинг</span></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= FEATURES ================= */}
            <section className="features">
                <div className="container grid-3">
                    {features.map(({ Icon, title, text }) => (
                        <div className="feature-card" key={title}>
                            <span className="feature-icon"><Icon /></span>
                            <div className="feature-text">
                                <h3>{title}</h3>
                                <p>{text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ================= ХИТЫ ПРОДАЖ ================= */}
            <section className="best-sellers">
                <div className="container">
                    <div className="section-header">
                        <h2>Хиты продаж</h2>
                        <Link href={`/${locale}/menu`} className="view-all">Смотреть все →</Link>
                    </div>
                    <div className="grid-4">
                        {bestSellers.map((product) => (
                            <ProductCard key={product.id} product={product} locale={locale} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= КАТЕГОРИИ ================= */}
            <section className="home-categories">
                <div className="container">
                    <div className="section-header">
                        <h2>Выберите категорию</h2>
                        <Link href={`/${locale}/menu`} className="view-all">Всё меню →</Link>
                    </div>
                    <div className="cat-grid">
                        {homeCategories.map((cat) => {
                            const Icon = CATEGORY_ICONS[cat.id] || GiSushis;
                            const dishCount = menuData.filter((item) => item.category === cat.id).length;
                            return (
                                <Link key={cat.id} href={`/${locale}/menu?category=${cat.id}`} className="cat-tile">
                                    <span className="cat-icon"><Icon /></span>
                                    <span className="cat-label">{cat.name[locale] || cat.name.ru}</span>
                                    <span className="cat-count">{formatDishCount(dishCount, locale)}</span>
                                    <span className="cat-arrow">→</span>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ================= КОНТАКТЫ ================= */}
            <section className="about-cta">
                <div className="container about-inner">
                    <div className="about-text">
                        <h2>Мы всегда на связи</h2>
                        <p>Закажите доставку или забронируйте столик — мы позаботимся обо всём.</p>
                        <div className="about-contacts">
                            <p><strong>Телефон:</strong> <a href="tel:+998701659966">+998 70 165 99 66</a></p>
                            <p><strong>Часы работы:</strong> {dict.contacts.hours}</p>
                            <p><strong>Адрес:</strong> {dict.contacts.address}</p>
                        </div>
                        <Link href={`/${locale}/contacts`} className="btn btn-primary">Все контакты</Link>
                    </div>
                    <div className="about-map">
                        <iframe
                            src="https://yandex.uz/map-widget/v1/?ll=64.429251%2C39.747359&z=16&pt=64.429251,39.747359,pm2rdm"
                            width="100%"
                            height="360"
                            frameBorder="0"
                            title="Sora Sushi Map"
                        />
                    </div>
                </div>
            </section>
        </div>
    );
}
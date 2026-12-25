'use client';

import { useState, useRef } from 'react';
import { menuData, CATEGORIES } from '@/data/menu';
import ProductCard from '@/components/ProductCard/ProductCard';
import './menu.css';

export default function MenuClient({ locale, dict, initialCategory = 'all' }) {
    const [activeCategory, setActiveCategory] = useState(initialCategory);
    const productsRef = useRef(null);

    const filtered = activeCategory === 'all'
        ? menuData
        : menuData.filter(item => item.category === activeCategory);

    const handleCategoryClick = (id) => {
        setActiveCategory(id);

        setTimeout(() => {
            if (productsRef.current) {
                productsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 50);
    };

    return (
        <div className="menu-page container">
            <div className="menu-header">
                <h1>{dict.nav.menu}</h1>
                <p>Выберите свои любимые блюда</p>
            </div>

            {/* Липкий блок с категориями */}
            <div className="menu-categories-sticky">
                <div className="menu-categories-wrapper">
                    <div className="menu-categories">
                        {CATEGORIES.map(cat => (
                            <button
                                key={cat.id}
                                onClick={() => handleCategoryClick(cat.id)}
                                className={`category-btn ${activeCategory === cat.id ? 'active' : ''}`}
                            >
                                {cat.emoji} {cat.name[locale] || cat.name.ru}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Сетка товаров */}
            <div className="menu-grid" ref={productsRef}>
                {filtered.map(product => (
                    <ProductCard key={product.id} product={product} locale={locale} />
                ))}
            </div>

            {filtered.length === 0 && (
                <p style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)', fontSize: '18px' }}>
                    В этой категории пока нет товаров.
                </p>
            )}
        </div>
    );
}
'use client';

import { useState, useEffect, useMemo } from 'react';
import './productCard.css';
import { useCart } from '../CartProvider';
import { menuData } from '@/data/menu'; // ПОДГОНИ ПУТЬ ПОД СВОЙ ПРОЕКТ

const FALLBACK_IMAGE = '/images/placeholder.png';

const WOK_BASES = [
    { id: 401, ru: 'Домашняя лапша (с овощами)', uz: 'Uy ugra (sabzavotlar bilan)', en: 'Homemade Noodles (with vegetables)', price: 20000 },
    { id: 402, ru: 'Яичная лапша (с овощами)', uz: 'Tuxumli ugra (sabzavotlar bilan)', en: 'Egg Noodles (with vegetables)', price: 22000 },
    { id: 403, ru: 'Гречневая лапша (с овощами)', uz: 'Grek ugra (sabzavotlar bilan)', en: 'Buckwheat Noodles (with vegetables)', price: 22000 },
    { id: 404, ru: 'Пшеничная лапша (с овощами)', uz: 'Bug\'doy ugra (sabzavotlar bilan)', en: 'Wheat Noodles (with vegetables)', price: 22000 },
    { id: 405, ru: 'Рис (с овощами)', uz: 'Guruch (sabzavotlar bilan)', en: 'Rice (with vegetables)', price: 18000 },
];

const WOK_INGREDIENTS = [
    { id: 406, ru: 'Говядина', uz: 'Mol go\'shti', en: 'Beef', price: 12000 },
    { id: 407, ru: 'Курица', uz: 'Tovuq', en: 'Chicken', price: 5000 },
    { id: 408, ru: 'Шампиньоны', uz: 'Shampinyonlar', en: 'Champignons', price: 7000 },
    { id: 409, ru: 'Древесные грибы', uz: 'Yog\'och qo\'ziqorinlari', en: 'Wood Ear Mushrooms', price: 5000 },
    { id: 410, ru: 'Креветка', uz: 'Krevetka', en: 'Shrimp', price: 25000 },
    { id: 411, ru: 'Лосось', uz: 'Losos', en: 'Salmon', price: 37000 },
];

const WOK_SAUCES = [
    { id: 412, ru: 'Острый (пикантный)', uz: 'Achchiq (pikant)', en: 'Spicy (Piquant)', price: 3000 },
    { id: 413, ru: 'Кисло-сладкий (классический)', uz: 'Shirin-nordon (klassik)', en: 'Sweet and Sour (Classic)', price: 3000 },
    { id: 414, ru: 'Терияки (насыщенный)', uz: 'Teriyaki (to\'yingan)', en: 'Teriyaki (Rich)', price: 3000 },
];

export default function ProductCard({ product, locale }) {
    const { addToCart } = useCart();
    const [modalOpen, setModalOpen] = useState(false);

    const [wokBase, setWokBase] = useState(null);
    const [wokIngredients, setWokIngredients] = useState([]);
    const [wokSauce, setWokSauce] = useState(null);

    useEffect(() => {
        if (modalOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [modalOpen]);

    useEffect(() => {
        const onKey = (e) => { if (e.key === 'Escape') setModalOpen(false); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    const handleAdd = (e, item = product) => {
        e?.stopPropagation();
        addToCart(item);
    };

    const name = product.name[locale] || product.name.ru;
    const desc = product.desc[locale] || product.desc.ru;
    const imageSrc = product.image || FALLBACK_IMAGE;

    const isWok = product.category === 'wok';

    const wokTotal = useMemo(() => {
        let sum = 0;
        if (wokBase) sum += wokBase.price;
        wokIngredients.forEach((i) => { sum += i.price; });
        if (wokSauce) sum += wokSauce.price;
        return sum;
    }, [wokBase, wokIngredients, wokSauce]);

    const canAddWok = Boolean(wokBase) && wokIngredients.length >= 1 && Boolean(wokSauce);

    const toggleIngredient = (item) => {
        setWokIngredients((prev) => {
            const exists = prev.find((i) => i.id === item.id);
            if (exists) {
                return prev.filter((i) => i.id !== item.id);
            }
            return [...prev, item];
        });
    };

    const handleAddWok = () => {
        if (!canAddWok) return;

        const baseName = wokBase[locale] || wokBase.ru;
        const sauceName = wokSauce[locale] || wokSauce.ru;
        const ingredientsNames = wokIngredients.map((i) => i[locale] || i.ru);

        const comboName = {
            ru: `ВОК: ${baseName}, ${ingredientsNames.join(', ')}, соус ${sauceName}`,
            uz: `VOK: ${baseName}, ${ingredientsNames.join(', ')}, sous ${sauceName}`,
            en: `WOK: ${baseName}, ${ingredientsNames.join(', ')}, ${sauceName} sauce`,
        };

        addToCart({
            id: `wok-${Date.now()}`,
            category: 'wok',
            name: comboName,
            price: wokTotal,
            image: product.image || FALLBACK_IMAGE,
        });

        setWokBase(null);
        setWokIngredients([]);
        setWokSauce(null);
        setModalOpen(false);
    };

    return (
        <>
            <div className="product-card">
                <button
                    type="button"
                    className="product-image-btn"
                    onClick={() => setModalOpen(true)}
                    aria-label={`Открыть ${name}`}
                >
                    <img
                        src={imageSrc}
                        alt={name}
                        className="product-image"
                        onError={(e) => {
                            if (e.currentTarget.src !== window.location.origin + FALLBACK_IMAGE) {
                                e.currentTarget.src = FALLBACK_IMAGE;
                            }
                        }}
                    />
                    <span className="product-image-zoom">🔍</span>
                </button>

                <div className="product-info">
                    <h3 className="product-title">{name}</h3>
                    <p className="product-desc">{desc}</p>
                    <div className="product-bottom">
                        {isWok ? (
                            <span className="product-price">Соберите сами</span>
                        ) : (
                            <>
                                <span className="product-price">{product.price.toLocaleString()} сум</span>
                                <button onClick={(e) => handleAdd(e)} className="product-add" aria-label="В корзину">
                                    +
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {modalOpen && (
                <div className="product-modal-overlay" onClick={() => setModalOpen(false)}>
                    <div className="product-modal" onClick={(e) => e.stopPropagation()}>
                        <button
                            className="product-modal-close"
                            onClick={() => setModalOpen(false)}
                            aria-label="Закрыть"
                        >
                            ✕
                        </button>

                        {isWok ? (
                            <div className="wok-builder">
                                <h2>Соберите свой ВОК</h2>
                                <p className="wok-builder-sub">
                                    Выберите основу, минимум 1 ингредиент и соус
                                </p>

                                {/* ОСНОВА */}
                                <div className="wok-section">
                                    <h3>1. Выберите основу</h3>
                                    <div className="wok-list">
                                        {WOK_BASES.map((item) => {
                                            const active = wokBase?.id === item.id;
                                            return (
                                                <button
                                                    key={item.id}
                                                    type="button"
                                                    className={`wok-row ${active ? 'active' : ''}`}
                                                    onClick={() => setWokBase(item)}
                                                >
                                                    <span className="wok-row-name">{item[locale] || item.ru}</span>
                                                    <span className="wok-row-price">{item.price.toLocaleString()} сум</span>
                                                    <span className="wok-check">{active ? '✓' : ''}</span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* ИНГРЕДИЕНТЫ */}
                                <div className="wok-section">
                                    <h3>2. Выберите ингредиенты (минимум 1)</h3>
                                    <div className="wok-list">
                                        {WOK_INGREDIENTS.map((item) => {
                                            const active = wokIngredients.some((i) => i.id === item.id);
                                            return (
                                                <button
                                                    key={item.id}
                                                    type="button"
                                                    className={`wok-row ${active ? 'active' : ''}`}
                                                    onClick={() => toggleIngredient(item)}
                                                >
                                                    <span className="wok-row-name">{item[locale] || item.ru}</span>
                                                    <span className="wok-row-price">{item.price.toLocaleString()} сум</span>
                                                    <span className="wok-check">{active ? '✓' : ''}</span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* СОУС */}
                                <div className="wok-section">
                                    <h3>3. Выберите соус</h3>
                                    <div className="wok-list">
                                        {WOK_SAUCES.map((item) => {
                                            const active = wokSauce?.id === item.id;
                                            return (
                                                <button
                                                    key={item.id}
                                                    type="button"
                                                    className={`wok-row ${active ? 'active' : ''}`}
                                                    onClick={() => setWokSauce(item)}
                                                >
                                                    <span className="wok-row-name">{item[locale] || item.ru}</span>
                                                    <span className="wok-row-price">{item.price.toLocaleString()} сум</span>
                                                    <span className="wok-check">{active ? '✓' : ''}</span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* СОСТАВ + ЦЕНА */}
                                <div className="wok-summary">
                                    <h3>Ваш ВОК</h3>
                                    {!wokBase && wokIngredients.length === 0 && !wokSauce ? (
                                        <p className="wok-summary-empty">Пока ничего не выбрано</p>
                                    ) : (
                                        <ul className="wok-summary-list">
                                            {wokBase && (
                                                <li>
                                                    <span>Основа: {wokBase[locale] || wokBase.ru}</span>
                                                    <span>{wokBase.price.toLocaleString()} сум</span>
                                                </li>
                                            )}
                                            {wokIngredients.map((i) => (
                                                <li key={i.id}>
                                                    <span>Ингредиент: {i[locale] || i.ru}</span>
                                                    <span>{i.price.toLocaleString()} сум</span>
                                                </li>
                                            ))}
                                            {wokSauce && (
                                                <li>
                                                    <span>Соус: {wokSauce[locale] || wokSauce.ru}</span>
                                                    <span>{wokSauce.price.toLocaleString()} сум</span>
                                                </li>
                                            )}
                                        </ul>
                                    )}
                                    <div className="wok-summary-total">
                                        <span>Итого:</span>
                                        <strong>{wokTotal.toLocaleString()} сум</strong>
                                    </div>
                                    {!canAddWok && (
                                        <p className="wok-summary-hint">
                                            {!wokBase && 'Выберите основу. '}
                                            {wokIngredients.length < 1 && 'Выберите минимум 1 ингредиент. '}
                                            {!wokSauce && 'Выберите соус.'}
                                        </p>
                                    )}
                                    <button
                                        type="button"
                                        className="btn btn-primary wok-add-to-cart"
                                        disabled={!canAddWok}
                                        onClick={handleAddWok}
                                    >
                                        Добавить в корзину
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="product-modal-image">
                                    <img
                                        src={imageSrc}
                                        alt={name}
                                        onError={(e) => {
                                            if (e.currentTarget.src !== window.location.origin + FALLBACK_IMAGE) {
                                                e.currentTarget.src = FALLBACK_IMAGE;
                                            }
                                        }}
                                    />
                                </div>
                                <div className="product-modal-body">
                                    <h2>{name}</h2>
                                    <p className="product-modal-desc">{desc}</p>
                                    <div className="product-modal-footer">
                                        <span className="product-modal-price">
                                            {product.price.toLocaleString()} сум
                                        </span>
                                        <button
                                            className="btn btn-primary"
                                            onClick={(e) => { handleAdd(e); setModalOpen(false); }}
                                        >
                                            В корзину
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}
'use client';

import { useState, useEffect } from 'react';
import './productCard.css';
import { useCart } from '../CartProvider';

export default function ProductCard({ product, locale }) {
    const { addToCart } = useCart();
    const [modalOpen, setModalOpen] = useState(false);

    // Блокировка скролла при открытой модалке
    useEffect(() => {
        if (modalOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [modalOpen]);

    // Закрытие по Escape
    useEffect(() => {
        const onKey = (e) => { if (e.key === 'Escape') setModalOpen(false); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    const handleAdd = (e) => {
        e?.stopPropagation();
        addToCart(product);
    };

    const name = product.name[locale] || product.name.ru;
    const desc = product.desc[locale] || product.desc.ru;
    // Проверка на наличие картинки, иначе плейсхолдер
    const imageSrc = product.image || '/images/placeholder.png';

    return (
        <>
            <div className="product-card">
                <button
                    type="button"
                    className="product-image-btn"
                    onClick={() => setModalOpen(true)}
                    aria-label={`Открыть ${name}`}
                >
                    <img src={imageSrc} alt={name} className="product-image" />
                    <span className="product-image-zoom">🔍</span>
                </button>

                <div className="product-info">
                    <h3 className="product-title">{name}</h3>
                    <p className="product-desc">{desc}</p>
                    <div className="product-bottom">
                        <span className="product-price">{product.price.toLocaleString()} сум</span>
                        <button onClick={handleAdd} className="product-add" aria-label="В корзину">
                            +
                        </button>
                    </div>
                </div>
            </div>

            {/* Модалка */}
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
                        <div className="product-modal-image">
                            <img src={imageSrc} alt={name} />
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
                    </div>
                </div>
            )}
        </>
    );
}
'use client';

import { useCart } from '../CartProvider';
import './cartDrawer.css';

const FALLBACK_IMAGE = '/images/placeholder.png';

function handleImageError(event) {
    if (!event.currentTarget.src.endsWith(FALLBACK_IMAGE)) {
        event.currentTarget.src = FALLBACK_IMAGE;
    }
}

export default function CartDrawer({ locale, dict }) {
    const { cart, totalPrice, updateQty, removeFromCart, isOpen, setIsOpen, setIsCheckoutOpen } = useCart();

    if (!isOpen) return null;

    const handleCheckout = () => {
        setIsOpen(false);
        setIsCheckoutOpen(true);
    };

    return (
        <>
            <div className="cart-overlay" onClick={() => setIsOpen(false)} />
            <aside className="cart-drawer">
                <div className="cart-header">
                    <h3>{dict.cart.title}</h3>
                    <button onClick={() => setIsOpen(false)} className="close-btn">✕</button>
                </div>

                {cart.length === 0 ? (
                    <div className="cart-empty">
                        <p>{dict.cart.empty}</p>
                    </div>
                ) : (
                    <>
                        <div className="cart-items">
                            {cart.map((item) => {
                                // Проверка картинки и в корзине
                                const imageSrc = item.image || FALLBACK_IMAGE;
                                return (
                                    <div key={item.id} className="cart-item">
                                        <img src={imageSrc} alt={item.name[locale] || item.name.ru} onError={handleImageError} />
                                        <div className="cart-item-info">
                                            <span className="cart-item-name">{item.name[locale] || item.name.ru}</span>
                                            <span className="cart-item-price">{item.price.toLocaleString()} сум</span>
                                        </div>
                                        <div className="cart-item-qty">
                                            <button onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                                            <span>{item.qty}</span>
                                            <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                                        </div>
                                        <button onClick={() => removeFromCart(item.id)} className="cart-item-del">✕</button>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="cart-footer">
                            <div className="cart-total">
                                <span>{dict.cart.total}:</span>
                                <strong>{totalPrice.toLocaleString()} сум</strong>
                            </div>
                            <button onClick={handleCheckout} className="btn btn-primary" style={{ width: '100%' }}>
                                {dict.cart.checkout}
                            </button>
                        </div>
                    </>
                )}
            </aside>
        </>
    );
}
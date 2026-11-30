'use client';

import { useState } from 'react';
import { useCart } from './CartProvider';

export default function CartDrawer({ locale, dict }) {
    const { cart, totalPrice, updateQty, removeFromCart, isOpen, setIsOpen, clearCart } = useCart();
    const [form, setForm] = useState({ name: '', phone: '', address: '', comment: '' });
    const [captcha, setCaptcha] = useState({ a: Math.floor(Math.random() * 10) + 1, b: Math.floor(Math.random() * 10) + 1, answer: '' });
    const [status, setStatus] = useState('idle'); // idle | loading | success | error

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (Number(captcha.answer) !== captcha.a + captcha.b) {
            alert('Неверный ответ капчи');
            return;
        }
        setStatus('loading');
        try {
            const res = await fetch('/api/send-order', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    type: 'order',
                    form,
                    cart,
                    totalPrice,
                    locale,
                }),
            });
            if (res.ok) {
                setStatus('success');
                clearCart();
                setForm({ name: '', phone: '', address: '', comment: '' });
                setTimeout(() => {
                    setStatus('idle');
                    setIsOpen(false);
                }, 3000);
            } else {
                setStatus('error');
            }
        } catch (err) {
            setStatus('error');
        }
    };

    if (!isOpen) return null;

    return (
        <>
            <div className="cart-overlay" onClick={() => setIsOpen(false)} />
            <aside className="cart-drawer">
                <div className="cart-header">
                    <h3>{dict.cart.title}</h3>
                    <button onClick={() => setIsOpen(false)} className="close-btn">✕</button>
                </div>

                {status === 'success' ? (
                    <div className="cart-success">
                        <p>✅ {dict.cart.success}</p>
                    </div>
                ) : cart.length === 0 ? (
                    <div className="cart-empty">
                        <p>{dict.cart.empty}</p>
                    </div>
                ) : (
                    <>
                        <div className="cart-items">
                            {cart.map((item) => (
                                <div key={item.id} className="cart-item">
                                    <img src={item.image} alt={item.name[locale] || item.name.ru} />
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
                            ))}
                        </div>

                        <form className="cart-form" onSubmit={handleSubmit}>
                            <div className="cart-total">
                                <span>{dict.cart.total}:</span>
                                <strong>{totalPrice.toLocaleString()} сум</strong>
                            </div>
                            <input name="name" placeholder={dict.cart.name} value={form.name} onChange={handleChange} required />
                            <input name="phone" type="tel" placeholder={dict.cart.phone} value={form.phone} onChange={handleChange} required />
                            <input name="address" placeholder={dict.cart.address} value={form.address} onChange={handleChange} required />
                            <textarea name="comment" placeholder={dict.cart.comment} value={form.comment} onChange={handleChange} rows={2} />

                            <div className="captcha">
                                <span>{captcha.a} + {captcha.b} =</span>
                                <input
                                    type="number"
                                    value={captcha.answer}
                                    onChange={(e) => setCaptcha({ ...captcha, answer: e.target.value })}
                                    required
                                />
                            </div>

                            {status === 'error' && <p className="cart-error">{dict.cart.error}</p>}

                            <button type="submit" className="btn btn-primary" disabled={status === 'loading'} style={{ width: '100%' }}>
                                {status === 'loading' ? '...' : dict.cart.submit}
                            </button>
                        </form>
                    </>
                )}
            </aside>

            <style jsx>{`
        .cart-overlay {
          position: fixed; inset: 0; background: rgba(0,0,0,0.6); z-index: 2000;
        }
        .cart-drawer {
          position: fixed; top: 0; right: 0; height: 100vh; width: 420px; max-width: 100%;
          background: var(--bg-main); z-index: 2001; display: flex; flex-direction: column;
          box-shadow: -10px 0 40px rgba(0,0,0,0.2); animation: slideIn 0.3s ease;
        }
        @keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); } }
        .cart-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 20px; border-bottom: 1px solid var(--border);
        }
        .cart-header h3 { font-size: 20px; font-weight: 700; }
        .close-btn { font-size: 22px; color: var(--text-muted); }
        .cart-empty, .cart-success {
          flex: 1; display: flex; align-items: center; justify-content: center;
          padding: 40px; text-align: center; font-size: 18px; color: var(--text-muted);
        }
        .cart-items { flex: 1; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 16px; }
        .cart-item { display: flex; align-items: center; gap: 12px; }
        .cart-item img { width: 60px; height: 60px; border-radius: 8px; object-fit: cover; }
        .cart-item-info { flex: 1; display: flex; flex-direction: column; }
        .cart-item-name { font-weight: 600; font-size: 14px; }
        .cart-item-price { font-size: 13px; color: var(--text-muted); }
        .cart-item-qty { display: flex; align-items: center; gap: 8px; }
        .cart-item-qty button { width: 24px; height: 24px; border-radius: 50%; border: 1px solid var(--border); font-weight: 700; }
        .cart-item-del { color: var(--text-muted); font-size: 14px; }
        .cart-form { padding: 20px; border-top: 1px solid var(--border); display: flex; flex-direction: column; gap: 12px; }
        .cart-total { display: flex; justify-content: space-between; font-size: 18px; margin-bottom: 8px; }
        .captcha { display: flex; align-items: center; gap: 12px; }
        .captcha span { font-weight: 600; white-space: nowrap; }
        .captcha input { width: 80px; text-align: center; }
        .cart-error { color: var(--primary); font-size: 14px; }
      `}</style>
        </>
    );
}
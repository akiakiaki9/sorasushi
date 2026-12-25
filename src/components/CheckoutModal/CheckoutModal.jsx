'use client';

import { useState, useEffect } from 'react';
import { FaMapMarkerAlt, FaCheckCircle } from 'react-icons/fa';
import './checkout.css';
import { useCart } from '../CartProvider';

export default function CheckoutModal({ locale, dict }) {
    const { cart, totalPrice, clearCart, isCheckoutOpen, setIsCheckoutOpen } = useCart();

    const [form, setForm] = useState({ name: '', phone: '', address: '', comment: '', lat: null, lon: null });
    const [deliveryType, setDeliveryType] = useState('delivery'); // delivery | pickup
    const [captcha, setCaptcha] = useState({ a: 0, b: 0, answer: '' });
    const [status, setStatus] = useState('idle'); // idle | loading | success | error
    const [locating, setLocating] = useState(false);
    const [orderCode, setOrderCode] = useState('');

    // Блокировка скролла
    useEffect(() => {
        if (isCheckoutOpen) {
            document.body.style.overflow = 'hidden';
            const timer = window.setTimeout(() => {
                setCaptcha({
                    a: Math.floor(Math.random() * 10) + 1,
                    b: Math.floor(Math.random() * 10) + 1,
                    answer: ''
                });
            }, 0);
            return () => {
                window.clearTimeout(timer);
                document.body.style.overflow = '';
            };
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [isCheckoutOpen]);

    if (!isCheckoutOpen) return null;

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    // Геолокация
    const handleLocate = () => {
        if (!navigator.geolocation) {
            alert('Геолокация не поддерживается вашим браузером');
            return;
        }
        setLocating(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                setForm({
                    ...form,
                    lat: position.coords.latitude,
                    lon: position.coords.longitude,
                    address: form.address || 'Указано на карте (геолокация)'
                });
                setLocating(false);
            },
            (error) => {
                alert('Не удалось определить местоположение. Проверьте разрешения.');
                setLocating(false);
            },
            { enableHighAccuracy: true }
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (Number(captcha.answer) !== captcha.a + captcha.b) {
            alert('Неверный ответ капчи');
            return;
        }

        if (deliveryType === 'delivery' && !form.address) {
            alert('Укажите адрес доставки');
            return;
        }

        setStatus('loading');

        const code = Math.floor(100000 + Math.random() * 900000).toString();
        setOrderCode(code);

        const payloadForm = {
            ...form,
            deliveryType,
            address: deliveryType === 'pickup' ? 'Самовывоз' : form.address,
        };

        try {
            const res = await fetch('/api/send-order', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    type: 'order',
                    form: payloadForm,
                    cart,
                    totalPrice,
                    locale,
                    orderCode: code
                }),
            });

            if (res.ok) {
                setStatus('success');
                clearCart();
            } else {
                setStatus('error');
            }
        } catch (err) {
            setStatus('error');
        }
    };

    const handleClose = () => {
        setIsCheckoutOpen(false);
        if (status === 'success') {
            setStatus('idle');
            setForm({ name: '', phone: '', address: '', comment: '', lat: null, lon: null });
            setDeliveryType('delivery');
        }
    };

    return (
        <div className="checkout-overlay" onClick={handleClose}>
            <div className="checkout-modal" onClick={e => e.stopPropagation()}>
                <button className="checkout-close" onClick={handleClose}>✕</button>

                {status === 'success' ? (
                    <div className="checkout-success">
                        <FaCheckCircle className="success-icon" />
                        <h2>Заказ оформлен!</h2>
                        <p>Ваш номер заказа: <strong>#{orderCode}</strong></p>
                        <p className="success-sub">{dict.cart.success}</p>
                        <button onClick={handleClose} className="btn btn-primary" style={{ marginTop: '20px' }}>
                            Отлично
                        </button>
                    </div>
                ) : (
                    <>
                        <h2>Оформление заказа</h2>
                        <p className="checkout-subtitle">Итого к оплате: <strong>{totalPrice.toLocaleString()} сум</strong></p>

                        <div className="delivery-type-switch">
                            <button
                                type="button"
                                className={`delivery-type-btn ${deliveryType === 'delivery' ? 'active' : ''}`}
                                onClick={() => setDeliveryType('delivery')}
                            >
                                🚚 Доставка
                            </button>
                            <button
                                type="button"
                                className={`delivery-type-btn ${deliveryType === 'pickup' ? 'active' : ''}`}
                                onClick={() => setDeliveryType('pickup')}
                            >
                                🏠 Самовывоз
                            </button>
                        </div>

                        {deliveryType === 'delivery' && (
                            <p className="delivery-free-note">Доставка бесплатная</p>
                        )}

                        <form className="checkout-form" onSubmit={handleSubmit}>
                            <input name="name" placeholder={dict.cart.name} value={form.name} onChange={handleChange} required />
                            <input name="phone" type="tel" placeholder={dict.cart.phone} value={form.phone} onChange={handleChange} required />

                            {deliveryType === 'delivery' && (
                                <div className="address-group">
                                    <input name="address" placeholder={dict.cart.address} value={form.address} onChange={handleChange} required />
                                    <button
                                        type="button"
                                        onClick={handleLocate}
                                        className={`geo-btn ${form.lat ? 'active' : ''}`}
                                        title="Определить мое местоположение"
                                    >
                                        <FaMapMarkerAlt /> {locating ? '...' : (form.lat ? 'Есть' : 'Гео')}
                                    </button>
                                </div>
                            )}

                            {deliveryType === 'pickup' && (
                                <p className="pickup-info">
                                    Заберите заказ по адресу: ул. Пиридастгир, 308
                                </p>
                            )}

                            <textarea name="comment" placeholder={dict.cart.comment} value={form.comment} onChange={handleChange} rows={3} />

                            <div className="checkout-captcha">
                                <span>{captcha.a} + {captcha.b} =</span>
                                <input
                                    type="number"
                                    value={captcha.answer}
                                    onChange={(e) => setCaptcha({ ...captcha, answer: e.target.value })}
                                    required
                                    placeholder="?"
                                />
                            </div>

                            {status === 'error' && <p className="checkout-error">{dict.cart.error}</p>}

                            <button type="submit" className="btn btn-primary" disabled={status === 'loading'} style={{ width: '100%', marginTop: '10px' }}>
                                {status === 'loading' ? 'Отправка...' : 'Подтвердить заказ'}
                            </button>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
}
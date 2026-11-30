'use client';

import { useState, useEffect } from 'react';
import { FaUser, FaPhoneAlt, FaRegCommentDots, FaCheckCircle } from 'react-icons/fa';
import './complaints.css';

export default function ComplaintForm({ locale, dict }) {
    const [form, setForm] = useState({ name: '', phone: '', message: '' });
    const [captcha, setCaptcha] = useState({ a: 1, b: 1, answer: '' });
    const [status, setStatus] = useState('idle');

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    useEffect(() => {
        const timer = window.setTimeout(() => {
            setCaptcha({
                a: Math.floor(Math.random() * 10) + 1,
                b: Math.floor(Math.random() * 10) + 1,
                answer: ''
            });
        }, 0);
        return () => window.clearTimeout(timer);
    }, []);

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
                body: JSON.stringify({ type: 'complaint', form, locale }),
            });
            if (res.ok) {
                setStatus('success');
                setForm({ name: '', phone: '', message: '' });
                setCaptcha({ a: Math.floor(Math.random() * 10) + 1, b: Math.floor(Math.random() * 10) + 1, answer: '' });
            } else {
                setStatus('error');
            }
        } catch (err) {
            setStatus('error');
        }
    };

    if (status === 'success') {
        return (
            <div className="complaints-success">
                <div className="success-icon-wrapper">
                    <FaCheckCircle />
                </div>
                <h2>Отправлено!</h2>
                <p>{dict.complaints.success}</p>
                <button onClick={() => setStatus('idle')} className="btn btn-primary" style={{ marginTop: '24px' }}>
                    Отправить ещё
                </button>
            </div>
        );
    }

    return (
        <form className="complaints-form" onSubmit={handleSubmit}>
            <div className="form-group">
                <label><FaUser /> {dict.complaints.name}</label>
                <input
                    name="name"
                    placeholder="Иван Иванов"
                    value={form.name}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label><FaPhoneAlt /> {dict.complaints.phone}</label>
                <input
                    name="phone"
                    type="tel"
                    placeholder="+998 90 123 45 67"
                    value={form.phone}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label><FaRegCommentDots /> {dict.complaints.message}</label>
                <textarea
                    name="message"
                    placeholder="Опишите вашу ситуацию..."
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    required
                />
            </div>

            <div className="captcha-wrapper">
                <span className="captcha-label">Проверка на робота</span>
                <div className="captcha-box">
                    <span className="captcha-question">{captcha.a} + {captcha.b} =</span>
                    <input
                        type="number"
                        value={captcha.answer}
                        onChange={(e) => setCaptcha({ ...captcha, answer: e.target.value })}
                        required
                        placeholder="?"
                    />
                </div>
            </div>

            {status === 'error' && <p className="complaints-error">{dict.cart.error}</p>}

            <button type="submit" className="btn btn-primary submit-btn" disabled={status === 'loading'}>
                {status === 'loading' ? 'Отправка...' : dict.complaints.submit}
            </button>
        </form>
    );
}
'use client';

import { useState } from 'react';

export default function ComplaintForm({ locale, dict }) {
    const [form, setForm] = useState({ name: '', phone: '', message: '' });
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
                <p>✅ {dict.complaints.success}</p>
                <button onClick={() => setStatus('idle')} className="btn btn-outline" style={{ marginTop: '20px' }}>
                    Отправить ещё
                </button>
            </div>
        );
    }

    return (
        <form className="complaints-form" onSubmit={handleSubmit}>
            <input name="name" placeholder={dict.complaints.name} value={form.name} onChange={handleChange} required />
            <input name="phone" type="tel" placeholder={dict.complaints.phone} value={form.phone} onChange={handleChange} required />
            <textarea name="message" placeholder={dict.complaints.message} value={form.message} onChange={handleChange} rows={5} required />

            <div className="captcha">
                <span>{captcha.a} + {captcha.b} =</span>
                <input
                    type="number"
                    value={captcha.answer}
                    onChange={(e) => setCaptcha({ ...captcha, answer: e.target.value })}
                    required
                    placeholder="?"
                />
            </div>

            {status === 'error' && <p className="complaints-error">{dict.cart.error}</p>}

            <button type="submit" className="btn btn-primary" disabled={status === 'loading'}>
                {status === 'loading' ? '...' : dict.complaints.submit}
            </button>
        </form>
    );
}
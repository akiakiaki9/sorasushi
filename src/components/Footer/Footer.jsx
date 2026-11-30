'use client';

import { useState, useEffect } from 'react';
import {
    FaMapMarkerAlt,
    FaClock,
    FaPhoneAlt,
    FaInstagram,
    FaTelegramPlane,
    FaCode,
} from 'react-icons/fa';
import './footer.css';
import { FaYandex } from "react-icons/fa6";

const phones = [
    { display: '+998 70 165 99 66', tel: '+998701659966' },
    { display: '+998 70 165 99 11', tel: '+998701659911' },
];

export default function Footer({ locale, dict }) {
    // Инициализируем null, чтобы избежать ошибки гидратации (SSG)
    const [currentYear, setCurrentYear] = useState(null);

    useEffect(() => {
        setCurrentYear(new Date().getFullYear());
    }, []);

    return (
        <footer className="footer">
            <div className="container footer-grid">
                {/* О заведении */}
                <div className="footer-col">
                    <div className="footer-logo">
                        <img src="/images/logo.png" alt="Sora Sushi" />
                        <span>SORA SUSHI</span>
                    </div>
                    <p className="footer-desc">{dict.hero.subtitle}</p>

                    <div className="footer-socials">
                        <a
                            href="https://www.instagram.com/sorasushi_bukhara"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                            className="social-btn instagram"
                        >
                            <FaInstagram />
                        </a>
                        <a
                            href="https://yandex.uz/maps/-/CXsZQVkX"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Yandex Maps"
                            className="social-btn yandex"
                        >
                            <FaYandex />
                        </a>
                        <a
                            href="https://t.me/sorasushi_bukhara"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Telegram"
                            className="social-btn telegram"
                        >
                            <FaTelegramPlane />
                        </a>
                    </div>
                </div>

                {/* Контакты */}
                <div className="footer-col">
                    <h4 className="footer-title">{dict.contacts.title}</h4>
                    <ul className="footer-list">
                        <li>
                            <FaMapMarkerAlt className="footer-icon" />
                            <span>{dict.contacts.address}</span>
                        </li>
                        <li>
                            <FaClock className="footer-icon" />
                            <span>{dict.contacts.hours}</span>
                        </li>
                    </ul>

                    {/* Отдельные кнопки звонка для каждого номера */}
                    <div className="footer-phones">
                        {phones.map((p) => (
                            <a key={p.tel} href={`tel:${p.tel}`} className="phone-btn">
                                <span className="phone-btn-icon">
                                    <FaPhoneAlt />
                                </span>
                                <span className="phone-btn-info">
                                    <span className="phone-btn-label">Позвонить</span>
                                    <span className="phone-btn-number">{p.display}</span>
                                </span>
                            </a>
                        ))}
                    </div>
                </div>

                {/* Навигация */}
                <div className="footer-col">
                    <h4 className="footer-title">Навигация</h4>
                    <ul className="footer-nav">
                        <li><a href={`/${locale}/menu`}>{dict.nav.menu}</a></li>
                        <li><a href={`/${locale}/delivery`}>{dict.nav.delivery}</a></li>
                        <li><a href={`/${locale}/complaints`}>{dict.nav.complaints}</a></li>
                        <li><a href={`/${locale}/contacts`}>{dict.nav.contacts}</a></li>
                    </ul>
                </div>
            </div>

            <div className="container footer-bottom">
                {/* Фолбэк на текущий год, если серверный рендер */}
                <p>© {currentYear || new Date().getFullYear()} Sora Sushi. Все права защищены.</p>
                <p className="footer-dev">
                    <FaCode className="dev-icon" />
                    Разработано в{' '}
                    <a href="https://www.akbarsoft.uz" target="_blank" rel="noopener noreferrer">
                        Akbar Soft
                    </a>
                </p>
            </div>
        </footer>
    );
}
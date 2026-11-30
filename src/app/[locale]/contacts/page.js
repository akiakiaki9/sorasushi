import { getDictionary } from '@/lib/dictionaries';
import { FaMapMarkerAlt, FaClock, FaPhoneAlt, FaInstagram, FaTelegramPlane } from 'react-icons/fa';
import './contacts.css';
import { FaYandex } from "react-icons/fa6";

export default async function ContactsPage({ params }) {
    const { locale } = await params;
    const dict = getDictionary(locale);

    return (
        <div className="contacts-page container">
            <div className="contacts-header">
                <h1>{dict.contacts.title}</h1>
                <p>Свяжитесь с нами любым удобным способом или постройте маршрут</p>
            </div>

            <div className="contacts-grid">
                <div className="contact-info">
                    {/* Адрес */}
                    <div className="contact-card">
                        <div className="contact-icon-wrapper">
                            <FaMapMarkerAlt />
                        </div>
                        <div className="contact-text">
                            <strong>Адрес</strong>
                            <p>{dict.contacts.address}</p>
                            <a href="https://yandex.uz/maps/-/CXsZQVkX" target="_blank" rel="noopener noreferrer" className="contact-link">
                                Открыть на карте →
                            </a>
                        </div>
                    </div>

                    {/* Часы */}
                    <div className="contact-card">
                        <div className="contact-icon-wrapper">
                            <FaClock />
                        </div>
                        <div className="contact-text">
                            <strong>Режим работы</strong>
                            <p>{dict.contacts.hours}</p>
                        </div>
                    </div>

                    {/* Телефоны */}
                    <div className="contact-card">
                        <div className="contact-icon-wrapper">
                            <FaPhoneAlt />
                        </div>
                        <div className="contact-text">
                            <strong>Телефоны для связи</strong>
                            <div className="contact-phones">
                                <a href="tel:+998701659966" className="phone-pill">
                                    <FaPhoneAlt size={12} /> +998 70 165 99 66
                                </a>
                                <a href="tel:+998701659911" className="phone-pill">
                                    <FaPhoneAlt size={12} /> +998 70 165 99 11
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Соцсети */}
                    <div className="contact-card">
                        <div className="contact-icon-wrapper">
                            <FaInstagram />
                        </div>
                        <div className="contact-text">
                            <strong>Мы в соцсетях</strong>
                            <div className="contact-socials">
                                <a href="https://www.instagram.com/sorasushi_bukhara" target="_blank" rel="noopener noreferrer" className="social-pill insta">
                                    <FaInstagram /> Instagram
                                </a>
                                <a href="https://t.me/sorasushi_bukhara" target="_blank" rel="noopener noreferrer" className="social-pill telegram">
                                    <FaTelegramPlane /> Telegram
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Карта */}
                <div className="contact-map">
                    <iframe
                        src="https://yandex.uz/map-widget/v1/?ll=64.429251%2C39.747359&z=16&pt=64.429251,39.747359,pm2rdm"
                        width="100%"
                        height="100%"
                        frameBorder="0"
                        title="Sora Sushi Map"
                    ></iframe>
                    <a
                        href="https://yandex.uz/maps/-/CXsZQVkX"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="map-overlay-btn"
                    >
                        <FaYandex /> Построить маршрут
                    </a>
                </div>
            </div>
        </div>
    );
}
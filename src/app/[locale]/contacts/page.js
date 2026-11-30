import { getDictionary } from '@/lib/dictionaries';
import './contacts.css';

export default async function ContactsPage({ params }) {
    const { locale } = await params;
    const dict = getDictionary(locale);

    return (
        <div className="contacts-page container">
            <h1>{dict.contacts.title}</h1>
            <div className="contacts-grid">
                <div className="contact-info">
                    <div className="contact-item">
                        <span className="contact-icon">📍</span>
                        <div>
                            <strong>Адрес</strong>
                            <p>{dict.contacts.address}</p>
                        </div>
                    </div>
                    <div className="contact-item">
                        <span className="contact-icon">🕒</span>
                        <div>
                            <strong>Часы работы</strong>
                            <p>{dict.contacts.hours}</p>
                        </div>
                    </div>
                    <div className="contact-item">
                        <span className="contact-icon">📞</span>
                        <div>
                            <strong>Телефоны</strong>
                            <p>
                                <a href="tel:+998701659966">+998 70 165 99 66</a><br />
                                <a href="tel:+998701659911">+998 70 165 99 11</a>
                            </p>
                        </div>
                    </div>
                    <div className="contact-item">
                        <span className="contact-icon">📸</span>
                        <div>
                            <strong>Instagram</strong>
                            <p>
                                <a href="https://www.instagram.com/sorasushi_bukhara" target="_blank" rel="noopener noreferrer">
                                    @sorasushi_bukhara
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
                <div className="contact-map">
                    <iframe
                        src="https://yandex.uz/map-widget/v1/?ll=64.429251%2C39.747359&z=16&pt=64.429251,39.747359,pm2rdm"
                        width="100%"
                        height="100%"
                        frameBorder="0"
                        title="Sora Sushi Map"
                    ></iframe>
                </div>
            </div>
        </div>
    );
}
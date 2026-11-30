import Link from 'next/link';

export default function Footer({ locale, dict }) {
    return (
        <footer className="footer">
            <div className="container footer-grid">
                <div>
                    <div className="footer-logo">
                        <img src="/logo.png" alt="Sora Sushi" />
                        <span>SORA SUSHI</span>
                    </div>
                    <p className="footer-desc">
                        {dict.hero.subtitle}
                    </p>
                </div>

                <div>
                    <h4 className="footer-title">{dict.contacts.title}</h4>
                    <ul className="footer-list">
                        <li>📍 {dict.contacts.address}</li>
                        <li>🕒 {dict.contacts.hours}</li>
                        <li>📞 <a href="tel:+998701659966">{dict.contacts.phones}</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="footer-title">Social</h4>
                    <ul className="footer-list">
                        <li>
                            <a href="https://www.instagram.com/sorasushi_bukhara" target="_blank" rel="noopener noreferrer">
                                📸 Instagram
                            </a>
                        </li>
                        <li>
                            <a href="https://yandex.uz/maps/-/CXsZQVkX" target="_blank" rel="noopener noreferrer">
                                🗺 Яндекс.Карты
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="container footer-bottom">
                <p>© {new Date().getFullYear()} Sora Sushi. Все права защищены.</p>
            </div>

            <style jsx>{`
        .footer {
          background: var(--bg-card);
          border-top: 1px solid var(--border);
          padding: 60px 0 20px;
          margin-top: 80px;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 40px;
          margin-bottom: 40px;
        }
        .footer-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }
        .footer-logo img {
          width: 40px;
          height: 40px;
          border-radius: 50%;
        }
        .footer-logo span {
          font-weight: 800;
          font-size: 18px;
          letter-spacing: 1px;
        }
        .footer-desc {
          color: var(--text-muted);
          font-size: 14px;
          max-width: 320px;
        }
        .footer-title {
          font-size: 16px;
          font-weight: 700;
          margin-bottom: 16px;
        }
        .footer-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 12px;
          font-size: 14px;
          color: var(--text-muted);
        }
        .footer-list a:hover {
          color: var(--primary);
        }
        .footer-bottom {
          border-top: 1px solid var(--border);
          padding-top: 20px;
          text-align: center;
          font-size: 13px;
          color: var(--text-muted);
        }
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr; gap: 32px; }
        }
      `}</style>
        </footer>
    );
}
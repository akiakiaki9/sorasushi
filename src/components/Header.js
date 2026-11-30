'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from './ThemeProvider';
import { useCart } from './CartProvider';

const locales = [
    { code: 'ru', label: 'RU' },
    { code: 'uz', label: 'UZ' },
    { code: 'en', label: 'EN' },
];

export default function Header({ locale, dict }) {
    const { theme, toggleTheme } = useTheme();
    const { totalItems, setIsOpen } = useCart();
    const [mobileOpen, setMobileOpen] = useState(false);
    const pathname = usePathname();
    const router = useRouter();

    const switchLocale = (code) => {
        const segments = pathname.split('/');
        segments[1] = code;
        router.push(segments.join('/'));
        setMobileOpen(false);
    };

    const navLinks = [
        { href: `/${locale}`, label: dict.nav.home },
        { href: `/${locale}/menu`, label: dict.nav.menu },
        { href: `/${locale}/delivery`, label: dict.nav.delivery },
        { href: `/${locale}/complaints`, label: dict.nav.complaints },
        { href: `/${locale}/contacts`, label: dict.nav.contacts },
    ];

    return (
        <header className="header">
            <div className="container header-inner">
                {/* Логотип */}
                <Link href={`/${locale}`} className="logo" onClick={() => setMobileOpen(false)}>
                    <img src="/logo.png" alt="Sora Sushi" className="logo-img" />
                    <span className="logo-text">SORA SUSHI</span>
                </Link>

                {/* Навигация Desktop */}
                <nav className="nav-desktop">
                    {navLinks.map((link) => (
                        <Link key={link.href} href={link.href} className="nav-link">
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Действия */}
                <div className="header-actions">
                    {/* Языки */}
                    <div className="lang-switch">
                        {locales.map((l) => (
                            <button
                                key={l.code}
                                onClick={() => switchLocale(l.code)}
                                className={`lang-btn ${locale === l.code ? 'active' : ''}`}
                            >
                                {l.label}
                            </button>
                        ))}
                    </div>

                    {/* Тема */}
                    <button onClick={toggleTheme} className="icon-btn" aria-label="Toggle theme">
                        {theme === 'light' ? '🌙' : '☀️'}
                    </button>

                    {/* Корзина */}
                    <button onClick={() => setIsOpen(true)} className="cart-btn" aria-label="Cart">
                        🛒
                        {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
                    </button>

                    {/* Бургер */}
                    <button
                        className="burger"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Menu"
                    >
                        <span className={mobileOpen ? 'open' : ''}></span>
                    </button>
                </div>
            </div>

            {/* Мобильное меню */}
            {mobileOpen && (
                <div className="mobile-menu">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="mobile-link"
                            onClick={() => setMobileOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <div className="mobile-lang">
                        {locales.map((l) => (
                            <button
                                key={l.code}
                                onClick={() => switchLocale(l.code)}
                                className={`lang-btn ${locale === l.code ? 'active' : ''}`}
                            >
                                {l.label}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            <style jsx>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: var(--header-height);
          background: var(--bg-main);
          border-bottom: 1px solid var(--border);
          z-index: 1000;
        }
        .header-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 100%;
        }
        .logo {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .logo-img {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          object-fit: cover;
        }
        .logo-text {
          font-weight: 800;
          font-size: 20px;
          letter-spacing: 1px;
          color: var(--text-main);
        }
        .nav-desktop {
          display: flex;
          gap: 28px;
        }
        .nav-link {
          font-weight: 500;
          font-size: 15px;
          color: var(--text-main);
          transition: color 0.2s;
        }
        .nav-link:hover {
          color: var(--primary);
        }
        .header-actions {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .lang-switch {
          display: flex;
          gap: 4px;
        }
        .lang-btn {
          padding: 4px 8px;
          font-size: 13px;
          font-weight: 600;
          color: var(--text-muted);
          border-radius: 6px;
        }
        .lang-btn.active {
          background: var(--primary);
          color: #fff;
        }
        .icon-btn, .cart-btn {
          font-size: 20px;
          position: relative;
          display: flex;
          align-items: center;
        }
        .cart-badge {
          position: absolute;
          top: -6px;
          right: -8px;
          background: var(--primary);
          color: #fff;
          font-size: 11px;
          font-weight: 700;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .burger {
          display: none;
          flex-direction: column;
          gap: 5px;
          width: 24px;
        }
        .burger span, .burger span::before, .burger span::after {
          display: block;
          width: 24px;
          height: 2px;
          background: var(--text-main);
          transition: 0.3s;
          position: relative;
        }
        .burger span::before, .burger span::after {
          content: '';
          position: absolute;
        }
        .burger span::before { top: -7px; }
        .burger span::after { top: 7px; }
        .burger span.open { background: transparent; }
        .burger span.open::before { transform: rotate(45deg); top: 0; }
        .burger span.open::after { transform: rotate(-45deg); top: 0; }
        
        .mobile-menu {
          display: none;
          flex-direction: column;
          padding: 20px;
          background: var(--bg-main);
          border-bottom: 1px solid var(--border);
          position: absolute;
          top: var(--header-height);
          left: 0;
          width: 100%;
          z-index: 999;
        }
        .mobile-link {
          padding: 14px 0;
          font-size: 18px;
          font-weight: 600;
          border-bottom: 1px solid var(--border);
        }
        .mobile-lang {
          display: flex;
          gap: 8px;
          margin-top: 16px;
        }
        
        @media (max-width: 992px) {
          .nav-desktop { display: none; }
          .burger { display: flex; }
          .mobile-menu { display: flex; }
          .lang-switch { display: none; }
          .logo-text { font-size: 16px; }
        }
      `}</style>
        </header>
    );
}
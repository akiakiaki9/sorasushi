'use client';

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  FaMoon,
  FaSun,
  FaShoppingBag,
  FaPhoneAlt,
  FaInstagram,
  FaChevronDown,
} from 'react-icons/fa';
import { CircleFlag } from 'react-circle-flags';
import './header.css';
import { useCart } from '../CartProvider';
import { useTheme } from '../ThemeProvider';

const locales = [
  { code: 'ru', label: 'RU', name: 'Русский', country: 'ru' },
  { code: 'uz', label: 'UZ', name: "O'zbekcha", country: 'uz' },
  { code: 'en', label: 'EN', name: 'English', country: 'gb' },
];

export default function Header({ locale, dict }) {
  const { theme, toggleTheme } = useTheme();
  const { totalItems, setIsOpen } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef(null);
  const pathname = usePathname();
  const router = useRouter();

  const currentLang = locales.find((l) => l.code === locale) || locales[0];

  // Закрываем меню при смене маршрута
  useEffect(() => {
    setMobileOpen(false);
    setLangOpen(false);
  }, [pathname]);

  // Блокируем скролл при открытом мобильном меню
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  // Тень при скролле
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Закрытие dropdown по клику вне
  useEffect(() => {
    const onClick = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  // Закрытие по Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setLangOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const switchLocale = (code) => {
    const segments = pathname.split('/');
    segments[1] = code;
    router.push(segments.join('/'));
    setLangOpen(false);
  };

  const navLinks = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/menu`, label: dict.nav.menu },
    { href: `/${locale}/delivery`, label: dict.nav.delivery },
    { href: `/${locale}/complaints`, label: dict.nav.complaints },
    { href: `/${locale}/contacts`, label: dict.nav.contacts },
  ];

  return (
    <>
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-inner">
          {/* Логотип */}
          <Link href={`/${locale}`} className="logo" onClick={() => setMobileOpen(false)}>
            <img src="/images/logo.png" alt="Sora Sushi" className="logo-img" />
            <span className="logo-text">
              SORA <span className="logo-accent">SUSHI</span>
            </span>
          </Link>

          {/* Навигация desktop */}
          <nav className="nav-desktop">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link ${pathname === link.href ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Действия */}
          <div className="header-actions">
            {/* Язык — dropdown */}
            <div className="lang-dropdown" ref={langRef}>
              <button
                className={`lang-trigger ${langOpen ? 'open' : ''}`}
                onClick={() => setLangOpen(!langOpen)}
                aria-label="Language"
                aria-expanded={langOpen}
              >
                <span className="lang-flag">
                  <CircleFlag countryCode={currentLang.country} height="20" />
                </span>
                <span className="lang-trigger-code">{currentLang.label}</span>
                <FaChevronDown className="lang-trigger-chevron" />
              </button>

              <div className={`lang-menu ${langOpen ? 'show' : ''}`}>
                {locales.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => switchLocale(l.code)}
                    className={`lang-item ${locale === l.code ? 'active' : ''}`}
                  >
                    <span className="lang-flag">
                      <CircleFlag countryCode={l.country} height="20" />
                    </span>
                    <span className="lang-item-name">{l.name}</span>
                    <span className="lang-item-code">{l.label}</span>
                    {locale === l.code && <span className="lang-item-check">✓</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Тема */}
            <button
              onClick={toggleTheme}
              className="icon-btn"
              aria-label="Toggle theme"
              title="Сменить тему"
            >
              {theme === 'light' ? <FaMoon /> : <FaSun />}
            </button>

            {/* Корзина */}
            <button
              onClick={() => setIsOpen(true)}
              className="cart-btn"
              aria-label="Cart"
              title="Корзина"
            >
              <FaShoppingBag />
              {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
            </button>

            {/* Бургер */}
            <button
              className={`burger ${mobileOpen ? 'open' : ''}`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
              aria-expanded={mobileOpen}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* ============ МОБИЛЬНОЕ МЕНЮ НА ВЕСЬ ЭКРАН ============ */}
      <div className={`mobile-overlay ${mobileOpen ? 'show' : ''}`}>
        <div className="mobile-menu-inner">
          <nav className="mobile-nav">
            {navLinks.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                className={`mobile-link ${pathname === link.href ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                <span className="mobile-link-index">0{i + 1}</span>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mobile-contacts">
            <a href="tel:+998701659966" className="mobile-phone">
              <FaPhoneAlt /> +998 70 165 99 66
            </a>
            <a
              href="https://www.instagram.com/sorasushi_bukhara"
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-phone"
            >
              <FaInstagram /> @sorasushi_bukhara
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
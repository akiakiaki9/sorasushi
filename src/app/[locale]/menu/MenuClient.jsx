'use client';

import './menu.css';

export default function MenuClient({ dict }) {
    return (
        <div className="menu-page container">
            <div className="menu-header">
                <h1>{dict.nav.menu}</h1>
                <p>Меню временно недоступно.</p>
            </div>
        </div>
    );
}
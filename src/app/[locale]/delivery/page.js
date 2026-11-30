import { getDictionary } from '@/lib/dictionaries';
import './delivery.css';

export default async function DeliveryPage({ params }) {
    const { locale } = await params;
    const dict = getDictionary(locale);

    return (
        <div className="delivery-page container">
            <h1>Доставка и оплата</h1>
            <div className="delivery-grid">
                <div className="delivery-card">
                    <span className="del-icon">🚀</span>
                    <h3>Быстрая доставка</h3>
                    <p>Доставляем по всей Бухаре в течение 60 минут. Бесплатная доставка при заказе от 150 000 сум.</p>
                </div>
                <div className="delivery-card">
                    <span className="del-icon">💳</span>
                    <h3>Удобная оплата</h3>
                    <p>Оплата наличными курьеру, картой или через Payme / Click.</p>
                </div>
                <div className="delivery-card">
                    <span className="del-icon">🕒</span>
                    <h3>Режим работы</h3>
                    <p>Принимаем заказы ежедневно с 10:00 до 23:00.</p>
                </div>
            </div>

            <div className="delivery-info">
                <h2>Условия доставки</h2>
                <ul>
                    <li>Минимальная сумма заказа — 50 000 сум.</li>
                    <li>Стоимость доставки по городу — 15 000 сум.</li>
                    <li>При заказе от 150 000 сум доставка бесплатная.</li>
                    <li>Доставка осуществляется в радиусе города Бухара.</li>
                </ul>
            </div>
        </div>
    );
}
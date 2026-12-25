import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        const data = await request.json();
        const { type, form, cart, totalPrice, locale, orderCode } = data;

        const botToken = process.env.TELEGRAM_BOT_TOKEN;
        const chatId = process.env.TELEGRAM_CHAT_ID;

        if (!botToken || !chatId) {
            console.error('Telegram token or chat ID is missing');
            return NextResponse.json({ error: 'Config error' }, { status: 500 });
        }

        let text = '';
        let replyMarkup = null;

        if (type === 'order') {
            const isPickup = form.deliveryType === 'pickup';

            text = `🍣 *НОВЫЙ ЗАКАЗ #${orderCode}* (${locale.toUpperCase()})\n\n`;
            text += `👤 *Имя:* ${form.name}\n`;
            text += `📞 *Телефон:* ${form.phone}\n`;
            text += `🚚 *Способ получения:* ${isPickup ? 'Самовывоз' : 'Доставка (бесплатная)'}\n`;

            if (isPickup) {
                text += `📍 *Адрес самовывоза:* ул. Пиридастгир, 308\n`;
            } else if (form.lat && form.lon) {
                text += `📍 *Адрес:* ${form.address}\n`;
                text += `🗺 *Точка на карте:* [Открыть карту](https://yandex.uz/maps/?pt=${form.lon},${form.lat}&z=18&l=map)\n`;

                replyMarkup = {
                    inline_keyboard: [[
                        {
                            text: "📍 Построить маршрут в Яндекс.Картах",
                            url: `https://yandex.uz/maps/?rtext=~${form.lat},${form.lon}&rtt=auto`
                        }
                    ]]
                };
            } else {
                text += `📍 *Адрес:* ${form.address}\n`;
            }

            if (form.comment) text += `💬 *Комментарий:* ${form.comment}\n`;
            text += `\n🛒 *Состав заказа:*\n`;

            cart.forEach((item) => {
                const itemName = item.name[locale] || item.name.ru;
                text += `• ${itemName} x${item.qty} — ${(item.price * item.qty).toLocaleString()} сум\n`;
            });

            text += `\n💰 *Итого:* ${totalPrice.toLocaleString()} сум`;
            if (!isPickup) {
                text += `\n🚚 *Доставка:* бесплатная`;
            }
        }
        else if (type === 'complaint') {
            text = `📝 *КНИГА ЖАЛОБ* (${locale.toUpperCase()})\n\n`;
            text += `👤 *Имя:* ${form.name}\n`;
            text += `📞 *Телефон:* ${form.phone}\n`;
            text += `💬 *Сообщение:*\n${form.message}`;
        } else {
            return NextResponse.json({ error: 'Invalid type' }, { status: 400 });
        }

        const url = `https://api.telegram.org/bot${botToken}/sendMessage`;

        const payload = {
            chat_id: chatId,
            text: text,
            parse_mode: 'Markdown',
            disable_web_page_preview: true,
        };

        if (replyMarkup) {
            payload.reply_markup = replyMarkup;
        }

        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        });

        if (!response.ok) {
            const err = await response.text();
            console.error('Telegram API error:', err);
            return NextResponse.json({ error: 'Telegram error' }, { status: 500 });
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('API route error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
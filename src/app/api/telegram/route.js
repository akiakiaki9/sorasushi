import { NextResponse } from 'next/server';
import { menuData } from '@/data/menu';

// Простая эмуляция хранения состояния (для продакшена лучше Redis или БД)
const userStates = {};

// Форматируем цену
const formatPrice = (price) => price.toLocaleString('ru-RU') + ' сум';

// Статичная клавиатура (всегда снизу)
const mainKeyboard = {
    keyboard: [
        [{ text: '🍣 Меню' }],
        [{ text: '🛒 Корзина' }, { text: '📞 Связаться' }],
    ],
    resize_keyboard: true,
    persistent: true,
};

// Отправка сообщения
async function sendMessage(botToken, chatId, text, replyMarkup = mainKeyboard) {
    await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            chat_id: chatId,
            text,
            parse_mode: 'HTML',
            reply_markup: replyMarkup,
        }),
    });
}

// Генерация клавиатуры с категориями
function getCategoriesKeyboard() {
    const categories = [...new Set(menuData.map((item) => item.category))];

    // Словарь названий категорий
    const catNames = {
        rolls: '🍣 Роллы',
        sets: '🍱 Сеты',
        drinks: '🥤 Напитки',
        soups: '🍜 Супы',
    };

    const inlineKeyboard = categories.map((cat) => [
        { text: catNames[cat] || cat, callback_data: `cat_${cat}` }
    ]);

    // Добавляем кнопку "Назад"
    inlineKeyboard.push([{ text: '⬅️ Назад', callback_data: 'main_menu' }]);

    return { inline_keyboard: inlineKeyboard };
}

export async function POST(request) {
    try {
        const botToken = process.env.TELEGRAM_BOT_TOKEN;
        const secret = process.env.TELEGRAM_WEBHOOK_SECRET;

        // Проверка секретного токена (чтобы кто-то другой не мог слать запросы)
        if (request.headers.get('x-telegram-bot-api-secret-token') !== secret) {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }

        const body = await request.json();
        const message = body.message;
        const callbackQuery = body.callback_query;

        // Обработка обычных сообщений
        if (message && message.text) {
            const chatId = message.chat.id;
            const text = message.text.trim();
            const firstName = message.from.first_name || 'друг';

            // Команда /start или кнопка "Старт"
            if (text === '/start' || text === 'start') {
                const welcomeText = `Привет, ${firstName}! 👋\n\nДобро пожаловать в <b>Sora Sushi</b> 🍣\n\nЗдесь вы можете:\n— Посмотреть наше меню 📖\n— Сделать заказ через сайт 🛒\n— Связаться с нами для уточнений 📞\n\nИспользуйте кнопки ниже для навигации.`;

                await sendMessage(botToken, chatId, welcomeText, mainKeyboard);
                return NextResponse.json({ ok: true });
            }

            // Кнопка "Меню"
            if (text === '🍣 Меню') {
                await sendMessage(
                    botToken,
                    chatId,
                    'Выберите категорию блюд 👇',
                    getCategoriesKeyboard()
                );
                return NextResponse.json({ ok: true });
            }

            // Кнопка "Корзина"
            if (text === '🛒 Корзина') {
                await sendMessage(
                    botToken,
                    chatId,
                    '🛒 Ваша корзина пуста.\n\nЧтобы сделать заказ, перейдите на наш сайт и добавьте блюда в корзину. Ссылка: <a href="https://sorasushi.uz">sorasushi.uz</a>',
                    mainKeyboard
                );
                return NextResponse.json({ ok: true });
            }

            // Кнопка "Связаться"
            if (text === '📞 Связаться') {
                const contactText = `📞 <b>Наши контакты:</b>\n\n+998 70 165 99 66\n+998 70 165 99 11\n\n📍 ул. Пиридастгир, 308\n🕒 Ежедневно 10:00 – 23:00\n\nInstagram: <a href="https://www.instagram.com/sorasushi_bukhara">@sorasushi_bukhara</a>`;

                await sendMessage(botToken, chatId, contactText, mainKeyboard);
                return NextResponse.json({ ok: true });
            }

            // АВТООТВЕТЧИК (на все остальные сообщения)
            await sendMessage(
                botToken,
                chatId,
                `🤖 Я всего лишь бот и не умею разговаривать 😅\n\nПожалуйста, используйте кнопки ниже для навигации, или свяжитесь с нами по телефону:\n📞 +998 70 165 99 66`,
                mainKeyboard
            );
            return NextResponse.json({ ok: true });
        }

        // Обработка нажатий на inline-кнопки (категории)
        if (callbackQuery) {
            const chatId = callbackQuery.message.chat.id;
            const data = callbackQuery.data;
            const messageId = callbackQuery.message.message_id;

            // Нажатие "Назад"
            if (data === 'main_menu') {
                await sendMessage(botToken, chatId, 'Выберите категорию блюд 👇', getCategoriesKeyboard());
                // Удаляем старое сообщение с кнопками (чтобы не засорять)
                await fetch(`https://api.telegram.org/bot${botToken}/deleteMessage`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ chat_id: chatId, message_id: messageId }),
                });
                return NextResponse.json({ ok: true });
            }

            // Нажатие на категорию
            if (data.startsWith('cat_')) {
                const categoryId = data.replace('cat_', '');
                const items = menuData.filter((item) => item.category === categoryId);

                if (items.length === 0) {
                    await sendMessage(botToken, chatId, 'В этой категории пока нет блюд 😔', mainKeyboard);
                    return NextResponse.json({ ok: true });
                }

                let responseText = `🍽 <b>Меню категории:</b>\n\n`;
                items.forEach((item) => {
                    responseText += `🍣 <b>${item.name.ru}</b>\n`;
                    responseText += `📝 ${item.desc.ru}\n`;
                    responseText += `💰 <i>${formatPrice(item.price)}</i>\n\n`;
                });

                responseText += `👉 Для заказа переходите на наш сайт: <a href="https://sorasushi.uz">sorasushi.uz</a>`;

                await sendMessage(botToken, chatId, responseText, mainKeyboard);

                // Удаляем предыдущее сообщение с категориями
                await fetch(`https://api.telegram.org/bot${botToken}/deleteMessage`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ chat_id: chatId, message_id: messageId }),
                });
            }

            // Ответ на callback (чтобы убрать "часики" у кнопки)
            await fetch(`https://api.telegram.org/bot${botToken}/answerCallbackQuery`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ callback_query_id: callbackQuery.id }),
            });

            return NextResponse.json({ ok: true });
        }

        return NextResponse.json({ ok: true });
    } catch (error) {
        console.error('Telegram webhook error:', error);
        return NextResponse.json({ error: 'Internal error' }, { status: 500 });
    }
}
import { CATEGORIES, menuData } from '@/data/menu';

const PHONE = '+998 70 165 99 66';
const MAP_URL = 'https://yandex.uz/maps/-/CXsZQVkX';
const MENU_CATEGORIES = CATEGORIES.filter((category) => category.id !== 'all');

// Хранилище корзин и состояний (в памяти)
const userCarts = {};
const userStates = {};

const BUTTONS = {
    menu: '🍣 Меню',
    allMenu: '📋 Полное меню',
    order: '🛒 Корзина',
    delivery: '🚚 Доставка',
    hours: '🕒 Время работы',
    contacts: '📍 Контакты',
    info: 'ℹ️ Помощь',
    home: '🏠 Главное меню',
    categories: '📂 Категории',
    checkout: '✅ Оформить заказ',
    clearCart: '🗑 Очистить корзину',
};

const formatPrice = (price) =>
    price > 0 ? `${new Intl.NumberFormat('ru-RU').format(price)} сум` : 'Уточняйте цену';

function formatMenuItem(item) {
    return `• ${item.name.ru} — ${formatPrice(item.price)}`;
}

const normalize = (text) => text.trim().toLowerCase().replace(/ё/g, 'е');
const categoryButton = ({ emoji, name }) => `${emoji} ${name.ru}`;

function replyKeyboard(rows, placeholder = 'Выберите действие') {
    return {
        keyboard: rows.map((row) => row.map((text) => ({ text }))),
        resize_keyboard: true,
        one_time_keyboard: false,
        is_persistent: true,
        input_field_placeholder: placeholder,
    };
}

function mainKeyboard() {
    return replyKeyboard([
        [BUTTONS.menu, BUTTONS.order],
        [BUTTONS.delivery, BUTTONS.hours],
        [BUTTONS.contacts, BUTTONS.info],
    ]);
}

function menuKeyboard() {
    const rows = [];
    const buttons = MENU_CATEGORIES.map(categoryButton);
    for (let index = 0; index < buttons.length; index += 2) {
        rows.push(buttons.slice(index, index + 2));
    }
    rows.push([BUTTONS.categories, BUTTONS.allMenu]);
    rows.push([BUTTONS.order, BUTTONS.home]);
    rows.push([BUTTONS.info]);
    return replyKeyboard(rows, 'Выберите категорию');
}

function cartKeyboard() {
    return replyKeyboard([
        [BUTTONS.checkout],
        [BUTTONS.clearCart],
        [BUTTONS.menu, BUTTONS.home]
    ], 'Управление корзиной');
}

function buildFullMenuMessages() {
    const messages = [];
    let chunk = [
        '🍣 Sora Sushi — полное меню',
        'Выберите категорию кнопкой снизу или закажите на сайте.',
    ];
    let length = chunk.join('\n').length;

    for (const category of MENU_CATEGORIES) {
        const categoryLines = [
            '',
            `${category.emoji} ${category.name.ru}`,
            ...menuData
                .filter((item) => item.category === category.id)
                .map(formatMenuItem)
        ];
        const categoryLength = categoryLines.join('\n').length + 1;
        if (chunk.length > 2 && length + categoryLength > 3500) {
            messages.push(chunk.join('\n'));
            chunk = ['🍣 Sora Sushi — меню (продолжение)'];
            length = chunk[0].length;
        }
        chunk.push(...categoryLines);
        length += categoryLength;
    }

    messages.push(chunk.join('\n'));
    return messages;
}

const FULL_MENU_MESSAGES = buildFullMenuMessages();

// Генерация сообщения с категорией и inline-кнопками для добавления
function getCategoryMenu(category) {
    const items = menuData.filter((item) => item.category === category.id);
    const text = [
        `${category.emoji} ${category.name.ru}`,
        `${items.length} блюд`,
        '',
        ...items.map(item => `${item.name.ru} — ${formatPrice(item.price)}`),
    ].join('\n');

    // Inline-кнопки для добавления в корзину (по 1 в ряд для удобства)
    const inlineKeyboard = items.map(item => ([
        { text: `➕ ${item.name.ru} (${formatPrice(item.price)})`, callback_data: `add_${item.id}` }
    ]));

    return { text, reply_markup: { inline_keyboard: inlineKeyboard } };
}

function orderText() {
    return [
        '🛒 Заказ оформляется прямо в боте.',
        '',
        'Выберите блюда из меню, затем нажмите «Корзина» и оформите заказ.',
        `Если нужна помощь, позвоните: ${PHONE}`,
    ].join('\n');
}

function deliveryText() {
    return [
        '🚚 Доставка по Бухаре.',
        'Работаем ежедневно с 10:00 до 23:00.',
        'Оформить заказ можно прямо в боте — нажмите «Корзина».',
        `Стоимость и доступность доставки уточняются при оформлении или по телефону ${PHONE}.`,
    ].join('\n');
}

function hoursText() {
    return [
        '🕒 Работаем ежедневно, без выходных.',
        'Время работы: 10:00–23:00.',
        `Телефон: ${PHONE}`,
    ].join('\n');
}

function contactsText() {
    return [
        '📍 Sora Sushi Bukhara',
        'Адрес: ул. Пиридастгир, 308.',
        `Телефон: ${PHONE}`,
        'Карта и социальные сети доступны по кнопкам ниже.',
    ].join('\n');
}

function helpText() {
    return [
        'ℹ️ Я автоответчик Sora Sushi.',
        'Кнопками снизу можно открыть меню, корзину, узнать о доставке и контактах.',
        `Для срочных вопросов звоните: ${PHONE}`,
    ].join('\n');
}

function inlineUrlKeyboard(buttons) {
    return {
        inline_keyboard: buttons.map(({ text, url }) => [{ text, url }]),
    };
}

async function sendUrlButtons(token, chatId, buttons, prompt = 'Откройте нужную страницу:') {
    return sendMessage(token, chatId, prompt, inlineUrlKeyboard(buttons));
}

const CONTACT_BUTTONS = [
    { text: '🗺 Открыть карту', url: MAP_URL },
    { text: '📸 Instagram', url: 'https://www.instagram.com/sorasushi_bukhara' },
    { text: '✈️ Telegram', url: 'https://t.me/sorasushi_bukhara' },
];

async function callTelegram(token, method, payload) {
    const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });
    const result = await response.json();
    if (!response.ok || !result.ok) {
        throw new Error(`Telegram ${method} failed: ${result.description || response.status}`);
    }
    return result.result;
}

async function sendMessage(token, chatId, text, replyMarkup = mainKeyboard()) {
    return callTelegram(token, 'sendMessage', {
        chat_id: chatId,
        text,
        ...(replyMarkup ? { reply_markup: replyMarkup } : {}),
        disable_web_page_preview: true,
    });
}

async function sendFullMenu(token, chatId) {
    for (let index = 0; index < FULL_MENU_MESSAGES.length; index += 1) {
        await sendMessage(token, chatId, FULL_MENU_MESSAGES[index], menuKeyboard());
        if (index < FULL_MENU_MESSAGES.length - 1) {
            await new Promise((resolve) => setTimeout(resolve, 1100));
        }
    }
}

function findCategory(text) {
    const normalizedText = normalize(text);
    const exactMatch = MENU_CATEGORIES.find(
        (category) => normalizedText === normalize(categoryButton(category))
    );
    if (exactMatch) return exactMatch;

    return [...MENU_CATEGORIES]
        .sort((left, right) => right.name.ru.length - left.name.ru.length)
        .find((category) => normalizedText.includes(normalize(category.name.ru)));
}

// --- ЛОГИКА КОРЗИНЫ ---

function getCartText(chatId) {
    const cart = userCarts[chatId] || [];
    if (cart.length === 0) return '🛒 Ваша корзина пуста.';

    let total = 0;
    const lines = cart.map((item, index) => {
        total += item.price * item.qty;
        return `${index + 1}. ${item.name.ru} x${item.qty} — ${formatPrice(item.price * item.qty)}`;
    });

    return [
        '🛒 <b>Ваша корзина:</b>',
        '',
        ...lines,
        '',
        `💰 <b>Итого:</b> ${formatPrice(total)}`
    ].join('\n');
}

// --- ОБРАБОТКА СООБЩЕНИЙ ---

async function handleMessage(token, message, adminChatId) {
    if (!message?.chat || message.chat.type !== 'private') return;

    const chatId = message.chat.id;
    const text = typeof message.text === 'string' ? message.text.trim() : '';
    const command = text.split(/\s+/)[0].split('@')[0].toLowerCase();

    // Проверяем, находится ли пользователь в процессе оформления заказа
    const state = userStates[chatId];
    if (state && state.step !== 'idle') {
        if (text === '/cancel' || text === 'Отмена') {
            userStates[chatId] = { step: 'idle' };
            await sendMessage(token, chatId, 'Оформление отменено.', mainKeyboard());
            return;
        }

        if (state.step === 'name') {
            state.name = text;
            state.step = 'phone';
            await sendMessage(token, chatId, '📞 Введите ваш номер телефона:', replyKeyboard([['Отмена']]));
            return;
        }

        if (state.step === 'phone') {
            state.phone = text;
            state.step = 'address';
            await sendMessage(token, chatId, '📍 Введите адрес доставки (или отправьте геолокацию):', replyKeyboard([['Отмена']]));
            return;
        }

        if (state.step === 'address') {
            state.address = text;
            state.step = 'comment';
            await sendMessage(token, chatId, '💬 Добавьте комментарий к заказу (или напишите «Нет»):', replyKeyboard([['Нет', 'Отмена']]));
            return;
        }

        if (state.step === 'comment') {
            state.comment = text === 'Нет' ? '' : text;

            // ФОРМИРУЕМ ЗАКАЗ
            const cart = userCarts[chatId] || [];
            let total = 0;
            const itemsText = cart.map(item => {
                total += item.price * item.qty;
                return `• ${item.name.ru} x${item.qty} — ${formatPrice(item.price * item.qty)}`;
            }).join('\n');

            const orderCode = Math.floor(100000 + Math.random() * 900000).toString();

            const orderMessage = [
                `🆕 <b>НОВЫЙ ЗАКАЗ #${orderCode}</b> (из бота)`,
                '',
                `👤 <b>Имя:</b> ${state.name}`,
                `📞 <b>Телефон:</b> ${state.phone}`,
                `📍 <b>Адрес:</b> ${state.address}`,
                `💬 <b>Комментарий:</b> ${state.comment || '—'}`,
                '',
                `🛒 <b>Состав заказа:</b>`,
                itemsText,
                '',
                `💰 <b>Итого:</b> ${formatPrice(total)}`
            ].join('\n');

            // Отправляем админу
            if (adminChatId) {
                await sendMessage(token, adminChatId, orderMessage, null);
            }

            // Очищаем корзину и состояние
            delete userCarts[chatId];
            userStates[chatId] = { step: 'idle' };

            await sendMessage(token, chatId, `✅ Заказ #${orderCode} успешно оформлен! Мы свяжемся с вами для подтверждения.`, mainKeyboard());
            return;
        }
    }

    // Стандартная логика
    if (command === '/start') {
        await sendMessage(
            token,
            chatId,
            [
                '🍣 Добро пожаловать в Sora Sushi!',
                'Здесь можно посмотреть меню и заказать напрямую в боте.',
            ].join('\n\n')
        );
        return;
    }

    if (command === '/menu' || text === BUTTONS.menu || text === BUTTONS.allMenu) {
        await sendFullMenu(token, chatId);
        return;
    }

    if (text === BUTTONS.home) {
        await sendMessage(token, chatId, 'Выберите действие кнопками снизу.');
        return;
    }

    if (text === BUTTONS.order) {
        await sendMessage(token, chatId, getCartText(chatId), cartKeyboard());
        return;
    }

    if (text === BUTTONS.clearCart) {
        delete userCarts[chatId];
        await sendMessage(token, chatId, '🗑 Корзина очищена.', mainKeyboard());
        return;
    }

    if (text === BUTTONS.checkout) {
        const cart = userCarts[chatId] || [];
        if (cart.length === 0) {
            await sendMessage(token, chatId, 'Ваша корзина пуста. Добавьте блюда из меню.', menuKeyboard());
            return;
        }
        userStates[chatId] = { step: 'name' };
        await sendMessage(token, chatId, '👤 Введите ваше имя:', replyKeyboard([['Отмена']]));
        return;
    }

    if (text === BUTTONS.delivery) {
        await sendMessage(token, chatId, deliveryText());
        return;
    }

    if (text === BUTTONS.hours) {
        await sendMessage(token, chatId, hoursText());
        return;
    }

    if (text === BUTTONS.contacts) {
        await sendMessage(token, chatId, contactsText());
        await sendUrlButtons(token, chatId, CONTACT_BUTTONS, 'Наши ссылки:');
        return;
    }

    if (text === BUTTONS.info || command === '/help') {
        await sendMessage(token, chatId, helpText());
        return;
    }

    if (text === BUTTONS.categories) {
        await sendMessage(
            token,
            chatId,
            'Выберите категорию на клавиатуре снизу.',
            menuKeyboard()
        );
        return;
    }

    // Если это категория — показываем блюда с кнопками добавления
    const category = findCategory(text);
    if (category) {
        const { text: catText, reply_markup } = getCategoryMenu(category);
        await sendMessage(token, chatId, catText, reply_markup);
        return;
    }

    // Обработка ключевых слов
    const normalizedText = normalize(text);
    if (/(заказ|заказать|оформ|купить)/.test(normalizedText)) {
        await sendMessage(token, chatId, orderText());
        return;
    }
    if (/(достав|курьер)/.test(normalizedText)) {
        await sendMessage(token, chatId, deliveryText());
        return;
    }
    if (/(график|время|открыт|работа|выходн)/.test(normalizedText)) {
        await sendMessage(token, chatId, hoursText());
        return;
    }
    if (/(контакт|адрес|телефон|позвон|карта)/.test(normalizedText)) {
        await sendMessage(token, chatId, contactsText());
        await sendUrlButtons(token, chatId, CONTACT_BUTTONS, 'Наши ссылки:');
        return;
    }
    if (/(меню|каталог|список)/.test(normalizedText)) {
        await sendFullMenu(token, chatId);
        return;
    }

    await sendMessage(
        token,
        chatId,
        '🤖 Извините, я не понял ваш запрос.\n\nПожалуйста, воспользуйтесь кнопками ниже или позвоните нам: ' + PHONE,
        mainKeyboard()
    );
}

// --- ОБРАБОТКА INLINE-КНОПОК (ДОБАВЛЕНИЕ В КОРЗИНУ) ---
async function handleCallback(token, callback) {
    const chatId = callback.message.chat.id;
    const data = callback.data;

    if (data.startsWith('add_')) {
        const itemId = parseInt(data.replace('add_', ''));
        const product = menuData.find(p => p.id === itemId);

        if (product) {
            if (!userCarts[chatId]) userCarts[chatId] = [];
            const existing = userCarts[chatId].find(item => item.id === itemId);

            if (existing) {
                existing.qty += 1;
            } else {
                userCarts[chatId].push({ ...product, qty: 1 });
            }

            await callTelegram(token, 'answerCallbackQuery', {
                callback_query_id: callback.id,
                text: `✅ ${product.name.ru} добавлен в корзину!`,
                show_alert: false
            });
        }
    }
}

export async function POST(request) {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const webhookSecret = process.env.TELEGRAM_WEBHOOK_SECRET;
    const adminChatId = process.env.TELEGRAM_CHAT_ID; // Используем TELEGRAM_CHAT_ID для админа

    if (!token || !webhookSecret) {
        console.error('Telegram webhook configuration is incomplete');
        return Response.json({ error: 'Telegram webhook is not configured' }, { status: 500 });
    }

    if (request.headers.get('x-telegram-bot-api-secret-token') !== webhookSecret) {
        return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const update = await request.json();

        if (update.message) {
            await handleMessage(token, update.message, adminChatId);
        } else if (update.callback_query) {
            await handleCallback(token, update.callback_query);
        }

        return Response.json({ ok: true });
    } catch (error) {
        console.error('Telegram webhook error:', error);
        return Response.json({ error: 'Telegram update failed' }, { status: 500 });
    }
}
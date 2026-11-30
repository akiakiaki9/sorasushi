import { CATEGORIES, menuData } from '@/data/menu';

const SITE_MENU_URL = 'https://www.sorasushi.uz/menu';
const PHONE = '+998 70 165 99 66';
const MAP_URL = 'https://yandex.uz/maps/-/CXsZQVkX';
const MENU_CATEGORIES = CATEGORIES.filter((category) => category.id !== 'all');

const BUTTONS = {
    menu: '🍣 Меню',
    allMenu: '📋 Полное меню',
    order: '🛒 Заказать на сайте',
    delivery: '🚚 Доставка',
    hours: '🕒 Время работы',
    contacts: '📍 Контакты',
    info: 'ℹ️ Помощь',
    home: '🏠 Главное меню',
    categories: '📂 Категории',
};

const formatPrice = (price) =>
    price > 0 ? `${new Intl.NumberFormat('ru-RU').format(price)} сум` : 'Уточняйте цену';

// Форматирование одного блюда
function formatMenuItem(item) {
    return `• ${item.name.ru} — ${formatPrice(item.price)}`;
}

const normalize = (text) => text.trim().toLowerCase().replace(/ё/g, 'е');
const categoryButton = ({ emoji, name }) => `${emoji} ${name}`;

// Создание клавиатуры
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

// Генерация полного меню (разбивка на сообщения)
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
            `${category.emoji} ${category.name}`,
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

function categoryMenuText(category) {
    const items = menuData.filter((item) => item.category === category.id);
    return [
        `${category.emoji} ${category.name}`,
        `${items.length} блюд`,
        '',
        ...items.map(formatMenuItem),
    ].join('\n');
}

// Тексты
function orderText() {
    return [
        '🛒 Заказ оформляется на сайте.',
        '',
        'Выберите блюда, заполните контактные данные — заказ придёт администратору на подтверждение.',
        `Нажмите кнопку ниже, чтобы перейти к меню. Если нужна помощь, позвоните: ${PHONE}`,
    ].join('\n');
}

function deliveryText() {
    return [
        '🚚 Доставка по Бухаре.',
        'Работаем ежедневно с 10:00 до 23:00.',
        'Оформить заказ можно на сайте — нажмите кнопку ниже.',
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
        'Кнопками снизу можно открыть меню, узнать о доставке, графике и контактах.',
        'Заказ оформляется на сайте — нажмите кнопку ниже.',
        `Для срочных вопросов звоните: ${PHONE}`,
    ].join('\n');
}

// Inline кнопки
function inlineUrlKeyboard(buttons) {
    return {
        inline_keyboard: buttons.map(({ text, url }) => [{ text, url }]),
    };
}

async function sendUrlButtons(token, chatId, buttons, prompt = 'Откройте нужную страницу:') {
    return sendMessage(token, chatId, prompt, inlineUrlKeyboard(buttons));
}

const ORDER_BUTTON = { text: '🍣 Перейти на сайт', url: SITE_MENU_URL };
const CONTACT_BUTTONS = [
    { text: '🗺 Открыть карту', url: MAP_URL },
    { text: '📸 Instagram', url: 'https://www.instagram.com/sorasushi_bukhara' },
    { text: '✈️ Telegram', url: 'https://t.me/sorasushi_bukhara' },
];

// API методы Telegram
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
    await sendUrlButtons(token, chatId, [ORDER_BUTTON], 'Чтобы оформить заказ, откройте меню:');
}

async function answerCallback(token, callback, text, showAlert = false) {
    return callTelegram(token, 'answerCallbackQuery', {
        callback_query_id: callback.id,
        ...(text ? { text, show_alert: showAlert } : {}),
    });
}

function findCategory(text) {
    const normalizedText = normalize(text);
    const exactMatch = MENU_CATEGORIES.find(
        (category) => normalizedText === normalize(categoryButton(category))
    );
    if (exactMatch) return exactMatch;

    return [...MENU_CATEGORIES]
        .sort((left, right) => right.name.length - left.name.length)
        .find((category) => normalizedText.includes(normalize(category.name)));
}

// Обработка сообщений (включая автоответчик)
async function handleMessage(token, message) {
    if (!message?.chat || message.chat.type !== 'private') return;

    const chatId = message.chat.id;
    const text = typeof message.text === 'string' ? message.text.trim() : '';
    const command = text.split(/\s+/)[0].split('@')[0].toLowerCase();

    // /start
    if (command === '/start') {
        await sendMessage(
            token,
            chatId,
            [
                '🍣 Добро пожаловать в Sora Sushi!',
                'Здесь можно посмотреть меню и узнать информацию о доставке.',
                'Заказ оформляется на сайте — кнопка для перехода ниже.',
            ].join('\n\n')
        );
        await sendUrlButtons(token, chatId, [ORDER_BUTTON], 'Откройте меню и оформите заказ:');
        return;
    }

    // /menu или кнопки меню
    if (command === '/menu' || text === BUTTONS.menu || text === BUTTONS.allMenu) {
        await sendFullMenu(token, chatId);
        return;
    }

    if (text === BUTTONS.home) {
        await sendMessage(token, chatId, 'Выберите действие кнопками снизу.');
        return;
    }

    if (text === BUTTONS.order) {
        await sendMessage(token, chatId, orderText());
        await sendUrlButtons(token, chatId, [ORDER_BUTTON], 'Откройте меню и оформите заказ:');
        return;
    }

    if (text === BUTTONS.delivery) {
        await sendMessage(token, chatId, deliveryText());
        await sendUrlButtons(token, chatId, [ORDER_BUTTON], 'Откройте меню для оформления заказа:');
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
        await sendUrlButtons(token, chatId, [ORDER_BUTTON], 'Откройте меню и оформите заказ:');
        return;
    }

    if (text === BUTTONS.categories) {
        await sendMessage(
            token,
            chatId,
            'Выберите категорию на клавиатуре снизу. Чтобы увидеть всё меню, нажмите «Полное меню».',
            menuKeyboard()
        );
        return;
    }

    // Поиск категории по тексту
    const category = findCategory(text);
    if (category) {
        await sendMessage(token, chatId, categoryMenuText(category), menuKeyboard());
        await sendUrlButtons(token, chatId, [ORDER_BUTTON], 'Чтобы оформить заказ, откройте меню:');
        return;
    }

    // Умный автоответчик по ключевым словам
    const normalizedText = normalize(text);
    if (/(заказ|заказать|оформ|купить)/.test(normalizedText)) {
        await sendMessage(token, chatId, orderText());
        await sendUrlButtons(token, chatId, [ORDER_BUTTON], 'Откройте меню и оформите заказ:');
        return;
    }
    if (/(достав|курьер)/.test(normalizedText)) {
        await sendMessage(token, chatId, deliveryText());
        await sendUrlButtons(token, chatId, [ORDER_BUTTON], 'Откройте меню для оформления заказа:');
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

    // АВТООТВЕТЧИК (если бот не понял)
    await sendMessage(
        token,
        chatId,
        '🤖 Извините, я не понял ваш запрос.\n\nПожалуйста, воспользуйтесь кнопками ниже или позвоните нам: ' + PHONE,
        mainKeyboard()
    );
}

export async function POST(request) {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const webhookSecret = process.env.TELEGRAM_WEBHOOK_SECRET;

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
            await handleMessage(token, update.message);
        }
        return Response.json({ ok: true });
    } catch (error) {
        console.error('Telegram webhook error:', error);
        return Response.json({ error: 'Telegram update failed' }, { status: 500 });
    }
}
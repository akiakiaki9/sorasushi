import { menuData } from '@/data/menu'; // ПОДГОНИ ПУТЬ ПОД СВОЙ ПРОЕКТ

const PHONE = '+998 70 165 99 66';
const MAP_URL = 'https://yandex.uz/maps/-/CXsZQVkX';
const SITE_URL = 'https://sora-sushi.uz'; // ПОДСТАВЬ СВОЙ ДОМЕН

const userCarts = {};
const userStates = {};

const BUTTONS = {
    menu: '🍣 Меню',
    wok: '🥡 Собрать ВОК',
    order: '🛒 Корзина',
    delivery: '🚚 Доставка',
    hours: '🕒 Время работы',
    contacts: '📍 Контакты',
    site: '🌐 Наш сайт',
    info: 'ℹ️ Помощь',
    home: '🏠 Главное меню',
    checkout: '✅ Оформить заказ',
    clearCart: '🗑 Очистить корзину',
    deliveryType: '🚚 Доставка',
    pickupType: '🏠 Самовывоз',
};

const WOK_BASES = [
    { id: 401, ru: 'Домашняя лапша (с овощами)', price: 20000 },
    { id: 402, ru: 'Яичная лапша (с овощами)', price: 22000 },
    { id: 403, ru: 'Гречневая лапша (с овощами)', price: 22000 },
    { id: 404, ru: 'Пшеничная лапша (с овощами)', price: 22000 },
    { id: 405, ru: 'Рис (с овощами)', price: 18000 },
];

const WOK_INGREDIENTS = [
    { id: 406, ru: 'Говядина', price: 12000 },
    { id: 407, ru: 'Курица', price: 5000 },
    { id: 408, ru: 'Шампиньоны', price: 7000 },
    { id: 409, ru: 'Древесные грибы', price: 5000 },
    { id: 410, ru: 'Креветка', price: 25000 },
    { id: 411, ru: 'Лосось', price: 37000 },
];

const WOK_SAUCES = [
    { id: 412, ru: 'Острый (пикантный)', price: 3000 },
    { id: 413, ru: 'Кисло-сладкий (классический)', price: 3000 },
    { id: 414, ru: 'Терияки (насыщенный)', price: 3000 },
];

const formatPrice = (price) =>
    price > 0 ? `${new Intl.NumberFormat('ru-RU').format(price)} сум` : 'Уточняйте цену';

const normalize = (text) => text.trim().toLowerCase().replace(/ё/g, 'е');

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
        [BUTTONS.menu, BUTTONS.wok],
        [BUTTONS.order, BUTTONS.delivery],
        [BUTTONS.hours, BUTTONS.contacts],
        [BUTTONS.site, BUTTONS.info],
    ]);
}

function cartKeyboard() {
    return replyKeyboard([
        [BUTTONS.checkout],
        [BUTTONS.clearCart],
        [BUTTONS.menu, BUTTONS.home]
    ], 'Управление корзиной');
}

function deliveryTypeKeyboard() {
    return replyKeyboard([
        [BUTTONS.deliveryType, BUTTONS.pickupType],
        ['Отмена']
    ], 'Выберите способ получения');
}

function deliveryText() {
    return [
        '🚚 Доставка по Бухаре — бесплатная.',
        'Работаем ежедневно с 10:00 до 23:00.',
        `По вопросам: ${PHONE}`,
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
        'Адрес: ул. Пиридастир, 308.',
        `Телефон: ${PHONE}`,
        'Карта, сайт и социальные сети доступны по кнопкам ниже.',
    ].join('\n');
}

function helpText() {
    return [
        'ℹ️ Я автоответчик Sora Sushi.',
        'Кнопками снизу можно посмотреть меню, собрать ВОК, корзину, доставку и контакты.',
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
    { text: '🌐 Наш сайт', url: SITE_URL },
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

async function editMessageReplyMarkup(token, chatId, messageId, replyMarkup) {
    return callTelegram(token, 'editMessageReplyMarkup', {
        chat_id: chatId,
        message_id: messageId,
        reply_markup: replyMarkup,
    });
}

async function editMessageText(token, chatId, messageId, text, replyMarkup) {
    return callTelegram(token, 'editMessageText', {
        chat_id: chatId,
        message_id: messageId,
        text,
        ...(replyMarkup ? { reply_markup: replyMarkup } : {}),
        disable_web_page_preview: true,
    });
}

// --- МЕНЮ ---

function getRolls() {
    return menuData.filter((item) => item.category === 'rolls');
}

function menuText() {
    return [
        '🍣 <b>Меню (роллы):</b>',
        '',
        'Нажмите на кнопку с блюдом, чтобы добавить его в корзину.',
        'Цена указана на кнопке.',
    ].join('\n');
}

function menuInlineKeyboard() {
    const rolls = getRolls();
    const rows = rolls.map((item) => ([
        {
            text: `${item.name.ru} — ${formatPrice(item.price)}`,
            callback_data: `add:${item.id}`,
        }
    ]));
    rows.push([
        { text: '🥡 Собрать ВОК', callback_data: 'wok:start' },
    ]);
    rows.push([
        { text: '🛒 Корзина', callback_data: 'cart:show' },
        { text: '✅ Оформить заказ', callback_data: 'cart:checkout' },
    ]);
    return { inline_keyboard: rows };
}

function addItemToCart(chatId, item) {
    if (!userCarts[chatId]) userCarts[chatId] = [];
    const existing = userCarts[chatId].find((i) => i.id === item.id);
    if (existing) {
        existing.qty += 1;
    } else {
        userCarts[chatId].push({
            id: item.id,
            name: item.name,
            price: item.price,
            qty: 1,
        });
    }
}

// --- ВОК ---

function wokState(chatId) {
    if (!userStates[chatId] || userStates[chatId].step !== 'wok') {
        userStates[chatId] = {
            step: 'wok',
            wok: {
                base: null,
                ingredients: [],
                sauce: null,
                stage: 'base',
            },
        };
    }
    return userStates[chatId].wok;
}

function wokTotal(wok) {
    let sum = 0;
    if (wok.base) sum += wok.base.price;
    wok.ingredients.forEach((i) => { sum += i.price; });
    if (wok.sauce) sum += wok.sauce.price;
    return sum;
}

function wokBaseKeyboard(wok) {
    const rows = WOK_BASES.map((item) => ([
        {
            text: `${wok.base?.id === item.id ? '✅ ' : ''}${item.ru} — ${formatPrice(item.price)}`,
            callback_data: `wok:base:${item.id}`,
        }
    ]));
    rows.push([{ text: '❌ Отмена', callback_data: 'wok:cancel' }]);
    return { inline_keyboard: rows };
}

function wokIngredientKeyboard(wok) {
    const rows = WOK_INGREDIENTS.map((item) => {
        const active = wok.ingredients.some((i) => i.id === item.id);
        return [{
            text: `${active ? '✅ ' : '➕ '}${item.ru} — ${formatPrice(item.price)}`,
            callback_data: `wok:ing:${item.id}`,
        }];
    });
    rows.push([
        { text: `➡️ Далее (выбрано: ${wok.ingredients.length})`, callback_data: 'wok:toSauce' },
    ]);
    rows.push([{ text: '❌ Отмена', callback_data: 'wok:cancel' }]);
    return { inline_keyboard: rows };
}

function wokSauceKeyboard(wok) {
    const rows = WOK_SAUCES.map((item) => ([
        {
            text: `${wok.sauce?.id === item.id ? '✅ ' : ''}${item.ru} — ${formatPrice(item.price)}`,
            callback_data: `wok:sauce:${item.id}`,
        }
    ]));
    rows.push([{ text: '❌ Отмена', callback_data: 'wok:cancel' }]);
    return { inline_keyboard: rows };
}

function wokConfirmKeyboard() {
    return {
        inline_keyboard: [
            [{ text: '✅ Добавить в корзину', callback_data: 'wok:confirm' }],
            [{ text: '🔄 Собрать заново', callback_data: 'wok:restart' }],
            [{ text: '❌ Отмена', callback_data: 'wok:cancel' }],
        ],
    };
}

function wokBaseText(wok) {
    return [
        '🥡 <b>Соберите свой ВОК</b>',
        '',
        'Шаг 1 из 3. Выберите основу:',
    ].join('\n');
}

function wokIngredientText(wok) {
    return [
        '🥡 <b>Соберите свой ВОК</b>',
        '',
        `Основа: ${wok.base?.ru || '—'}`,
        '',
        'Шаг 2 из 3. Выберите ингредиенты (минимум 1):',
        'Нажимайте, чтобы добавить или убрать.',
    ].join('\n');
}

function wokSauceText(wok) {
    const ingredients = wok.ingredients.map((i) => i.ru).join(', ') || '—';
    return [
        '🥡 <b>Соберите свой ВОК</b>',
        '',
        `Основа: ${wok.base?.ru || '—'}`,
        `Ингредиенты: ${ingredients}`,
        '',
        'Шаг 3 из 3. Выберите соус:',
    ].join('\n');
}

function wokConfirmText(wok) {
    const ingredients = wok.ingredients.map((i) => `• ${i.ru} — ${formatPrice(i.price)}`).join('\n');
    return [
        '🥡 <b>Ваш ВОК:</b>',
        '',
        `Основа: ${wok.base?.ru || '—'} — ${formatPrice(wok.base?.price || 0)}`,
        'Ингредиенты:',
        ingredients,
        `Соус: ${wok.sauce?.ru || '—'} — ${formatPrice(wok.sauce?.price || 0)}`,
        '',
        `💰 <b>Итого:</b> ${formatPrice(wokTotal(wok))}`,
    ].join('\n');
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

function cartInlineKeyboard() {
    return {
        inline_keyboard: [
            [{ text: '🍣 Меню', callback_data: 'menu:show' }],
            [{ text: '🥡 Собрать ВОК', callback_data: 'wok:start' }],
            [{ text: '✅ Оформить заказ', callback_data: 'cart:checkout' }],
            [{ text: '🗑 Очистить корзину', callback_data: 'cart:clear' }],
        ],
    };
}

// --- ОБРАБОТКА СООБЩЕНИЙ ---

async function handleMessage(token, message, adminChatId) {
    if (!message?.chat || message.chat.type !== 'private') return;

    const chatId = message.chat.id;
    const text = typeof message.text === 'string' ? message.text.trim() : '';
    const command = text.split(/\s+/)[0].split('@')[0].toLowerCase();

    const state = userStates[chatId];

    if (state && state.step !== 'idle' && state.step !== 'wok') {
        if (text === '/cancel' || text === 'Отмена') {
            userStates[chatId] = { step: 'idle' };
            await sendMessage(token, chatId, 'Оформление отменено.', mainKeyboard());
            return;
        }

        if (state.step === 'deliveryType') {
            if (text === BUTTONS.deliveryType) {
                state.deliveryType = 'delivery';
                state.step = 'name';
                await sendMessage(token, chatId, '👤 Введите ваше имя:', replyKeyboard([['Отмена']]));
                return;
            }
            if (text === BUTTONS.pickupType) {
                state.deliveryType = 'pickup';
                state.step = 'name';
                await sendMessage(token, chatId, '👤 Введите ваше имя:', replyKeyboard([['Отмена']]));
                return;
            }
            await sendMessage(token, chatId, 'Выберите способ получения кнопками ниже:', deliveryTypeKeyboard());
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
            if (state.deliveryType === 'pickup') {
                state.step = 'comment';
                await sendMessage(token, chatId, '💬 Добавьте комментарий к заказу (или напишите «Нет»):', replyKeyboard([['Нет', 'Отмена']]));
            } else {
                state.step = 'address';
                await sendMessage(token, chatId, '📍 Введите адрес доставки:', replyKeyboard([['Отмена']]));
            }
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

            const cart = userCarts[chatId] || [];
            let total = 0;
            const itemsText = cart.map(item => {
                total += item.price * item.qty;
                return `• ${item.name.ru} x${item.qty} — ${formatPrice(item.price * item.qty)}`;
            }).join('\n');

            const orderCode = Math.floor(100000 + Math.random() * 900000).toString();
            const isPickup = state.deliveryType === 'pickup';

            const orderMessage = [
                `🆕 <b>НОВЫЙ ЗАКАЗ #${orderCode}</b> (из бота)`,
                '',
                `👤 <b>Имя:</b> ${state.name}`,
                `📞 <b>Телефон:</b> ${state.phone}`,
                `🚚 <b>Способ получения:</b> ${isPickup ? 'Самовывоз' : 'Доставка (бесплатная)'}`,
                isPickup
                    ? `📍 <b>Адрес самовывоза:</b> ул. Пиридастир, 308`
                    : `📍 <b>Адрес:</b> ${state.address}`,
                `💬 <b>Комментарий:</b> ${state.comment || '—'}`,
                '',
                `🛒 <b>Состав заказа:</b>`,
                itemsText,
                '',
                `💰 <b>Итого:</b> ${formatPrice(total)}`,
                ...(isPickup ? [] : [`🚚 <b>Доставка:</b> бесплатная`]),
            ].join('\n');

            if (adminChatId) {
                await sendMessage(token, adminChatId, orderMessage, null);
            }

            delete userCarts[chatId];
            userStates[chatId] = { step: 'idle' };

            await sendMessage(token, chatId, `✅ Заказ #${orderCode} успешно оформлен! Мы свяжемся с вами для подтверждения.`, mainKeyboard());
            return;
        }
    }

    if (command === '/start') {
        await sendMessage(
            token,
            chatId,
            [
                '🍣 Добро пожаловать в Sora Sushi!',
                'Здесь можно посмотреть меню, собрать ВОК и заказать напрямую в боте.',
            ].join('\n\n')
        );
        return;
    }

    if (command === '/menu' || text === BUTTONS.menu) {
        await sendMessage(token, chatId, menuText(), menuInlineKeyboard());
        return;
    }

    if (command === '/wok' || text === BUTTONS.wok) {
        userStates[chatId] = { step: 'wok', wok: { base: null, ingredients: [], sauce: null, stage: 'base' } };
        const wok = wokState(chatId);
        await sendMessage(token, chatId, wokBaseText(wok), wokBaseKeyboard(wok));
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
            await sendMessage(token, chatId, 'Ваша корзина пуста. Сначала добавьте блюда из меню.', mainKeyboard());
            return;
        }
        userStates[chatId] = { step: 'deliveryType' };
        await sendMessage(token, chatId, '🚚 Выберите способ получения:', deliveryTypeKeyboard());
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

    if (text === BUTTONS.site) {
        await sendMessage(token, chatId, '🌐 Наш сайт:', inlineUrlKeyboard([
            { text: '🌐 Открыть сайт', url: SITE_URL }
        ]));
        return;
    }

    if (text === BUTTONS.info || command === '/help') {
        await sendMessage(token, chatId, helpText());
        return;
    }

    const normalizedText = normalize(text);
    if (/(заказ|заказать|оформ|купить)/.test(normalizedText)) {
        await sendMessage(token, chatId, 'Чтобы оформить заказ, откройте меню кнопкой «🍣 Меню», добавьте блюда, затем нажмите «🛒 Корзина» → «✅ Оформить заказ».');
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
        await sendMessage(token, chatId, menuText(), menuInlineKeyboard());
        return;
    }
    if (/(вок|wok)/.test(normalizedText)) {
        userStates[chatId] = { step: 'wok', wok: { base: null, ingredients: [], sauce: null, stage: 'base' } };
        const wok = wokState(chatId);
        await sendMessage(token, chatId, wokBaseText(wok), wokBaseKeyboard(wok));
        return;
    }
    if (/(сайт|site|web)/.test(normalizedText)) {
        await sendMessage(token, chatId, '🌐 Наш сайт:', inlineUrlKeyboard([
            { text: '🌐 Открыть сайт', url: SITE_URL }
        ]));
        return;
    }

    await sendMessage(
        token,
        chatId,
        '🤖 Извините, я не понял ваш запрос.\n\nПожалуйста, воспользуйтесь кнопками ниже или позвоните нам: ' + PHONE,
        mainKeyboard()
    );
}

// --- ОБРАБОТКА INLINE-КНОПОК ---

async function handleCallback(token, callback, adminChatId) {
    const chatId = callback.message?.chat?.id;
    const messageId = callback.message?.message_id;
    const data = callback.data || '';

    try {
        if (data.startsWith('add:')) {
            const id = Number(data.split(':')[1]);
            const item = getRolls().find((i) => i.id === id);
            if (!item) {
                await callTelegram(token, 'answerCallbackQuery', {
                    callback_query_id: callback.id,
                    text: 'Товар не найден',
                    show_alert: true,
                });
                return;
            }
            addItemToCart(chatId, item);
            const cart = userCarts[chatId] || [];
            const qty = cart.find((i) => i.id === item.id)?.qty || 0;
            await callTelegram(token, 'answerCallbackQuery', {
                callback_query_id: callback.id,
                text: `✅ ${item.name.ru} добавлен в корзину (x${qty})`,
            });
            return;
        }

        if (data === 'menu:show') {
            await callTelegram(token, 'answerCallbackQuery', {
                callback_query_id: callback.id,
                text: 'Меню обновлено',
            });
            if (chatId && messageId) {
                await editMessageReplyMarkup(token, chatId, messageId, menuInlineKeyboard());
            } else {
                await sendMessage(token, chatId, menuText(), menuInlineKeyboard());
            }
            return;
        }

        if (data === 'cart:show') {
            await callTelegram(token, 'answerCallbackQuery', {
                callback_query_id: callback.id,
                text: 'Корзина',
            });
            await sendMessage(token, chatId, getCartText(chatId), cartInlineKeyboard());
            return;
        }

        if (data === 'cart:clear') {
            delete userCarts[chatId];
            await callTelegram(token, 'answerCallbackQuery', {
                callback_query_id: callback.id,
                text: '🗑 Корзина очищена',
            });
            if (chatId) {
                await sendMessage(token, chatId, '🗑 Корзина очищена.', mainKeyboard());
            }
            return;
        }

        if (data === 'cart:checkout') {
            const cart = userCarts[chatId] || [];
            if (cart.length === 0) {
                await callTelegram(token, 'answerCallbackQuery', {
                    callback_query_id: callback.id,
                    text: 'Корзина пуста',
                    show_alert: true,
                });
                return;
            }
            await callTelegram(token, 'answerCallbackQuery', {
                callback_query_id: callback.id,
                text: 'Оформление заказа',
            });
            userStates[chatId] = { step: 'deliveryType' };
            await sendMessage(token, chatId, '🚚 Выберите способ получения:', deliveryTypeKeyboard());
            return;
        }

        // ===== ВОК =====
        if (data === 'wok:start') {
            await callTelegram(token, 'answerCallbackQuery', {
                callback_query_id: callback.id,
                text: 'Собираем ВОК',
            });
            userStates[chatId] = { step: 'wok', wok: { base: null, ingredients: [], sauce: null, stage: 'base' } };
            const wok = wokState(chatId);
            await sendMessage(token, chatId, wokBaseText(wok), wokBaseKeyboard(wok));
            return;
        }

        if (data === 'wok:cancel') {
            delete userStates[chatId];
            await callTelegram(token, 'answerCallbackQuery', {
                callback_query_id: callback.id,
                text: 'Отменено',
            });
            if (chatId) {
                await sendMessage(token, chatId, 'Сборка ВОК отменена.', mainKeyboard());
            }
            return;
        }

        if (data === 'wok:restart') {
            userStates[chatId] = { step: 'wok', wok: { base: null, ingredients: [], sauce: null, stage: 'base' } };
            const wok = wokState(chatId);
            await callTelegram(token, 'answerCallbackQuery', {
                callback_query_id: callback.id,
                text: 'Собираем заново',
            });
            if (chatId && messageId) {
                await editMessageText(token, chatId, messageId, wokBaseText(wok), wokBaseKeyboard(wok));
            } else {
                await sendMessage(token, chatId, wokBaseText(wok), wokBaseKeyboard(wok));
            }
            return;
        }

        if (data.startsWith('wok:base:')) {
            const id = Number(data.split(':')[2]);
            const item = WOK_BASES.find((i) => i.id === id);
            const wok = wokState(chatId);
            wok.base = item || null;
            wok.stage = 'ingredients';
            await callTelegram(token, 'answerCallbackQuery', {
                callback_query_id: callback.id,
                text: item ? `Основа: ${item.ru}` : 'Основа выбрана',
            });
            if (chatId && messageId) {
                await editMessageText(token, chatId, messageId, wokIngredientText(wok), wokIngredientKeyboard(wok));
            }
            return;
        }

        if (data.startsWith('wok:ing:')) {
            const id = Number(data.split(':')[2]);
            const item = WOK_INGREDIENTS.find((i) => i.id === id);
            const wok = wokState(chatId);
            if (item) {
                const exists = wok.ingredients.find((i) => i.id === item.id);
                if (exists) {
                    wok.ingredients = wok.ingredients.filter((i) => i.id !== item.id);
                } else {
                    wok.ingredients.push(item);
                }
            }
            await callTelegram(token, 'answerCallbackQuery', {
                callback_query_id: callback.id,
                text: item
                    ? `${wok.ingredients.some((i) => i.id === item.id) ? '✅ Добавлено' : 'Убрано'}: ${item.ru}`
                    : 'OK',
            });
            if (chatId && messageId) {
                await editMessageText(token, chatId, messageId, wokIngredientText(wok), wokIngredientKeyboard(wok));
            }
            return;
        }

        if (data === 'wok:toSauce') {
            const wok = wokState(chatId);
            if (wok.ingredients.length < 1) {
                await callTelegram(token, 'answerCallbackQuery', {
                    callback_query_id: callback.id,
                    text: 'Выберите минимум 1 ингредиент',
                    show_alert: true,
                });
                return;
            }
            wok.stage = 'sauce';
            await callTelegram(token, 'answerCallbackQuery', {
                callback_query_id: callback.id,
                text: 'К выбору соуса',
            });
            if (chatId && messageId) {
                await editMessageText(token, chatId, messageId, wokSauceText(wok), wokSauceKeyboard(wok));
            }
            return;
        }

        if (data.startsWith('wok:sauce:')) {
            const id = Number(data.split(':')[2]);
            const item = WOK_SAUCES.find((i) => i.id === id);
            const wok = wokState(chatId);
            wok.sauce = item || null;
            wok.stage = 'confirm';
            await callTelegram(token, 'answerCallbackQuery', {
                callback_query_id: callback.id,
                text: item ? `Соус: ${item.ru}` : 'Соус выбран',
            });
            if (chatId && messageId) {
                await editMessageText(token, chatId, messageId, wokConfirmText(wok), wokConfirmKeyboard());
            }
            return;
        }

        if (data === 'wok:confirm') {
            const wok = wokState(chatId);
            if (!wok.base || wok.ingredients.length < 1 || !wok.sauce) {
                await callTelegram(token, 'answerCallbackQuery', {
                    callback_query_id: callback.id,
                    text: 'Заполните все шаги',
                    show_alert: true,
                });
                return;
            }

            const comboName = `ВОК: ${wok.base.ru}, ${wok.ingredients.map((i) => i.ru).join(', ')}, соус ${wok.sauce.ru}`;
            addItemToCart(chatId, {
                id: `wok-${Date.now()}`,
                name: { ru: comboName },
                price: wokTotal(wok),
            });

            await callTelegram(token, 'answerCallbackQuery', {
                callback_query_id: callback.id,
                text: '✅ ВОК добавлен в корзину',
            });

            delete userStates[chatId];
            if (chatId) {
                await sendMessage(token, chatId, `✅ ВОК добавлен в корзину.\n\n${getCartText(chatId)}`, cartInlineKeyboard());
            }
            return;
        }

        await callTelegram(token, 'answerCallbackQuery', {
            callback_query_id: callback.id,
            text: 'Неизвестное действие',
        });
    } catch (err) {
        console.error('handleCallback error:', err);
        try {
            await callTelegram(token, 'answerCallbackQuery', {
                callback_query_id: callback.id,
                text: 'Ошибка. Попробуйте ещё раз.',
                show_alert: true,
            });
        } catch (_) { }
    }
}

export async function POST(request) {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const webhookSecret = process.env.TELEGRAM_WEBHOOK_SECRET;
    const adminChatId = process.env.TELEGRAM_CHAT_ID;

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
            await handleCallback(token, update.callback_query, adminChatId);
        }

        return Response.json({ ok: true });
    } catch (error) {
        console.error('Telegram webhook error:', error);
        return Response.json({ error: 'Telegram update failed' }, { status: 500 });
    }
}
export const CATEGORIES = [
    {
        id: 'all',
        name: { ru: 'Все', uz: 'Barchasi', en: 'All' },
        emoji: '🍽'
    },
    {
        id: 'rolls',
        name: { ru: 'Роллы', uz: 'Rollar', en: 'Rolls' },
        emoji: '🍣'
    },
    {
        id: 'sets',
        name: { ru: 'Сеты', uz: "To'plamlar", en: 'Sets' },
        emoji: '🍱'
    },
    {
        id: 'snacks',
        name: { ru: 'Закуски', uz: 'Gazaklar', en: 'Snacks' },
        emoji: '🍟'
    },
    {
        id: 'soups',
        name: { ru: 'Супы', uz: "Sho'rvalar", en: 'Soups' },
        emoji: '🍜'
    },
    {
        id: 'wok',
        name: { ru: 'ВОК', uz: 'VOK', en: 'WOK' },
        emoji: '🥡'
    },
    {
        id: 'salads',
        name: { ru: 'Салаты', uz: 'Salatlar', en: 'Salads' },
        emoji: '🥗'
    },
    {
        id: 'drinks',
        name: { ru: 'Напитки', uz: 'Ichimliklar', en: 'Drinks' },
        emoji: '🥤'
    },
];

export const menuData = [
    // ================= РОЛЛЫ =================
    {
        id: 1,
        category: 'rolls',
        name: { ru: 'Запечённый краб', uz: 'Pishirilgan krab', en: 'Baked Crab' },
        desc: {
            ru: 'краб, сливочный сыр, огурец, розовый соус, унаги соус. 8 шт.',
            uz: 'krab, kremsi pishloq, bodring, pushti sous, unagi sousi. 8 dona.',
            en: 'crab, cream cheese, cucumber, pink sauce, unagi sauce. 8 pcs.'
        },
        price: 40000,
        image: '/images/menu/1.png',
    },
    {
        id: 2,
        category: 'rolls',
        name: { ru: 'Запечённая креветка', uz: 'Pishirilgan krevetka', en: 'Baked Shrimp' },
        desc: {
            ru: 'креветка, сливочный сыр, огурец, розовый соус, унаги соус. 8 шт.',
            uz: 'krevetka, kremsi pishloq, bodring, pushti sous, unagi sousi. 8 dona.',
            en: 'shrimp, cream cheese, cucumber, pink sauce, unagi sauce. 8 pcs.'
        },
        price: 48000,
        image: '/images/menu/2.png',
    },
    {
        id: 3,
        category: 'rolls',
        name: { ru: 'Запечённый тунец', uz: 'Pishirilgan tunes', en: 'Baked Tuna' },
        desc: {
            ru: 'тунец, сливочный сыр, огурец, розовый соус, унаги соус. 8 шт.',
            uz: 'tunes, kremsi pishloq, bodring, pushti sous, unagi sousi. 8 dona.',
            en: 'tuna, cream cheese, cucumber, pink sauce, unagi sauce. 8 pcs.'
        },
        price: 45000,
        image: '/images/menu/3.png',
    },
    {
        id: 4,
        category: 'rolls',
        name: { ru: 'Запечённый лосось', uz: 'Pishirilgan losos', en: 'Baked Salmon' },
        desc: {
            ru: 'лосось, сливочный сыр, огурец, розовый соус, унаги соус. 8 шт.',
            uz: 'losos, kremsi pishloq, bodring, pushti sous, unagi sousi. 8 dona.',
            en: 'salmon, cream cheese, cucumber, pink sauce, unagi sauce. 8 pcs.'
        },
        price: 45000,
        image: '/images/menu/4.png',
    },
    {
        id: 5,
        category: 'rolls',
        name: { ru: 'Запечённая Филадельфия', uz: 'Pishirilgan Filadelfiya', en: 'Baked Philadelphia' },
        desc: {
            ru: 'лосось, сливочный сыр, огурец, розовый соус, унаги соус, тобико. 8 шт.',
            uz: 'losos, kremsi pishloq, bodring, pushti sous, unagi sousi, tobiko. 8 dona.',
            en: 'salmon, cream cheese, cucumber, pink sauce, unagi sauce, tobiko. 8 pcs.'
        },
        price: 50000,
        image: '/images/menu/5.png',
    },
    {
        id: 6,
        category: 'rolls',
        name: { ru: 'Запечённый угорь', uz: 'Pishirilgan ilonbaliq', en: 'Baked Eel' },
        desc: {
            ru: 'угорь, сливочный сыр, огурец, розовый соус, унаги соус. 8 шт.',
            uz: 'ilonbaliq, kremsi pishloq, bodring, pushti sous, unagi sousi. 8 dona.',
            en: 'eel, cream cheese, cucumber, pink sauce, unagi sauce. 8 pcs.'
        },
        price: 45000,
        image: '/images/menu/6.png',
    },
    {
        id: 7,
        category: 'rolls',
        name: { ru: 'Запечённая Калифорния', uz: 'Pishirilgan Kaliforniya', en: 'Baked California' },
        desc: {
            ru: 'краб, сливочный сыр, огурец, розовый соус, унаги соус, тобико. 8 шт.',
            uz: 'krab, kremsi pishloq, bodring, pushti sous, unagi sousi, tobiko. 8 dona.',
            en: 'crab, cream cheese, cucumber, pink sauce, unagi sauce, tobiko. 8 pcs.'
        },
        price: 48000,
        image: '/images/menu/7.png',
    },
    {
        id: 8,
        category: 'rolls',
        name: { ru: 'Запечённая курица', uz: 'Pishirilgan tovuq', en: 'Baked Chicken' },
        desc: {
            ru: 'курица, сливочный сыр, огурец, сырный соус, унаги соус. 8 шт.',
            uz: 'tovuq, kremsi pishloq, bodring, pishloqli sous, unagi sousi. 8 dona.',
            en: 'chicken, cream cheese, cucumber, cheese sauce, unagi sauce. 8 pcs.'
        },
        price: 35000,
        image: '/images/menu/8.png',
    },
    {
        id: 9,
        category: 'rolls',
        name: { ru: 'Дракон', uz: 'Ajdaho', en: 'Dragon' },
        desc: { ru: '8 шт.', uz: '8 dona.', en: '8 pcs.' },
        price: 52000,
        image: '/images/menu/9.png',
    },
    {
        id: 10,
        category: 'rolls',
        name: { ru: 'Креветочный темпура', uz: 'Krevetka tempura', en: 'Shrimp Tempura' },
        desc: {
            ru: 'креветка, сливочный сыр, огурец, унаги соус. 8 шт.',
            uz: 'krevetka, kremsi pishloq, bodring, unagi sousi. 8 dona.',
            en: 'shrimp, cream cheese, cucumber, unagi sauce. 8 pcs.'
        },
        price: 48000,
        image: '/images/menu/10.png',
    },
    {
        id: 11,
        category: 'rolls',
        name: { ru: 'Курица темпура', uz: 'Tovuq tempura', en: 'Chicken Tempura' },
        desc: {
            ru: 'курица, сливочный сыр, огурец, унаги соус. 8 шт.',
            uz: 'tovuq, kremsi pishloq, bodring, unagi sousi. 8 dona.',
            en: 'chicken, cream cheese, cucumber, unagi sauce. 8 pcs.'
        },
        price: 38000,
        image: '/images/menu/11.png',
    },
    {
        id: 12,
        category: 'rolls',
        name: { ru: 'Филадельфия темпура', uz: 'Filadelfiya tempura', en: 'Philadelphia Tempura' },
        desc: {
            ru: 'лосось, сливочный сыр, огурец, унаги соус. 8 шт.',
            uz: 'losos, kremsi pishloq, bodring, unagi sousi. 8 dona.',
            en: 'salmon, cream cheese, cucumber, unagi sauce. 8 pcs.'
        },
        price: 46000,
        image: '/images/menu/12.png',
    },
    {
        id: 13,
        category: 'rolls',
        name: { ru: 'Спайс темпура', uz: 'Spice tempura', en: 'Spicy Tempura' },
        desc: {
            ru: 'курица, краб, огурец, спайси соус. 8 шт.',
            uz: 'tovuq, krab, bodring, spice sousi. 8 dona.',
            en: 'chicken, crab, cucumber, spicy sauce. 8 pcs.'
        },
        price: 42000,
        image: '/images/menu/13.png',
    },
    {
        id: 14,
        category: 'rolls',
        name: { ru: 'Туна темпура', uz: 'Tuna tempura', en: 'Tuna Tempura' },
        desc: { ru: '8 шт.', uz: '8 dona.', en: '8 pcs.' },
        price: 46000,
        image: '/images/menu/14.png',
    },
    {
        id: 15,
        category: 'rolls',
        name: { ru: 'Калифорния с копчёным лососем', uz: 'Dudlangan lososli Kaliforniya', en: 'California with Smoked Salmon' },
        desc: {
            ru: 'копчёный лосось, огурец, сливочный сыр, тобико. 8 шт.',
            uz: 'dudlangan losos, bodring, kremsi pishloq, tobiko. 8 dona.',
            en: 'smoked salmon, cucumber, cream cheese, tobiko. 8 pcs.'
        },
        price: 60000,
        image: '/images/menu/15.png',
    },
    {
        id: 16,
        category: 'rolls',
        name: { ru: 'Калифорния с креветкой', uz: 'Krevetkali Kaliforniya', en: 'California with Shrimp' },
        desc: {
            ru: 'креветка, тобико, сыр, огурец. 8 шт.',
            uz: 'krevetka, tobiko, pishloq, bodring. 8 dona.',
            en: 'shrimp, tobiko, cheese, cucumber. 8 pcs.'
        },
        price: 54000,
        image: '/images/menu/16.png',
    },
    {
        id: 17,
        category: 'rolls',
        name: { ru: 'Калифорния с угрём', uz: 'Ilonbaliqli Kaliforniya', en: 'California with Eel' },
        desc: {
            ru: 'угорь, тобико, сыр, огурец. 8 шт.',
            uz: 'ilonbaliq, tobiko, pishloq, bodring. 8 dona.',
            en: 'eel, tobiko, cheese, cucumber. 8 pcs.'
        },
        price: 55000,
        image: '/images/menu/17.png',
    },
    {
        id: 18,
        category: 'rolls',
        name: { ru: 'Филадельфия классик', uz: 'Filadelfiya klassik', en: 'Philadelphia Classic' },
        desc: {
            ru: 'лосось, сливочный сыр, огурец. 8 шт.',
            uz: 'losos, kremsi pishloq, bodring. 8 dona.',
            en: 'salmon, cream cheese, cucumber. 8 pcs.'
        },
        price: 75000,
        image: '/images/menu/18.png',
    },
    {
        id: 19,
        category: 'rolls',
        name: { ru: 'Филадельфия лайт', uz: 'Filadelfiya layt', en: 'Philadelphia Light' },
        desc: {
            ru: 'лосось, сыр, огурец. 8 шт.',
            uz: 'losos, pishloq, bodring. 8 dona.',
            en: 'salmon, cheese, cucumber. 8 pcs.'
        },
        price: 55000,
        image: '/images/menu/19.png',
    },
    {
        id: 20,
        category: 'rolls',
        name: { ru: 'Сальмон крем', uz: 'Salmon krem', en: 'Salmon Cream' },
        desc: {
            ru: 'авокадо, угорь, лосось, сливочный сыр. 8 шт.',
            uz: 'avokado, ilonbaliq, losos, kremsi pishloq. 8 dona.',
            en: 'avocado, eel, salmon, cream cheese. 8 pcs.'
        },
        price: 85000,
        image: '/images/menu/20.png',
    },
    {
        id: 21,
        category: 'rolls',
        name: { ru: 'Каппа маки', uz: 'Kappa maki', en: 'Kappa Maki' },
        desc: {
            ru: 'рис, огурец, нори. 8 шт.',
            uz: 'guruch, bodring, nori. 8 dona.',
            en: 'rice, cucumber, nori. 8 pcs.'
        },
        price: 15000,
        image: '/images/menu/21.png',
    },
    {
        id: 22,
        category: 'rolls',
        name: { ru: 'Краб маки', uz: 'Krab maki', en: 'Crab Maki' },
        desc: {
            ru: 'рис, краб, нори. 8 шт.',
            uz: 'guruch, krab, nori. 8 dona.',
            en: 'rice, crab, nori. 8 pcs.'
        },
        price: 20000,
        image: '/images/menu/22.png',
    },
    {
        id: 23,
        category: 'rolls',
        name: { ru: 'Сяке маки', uz: 'Syake maki', en: 'Sake Maki' },
        desc: {
            ru: 'рис, лосось, нори. 8 шт.',
            uz: 'guruch, losos, nori. 8 dona.',
            en: 'rice, salmon, nori. 8 pcs.'
        },
        price: 20000,
        image: '/images/menu/23.png',
    },
    {
        id: 24,
        category: 'rolls',
        name: { ru: 'Туна маки', uz: 'Tuna maki', en: 'Tuna Maki' },
        desc: {
            ru: 'рис, тунец, нори. 8 шт.',
            uz: 'guruch, tunes, nori. 8 dona.',
            en: 'rice, tuna, nori. 8 pcs.'
        },
        price: 20000,
        image: '/images/menu/24.png',
    },
    {
        id: 25,
        category: 'rolls',
        name: { ru: 'Мини-ролл лосось', uz: 'Mini-roll losos', en: 'Mini Salmon Roll' },
        desc: {
            ru: 'лосось, рис, сливочный сыр. 8 шт.',
            uz: 'losos, guruch, kremsi pishloq. 8 dona.',
            en: 'salmon, rice, cream cheese. 8 pcs.'
        },
        price: 35000,
        image: '/images/menu/25.png',
    },
    {
        id: 26,
        category: 'rolls',
        name: { ru: 'Мини-ролл краб', uz: 'Mini-roll krab', en: 'Mini Crab Roll' },
        desc: {
            ru: 'краб, рис, сливочный сыр. 8 шт.',
            uz: 'krab, guruch, kremsi pishloq. 8 dona.',
            en: 'crab, rice, cream cheese. 8 pcs.'
        },
        price: 30000,
        image: '/images/menu/26.png',
    },
    {
        id: 27,
        category: 'rolls',
        name: { ru: 'Канада', uz: 'Kanada', en: 'Canada' },
        desc: {
            ru: 'угорь, сыр, огурец, унаги соус, кунжут. 8 шт.',
            uz: 'ilonbaliq, pishloq, bodring, unagi sousi, kunjut. 8 dona.',
            en: 'eel, cheese, cucumber, unagi sauce, sesame. 8 pcs.'
        },
        price: 75000,
        image: '/images/menu/27.png',
    },
    {
        id: 28,
        category: 'rolls',
        name: { ru: 'Бангкок', uz: 'Bangkok', en: 'Bangkok' },
        desc: {
            ru: 'угорь, креветка, сыр, огурец, унаги соус, кунжут. 8 шт.',
            uz: 'ilonbaliq, krevetka, pishloq, bodring, unagi sousi, kunjut. 8 dona.',
            en: 'eel, shrimp, cheese, cucumber, unagi sauce, sesame. 8 pcs.'
        },
        price: 80000,
        image: '/images/menu/28.png',
    },
    {
        id: 29,
        category: 'rolls',
        name: { ru: 'Синсай', uz: 'Sinsay', en: 'Sinsay' },
        desc: {
            ru: 'краб, курица, сыр, огурец. 8 шт.',
            uz: 'krab, tovuq, pishloq, bodring. 8 dona.',
            en: 'crab, chicken, cheese, cucumber. 8 pcs.'
        },
        price: 50000,
        image: '/images/menu/29.png',
    },
    {
        id: 30,
        category: 'rolls',
        name: { ru: 'Сливочный тунец с кунжутом', uz: 'Kunjutli kremsi tunes', en: 'Creamy Tuna with Sesame' },
        desc: {
            ru: 'тунец, сыр, огурец, кунжут. 8 шт.',
            uz: 'tunes, pishloq, bodring, kunjut. 8 dona.',
            en: 'tuna, cheese, cucumber, sesame. 8 pcs.'
        },
        price: 50000,
        image: '/images/menu/30.png',
    },
    {
        id: 31,
        category: 'rolls',
        name: { ru: 'Спайси грин', uz: 'Spicy green', en: 'Spicy Green' },
        desc: {
            ru: 'сыр, огурец, укроп, спайси соус. 8 шт.',
            uz: 'pishloq, bodring, ukrop, spice sousi. 8 dona.',
            en: 'cheese, cucumber, dill, spicy sauce. 8 pcs.'
        },
        price: 35000,
        image: '/images/menu/31.png',
    },
    {
        id: 32,
        category: 'rolls',
        name: { ru: 'Овощной ролл', uz: 'Sabzavotli roll', en: 'Vegetable Roll' },
        desc: {
            ru: 'айсберг, огурец, сладкий перец, помидор, зелёный лук. 8 шт.',
            uz: 'aysberg, bodring, shirin qalampir, pomidor, ko\'k piyoz. 8 dona.',
            en: 'iceberg, cucumber, bell pepper, tomato, green onion. 8 pcs.'
        },
        price: 30000,
        image: '/images/menu/32.png',
    },
    {
        id: 33,
        category: 'rolls',
        name: { ru: 'Ролл Кирин', uz: 'Kirin roll', en: 'Kirin Roll' },
        desc: {
            ru: 'курица, огурец, сливочный сыр, тобико. 8 шт.',
            uz: 'tovuq, bodring, kremsi pishloq, tobiko. 8 dona.',
            en: 'chicken, cucumber, cream cheese, tobiko. 8 pcs.'
        },
        price: 35000,
        image: '/images/menu/33.png',
    },
    {
        id: 34,
        category: 'rolls',
        name: { ru: 'Голден микс', uz: 'Golden mix', en: 'Golden Mix' },
        desc: {
            ru: 'лосось — 2 шт., угорь — 2 шт., тунец — 2 шт., копчёный лосось — 2 шт.',
            uz: 'losos — 2 dona, ilonbaliq — 2 dona, tunes — 2 dona, dudlangan losos — 2 dona.',
            en: 'salmon — 2 pcs., eel — 2 pcs., tuna — 2 pcs., smoked salmon — 2 pcs.'
        },
        price: 78000,
        image: '/images/menu/34.png',
    },
    {
        id: 35,
        category: 'rolls',
        name: { ru: 'Ролл Сакура', uz: 'Sakura roll', en: 'Sakura Roll' },
        desc: {
            ru: 'лосось, сливочный сыр, авокадо. 8 шт.',
            uz: 'losos, kremsi pishloq, avokado. 8 dona.',
            en: 'salmon, cream cheese, avocado. 8 pcs.'
        },
        price: 80000,
        image: '/images/menu/35.png',
    },
    {
        id: 36,
        category: 'rolls',
        name: { ru: 'Акира', uz: 'Akira', en: 'Akira' },
        desc: {
            ru: 'краб, авокадо, тобико. 8 шт.',
            uz: 'krab, avokado, tobiko. 8 dona.',
            en: 'crab, avocado, tobiko. 8 pcs.'
        },
        price: 70000,
        image: '/images/menu/36.png',
    },

    // ================= СЕТЫ =================
    {
        id: 101,
        category: 'sets',
        name: { ru: 'Сет студенческий', uz: 'Talabalar to\'plami', en: 'Student Set' },
        desc: {
            ru: 'запечённая курица, запечённый лосось, Каппа маки, чесночный хлеб, Coca-Cola 1 литр.',
            uz: 'pishirilgan tovuq, pishirilgan losos, Kappa maki, sarimsoqli non, Coca-Cola 1 litr.',
            en: 'baked chicken, baked salmon, Kappa maki, garlic bread, Coca-Cola 1 liter.'
        },
        price: 99000,
        image: '/images/menu/101.png',
    },
    {
        id: 102,
        category: 'sets',
        name: { ru: 'Сет мини', uz: 'Mini to\'plam', en: 'Mini Set' },
        desc: {
            ru: 'запечённая курица, Филадельфия лайт, мини-ролл краб. 24 шт. На 2–3 человека.',
            uz: 'pishirilgan tovuq, Filadelfiya layt, mini-roll krab. 24 dona. 2–3 kishi uchun.',
            en: 'baked chicken, Philadelphia light, mini crab roll. 24 pcs. For 2–3 people.'
        },
        price: 90000,
        image: '/images/menu/102.png',
    },
    {
        id: 103,
        category: 'sets',
        name: { ru: 'Сет Фрэнс', uz: 'Frens to\'plami', en: 'Friends Set' },
        desc: {
            ru: 'запечённый угорь, Филадельфия темпура. 24 шт. На 2–3 человека.',
            uz: 'pishirilgan ilonbaliq, Filadelfiya tempura. 24 dona. 2–3 kishi uchun.',
            en: 'baked eel, Philadelphia tempura. 24 pcs. For 2–3 people.'
        },
        price: 120000,
        image: '/images/menu/103.png',
    },
    {
        id: 104,
        category: 'sets',
        name: { ru: 'Сет запечённый', uz: 'Pishirilgan to\'plam', en: 'Baked Set' },
        desc: {
            ru: 'запечённая курица, запечённый лосось, запечённый угорь, запечённый Цезарь. 32 шт. На 3–4 человека.',
            uz: 'pishirilgan tovuq, pishirilgan losos, pishirilgan ilonbaliq, pishirilgan Sezar. 32 dona. 3–4 kishi uchun.',
            en: 'baked chicken, baked salmon, baked eel, baked Caesar. 32 pcs. For 3–4 people.'
        },
        price: 150000,
        image: '/images/menu/104.png',
    },
    {
        id: 105,
        category: 'sets',
        name: { ru: 'Сет жареный', uz: 'Qovurilgan to\'plam', en: 'Fried Set' },
        desc: {
            ru: 'Филадельфия темпура, курица темпура, спайси темпура, креветки темпура. 32 шт. На 3–4 человека.',
            uz: 'Filadelfiya tempura, tovuq tempura, spice tempura, krevetka tempura. 32 dona. 3–4 kishi uchun.',
            en: 'Philadelphia tempura, chicken tempura, spicy tempura, shrimp tempura. 32 pcs. For 3–4 people.'
        },
        price: 160000,
        image: '/images/menu/105.png',
    },
    {
        id: 106,
        category: 'sets',
        name: { ru: 'Сет Ред микс', uz: 'Red mix to\'plami', en: 'Red Mix Set' },
        desc: {
            ru: 'Филадельфия классик, Калифорния с копчёным лососем, запечённый лосось, мини-ролл лосось. 32 шт. На 2–3 человека.',
            uz: 'Filadelfiya klassik, dudlangan lososli Kaliforniya, pishirilgan losos, mini-roll losos. 32 dona. 2–3 kishi uchun.',
            en: 'Philadelphia classic, California with smoked salmon, baked salmon, mini salmon roll. 32 pcs. For 2–3 people.'
        },
        price: 200000,
        image: '/images/menu/106.png',
    },
    {
        id: 107,
        category: 'sets',
        name: { ru: 'Сет Фэмили', uz: 'Family to\'plami', en: 'Family Set' },
        desc: {
            ru: 'Калифорния с угрём, Филадельфия лайт, Каппа маки, запечённый тунец, спайси темпура, Кирин. 48 шт. На 4–6 человек.',
            uz: 'Ilonbaliqli Kaliforniya, Filadelfiya layt, Kappa maki, pishirilgan tunes, spice tempura, Kirin. 48 dona. 4–6 kishi uchun.',
            en: 'California with eel, Philadelphia light, Kappa maki, baked tuna, spicy tempura, Kirin. 48 pcs. For 4–6 people.'
        },
        price: 230000,
        image: '/images/menu/107.png',
    },
    {
        id: 108,
        category: 'sets',
        name: { ru: 'Сет Лав', uz: 'Love to\'plami', en: 'Love Set' },
        desc: {
            ru: 'запечённая курица, запечённый тунец, Филадельфия темпура, сливочный тунец с кунжутом, Каппа маки. 40 шт. На 4–5 человек.',
            uz: 'pishirilgan tovuq, pishirilgan tunes, Filadelfiya tempura, kunjutli kremsi tunes, Kappa maki. 40 dona. 4–5 kishi uchun.',
            en: 'baked chicken, baked tuna, Philadelphia tempura, creamy tuna with sesame, Kappa maki. 40 pcs. For 4–5 people.'
        },
        price: 250000,
        image: '/images/menu/108.png',
    },

    // ================= ЗАКУСКИ =================
    {
        id: 201,
        category: 'snacks',
        name: { ru: 'Чесночный хлеб', uz: 'Sarimsoqli non', en: 'Garlic Bread' },
        desc: {
            ru: 'сыр, майонез, укроп. Запечённый в печи.',
            uz: 'pishloq, mayonez, ukrop. Pechda pishirilgan.',
            en: 'cheese, mayonnaise, dill. Baked in the oven.'
        },
        price: 15000,
        image: '/images/menu/201.png',
    },
    {
        id: 202,
        category: 'snacks',
        name: { ru: 'Картофель фри', uz: 'Fri kartoshka', en: 'French Fries' },
        desc: {
            ru: 'картофель, соль.',
            uz: 'kartoshka, tuz.',
            en: 'potato, salt.'
        },
        price: 15000,
        image: '/images/menu/202.png',
    },
    {
        id: 203,
        category: 'snacks',
        name: { ru: 'Картофель по-деревенски', uz: 'Qishloqcha kartoshka', en: 'Country Style Potatoes' },
        desc: {
            ru: 'картофель, специи, растительное масло.',
            uz: 'kartoshka, ziravorlar, o\'simlik yog\'i.',
            en: 'potato, spices, vegetable oil.'
        },
        price: 15000,
        image: '/images/menu/203.png',
    },
    {
        id: 204,
        category: 'snacks',
        name: { ru: 'Ракушка (запечённые мидии)', uz: 'Chig\'anoq (pishirilgan midiya)', en: 'Shell (Baked Mussels)' },
        desc: {
            ru: 'мидии, розовый соус, сыр, моцарелла, унаги соус, лимон. 5 шт.',
            uz: 'midiya, pushti sous, pishloq, moxarella, unagi sousi, limon. 5 dona.',
            en: 'mussels, pink sauce, cheese, mozzarella, unagi sauce, lemon. 5 pcs.'
        },
        price: 50000,
        image: '/images/menu/204.png',
    },
    {
        id: 205,
        category: 'snacks',
        name: { ru: 'Креветка жареная в кляре со спайси соусом', uz: 'Spice sousli qovurilgan krevetka', en: 'Fried Shrimp in Batter with Spicy Sauce' },
        desc: {
            ru: 'креветка, спайси соус, кляр. 5 шт.',
            uz: 'krevetka, spice sousi, klyar. 5 dona.',
            en: 'shrimp, spicy sauce, batter. 5 pcs.'
        },
        price: 65000,
        image: '/images/menu/205.png',
    },

    // ================= СУПЫ =================
    {
        id: 301,
        category: 'soups',
        name: { ru: 'Том Ям', uz: 'Tom Yam', en: 'Tom Yum' },
        desc: {
            ru: 'креветка, грибы шиитаке, кокосовое молоко, помидоры черри, листья каффир-лайма, паста Том Ям, лайм.',
            uz: 'krevetka, shiitake qo\'ziqorinlari, kokos suti, cherri pomidorlari, kaffir laym barglari, Tom Yam pastasi, laym.',
            en: 'shrimp, shiitake mushrooms, coconut milk, cherry tomatoes, kaffir lime leaves, Tom Yum paste, lime.'
        },
        price: 50000,
        image: '/images/menu/301.png',
    },
    {
        id: 302,
        category: 'soups',
        name: { ru: 'Рамен острый азиатский', uz: 'Achchiq Osiyo ramen', en: 'Spicy Asian Ramen' },
        desc: {
            ru: 'пшеничная лапша, рамен, куриное филе, яйцо аджитама, грибы шиитаке, зелёный лук, кукуруза, острый соус, корейский сыр, кунжут.',
            uz: 'bug\'doy ugra, ramen, tovuq file, ajitama tuxumi, shiitake qo\'ziqorinlari, ko\'k piyoz, makkajo\'xori, achchiq sous, koreys pishlog\'i, kunjut.',
            en: 'wheat noodles, ramen, chicken fillet, ajitama egg, shiitake mushrooms, green onion, corn, spicy sauce, Korean cheese, sesame.'
        },
        price: 40000,
        image: '/images/menu/302.png',
    },

    // ================= ВОК =================
    {
        id: 401,
        category: 'wok',
        name: { ru: 'Домашняя лапша с овощами', uz: 'Sabzavotli uy ugra', en: 'Homemade Noodles with Vegetables' },
        desc: { ru: 'Основа для ВОК.', uz: 'VOK uchun asos.', en: 'Base for WOK.' },
        price: 20000,
        image: '/images/menu/401.png',
    },
    {
        id: 402,
        category: 'wok',
        name: { ru: 'Яичная лапша с овощами', uz: 'Tuxumli ugra sabzavotlar bilan', en: 'Egg Noodles with Vegetables' },
        desc: { ru: 'Основа для ВОК.', uz: 'VOK uchun asos.', en: 'Base for WOK.' },
        price: 22000,
        image: '/images/menu/402.png',
    },
    {
        id: 403,
        category: 'wok',
        name: { ru: 'Гречневая лапша с овощами', uz: 'Grek yong\'oqli ugra sabzavotlar bilan', en: 'Buckwheat Noodles with Vegetables' },
        desc: { ru: 'Основа для ВОК.', uz: 'VOK uchun asos.', en: 'Base for WOK.' },
        price: 22000,
        image: '/images/menu/403.png',
    },
    {
        id: 404,
        category: 'wok',
        name: { ru: 'Пшеничная лапша', uz: 'Bug\'doy ugra', en: 'Wheat Noodles' },
        desc: { ru: 'Основа для ВОК.', uz: 'VOK uchun asos.', en: 'Base for WOK.' },
        price: 22000,
        image: '/images/menu/404.png',
    },
    {
        id: 405,
        category: 'wok',
        name: { ru: 'Рис с овощами', uz: 'Sabzavotli guruch', en: 'Rice with Vegetables' },
        desc: { ru: 'Основа для ВОК.', uz: 'VOK uchun asos.', en: 'Base for WOK.' },
        price: 18000,
        image: '/images/menu/405.png',
    },
    {
        id: 406,
        category: 'wok',
        name: { ru: 'Говядина', uz: 'Mol go\'shti', en: 'Beef' },
        desc: { ru: 'Дополнительный ингредиент для ВОК.', uz: 'VOK uchun qo\'shimcha ingredient.', en: 'Additional ingredient for WOK.' },
        price: 12000,
        image: '/images/menu/406.png',
    },
    {
        id: 407,
        category: 'wok',
        name: { ru: 'Курица', uz: 'Tovuq', en: 'Chicken' },
        desc: { ru: 'Дополнительный ингредиент для ВОК.', uz: 'VOK uchun qo\'shimcha ingredient.', en: 'Additional ingredient for WOK.' },
        price: 5000,
        image: '/images/menu/407.png',
    },
    {
        id: 408,
        category: 'wok',
        name: { ru: 'Шампиньоны', uz: 'Shampinyonlar', en: 'Champignons' },
        desc: { ru: 'Дополнительный ингредиент для ВОК.', uz: 'VOK uchun qo\'shimcha ingredient.', en: 'Additional ingredient for WOK.' },
        price: 7000,
        image: '/images/menu/408.png',
    },
    {
        id: 409,
        category: 'wok',
        name: { ru: 'Древесные грибы', uz: 'Yog\'och qo\'ziqorinlari', en: 'Wood Ear Mushrooms' },
        desc: { ru: 'Дополнительный ингредиент для ВОК.', uz: 'VOK uchun qo\'shimcha ingredient.', en: 'Additional ingredient for WOK.' },
        price: 5000,
        image: '/images/menu/409.png',
    },
    {
        id: 410,
        category: 'wok',
        name: { ru: 'Креветка', uz: 'Krevetka', en: 'Shrimp' },
        desc: { ru: 'Дополнительный ингредиент для ВОК.', uz: 'VOK uchun qo\'shimcha ingredient.', en: 'Additional ingredient for WOK.' },
        price: 25000,
        image: '/images/menu/410.png',
    },
    {
        id: 411,
        category: 'wok',
        name: { ru: 'Лосось', uz: 'Losos', en: 'Salmon' },
        desc: { ru: 'Дополнительный ингредиент для ВОК.', uz: 'VOK uchun qo\'shimcha ingredient.', en: 'Additional ingredient for WOK.' },
        price: 37000,
        image: '/images/menu/411.png',
    },
    {
        id: 412,
        category: 'wok',
        name: { ru: 'Острый (пикантный) соус', uz: 'Achchiq (pikant) sous', en: 'Spicy (Piquant) Sauce' },
        desc: { ru: 'Соус для ВОК.', uz: 'VOK uchun sous.', en: 'Sauce for WOK.' },
        price: 3000,
        image: '/images/menu/412.png',
    },
    {
        id: 413,
        category: 'wok',
        name: { ru: 'Кисло-сладкий (классический) соус', uz: 'Shirin-nordon (klassik) sous', en: 'Sweet and Sour (Classic) Sauce' },
        desc: { ru: 'Соус для ВОК.', uz: 'VOK uchun sous.', en: 'Sauce for WOK.' },
        price: 3000,
        image: '/images/menu/413.png',
    },
    {
        id: 414,
        category: 'wok',
        name: { ru: 'Терияки (насыщенный) соус', uz: 'Teriyaki (to\'yingan) sous', en: 'Teriyaki (Rich) Sauce' },
        desc: { ru: 'Соус для ВОК.', uz: 'VOK uchun sous.', en: 'Sauce for WOK.' },
        price: 3000,
        image: '/images/menu/414.png',
    },

    // ================= САЛАТЫ =================
    {
        id: 501,
        category: 'salads',
        name: { ru: 'Салат свежий', uz: 'Yangi salat', en: 'Fresh Salad' },
        desc: {
            ru: 'помидор, огурец, болгарский перец, зелень.',
            uz: 'pomidor, bodring, bolgar qalampiri, ko\'katlar.',
            en: 'tomato, cucumber, bell pepper, greens.'
        },
        price: 20000,
        image: '/images/menu/501.png',
    },
    {
        id: 502,
        category: 'salads',
        name: { ru: 'Салат Цезарь', uz: 'Sezar salati', en: 'Caesar Salad' },
        desc: {
            ru: 'айсберг, курица, сухарики, помидор, перепелиные яйца, майонез.',
            uz: 'aysberg, tovuq, krutonlar, pomidor, bedana tuxumlari, mayonez.',
            en: 'iceberg, chicken, croutons, tomato, quail eggs, mayonnaise.'
        },
        price: 35000,
        image: '/images/menu/502.png',
    },
    {
        id: 503,
        category: 'salads',
        name: { ru: 'Мужской каприз', uz: 'Erkaklar injiqligi', en: 'Men\'s Caprice' },
        desc: {
            ru: 'колбаса, ветчина, индейка, сыр, свежий огурец, зелёный горошек, майонез.',
            uz: 'kolbasa, vetchina, kurka go\'shti, pishloq, yangi bodring, ko\'k no\'xat, mayonez.',
            en: 'sausage, ham, turkey, cheese, fresh cucumber, green peas, mayonnaise.'
        },
        price: 30000,
        image: '/images/menu/503.png',
    },
    {
        id: 504,
        category: 'salads',
        name: { ru: 'Хрустящие баклажаны', uz: 'Xrustyashie baklajany', en: 'Crispy Eggplants' },
        desc: {
            ru: 'баклажаны, крахмал, творожный сыр, сладко-острый соус, кунжут, сироп, лёгкая карамель.',
            uz: 'baklajanlar, kraxmal, tvorogli pishloq, shirin-achchiq sous, kunjut, sirop, yengil karamel.',
            en: 'eggplants, starch, cottage cheese, sweet and spicy sauce, sesame, syrup, light caramel.'
        },
        price: 35000,
        image: '/images/menu/504.png',
    },
    {
        id: 505,
        category: 'salads',
        name: { ru: 'Греческий салат', uz: 'Gretsiya salati', en: 'Greek Salad' },
        desc: {
            ru: 'сыр фета, маслины, оливки, помидор, огурец, болгарский перец, листья салата, оливковое масло, заправка.',
            uz: 'feta pishlog\'i, zaytunlar, olivkalar, pomidor, bodring, bolgar qalampiri, salat barglari, zaytun moyi, sous.',
            en: 'feta cheese, olives, black olives, tomato, cucumber, bell pepper, lettuce leaves, olive oil, dressing.'
        },
        price: 30000,
        image: '/images/menu/505.png',
    },
    {
        id: 506,
        category: 'salads',
        name: { ru: 'Оливье', uz: 'Olivier', en: 'Olivier' },
        desc: {
            ru: 'картофель, морковь, колбаса, яйцо, горошек, майонез.',
            uz: 'kartoshka, sabzi, kolbasa, tuxum, no\'xat, mayonez.',
            en: 'potato, carrot, sausage, egg, peas, mayonnaise.'
        },
        price: 25000,
        image: '/images/menu/506.png',
    },
    {
        id: 507,
        category: 'salads',
        name: { ru: 'Французский салат', uz: 'Fransuz salati', en: 'French Salad' },
        desc: {
            ru: 'свёкла, колбаса, капуста, огурец, чипсы, горох, майонез.',
            uz: 'lavlagi, kolbasa, karam, bodring, chipslar, no\'xat, mayonez.',
            en: 'beetroot, sausage, cabbage, cucumber, chips, peas, mayonnaise.'
        },
        price: 28000,
        image: '/images/menu/507.png',
    }
];
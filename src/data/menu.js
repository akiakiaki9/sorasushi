export const CATEGORIES = [
    { id: 'all', name: 'Все', emoji: '🍣' },
    { id: 'rolls', name: 'Роллы', emoji: '🍣' },
    { id: 'sets', name: 'Сеты', emoji: '🍱' },
    { id: 'drinks', name: 'Напитки', emoji: '🥤' },
    { id: 'soups', name: 'Супы', emoji: '🍜' },
];

export const menuData = [
    {
        id: 1,
        category: 'rolls',
        name: {
            ru: 'Сливочный Куисей',
            uz: 'Kremsi Kuysey',
            en: 'Creamy Quisey'
        },
        desc: {
            ru: 'Сливочный сыр, копчёный лосось, огурец, масаго. 8 шт.',
            uz: 'Kremsi pishloq, dudlangan losos, bodring, masago. 8 dona.',
            en: 'Cream cheese, smoked salmon, cucumber, masago. 8 pcs.'
        },
        price: 85000,
        image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=600&auto=format&fit=crop',
    },
    {
        id: 2,
        category: 'rolls',
        name: { ru: 'Сливочный Сальмон', uz: 'Kremsi Salmon', en: 'Creamy Salmon' },
        desc: {
            ru: 'Лосось, сливочный сыр, салат айсберг. 8 шт.',
            uz: 'Losos, kremsi pishloq, aysberg salati. 8 dona.',
            en: 'Salmon, cream cheese, iceberg lettuce. 8 pcs.'
        },
        price: 90000,
        image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?q=80&w=600&auto=format&fit=crop',
    },
    {
        id: 3,
        category: 'rolls',
        name: { ru: 'Ролл Цезарь', uz: 'Sezar Roll', en: 'Caesar Roll' },
        desc: {
            ru: 'Курица, помидор, соус Цезарь, сыр моцарелла, салат айсберг. 8 шт.',
            uz: 'Tovuq, pomidor, Sezar sousi, moxarella pishloqi, aysberg salati. 8 dona.',
            en: 'Chicken, tomato, Caesar sauce, mozzarella cheese, iceberg lettuce. 8 pcs.'
        },
        price: 80000,
        image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=600&auto=format&fit=crop',
    },
    {
        id: 4,
        category: 'sets',
        name: { ru: 'Сет «Токио»', uz: 'Tokio to\'plami', en: 'Tokyo Set' },
        desc: {
            ru: 'Ассорти из 32 кусочков. Идеально для компании.',
            uz: '32 dona assorti. Kompaniya uchun ideal.',
            en: 'Assorted 32 pieces. Perfect for a company.'
        },
        price: 250000,
        image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=600&auto=format&fit=crop',
    },
];
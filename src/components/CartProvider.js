'use client';

import { createContext, useContext, useEffect, useRef, useState } from 'react';

const CartContext = createContext();

export default function CartProvider({ children }) {
    const [cart, setCart] = useState([]);
    const [isOpen, setIsOpen] = useState(false);
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    const loadedRef = useRef(false);

    useEffect(() => {
        const timer = window.setTimeout(() => {
            const saved = localStorage.getItem('sora-cart');
            if (saved) {
                try {
                    setCart(JSON.parse(saved));
                } catch (e) {
                    localStorage.removeItem('sora-cart');
                }
            }
            loadedRef.current = true;
        }, 0);
        return () => window.clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (loadedRef.current) {
            localStorage.setItem('sora-cart', JSON.stringify(cart));
        }
    }, [cart]);

    const addToCart = (item) => {
        setCart((prev) => {
            const existing = prev.find((i) => i.id === item.id);
            if (existing) {
                return prev.map((i) =>
                    i.id === item.id ? { ...i, qty: i.qty + 1 } : i
                );
            }
            return [...prev, { ...item, qty: 1 }];
        });
    };

    const removeFromCart = (id) => {
        setCart((prev) => prev.filter((i) => i.id !== id));
    };

    const updateQty = (id, qty) => {
        if (qty < 1) return removeFromCart(id);
        setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)));
    };

    const clearCart = () => setCart([]);

    const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
    const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                removeFromCart,
                updateQty,
                clearCart,
                totalItems,
                totalPrice,
                isOpen,
                setIsOpen,
                isCheckoutOpen,
                setIsCheckoutOpen,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => useContext(CartContext);
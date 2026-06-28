import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

// маленький хелпер чтобы доставать корзину в компонентах
export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]); // товары в корзине
  const [isCartOpen, setCartOpen] = useState(false);

  // добавляем товар, если он уже есть — увеличиваем количество
  function addToCart(product) {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      increment(product.id);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  }

  // плюс один товар
  function increment(id) {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  // минус один товар, если остался один — удаляем из корзины
  function decrement(id) {
    const found = cart.find((item) => item.id === id);
    if (found.quantity === 1) {
      removeItem(id);
    } else {
      setCart(
        cart.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
      );
    }
  }

  // удалить товар полностью
  function removeItem(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  function openCart() {
    setCartOpen(true);
  }

  function closeCart() {
    setCartOpen(false);
  }

  // общее количество товаров и итоговая сумма
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart
    .reduce((sum, item) => sum + item.price * item.quantity, 0)
    .toFixed(2);

  const value = {
    cart,
    isCartOpen,
    addToCart,
    increment,
    decrement,
    removeItem,
    clearCart,
    openCart,
    closeCart,
    totalCount,
    totalPrice,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

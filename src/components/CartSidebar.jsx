import { useState } from "react";
import { useCart } from "../context/CartContext.jsx";
import { CloseIcon, PlusIcon, MinusIcon, TrashIcon } from "./icons/Icons.jsx";

// регулярки валидации 
const checkName = /^[A-Za-zА-Яа-яІіЇїЄєҐґ'’\-–-]+(?: [A-Za-zА-Яа-яІіЇїЄєҐґ'’\-–-]+)*$/u;
const checkPhone = /^\+380\d{9}$/;
const checkEmail = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;

const emptyForm = { name: "", phone: "", email: "" };

export default function CartSidebar() {
  const {
    cart,
    isCartOpen,
    closeCart,
    increment,
    decrement,
    removeItem,
    clearCart,
    totalPrice,
  } = useCart();

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [thankYou, setThankYou] = useState(false);

  // возвращает "", "success" или "error" для цвета рамки инпута
  function fieldState(field, value) {
    const text = value.trim();
    if (text === "") return "";

    let isValid = true;
    if (field === "name") isValid = checkName.test(text);
    if (field === "phone") isValid = checkPhone.test(text);
    if (field === "email") isValid = checkEmail.test(text);

    return isValid ? "success" : "error";
  }

  function handleChange(e) {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  }

  function isFormValid() {
    return (
      checkName.test(form.name.trim()) &&
      checkPhone.test(form.phone.trim()) &&
      checkEmail.test(form.email.trim())
    );
  }

  // "оформити замовлення" — открываем форму или алерт если корзина пуста
  function handleCheckout() {
    if (cart.length === 0) {
      alert("Ваш кошик порожній");
      return;
    }
    setForm(emptyForm);
    setCheckoutOpen(true);
  }

  // "підтвердити" — проверяем данные, показываем модалку спасибо, чистим корзину
  function handleSubmit(e) {
    e.preventDefault();
    if (!isFormValid()) {
      alert("Введите данные правильно");
      return;
    }
    setThankYou(true);
    setCheckoutOpen(false);
    setForm(emptyForm);
    clearCart();
    closeCart();
  }

  return (
    <>
      {/* темный фон за корзиной */}
      <div
        className={`overlay ${isCartOpen ? "active" : ""}`}
        onClick={closeCart}
      />

      <div className={`cart-sidebar ${isCartOpen ? "active" : ""}`}>
        <div className="cart-header">
          <h2>Shopping Cart</h2>
          <button
            type="button"
            className="close-cart icon-btn"
            aria-label="close cart"
            onClick={closeCart}
          >
            <CloseIcon />
          </button>
        </div>

        <div className="cart-content">
          <div className="cart-container">
            {cart.length === 0 && (
              <p className="cart-empty">Ваш кошик порожній</p>
            )}

            {cart.map((product) => {
              const itemTotal = (
                Math.round(product.price * product.quantity * 100) / 100
              ).toFixed(2);

              return (
                <div className="item-cart" key={product.id}>
                  <img
                    className="item-image"
                    src={product.thumbnail}
                    alt={product.title}
                  />
                  <div className="item-info">
                    <h3 className="item-title">{product.title}</h3>
                    <p className="item-price">{`$${itemTotal}`}</p>
                    <div className="counter">
                      <button
                        className="minus icon-btn"
                        aria-label="decrease"
                        onClick={() => decrement(product.id)}
                      >
                        <MinusIcon />
                      </button>
                      <span className="quantity">{product.quantity}</span>
                      <button
                        className="plus icon-btn"
                        aria-label="increase"
                        onClick={() => increment(product.id)}
                      >
                        <PlusIcon />
                      </button>
                      <button
                        className="remove-btn icon-btn"
                        aria-label="remove"
                        onClick={() => removeItem(product.id)}
                      >
                        <TrashIcon />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="cart-footer">
            <h3 id="total">{`Total: $${totalPrice}`}</h3>

            <button className="checkout-btn" onClick={handleCheckout}>
              <span>оформити замовлення</span>
            </button>
          </div>

          {checkoutOpen && (
            <div className="checkoutInput">
              <div className="checkout-header">введіть ваші данні</div>
              <div className="input-form">
                <form onSubmit={handleSubmit}>
                  <div>
                    <input
                      type="text"
                      placeholder="ім'я"
                      id="name"
                      value={form.name}
                      onChange={handleChange}
                      className={fieldState("name", form.name)}
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      placeholder="+380 "
                      id="phone"
                      value={form.phone}
                      onChange={handleChange}
                      className={fieldState("phone", form.phone)}
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="email"
                      id="email"
                      value={form.email}
                      onChange={handleChange}
                      className={fieldState("email", form.email)}
                    />
                  </div>
                  <button type="submit" className="submit">
                    підтвердити
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* модалка спасибо за заказ */}
      {thankYou && (
        <div
          className="modal-checkout show"
          onClick={(e) => {
            if (e.target === e.currentTarget) setThankYou(false);
          }}
        >
          <div className="modal-body-checkout">Дякуємо за замовлення!</div>
        </div>
      )}
    </>
  );
}

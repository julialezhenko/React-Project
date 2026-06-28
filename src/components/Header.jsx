import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { CartIcon, BurgerIcon } from "./icons/Icons.jsx";
import Logo from "../assets/img/Logo.png";

// пункты меню категорий. data-category 
// путь роутера, так каждая категория это своя страница
const categories = [
  { label: "Beauty", slug: "beauty" },
  { label: "Food", slug: "groceries" },
  { label: "Home", slug: "furniture" },
];

export default function Header() {
  const { totalCount, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header>
      <div className="header-main">
        <div className="header-left">
          <div className="logo">
            <Link to="/">
              <img src={Logo} alt="logo" />
            </Link>
          </div>

          <div className="burger-navigation">
            <button
              type="button"
              className="burger icon-btn"
              aria-label="menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <BurgerIcon />
            </button>
          </div>
        </div>

        {/* по клику на иконку показываем корзину */}
        <button
          type="button"
          className="order icon-btn"
          aria-label="cart"
          onClick={openCart}
        >
          <span className="cart-icon">
            <CartIcon />
          </span>
          <span className="cart-count">{totalCount}</span>
        </button>
      </div>

      <nav className={`navigation ${menuOpen ? "show" : ""}`} id="nav-menu">
        <ul>
          {categories.map((cat) => (
            <li key={cat.slug}>
              <NavLink
                to={`/category/${cat.slug}`}
                className="menu-item"
                onClick={() => setMenuOpen(false)}
              >
                {cat.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="my-order-header"
          onClick={() => {
            openCart();
            setMenuOpen(false);
          }}
        >
          мій кабінет
        </button>
      </nav>
    </header>
  );
}

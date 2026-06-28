import { useParams, Link, useNavigate } from "react-router-dom";
import products from "../data/products.js";
import { useCart } from "../context/CartContext.jsx";
import { ArrowLeftIcon } from "../components/icons/Icons.jsx";

// "/product/:id" — отдельная страница товара 
// показываем увеличенную картинку, описание и кнопку купить
export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, openCart } = useCart();

  const product = products.find((p) => String(p.id) === id);

  if (!product) {
    return (
      <div style={{ padding: "3rem 25px", textAlign: "center" }}>
        <h2>Товар не знайдено</h2>
        <Link className="back-link" to="/">
          <ArrowLeftIcon /> На головну
        </Link>
      </div>
    );
  }

  function handleBuy() {
    addToCart(product);
    openCart();
  }

  return (
    <>
      <button
        type="button"
        className="back-link"
        style={{ background: "none", border: "none", cursor: "pointer" }}
        onClick={() => navigate(-1)}
      >
        <ArrowLeftIcon /> Назад
      </button>

      <div className="product-page">
        <div className="product-image">
          <img src={product.thumbnail} alt={product.title} />
        </div>
        <div className="product-info">
          <h1>{product.title}</h1>
          <div className="product-category">{product.category}</div>
          <p>{product.description}</p>
          <div className="product-price">${product.price}</div>
          <button className="buy-card" onClick={handleBuy}>
            buy
          </button>
        </div>
      </div>
    </>
  );
}

import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="card" data-id={product.id}>
      {/* клик по картинке открывает страницу товара (вместо старой модалки) */}
      <Link to={`/product/${product.id}`}>
        <img
          className="card-image"
          src={product.thumbnail}
          alt={product.title}
        />
      </Link>
      <div className="card-name">{product.title}</div>
      <div className="card-description">{product.description}</div>
      <div className="card-category">{product.category}</div>
      <div className="card-price">{product.price}</div>
      <button className="buy-card" onClick={() => addToCart(product)}>
        buy
      </button>
    </div>
  );
}

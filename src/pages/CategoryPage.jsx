import { useParams } from "react-router-dom";
import products from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";

// "/category/:category" — фильтруем товары по категории из url
export default function CategoryPage() {
  const { category } = useParams();
  const filtered = products.filter((p) => p.category === category);

  return (
    <section>
      {filtered.length === 0 ? (
        <p className="cart-empty">Товарів у цій категорії не знайдено.</p>
      ) : (
        <div className="cards-container">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

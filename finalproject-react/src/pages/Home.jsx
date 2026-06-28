import products from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";

// главная "/" — показываем все товары
export default function Home() {
  return (
    <section>
      <div className="cards-container">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

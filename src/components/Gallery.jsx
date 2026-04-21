import ProductCard from "./ProductCard";
import { products } from "../data/products";

export default function Gallery() {
  return (
    <section id="gallery" className="max-w-6xl mx-auto px-4 py-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            image={product.image}
          />
        ))}
      </div>
    </section>
  );
}

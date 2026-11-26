import ProductCard from "./ProductCard";
import type { Product } from "../data/products";

type Props = {
  title: string;
  items: Product[];
  onAdd: (id: number) => void;
};

export default function ProductList({
  title,
  items,
  onAdd,
}: Props) {
  return (
    <section className="container section" id="products">
      <h2 className="section-title">{title}</h2>

      <div className="product-grid">
        {items.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAdd={onAdd}
          />
        ))}
      </div>
    </section>
  );
}
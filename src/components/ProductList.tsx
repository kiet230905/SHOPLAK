import ProductCard from "./ProductCard";
import type { Product } from "../data/products";

type Props = {
  title: string;
  items: Product[];
  onAdd: (id: number) => void;
};

export default function ProductList({ title, items, onAdd }: Props) {
  return (
    <section className="container section" id="products">
      <div className="section-heading">
        <div>
          <span className="section-subtitle">SẢN PHẨM CHẤT LƯỢNG</span>
          <h2 className="section-title">{title}</h2>
        </div>

        <span className="product-count">{items.length} sản phẩm</span>
      </div>

      {items.length > 0 ? (
        <div className="product-grid">
          {items.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={onAdd}
            />
          ))}
        </div>
      ) : (
        <div className="empty-products">
          Không tìm thấy sản phẩm phù hợp.
        </div>
      )}
    </section>
  );
}
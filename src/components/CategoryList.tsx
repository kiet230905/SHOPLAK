import type { Product } from "../data/products";

type Props = {
  products: Product[];
  selectedCategory: string;
  onSelect: (category: string) => void;
};

export default function CategoryList({
  products,
  selectedCategory,
  onSelect,
}: Props) {
  const categories = [
    {
      name: "Tất cả",
      image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=400",
    },
    ...Array.from(new Set(products.map((p) => p.category))).map((name) => {
      const product = products.find((p) => p.category === name)!;
      return { name, image: product.image };
    }),
  ];

  return (
    <section className="container section" id="categories">
      <div className="section-heading">
        <div>
          <span className="section-subtitle">KHÁM PHÁ CỬA HÀNG</span>
          <h2 className="section-title">Danh mục sản phẩm</h2>
        </div>
      </div>

      <div className="category-list">
        {categories.map((category) => (
          <button
            className={`category-card ${
              selectedCategory === category.name ? "active" : ""
            }`}
            key={category.name}
            onClick={() => onSelect(category.name)}
          >
            <img src={category.image} alt={category.name} />
            <span>{category.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
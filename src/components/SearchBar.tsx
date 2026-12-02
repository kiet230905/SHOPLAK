
import type { SortOrder } from "../utils/product";

type Props = {
  keyword: string;
  category: string;
  sort: SortOrder | "";
  categories: string[];

  inStockOnly: boolean;

  onKeywordChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: SortOrder | "") => void;
  onInStockOnlyChange: (value: boolean) => void;
};

export default function SearchBar(props: Props) {
  return (
    <div className="container search-bar">
      {/* Tìm kiếm */}
      <input
        type="text"
        placeholder="Tìm sản phẩm..."
        value={props.keyword}
        onChange={(e) =>
          props.onKeywordChange(e.target.value)
        }
      />

      {/* Lọc danh mục */}
      <select
        value={props.category}
        onChange={(e) =>
          props.onCategoryChange(e.target.value)
        }
      >
        <option value="">Tất cả danh mục</option>

        {props.categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      {/* Sắp xếp giá */}
      <select
        value={props.sort}
        onChange={(e) =>
          props.onSortChange(
            e.target.value as SortOrder | ""
          )
        }
      >
        <option value="">Sắp xếp mặc định</option>
        <option value="asc">Giá tăng dần</option>
        <option value="desc">Giá giảm dần</option>
      </select>

      {/* Chỉ hiện sản phẩm còn hàng */}
      <label className="stock-filter">
        <input
          type="checkbox"
          checked={props.inStockOnly}
          onChange={(e) =>
            props.onInStockOnlyChange(e.target.checked)
          }
        />

        <span>Chỉ hiện sản phẩm còn hàng</span>
      </label>
    </div>
  );
}

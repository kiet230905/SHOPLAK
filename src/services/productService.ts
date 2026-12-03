
import type { Product } from "../data/products";

// Địa chỉ dữ liệu JSON
const DATA_URL = "/data/products.json";

// Lấy danh sách sản phẩm
export async function getProducts(): Promise<Product[]> {
  const res = await fetch(DATA_URL);

  if (!res.ok) {
    throw new Error(
      `Không tải được danh sách sản phẩm (mã lỗi ${res.status})`
    );
  }

  return res.json();
}

// Lấy chi tiết sản phẩm theo ID
export async function getProductById(
  id: number
): Promise<Product | undefined> {
  const products = await getProducts();

  return products.find((product) => product.id === id);
}

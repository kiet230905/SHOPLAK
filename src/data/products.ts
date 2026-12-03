export type Product = {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  stock: number;
  rating?: number;
  description?: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Bộ chén sứ hoa xanh cao cấp 10 món",
    price: 459000,
    originalPrice: 599000,
    image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800",
    category: "Bộ chén đĩa",
    stock: 15,
    rating: 4.9,
  },
  {
    id: 2,
    name: "Bộ đĩa sứ trắng phong cách Nhật Bản",
    price: 329000,
    originalPrice: 420000,
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=800",
    category: "Đĩa sứ",
    stock: 20,
    rating: 4.8,
  },
  {
    id: 3,
    name: "Bộ chén cơm men trắng 6 chiếc",
    price: 159000,
    image: "https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=800",
    category: "Chén và bát",
    stock: 30,
    rating: 4.7,
  },
  {
    id: 4,
    name: "Tô sứ cao cấp vân đá",
    price: 89000,
    originalPrice: 120000,
    image: "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=800",
    category: "Tô và thố",
    stock: 12,
    rating: 4.8,
  },
  {
    id: 5,
    name: "Bộ ly thủy tinh cao cấp 6 chiếc",
    price: 189000,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800",
    category: "Ly và tách",
    stock: 18,
    rating: 4.6,
  },
  {
    id: 6,
    name: "Bộ ấm trà gốm sứ thanh lịch",
    price: 389000,
    originalPrice: 490000,
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=800",
    category: "Ấm trà",
    stock: 5,
    rating: 4.9,
  },
  {
    id: 7,
    name: "Đĩa sứ trang trí cao cấp",
    price: 129000,
    image: "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=800",
    category: "Đĩa sứ",
    stock: 0,
    rating: 4.5,
  },
  {
    id: 8,
    name: "Bộ đồ ăn gia đình 12 món",
    price: 699000,
    originalPrice: 850000,
    image: "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=800",
    category: "Bộ chén đĩa",
    stock: 10,
    rating: 5,
  },
];
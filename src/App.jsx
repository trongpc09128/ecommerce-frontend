import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";
import { getProducts } from "./services/productService";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    getProducts()
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.error("API lỗi:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  if (loading) return <h1 className="p-4">Loading...</h1>;

  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Sản phẩm</h1>
    <h2 className="mb-4">🛒 Giỏ hàng: {cart.length}</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
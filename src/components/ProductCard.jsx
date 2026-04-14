const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="bg-white border rounded-xl p-3 hover:shadow-xl transition">
      <img src={product.image} alt={product.name} />
      <h2 className="font-bold">{product.name}</h2>
      <p>{product.price} VND</p>

      <button
        onClick={() => addToCart(product)}
        className="mt-2 bg-blue-500 text-white px-3 py-1 rounded"
      >
        Thêm vào giỏ
      </button>
    </div>
  );
};

export default ProductCard;
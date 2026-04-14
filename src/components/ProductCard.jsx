
const ProductCard = ({ product }) => {
  return (
    <div className="bg-white border rounded-xl p-3 hover:shadow-xl hover:-translate-y-1 transition duration-300">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-40 object-cover rounded-md"
      />

      <h2 className="mt-2 font-semibold text-sm line-clamp-2">
        {product.name}
      </h2>

      <p className="text-red-500 font-bold mt-1">
        {product.price.toLocaleString()} đ
      </p>

      <button className="mt-2 w-full bg-black text-white py-1 rounded hover:bg-gray-800">
        Add to cart
      </button>
    </div>
  );
};

export default ProductCard;
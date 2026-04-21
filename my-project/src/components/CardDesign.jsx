function CardDesign({ product, addToCart }) {
  if (!product) return null;

  return (

    <div className="bg-cyan-950 p-6 m-4 rounded-lg text-white">
      <h2>{product.title}</h2>
      <p>₹ {product.price}</p>

      <img
        src={product.image}
        alt={product.title}
        className="w-40 h-40 object-contain"
      />

      <p> {product.rating?.rate}</p>

      {addToCart && (
        <button
          onClick={() => addToCart(product)}   // 
          className="bg-black px-4 py-2 mt-3"
        >
          Add to Cart
        </button>
      )}
    </div>
  );
}

export default CardDesign;
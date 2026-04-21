import { useProducts } from "../Context/ProductContext";
import CardDesign from "../components/CardDesign";

function CardPage() {
  const { cart } = useProducts();   
    console.log("Cart items:", cart);
  return (
    <>
      <h1>Cart Page</h1>

      <div className="grid grid-cols-3 gap-4">
        {cart.length === 0 ? (
          <p>No items in cart</p>
        ) : (
          cart.map((product) => (
            <CardDesign
              key={product.id}
              product={product}
            />
          ))
        )}
      </div>
    </>
  );
}

export default CardPage;
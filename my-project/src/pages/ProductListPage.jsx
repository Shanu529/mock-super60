import { useProducts } from "../Context/ProductContext";
import CardDesign from "../components/CardDesign";

function ProductListPage() {
  const { products, loading, addToCart } = useProducts();

  if (loading) return <p>Loading...</p>;

  return (
    <div className="grid grid-cols-3 gap-4">
      {products.map((product) => (
        <CardDesign
          key={product.id}
          product={product}
          addToCart={addToCart}  
        />
      ))}
    </div>
  );
}

export default ProductListPage;
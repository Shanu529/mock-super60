import { Routes, Route } from "react-router-dom";
import ProductListPage from "./pages/ProductListPage";
import CardPage from "./pages/CardPage";
import { ProductProvider } from "./Context/ProductContext";
import "./App.css";

function App() {
  return (
    <ProductProvider>
      <Routes>
        <Route path="/" element={<ProductListPage />} />
        <Route path="/cart" element={<CardPage />} />
      </Routes>
    </ProductProvider>
  );
}

export default App;
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/productService";
import type { Product } from "../types";
import { useCart } from "../context/CartContext";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const { addToCart } = useCart();

  async function loadProduct(){
    const data = await getProducts();
    setProducts(data);
  }

  useEffect(() => {
    // TODO: Cargar productos al montar el componente
    loadProduct();
  }, []);

  return (
    <div className="container">
      <h1>Nuestros Productos</h1>
      <div className="product-grid">
        {/* TODO: Mostramos un ProductCard por cada producto */
        products&& products.map(product => {
          return <ProductCard  key={product.id} product={product} onAdd={addToCart}/>
        })
        }
      </div>
    </div>
  );
}
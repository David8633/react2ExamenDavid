// import { createOrder } from "../services/productService";

import { useEffect } from "react";
import { useCart } from "../context/CartContext";
import type { CartItem, Order } from "../types";
import { createOrder } from "../services/productService";

export default function Cart() {
  // TODO: Consumir el contexto
  const { carts } = useCart();
  let total = 0;
  


  const handleCheckout = async () => {
    // TODO: Llamar al servicio createOrder y limpiar carrito
    let order :Order = {total:total,items:carts};
    createOrder(order);
    
    alert("Implementar lógica de compra");
  };

  if (carts.length === 0) return <div className="container"><h2>El carrito está vacío 😢</h2></div>;

  return (
    <div className="container">
      <h2>Tu Carrito</h2>
      <table className="carts-table">
        <thead>
          <tr>
            <th>Producto</th>
            <th>Precio</th>
            <th>Cantidad</th>
            <th>Subtotal</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {/* TODO: Renderizar items del carrito */
            carts.map(c => {
              total = c.price * c.quantity;
              return (
              <>
                <tr>
                  <td>{c.image}</td>
                  <td>{c.price}</td>
                  <td>{c.quantity}</td>
                  <td>{c.stock}</td>
                </tr>
              </>);
            })
          }
          <tr>
            <td colSpan={5}>No hay items todavía...</td>
          </tr>
        </tbody>
      </table>

      <div className="total">Total: {total} €</div>
      <button className="btn-checkout" onClick={handleCheckout}>Finalizar Compra</button>
    </div>
  );
}
import { createContext, useContext, useState, type ReactNode,  } from "react";

import { deleteProduct, getProducts } from "../services/productService";
import type { CartItem, Product } from "../types";

interface CartContextType {
  // TODO: Define el tipo del contexto
  carts :CartItem[],
  addToCart(product :Product):void,
  removeFromCart(id :string):Promise<void>,
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [carts, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    // TODO: Implementar lógica
    // 1. Verificar si el producto ya está en el carrito
    // 2. Si está, incrementar quantity
    // 3. Si no está, añadirlo con quantity: 1
    console.log("Añadir al carrito:", product);
    let productFind :CartItem|undefined = carts.find(item => item.id == product.id);
    
    if(productFind){
      productFind.quantity += 1;
      
      return setCart(prev => 
        prev.map(item => {
          return item.id==productFind.id?
                  {...item,quantity: productFind.quantity}
                  :item;
        }
        )
      )
    }
    let newItem :CartItem = {...product,quantity:1};
    return setCart(prev => [...prev,newItem]);
  };

  const removeFromCart = async (id: string) => {
    // TODO: Implementar lógica para eliminar producto
    deleteProduct(id);
    setCart(prev => prev.filter(item => item.id != id));
  };

  // TODO: Calcular el total real
  const total = 0;
  

  return (
    // TODO: Proveer el contexto con los valores necesarios
    <CartContext.Provider value={{carts,addToCart,removeFromCart}}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};
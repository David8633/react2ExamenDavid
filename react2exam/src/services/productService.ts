import type { Order, Product } from "../types";

const API_URL = "http://localhost:3000";

export const getProducts = async (): Promise<Product[]> => {
  // TODO: Implementar llamada a la API (GET /products)
  
  let response = await fetch(API_URL+'/products');

  if(!response.ok) throw new Error("No se puede ver los datos de la api");
  
  const data :Promise<Product[]> = response.json();

  return data; // Placeholder
};

export  async function deleteProduct(id:string){
  let response = await fetch(API_URL+'/products/'+id,{
                method:'DELETE',
                headers:{
                  'Content-Type' :'Application/json'
                }
  })

  if (!response.ok)  throw new Error("no se ha podido eliminar");

  return response.json()
}

export const createOrder = async (order: Order): Promise<void> => {
  // TODO: Implementar llamada a la API (POST /orders)
  let response = await fetch(API_URL+'/orders',{
                  method: 'POST',
                  headers: {
                    'Content-Type' : 'Application/json'
                  },
                  body: JSON.stringify(order)
              });

  if(!response.ok) throw new Error("No se ha podido crear un order");
  
  response.json();
};




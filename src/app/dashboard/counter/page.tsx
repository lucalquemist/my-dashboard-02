import { CartCounter } from "@/shopping-cart";
import type { Metadata } from "next";
 

export const metadata:Metadata  = { // para no perder la metadata es que no lo hacemos use client , por eso lo colocamos en el cartcounter
 title: 'Counter page',
 description: 'Un simple contador',
};


export default function CounterPage() {

  // aca

  return (
    <div className="flex flex-col items-center justify-center w-full h-full">
      <span>Productos en el carrito</span>
      
      <CartCounter value={ 20 } />
      
    </div>
  );
}
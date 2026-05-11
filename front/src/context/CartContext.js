'use client';

import { createContext, useContext, useState } from "react";

const Context = createContext();

const CartContext = ({ children }) => {
  const [cart, setCart] = useState([]);

  return (
    <Context value={{ cart, setCart }}>
      {children}
    </Context>
  );
}

export default CartContext;

export const useCart = () => useContext(Context);
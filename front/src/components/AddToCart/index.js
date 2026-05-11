'use client';

import { useCart } from "@/context/CartContext";
import Button from "../Button";
import styles from './styles.module.css'

const AddToCart = ({ id, title, price, photo }) => {
  const { cart, setCart } = useCart();

  const handleClick = () => {
    setCart(items => [...items, { id, title, price, photo, amount: 1 }]);
  }

  return (
    <Button
      className={styles.btn}
      onClick={handleClick}
      disabled={cart.some(item => item.id === id)}
    >Добавить в корзину</Button>
  );
}

export default AddToCart;

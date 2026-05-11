'use client';

import { useCart } from '@/context/CartContext';
import Image from 'next/image';
import Button from '../Button';
import styles from './styles.module.css';

const CartListItem = ({ id, title, price, photo, amount }) => {
  const { setCart } = useCart();

  const increaseAmount = () => {
    setCart(items => items.map(item => item.id === id ? { ...item, amount: amount + 1 } : item));
  }

  const removeItem = () => {
    setCart(items => items.filter(item => item.id !== id));
  }

  const decreaseAmount = () => {
    if (amount > 1) {
      setCart(items => items.map(item => item.id === id ? { ...item, amount: amount - 1 } : item));
    } else {
      removeItem();
    }
  }

  return (
    <>
      <div className={styles.gridItem}>
        <Image
          src={photo}
          alt={`photo of ${title}`}
          width={187}
          height={128}
        />
        <p className={styles.title}>{title}</p>
      </div>
      <div className={styles.gridItem}>
        <p>{price} р.</p>
      </div>
      <div className={styles.gridItem}>
        <button onClick={decreaseAmount}>-</button>
        <p className={styles.amount}>{amount}</p>
        <button onClick={increaseAmount}>+</button>
      </div>
      <div className={styles.gridItem}>
        <p>{amount * price} р.</p>
        <Button onClick={removeItem} className={styles.btn}>Удалить</Button>
      </div>
    </>
  );
}

export default CartListItem;
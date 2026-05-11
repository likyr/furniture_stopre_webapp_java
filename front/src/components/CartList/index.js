'use client';

import { baseUrl } from '@/constants/baseUrl';
import useQuery from '@/hooks/useQuery';
import { useCart } from '@/context/CartContext';
import { useUser } from '@/context/UserContext';
import { useRouter } from 'next/navigation';
import CartListItem from '../CartListItem';
import Button from '../Button';
import styles from './styles.module.css';

const CartList = () => {
  const { user } = useUser();
  const { cart, setCart } = useCart();
  const { query, queryState, resetQueryState } = useQuery();
  const router = useRouter();

  const sendOrder = () => {
    if (!user) return router.push('/auth');

    const body = {
      userId: user.id,
      items: cart.map(({ id, amount }) => ({ id, amount })),
    };

    query(`${baseUrl}/order`, 'POST', {'Content-type': 'application/json'}, JSON.stringify(body))
      .then(() => {
        setTimeout(() => {
          setCart([]);
          resetQueryState();
        }, 2000);
      });
  }

  if (!cart.length) return <p>Корзина пуста</p>;

  return (
    <div className={styles.wrapper}>
      <div className={styles.table}>
        <p>Товары</p>
        <p>Цена</p>
        <p>Количество</p>
        <p>Сумма</p>
        {cart.map(item => <CartListItem key={item.id} {...item}/>)}
      </div>
      <p>Итого: {cart.reduce((sum, item) => sum + item.amount * item.price, 0)}</p>
      {['idle', 'error'].includes(queryState) && <Button onClick={sendOrder}>Оформить заказ</Button>}
      {queryState === 'pending' && <p>Заказ отправляется...</p>}
      {queryState === 'error' && <p className={styles.error}>Произошла ошибка</p>}
      {queryState === 'fulfilled' && <p>Заказ отправлен успешно!</p>}
    </div>
  );
}

export default CartList;
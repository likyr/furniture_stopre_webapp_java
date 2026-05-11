import CartList from '@/components/CartList';
import styles from './styles.module.css';

const CartPage = () => (
  <main className={styles.main}>
    <h1>Оформление заказа</h1>
    <CartList/>
  </main>
);

export default CartPage;
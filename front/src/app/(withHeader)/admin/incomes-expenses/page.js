import IncomesExpenses from '@/components/IncomesExpenses';
import { baseUrl } from '@/constants/baseUrl';
import styles from './styles.module.css';

const getData = async () => {
  const res = await fetch(`${baseUrl}/analytics/data`, { cache: 'no-store' });

  return await res.json();
}

const IncomesExpensesPage = async () => {
  const data = await getData();

  return (
    <main className={styles.main}>
      <IncomesExpenses itemsType='incomes' data={data.incomes}/>
      <IncomesExpenses itemsType='expenses' data={data.expenses}/>
    </main>
  );
}

export default IncomesExpensesPage;
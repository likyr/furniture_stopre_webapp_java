import Link from 'next/link';
import Button from '@/components/Button';
import AnalyticsChart from '@/components/AnalyticsChart';
import AnalyticsSession from '@/components/AnalyticsService';
import AnalyticsReport from '@/components/AnalyticsReport';
import styles from './styles.module.css';

const AdminMainPage = () => {
  return (
    <main className={styles.main}>
      <div className={styles.analyticsWrapper}>
        <AnalyticsChart/>
        <div className={styles.sections}>
          <AnalyticsSession type='profit'/>
          <AnalyticsSession type='rentability'/>
        </div>
      </div>
      <AnalyticsReport />
      <Button className={styles.btn}>
        <Link href='/admin/incomes-expenses' className={styles.link}>
          Запись доходов и расходов
        </Link>
      </Button>
    </main>
  );
}

export default AdminMainPage;
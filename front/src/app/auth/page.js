import AuthFormSwitcher from '@/components/AuthFormsSwitcher';
import styles from './styles.module.css';

export default function Auth() {
  return (
    <main className={styles.main}>
      <AuthFormSwitcher/>
    </main>
  );
}
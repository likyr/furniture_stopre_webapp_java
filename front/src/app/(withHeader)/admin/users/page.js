import Users from '@/components/Users';
import { baseUrl } from '@/constants/baseUrl';
import styles from './styles.module.css';

const getData = async () => {
  const res = await fetch(`${baseUrl}/users`, { cache: 'no-store' });

  return await res.json();
}

const UsersPage = async () => {
  const data = await getData();

  return (
    <main className={styles.main}>
      <Users data={data.users}/>
    </main>
  );
}

export default UsersPage;
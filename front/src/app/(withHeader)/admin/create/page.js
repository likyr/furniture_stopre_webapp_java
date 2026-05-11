import CreateForm from '@/components/CreateForm';
import styles from './styles.module.css';

const CreatePage = () => {
  return (
    <main className={styles.main}>
      <h3>Создать товар</h3>
      <CreateForm/>
    </main>
  );
}

export default CreatePage;
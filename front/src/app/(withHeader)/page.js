import HomePageContent from "@/components/HomePageContent";
import { baseUrl } from "@/constants/baseUrl";
import styles from "./styles.module.css";

const getData = async () => {
  const res = await fetch(`${baseUrl}/furniture?title=`, { cache: 'no-store' });

  return await res.json();
}

export default async function Home() {
  const res = await getData();

  return (
    <main className={styles.main}>
      <HomePageContent items={res.items}/>
    </main>
  );
}

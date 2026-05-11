'use client';

import { baseUrl } from "@/constants/baseUrl";
import { useState } from "react";
import useQuery from "@/hooks/useQuery";
import SearchFurniture from "../SearchFurniture";
import Image from "next/image";
import Link from "next/link";
import styles from './styles.module.css';

const HomePageContent = ({ items }) => {
  const { query, queryState } = useQuery();
  const [furnitureList, setFurnitureList] = useState(items);

  const getFurniture = (title) => {
    if (title) {
      query(`${baseUrl}/furniture?title=${title}`)
        .then(res => setFurnitureList(res.items));
    } else {
      setFurnitureList(items);
    }
  }

  return (
    <>
      <SearchFurniture queryState={queryState} getFurniture={getFurniture} />
      {(() => {
        if (queryState === 'pending') return (
          <span>Загрузка...</span>
        );

        if (queryState === 'error') return (
          <span className={styles.error}>Произошла ошибка</span>
        );

        if (!furnitureList.length) return (
          <span>Нет товаров</span>
        );

        return (
          <ul className={styles.furnitureList}>
            {furnitureList.map(({ id, title, price, photoUrl }) => (
              <li key={id} className={styles.furnitureItem}>
                <Image
                  src={photoUrl}
                  alt={`photo of ${title}`}
                  width={350}
                  height={200}
                />
                <Link href={`/${id}`} className={styles.info}>
                  <p>{title}</p>
                  <p>{price} р.</p>
                </Link>
              </li>
            ))}
          </ul>
        );
      })()}
    </>
  );
}

export default HomePageContent;
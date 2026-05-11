'use client';

import { useState, useEffect } from "react";
import useQuery from "@/hooks/useQuery";
import Select from "../Select";
import { baseUrl } from "@/constants/baseUrl";
import { years, months } from "@/constants/dateConstants";
import styles from './styles.module.css';

const AnalyticsSession = ({ type }) => {
  const [year, setYear] = useState(null);
  const [month, setMonth] = useState(null);
  const [data, setData] = useState(null);
  const { query, queryState } = useQuery();

  useEffect(() => {
    if (year != null && month != null) {
      query(`${baseUrl}/analytics/${type}?year=${year}&month=${month}`)
        .then(res => setData(res.data));
    }
  }, [year, month, type]);

  const renderContent = () => {
    if (queryState === 'pending') return 'Загрузка...';
    if (queryState === 'error') return 'Произошла ошибка';
    if (!data) return 'Выберите год и месяц';

    return data;
  }

  const content = renderContent();

  return (
    <div className={styles.wrapper}>
      <div className={styles.pickYearAndMonth}>
        <p>{type === 'profit' ? 'Чистая прибыль за:' : 'Рентабельность за:'}</p>
        <Select
          values={years}
          value={year}
          setValue={setYear}
          placeholder='Год'
        />
        <Select
          values={months}
          value={month}
          setValue={setMonth}
          placeholder='Месяц'
        />
      </div>
      <div className={`${styles.content} ${queryState === 'error' ? styles.error : ''}`}>
        {content}
      </div>
    </div>
  );
}

export default AnalyticsSession;

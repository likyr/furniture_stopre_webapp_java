'use client';

import { useState } from "react";
import Select from "../Select";
import Button from "../Button";
import { baseUrl } from "@/constants/baseUrl";
import { years, months } from "@/constants/dateConstants";
import styles from './styles.module.css';

const AnalyticsSession = () => {
  const [year, setYear] = useState(null);
  const [month, setMonth] = useState(null);
  const [queryState, setQueryState] = useState('idle');

  const handleClick = () => {
    setQueryState('pending');
    fetch(`${baseUrl}/analytics/report?year=${year}&month=${month}`)
      .then(res => res.text())
      .then(text => {
        const file = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(file);
        const link = document.createElement('a');

        link.href = url;
        link.download = 'report.txt';
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
        setQueryState('idle');
      })
      .catch(() => setQueryState('error'));
  }

  return (
    <div>
      <div className={styles.btns}>
        <Button
          disabled={year == null || month == null}
          onClick={handleClick}
        >Сгенерировать отчёт</Button>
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
      {queryState === 'pending' && <span>Загрузка...</span>}
      {queryState === 'error' && <span className={styles.error}>Произошла ошибка</span>}
    </div>
  );
}

export default AnalyticsSession;

'use client';

import 'chartjs-adapter-date-fns';

import {
	BarElement,
	CategoryScale,
	Chart,
	LinearScale,
	LineElement,
	PointElement,
	TimeScale,
	Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

import Select from '../Select';
import { useState, useEffect } from 'react';
import useQuery from '@/hooks/useQuery';
import { baseUrl } from '@/constants/baseUrl';
import { months, years } from '@/constants/dateConstants';
import { red, darkRed, blue, lightBlue } from './colors';
import { options } from './options';
import styles from './styles.module.css';

Chart.register(
	CategoryScale,
	LinearScale,
	TimeScale,
	PointElement,
	LineElement,
	BarElement,
	Tooltip,
  Legend,
);

const AnalyticsChart = () => {
  const [year, setYear] = useState(null);
  const [month, setMonth] = useState(null);
  const [data, setData] = useState({
    incomes: [],
    expenses: []
  });
  const { query, queryState } = useQuery();

  useEffect(() => {
    if (year != null && month != null) {
      query(`${baseUrl}/analytics/chart?year=${year}&month=${month}`)
        .then(res => setData(res));
    }
  }, [year, month]);

  const renderContent = () => {
    if (queryState === 'pending') return <p>Загрузка...</p>;
    if (queryState === 'error') return <p className={styles.error}>Произошла ошибка</p>;
    if (!data) return <p>Выберите год и месяц</p>;

    const chartData = {
      datasets: [
        {
          label: 'Доходы',
          data: data.incomes,
          borderColor: blue,
          backgroundColor: lightBlue,
        },
        {
          label: 'Расходы',
          data: data.expenses,
          borderColor: darkRed,
          backgroundColor: red,
        },
      ],
    };

    return <Line data={chartData} options={options} />;
  }

  const content = renderContent();

  return (
    <div className={styles.wrapper}>
      <div className={styles.pickYearAndMonth}>
        <p>График доходов и расходов за:</p>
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
      {content}
    </div>
  );
}

export default AnalyticsChart;

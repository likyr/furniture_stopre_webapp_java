'use client';

import { useState } from "react";
import useQuery from "@/hooks/useQuery";
import Button from "../Button";
import IncomeExpenseItem from "../IncomeExpenseItem";
import Modal from "../Modal";
import IncomeExpenseForm from "../IncomeExpenseForm";
import styles from './styles.module.css';

const IncomesExpenses = ({ itemsType, data }) => {
  const [currData, setCurrData] = useState(data);
  const [open, setOpen] = useState(false);
  const { query, queryState } = useQuery();
  const isIncomes = itemsType === 'incomes';
  const isDisabled = queryState === 'pending';

  const openModal = () => setOpen(true);

  const closeModal = () => {
    if (!isDisabled) {
      setOpen(false);
    }
  }

  const text = `Записать ${isIncomes ? 'Доход' : 'Расход'}`;

  return (
    <div className={styles.wrapper}>
      {currData.length ? (
        <div className={styles.table}>
          <p>Дата</p>
          <p>Название</p>
          <p>Сумма</p>
          <p>{isIncomes ? 'Источник' : 'Тип'}</p>
          <p>Характеристика</p>
          {currData.map(item => (
            <IncomeExpenseItem
              key={item.id}
              item={item}
              itemsType={itemsType}
              setData={setCurrData}
            />
          ))}
        </div>
      ) : (
        <p>Нет записей</p>
      )}
      <Button onClick={openModal}>{text}</Button>
      <Modal open={open} onClose={closeModal}>
        <h3>{text}</h3>
        <IncomeExpenseForm
          mode='add'
          itemsType={itemsType}
          closeModal={closeModal}
          query={query}
          queryState={queryState}
          setData={setCurrData}
        />
      </Modal>
    </div>
  );
}

export default IncomesExpenses;

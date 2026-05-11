'use client';

import { useState } from 'react';
import { useUser } from '@/context/UserContext';
import useQuery from '@/hooks/useQuery';
import Modal from '../Modal';
import IncomeExpenseForm from '../IncomeExpenseForm';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { baseUrl } from '@/constants/baseUrl';
import styles from './styles.module.css';

const toNormalDate = (date) => new Date(date).toISOString().slice(0, 10).split('-').reverse().join('.');

const IncomeExpenseItem = ({
  item,
  itemsType,
  setData,
}) => {
  const {
    id,
    date,
    title,
    cost,
    source,
    type,
    characteristic,
  } = item;
  const { user: admin } = useUser();
  const { query, queryState } = useQuery();
  const [open, setOpen] = useState(false);
  const isIncomes = itemsType === 'incomes';
  const isDisabled = queryState === 'pending';

  const openModal = () => setOpen(true);

  const closeModal = () => {
    if (!isDisabled) {
      setOpen(false);
    }
  }

  const deleteItem = () => {
    query(
      `${baseUrl}/analytics/${itemsType}/delete/${id}`,
      'DELETE',
      {'Authorization': admin.id}
    ).then(() => setData(data => data.filter(item => item.id !== id)));
  }

  return (
    <>
      <p>{toNormalDate(date)}</p>
      <p>{title}</p>
      <p>{cost}</p>
      <p>{isIncomes ? source : type}</p>
      <div className={styles.characteristic}>
        <p>{characteristic}</p>
        <button onClick={openModal} disabled={isDisabled}>
          <EditIcon/>
        </button>
        <button onClick={deleteItem} disabled={isDisabled}>
          <DeleteIcon/>
        </button>
      </div>
      <Modal open={open} onClose={closeModal}>
        <h3>Редактировать {isIncomes ? 'Доход' : 'Расход'}</h3>
        <IncomeExpenseForm
          mode='edit'
          item={item}
          itemsType={itemsType}
          closeModal={closeModal}
          query={query}
          queryState={queryState}
          setData={setData}
        />
      </Modal>
    </>
  );
}

export default IncomeExpenseItem;
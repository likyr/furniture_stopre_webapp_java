'use client';

import { useState } from 'react';
import { useAdmin, useUser } from '@/context/UserContext';
import useQuery from '@/hooks/useQuery';
import { baseUrl } from '@/constants/baseUrl';
import styles from './styles.module.css';
import Button from '../Button';
import Modal from '../Modal';
import CreateForm from '../CreateForm';

const AdminBtns = ({ item }) => {
  const { query, queryState } = useQuery();
  const [open, setOpen] = useState(false);
  const { user } = useUser();
  const isAdmin = useAdmin();

  if (!isAdmin) return null;

  const openModal = () => setOpen(true);
  const closeModal = () => setOpen(false);

  const deleteItem = () => {
    query(
      `${baseUrl}/furniture/delete/${item.id}`,
      'DELETE',
      {'Authorization': user.id}
    );
  }

  const disabled = ['pending', 'fulfilled'].includes(queryState);

  return (
    <div className={styles.wrapper}>
      <Button
        onClick={openModal}
        disabled={disabled}
      >Редактировать</Button>
      <Button
        onClick={deleteItem}
        disabled={disabled}
      >Удалить</Button>
      <Modal open={open} onClose={closeModal}>
        <CreateForm item={item}/>
      </Modal>
    </div>
  );
}

export default AdminBtns;

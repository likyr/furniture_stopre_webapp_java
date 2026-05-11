'use client';

import { useState } from "react";
import UserItem from "../UserItem";
import styles from './styles.module.css';

const Users = ({ data }) => {
  const [users, setUsers] = useState(data);
  
  return (
    <div className={styles.table}>
      <p>Дата регистрации</p>
      <p>Email</p>
      <p>Роль</p>
      {users.map(user => <UserItem key={user.id} user={user} setUsers={setUsers}/>)}
    </div>
  );
}

export default Users;
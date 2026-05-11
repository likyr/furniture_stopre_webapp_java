'use client';

import { useUser } from '@/context/UserContext';
import useQuery from '@/hooks/useQuery';
import Select from '../Select';
import DeleteIcon from '@mui/icons-material/Delete';
import { baseUrl } from '@/constants/baseUrl';
import { roles } from '@/constants/userRoles';
import styles from './styles.module.css';

const UserItem = ({ user, setUsers }) => {
  const { id, registrationDate, email, role } = user;
  const { query, queryState } = useQuery();
  const { user: admin, setUser } = useUser();
  const isDisabled = queryState === 'pending';

  const changeRole = (newRole) => {
    if (newRole === role) return;

    query(
      `${baseUrl}/users/changeRole/${id}`,
      'PATCH',
      {
        'Content-type': 'application/json',
        'Authorization': admin.id
      },
      JSON.stringify({ role: newRole })
    ).then(() => {
      setUsers(users => users.map(user => user.id === id ? { ...user, role: newRole } : user));

      if (id === admin.id) {
        setUser({ ...admin, admin: false });
      }
    });
  }

  const deleteUser = () => {
    query(
      `${baseUrl}/users/delete/${id}`,
      'DELETE',
      {'Authorization': admin.id}
    ).then(() => {
      setUsers(users => users.filter(user => user.id !== id));

      if (id === admin.id) {
        setUser(null);
      }
    });
  }

  return (
    <>
      <p>{registrationDate}</p>
      <p>{email}</p>
      <div className={styles.role}>
        <Select
          values={roles}
          value={role}
          setValue={changeRole}
          placeholder='Роль'
          disabled={isDisabled}
        />
        <button onClick={deleteUser} disabled={isDisabled}>
          <DeleteIcon/>
        </button>
      </div>
    </>
  );
}

export default UserItem;
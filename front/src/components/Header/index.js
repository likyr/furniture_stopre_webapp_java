'use client';

import { useAdmin, useUser, useLogout } from "@/context/UserContext";
import { usePathname } from "next/navigation";
import { Home, ShoppingCart } from "@mui/icons-material";
import Link from "next/link";
import Button from "../Button";
import styles from './styles.module.css';

const Header = () => {
  const { user } = useUser();
  const isAdmin = useAdmin();
  const pathname = usePathname();
  const logout = useLogout();

  const isAdminPanel = pathname.includes('admin');

  return (
    <header className={styles.header}>
      <div className={styles.leftPart}>
        <Link href='/'><Home fontSize='large'/></Link>
        {isAdmin && (isAdminPanel ? (
          <>
            <Link href='/admin/users'>
              <Button>Управление пользователями</Button>
            </Link>
            <Link href='/admin/create'>
              <Button>Создать товар</Button>
            </Link>
          </>
        ) : (
          <Link href='/admin'>
            <Button>Admin</Button>
          </Link>
        ))}
      </div>
      <div className={styles.rightPart}>
        {!isAdminPanel && (
          <Link href='/cart'><ShoppingCart fontSize='large'/></Link>
        )}
        {user ? (
          <Button onClick={logout}>Выйти</Button>
        ) : (
          <Link href='/auth'>
            <Button>Войти</Button>
          </Link>
        )}
      </div>
    </header>
  );
}

export default Header;
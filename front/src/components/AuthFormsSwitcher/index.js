'use client';

import { useState } from 'react';
import SignInForm from '../SignInForm';
import SignUpForm from '../SignUpForm';
import Button from '../Button';
import styles from './styles.module.css';

const AuthFormSwitcher = () => {
  const [isLogin, setIsLogin] = useState(true);

  const switchToLogin = () => {
    setIsLogin(true);
  }

  const switchToReg = () => {
    setIsLogin(false);
  }

  const form = isLogin ? <SignInForm/> : <SignUpForm/>;

  return (
    <div className={styles.wrapper}>
      <h1>{isLogin ? 'Вход' : 'Регистрация'}</h1>
      <div className={styles.btnWrapper}>
        <Button className={styles.btn} onClick={switchToLogin}>Вход</Button>
        <Button className={styles.btn} onClick={switchToReg}>Регистрация</Button>
      </div>
      {form}
    </div>
  );
}

export default AuthFormSwitcher;
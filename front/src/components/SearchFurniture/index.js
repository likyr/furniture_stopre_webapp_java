'use client';

import { useRef } from 'react';
import Button from '../Button';
import Input from '../Input';
import styles from './styles.module.css';

const SearchFurniture = ({ getFurniture, queryState }) => {
  const inputRef = useRef();

  const handleClick = () => {
    getFurniture(inputRef.current?.value);
  }

  const isDisabled = queryState === 'pending';

  return (
    <div className={styles.wrapper}>
      <Input placeholder='Введите название' ref={inputRef} />
      <Button onClick={handleClick} disabled={isDisabled} >Найти</Button>
    </div>
  );
}

export default SearchFurniture;
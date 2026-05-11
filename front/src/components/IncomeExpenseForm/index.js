'use client';

import schema from "./schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { useUser } from "@/context/UserContext";
import { FormInput } from "../Input";
import SubmitWrapper from "../SubmitWrapper";
import { baseUrl } from "@/constants/baseUrl";
import styles from './styles.module.css'

const IncomeExpenseForm = ({ mode, item, itemsType, closeModal, query, queryState, setData }) => {
  const isAdd = mode === 'add';
  const isIncomes = itemsType === 'incomes';
  const { register, formState: { errors, isDirty }, handleSubmit } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      date: isAdd ? '' : item.date,
      title: isAdd ? '' : item.title,
      cost: isAdd ? '' : item.cost,
      sourceOrType: isAdd ? '' : isIncomes ? item.source : item.type,
      characteristic: isAdd ? '' : item.characteristic,
    }
  });
  const { user: admin } = useUser();

  const onSubmit = (data) => {
    const { sourceOrType, ...body } = data;

    if (!isAdd) {
      body.id = item.id;
    }

    if (isIncomes) {
      body.source = sourceOrType;
    } else {
      body.type = sourceOrType;
    }

    query(
      `${baseUrl}/analytics/${itemsType}/${mode}`,
      isAdd ? 'POST' : 'PATCH',
      {
        'Content-type': 'application/json',
        'Authorization': admin.id
      },
      JSON.stringify(body)
    ).then(res => {
      setTimeout(closeModal, 2000);

      if (isAdd) {
        setData(items => [...items, { id: res.id, ...body }]);
      } else {
        setData(items => items.map(item => item.id === body.id ? body : item));
      }
    });
  }

  const maxDate = new Date();
  const minDate = new Date(
    maxDate.getFullYear() - 4,
    maxDate.getMonth(),
    maxDate.getDate()
  );

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      <FormInput
        {...register('date')}
        type='date'
        max={maxDate.toISOString().slice(0, 10)}
        min={minDate.toISOString().slice(0, 10)}
        error={errors.date}
      />
      <FormInput
        {...register('title')}
        error={errors.title}
        placeholder='Название'
      />
      <FormInput
        {...register('cost')}
        error={errors.cost}
        placeholder='Сумма'
      />
      <FormInput
        {...register('sourceOrType')}
        error={errors.sourceOrType}
        placeholder={isIncomes ? 'Источник' : 'Тип'}
      />
      <FormInput
        {...register('characteristic')}
        error={errors.characteristic}
        placeholder='Характеристика'
      />
      <SubmitWrapper
        queryState={queryState}
        loader={<span>Загрузка...</span>}
        btnText={isAdd ? 'Добавить' : 'Подтвердить'}
        errorMsg="Произошла ошибка"
        successText="Операция прошла успешно"
        disabled={!isDirty}
      />
    </form>
  );
}

export default IncomeExpenseForm;

"use client";

import styles from "./styles.module.css";
import { baseUrl } from "@/constants/baseUrl";
import { Controller } from "react-hook-form";
import PasswordInput from "../PasswordInput";
import { FormInput } from "../Input";
import { useState } from "react";
import { useForm } from "react-hook-form";
import schema from "./schema";
import { yupResolver } from "@hookform/resolvers/yup";
import useQuery from "@/hooks/useQuery";
import SubmitWrapper from "../SubmitWrapper";

const SignUpForm = () => {
  const [error, setError] = useState("");

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const { query, queryState, resetQueryState } = useQuery();

  const onSubmit = (data) => {
    setError("");
    query(
      `${baseUrl}/user/signUp`,
      "POST",
      { "Content-type": "application/json" },
      JSON.stringify(data)
    )
      .then(() => reset())
      .catch((err) => {
        setError(err.message);
        setTimeout(resetQueryState, 2000);
      });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <Controller
        name="email"
        control={control}
        render={({ field: { onChange } }) => (
          <FormInput
            placeholder="Email"
            onChange={onChange}
            error={errors.email}
          />
        )}
      />
      <Controller
        name="password"
        control={control}
        render={({ field: { onChange } }) => (
          <PasswordInput
            placeholder="Пароль"
            onChange={onChange}
            error={errors.password}
          />
        )}
      />
      <Controller
        name="confirmPassword"
        control={control}
        render={({ field: { onChange } }) => (
          <PasswordInput
            placeholder="Подтвердите пароль"
            onChange={onChange}
            error={errors.confirmPassword}
          />
        )}
      />
      <SubmitWrapper
        queryState={queryState}
        loader={<span>Загрузка...</span>}
        btnText="Зарегистрироваться"
        errorMsg={error || "Произошла ошибка"}
        successText="Регистрация прошла успешно!"
      />
    </form>
  );
};

export default SignUpForm;

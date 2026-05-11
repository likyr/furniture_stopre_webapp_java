"use client";

import useQuery from "@/hooks/useQuery";
import { useUser } from "@/context/UserContext";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import schema from "./schema";
import { FormInput } from "../Input";
import Select from "../Select";
import Photos from "../Photos";
import SubmitWrapper from "../SubmitWrapper";
import { baseUrl } from "@/constants/baseUrl";
import { furnitureTypes } from "@/constants/furnitureTypes";
import { fields } from "./fields";
import styles from "./styles.module.css";

const CreateForm = ({ item }) => {
  const { user: admin } = useUser();
  const { query, queryState, resetQueryState } = useQuery();
  const {
    register,
    control,
    trigger,
    formState: { errors },
    reset,
    handleSubmit,
    setValue,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      type: item?.type || '',
      title: item?.title || '',
      description: item?.description || '',
      price: item?.price || '',
      amount: item?.amount || '',
    }
  });

  const onSubmit = (data) => {
    const { photos, ...rest } = data;
    const formData = new FormData();

    Object.entries(rest).forEach(([key, value]) => formData.append(key, value));
    photos.forEach((photo) => formData.append("photos", photo));

    if (item) {
      formData.append("id", item.id);
    }

    query(
      `${baseUrl}/furniture/${item ? "update" : "create"}`,
      item ? "PATCH" : "POST",
      { Authorization: admin.id },
      formData
    )
      .then(() => setTimeout(reset, 2000))
      .finally(() => setTimeout(resetQueryState, 2000));
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      <Controller
        name="type"
        control={control}
        render={({ field: { name, value } }) => {
          const error = errors[name];
          const handleChange = (value) =>
            setValue(name, value, { shouldValidate: true });

          return (
            <div className={styles.selectWrapper}>
              <Select
                values={furnitureTypes}
                value={value}
                setValue={handleChange}
                placeholder="Тип"
                className={`${styles.select} ${
                  error ? styles.selectError : ""
                }`}
              />
              {error && <span className={styles.error}>{error.message}</span>}
            </div>
          );
        }}
      />
      {fields.map(({ name, placeholder }) => (
        <FormInput
          key={name}
          {...register(name)}
          placeholder={placeholder}
          error={errors[name]}
        />
      ))}
      <Photos
        control={control}
        trigger={trigger}
        error={errors.photos}
        oldPhotos={item?.photoUrls}
      />
      <SubmitWrapper
        queryState={queryState}
        loader={<span>Отправка...</span>}
        btnText="Создать"
        errorMsg="Произошла ошибка"
        successText={`Товар успешно ${item ? "обновлён" : "создан"}`}
      />
    </form>
  );
};

export default CreateForm;

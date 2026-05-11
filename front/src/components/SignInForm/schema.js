import { object, string } from "yup";

export const signInObj = {
  email: string()
    .trim()
    .required("Email обязателен")
    .matches(
      /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,10}$/,
      "Некорректное значение"
    ),
  password: string()
    .trim()
    .required("Пароль обязателен")
    .min(8, "Минимальная длиина пароля - 8 символов")
    .max(20, "Максимальная длина пароля - 20 символов"),
};

const schema = object().shape(signInObj);

export default schema;

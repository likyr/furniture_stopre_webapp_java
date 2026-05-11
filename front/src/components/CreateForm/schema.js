import { object, string, number, array } from "yup";

const schema = object().shape({
  type: string().required("Тип обязателен"),
  title: string().required("Название обязательно"),
  description: string().required("Описание обязательно"),
  price: number()
    .typeError("Цена должна быть числом")
    .positive("Цена должна быть положительна"),
  amount: number()
    .typeError("Количество должно быть числом")
    .positive("Количество должно быть положительным"),
  photos: array().length(4, "Должно быть загружено 4 фотографии")
});

export default schema;
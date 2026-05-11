import { string, number, object, date } from "yup";

const schema = object().shape({
  date: date().required("Поле обязательно"),
  title: string().required("Поле обязательно"),
  cost: number()
    .typeError("Поле обязательно")
    .positive("Сумма должна быть положительной"),
  sourceOrType: string().required("Поле обязательно"),
  characteristic: string().required("Поле обязательно"),
});

export default schema;

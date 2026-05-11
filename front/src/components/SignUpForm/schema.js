import { object, string, ref } from "yup";
import { signInObj } from "../SignInForm/schema";

export const signUpObj = {
  ...signInObj,
  confirmPassword: string()
    .trim()
    .required("Поле обязательно")
    .oneOf([ref("password")], "Пароли должны совпадать"),
};

const schema = object().shape(signUpObj);

export default schema;

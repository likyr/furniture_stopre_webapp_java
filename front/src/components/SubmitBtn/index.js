import styles from "./styles.module.css";
import Button from "../Button";

const SubmitBtn = ({ children, className = '', ...props }) => (
  <Button
    type="submit"
    className={`${styles.btn} ${className}`}
    {...props}
  >{children}</Button>
);

export default SubmitBtn;
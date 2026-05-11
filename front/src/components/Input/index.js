import styles from './styles.module.css';
import InputWrapper from '../InputWrapper';

const Input = ({ className = '', ...props }) => (
  <input {...props} className={`${styles.input} ${className}`}/>
);

export default Input;

export const FormInput = InputWrapper(Input);
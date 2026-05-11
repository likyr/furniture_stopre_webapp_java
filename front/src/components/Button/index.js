import styles from './styles.module.css';

const Button = ({ children, className = '', ...props }) => (
  <button
    className={`${styles.btn} ${className}`}
    {...props}
  >{children}</button>
);

export default Button;
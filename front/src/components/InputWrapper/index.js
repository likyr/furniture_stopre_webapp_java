import styles from './styles.module.css';

// eslint-disable-next-line react/display-name
const InputWrapper = (Input) => ({ error, ...props }) => (
  <div className={styles.inputWrapper}>
    <Input {...props} style={error ? { borderColor: 'red' } : null}/>
    {error && <span className={styles.error}>{error.message}</span>}
  </div>
);

export default InputWrapper;
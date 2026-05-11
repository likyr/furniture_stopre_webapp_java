import styles from "./styles.module.css";
import SubmitBtn from "../SubmitBtn";

const SubmitWrapper = ({ queryState, loader, btnText, errorMsg, successText, disabled = false }) => (
  <div className={styles.submitWrapper}>
    {queryState === "pending" ? loader :
    <SubmitBtn
      disabled={disabled || queryState !== "idle"}
    >{btnText}</SubmitBtn>}
    {queryState === "error" &&
    <span className={`${styles.msg} ${styles.error}`}>{errorMsg}</span>}
    {queryState === "fulfilled" &&
    <span className={`${styles.msg} ${styles.success}`}>{successText}</span>}
  </div>
);

export default SubmitWrapper;
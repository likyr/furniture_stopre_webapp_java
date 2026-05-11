'use client';

import styles from "./styles.module.css";
import { useState } from "react";
import Input from "../Input";
import { VisibilityOutlined, VisibilityOffOutlined } from "@mui/icons-material";
import InputWrapper from "../InputWrapper";

const PasswordInput = (props) => {
  const [show, setShow] = useState(false);

  const toggleShow = () => setShow(show => !show);

  return (
    <div className={styles.passwordWrapper}>
      <Input
        type={show ? "text" : "password"}
        {...props}
      />
      <div className={styles.passwordControl} onClick={toggleShow}>
        {show
          ? <VisibilityOutlined className={styles.eye}/>
          : <VisibilityOffOutlined className={styles.eye}/>}
      </div>
    </div>
  );
}

export default InputWrapper(PasswordInput);
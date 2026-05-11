'use client';

import { createContext, useContext, useState } from "react";

const Context = createContext();

const UserContext = ({ children }) => {
  const [user, setUser] = useState(null);

  return (
    <Context value={{ user, setUser }}>
      {children}
    </Context>
  );
}

export default UserContext;

const useUser = () => useContext(Context);

const useLogout = () => {
  const { setUser } = useContext(Context);

  return () => setUser(null);
};

const useAdmin = () => {
  const { user } = useContext(Context);

  return user?.admin;
}

export { useUser, useLogout, useAdmin };
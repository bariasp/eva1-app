import { createContext, useContext, useState } from 'react';

type UserContextType = {
  email: string;
  setEmail: (email: string) => void;
};

const UserContext = createContext<UserContextType>({
  email: '',
  setEmail: () => {},
});

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [email, setEmail] = useState('');
  return (
    <UserContext.Provider value={{ email, setEmail }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
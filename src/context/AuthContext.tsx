import { createContext } from "react";
import type User from "../types/User";

interface AuthContextValue {
  user: User | undefined;
  setUser: (user: User | undefined) => void;
}

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined,
);





// 1. создать контекст -> createContext
// 2. обернуть приложение в провайдер
// 3. пользоваться информацией из контекста с помощью useContext
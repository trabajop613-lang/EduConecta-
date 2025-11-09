import { createContext } from 'react';
import { User, Role } from '../types';

interface AuthContextType {
  currentUser: User | null;
  login: (username: string, role: Role, password?: string) => Promise<User | null>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({
  currentUser: null,
  login: async () => null,
  logout: () => {},
});
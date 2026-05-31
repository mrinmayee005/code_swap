import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { User, currentUser as defaultUser, mockUsers } from "@/data/mockData";

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  register: (data: { name: string; email: string; bio: string; skillsOffered: string[]; skillsWanted: string[] }) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem("codeswap-user");
    return stored ? JSON.parse(stored) : null;
  });

  useEffect(() => {
    if (user) localStorage.setItem("codeswap-user", JSON.stringify(user));
    else localStorage.removeItem("codeswap-user");
  }, [user]);

  const login = (email: string, _password: string): boolean => {
    // Check mock users + default user
    const allUsers = [defaultUser, ...mockUsers];
    const found = allUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (found) {
      setUser(found);
      return true;
    }
    // Check localStorage registered users
    const registered: User[] = JSON.parse(localStorage.getItem("codeswap-registered") || "[]");
    const regUser = registered.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (regUser) {
      setUser(regUser);
      return true;
    }
    // Fallback: create a basic user from email
    const newUser: User = {
      id: "u-" + Date.now(),
      name: email.split("@")[0],
      email,
      skillsOffered: [],
      skillsWanted: [],
      bio: "",
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(email)}`,
      rating: 0,
      sessionsCompleted: 0,
    };
    setUser(newUser);
    return true;
  };

  const register = (data: { name: string; email: string; bio: string; skillsOffered: string[]; skillsWanted: string[] }) => {
    const newUser: User = {
      id: "u-" + Date.now(),
      name: data.name,
      email: data.email,
      skillsOffered: data.skillsOffered,
      skillsWanted: data.skillsWanted,
      bio: data.bio,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(data.name)}`,
      rating: 0,
      sessionsCompleted: 0,
    };
    // Save to registered users list
    const registered: User[] = JSON.parse(localStorage.getItem("codeswap-registered") || "[]");
    registered.push(newUser);
    localStorage.setItem("codeswap-registered", JSON.stringify(registered));
    setUser(newUser);
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

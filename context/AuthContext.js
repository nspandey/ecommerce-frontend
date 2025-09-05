import { createContext, useState, useContext } from "react";
import { useRouter } from "next/router";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const router = useRouter();

  const login = (email, password) => {
    if (email === "test@example.com" && password === "password123") {
      setUser({ name: "John Doe", email });
      localStorage.setItem("user", JSON.stringify({ name: "John Doe", email }));
      router.push("/");
    } else {
      alert("Invalid credentials!");
    }
  };

  const register = (name, email, password) => {
    setUser({ name, email });
    localStorage.setItem("user", JSON.stringify({ name, email }));
    router.push("/");
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    router.push("/login");
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

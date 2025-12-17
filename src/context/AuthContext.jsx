
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  
  const [employees, setEmployees] = useState([
    { id: 1, name: "John Doe", email: "emp@test.com", password: "123", role: "employee" },
    { id: 2, name: "Admin User", email: "admin@test.com", password: "123", role: "admin" },
  ]);

  const [shifts, setShifts] = useState([]);

 
  const login = (email, password) => {
    const foundUser = employees.find(u => u.email === email && u.password === password);
    if (foundUser) {
      setUser(foundUser);
      return foundUser;
    }
    return null;
  };

 
  const signup = (name, email, password, role) => {
    const newUser = { id: Date.now(), name, email, password, role };
    setEmployees(prev => [...prev, newUser]);
    setUser(newUser);
    return newUser;
  };

 
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, signup, employees, setEmployees, shifts, setShifts }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

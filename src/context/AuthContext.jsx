import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

const DEFAULT_USER = {
  name: 'Adminjon', surname: 'Rootov', phone: '+998901234567',
  username: 'root', password: '1', role: 'patient', avatar: ''
};

function getUsers() {
  const users = JSON.parse(localStorage.getItem('medapp_users') || '[]');
  if (!users.some(u => u.username === 'root')) {
    users.push(DEFAULT_USER);
    localStorage.setItem('medapp_users', JSON.stringify(users));
  }
  return users;
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(getUsers);
  const [currentUser, setCurrentUser] = useState(() =>
    JSON.parse(localStorage.getItem('medapp_current') || 'null')
  );

  const login = (username, password, role) => {
    const user = users.find(u => u.username === username && u.password === password && u.role === role);
    if (!user) return false;
    setCurrentUser(user);
    localStorage.setItem('medapp_current', JSON.stringify(user));
    return true;
  };

  const register = (userData) => {
    if (users.find(u => u.username === userData.username)) return false;
    const updated = [...users, userData];
    setUsers(updated);
    localStorage.setItem('medapp_users', JSON.stringify(updated));
    setCurrentUser(userData);
    localStorage.setItem('medapp_current', JSON.stringify(userData));
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('medapp_current');
  };

  const updateUser = (data) => {
    const updated = { ...currentUser, ...data };
    setCurrentUser(updated);
    localStorage.setItem('medapp_current', JSON.stringify(updated));
    const idx = users.findIndex(u => u.username === currentUser.username);
    if (idx !== -1) {
      const newUsers = [...users];
      newUsers[idx] = updated;
      setUsers(newUsers);
      localStorage.setItem('medapp_users', JSON.stringify(newUsers));
    }
  };

  return (
    <AuthContext.Provider value={{ currentUser, users, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

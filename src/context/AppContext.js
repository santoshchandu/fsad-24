import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentRole, setCurrentRole] = useState(null); // 'admin' | 'user'
  const [savedCareers, setSavedCareers] = useState([]);
  const [bookedSessions, setBookedSessions] = useState([]);
  const [notifications, setNotifications] = useState([
    { id: 1, message: "Your session with Dr. Chen is tomorrow at 10AM", read: false },
    { id: 2, message: "New career resource added: AI Career Guide 2024", read: false },
    { id: 3, message: "Career assessment results ready", read: true }
  ]);

  const login = (role, userData) => {
    setCurrentRole(role);
    setCurrentUser(userData);
  };

  const logout = () => {
    setCurrentRole(null);
    setCurrentUser(null);
    setSavedCareers([]);
    setBookedSessions([]);
  };

  const toggleSaveCareer = (careerId) => {
    setSavedCareers(prev =>
      prev.includes(careerId) ? prev.filter(id => id !== careerId) : [...prev, careerId]
    );
  };

  const bookSession = (session) => {
    setBookedSessions(prev => [...prev, { ...session, id: Date.now() }]);
    setNotifications(prev => [{
      id: Date.now(),
      message: `Session booked with ${session.counselorName} on ${session.date}`,
      read: false
    }, ...prev]);
  };

  const markNotificationRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <AppContext.Provider value={{
      currentUser, currentRole, savedCareers, bookedSessions, notifications,
      login, logout, toggleSaveCareer, bookSession, markNotificationRead
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);

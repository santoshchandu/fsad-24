import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';
import CareerExplorer from './pages/CareerExplorer';
import CounselorsPage from './pages/CounselorsPage';
import ResourcesPage from './pages/ResourcesPage';
import ProfilePage from './pages/ProfilePage';
import Layout from './components/Layout';
import './App.css';

const ProtectedRoute = ({ children, role }) => {
  const { currentRole } = useApp();
  if (!currentRole) return <Navigate to="/login" />;
  if (role && currentRole !== role) return <Navigate to={currentRole === 'admin' ? '/admin' : '/dashboard'} />;
  return children;
};

const AppRoutes = () => {
  const { currentRole } = useApp();
  return (
    <Routes>
      <Route path="/login" element={currentRole ? <Navigate to={currentRole === 'admin' ? '/admin' : '/dashboard'} /> : <LoginPage />} />
      <Route path="/admin" element={<ProtectedRoute role="admin"><Layout><AdminDashboard /></Layout></ProtectedRoute>} />
      <Route path="/dashboard" element={<ProtectedRoute role="user"><Layout><UserDashboard /></Layout></ProtectedRoute>} />
      <Route path="/careers" element={<ProtectedRoute><Layout><CareerExplorer /></Layout></ProtectedRoute>} />
      <Route path="/counselors" element={<ProtectedRoute><Layout><CounselorsPage /></Layout></ProtectedRoute>} />
      <Route path="/resources" element={<ProtectedRoute><Layout><ResourcesPage /></Layout></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Layout><ProfilePage /></Layout></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
};

export default function App() {
  return (
    <AppProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AppProvider>
  );
}

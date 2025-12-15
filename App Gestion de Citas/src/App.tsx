import { useState } from 'react';
import { useAuth } from './contexts/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ClientDashboard from './pages/ClientDashboard';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  const { user, profile, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState<'home' | 'login' | 'register'>('home');

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  if (!user || !profile) {
    if (currentPage === 'register') {
      return <Register onNavigate={setCurrentPage} />;
    }
    if (currentPage === 'login') {
      return <Login onNavigate={setCurrentPage} />;
    }
    return <Home onNavigate={setCurrentPage} />;
  }

  if (profile.role === 'admin') {
    return <AdminDashboard />;
  }

  return <ClientDashboard />;
}

export default App;

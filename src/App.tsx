import { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { Reports } from './components/Reports';
import { Login } from './components/Login';

type AppView = 'login' | 'dashboard' | 'reports';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('login');

  // Check if user is already logged in
  useEffect(() => {
    const savedAuth = localStorage.getItem('pdv_authenticated');
    if (savedAuth) {
      setCurrentView('dashboard');
    }
  }, []);

  const handleLogin = (username: string, password: string) => {
    // Simple validation - in production, this would be a real API call
    if (username && password) {
      localStorage.setItem('pdv_authenticated', 'true');
      localStorage.setItem('pdv_username', username);
      setCurrentView('dashboard');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('pdv_authenticated');
    localStorage.removeItem('pdv_username');
    setCurrentView('login');
  };

  const handleNavigateToReports = () => {
    setCurrentView('reports');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {currentView === 'login' && <Login onLogin={handleLogin} />}
      {currentView === 'dashboard' && (
        <Dashboard
          onLogout={handleLogout}
          onReportsClick={handleNavigateToReports}
        />
      )}
      {currentView === 'reports' && (
        <div>
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6">
            <div className="max-w-7xl mx-auto">
              <button
                onClick={handleBackToDashboard}
                className="text-white hover:bg-white/20 px-4 py-2 rounded-lg transition font-semibold mb-4"
              >
                ← Voltar ao Dashboard
              </button>
            </div>
          </div>
          <Reports />
        </div>
      )}
    </div>
  );
}

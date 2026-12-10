
import { useState } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import './App.css';
import { API_URL } from './api';

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  async function logout() {
    try {
      await fetch(`${API_URL}/api/auth/logout`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${currentUser.token}`
        }
      });
    } catch (error) {
      console.error('Logout request failed');
    }

    setCurrentUser(null);
  }

  return (
    <>
      {!currentUser ? (
        <Login onLogin={setCurrentUser} />
      ) : currentUser.role === 'teacher' ? (
        <TeacherDashboard
          currentUser={currentUser}
          onLogout={logout}
        />
      ) : (
        <Dashboard
          currentUser={currentUser}
          onLogout={logout}
        />
      )}
    </>
  );
}

export default App;

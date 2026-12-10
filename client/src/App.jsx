
import { useState } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import './App.css';
import TeacherDashboard from './pages/TeacherDashboard';

// Keeps the signed-in user and shows the dashboard that matches their role.
function App() {
  const [currentUser, setCurrentUser] = useState(null);

  // End the server session, then return to the login screen.
  async function logout() {
    try {
      await fetch('http://localhost:3000/api/auth/logout', {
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

  if (!currentUser) {
    return <Login onLogin={setCurrentUser} />;
  }

  // Teachers review class feedback; students submit and manage their ratings.
  if (currentUser.role === 'teacher') {
    return (
      <TeacherDashboard
        currentUser={currentUser}
        onLogout={logout}
      />
    );
  }

  return (
    <Dashboard
      currentUser={currentUser}
      onLogout={logout}
    />
  );
}

export default App;

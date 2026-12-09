
import { useState } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);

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

  return (
    <>
      {currentUser ? (
        <Dashboard
          currentUser={currentUser}
          onLogout={logout}
        />
      ) : (
        <Login onLogin={setCurrentUser} />
      )}
    </>
  );
}

export default App;

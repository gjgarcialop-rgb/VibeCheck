
import { useState } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import './App.css';

function App() {
    const [currentUser, setCurrentUser] = useState(null);

    function logout() {
        fetch('http://localhost:3000/api/auth/logout', {
            method: 'POST'
        }).catch(() => {});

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

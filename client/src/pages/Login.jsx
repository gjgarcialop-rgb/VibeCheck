
import { useState } from 'react';
import { API_URL } from '../api';

// Handles account creation and sign-in, then passes the logged-in user to App.
function Login({ onLogin }) {
    const [isRegistering, setIsRegistering] = useState(false);
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('student');
    const [message, setMessage] = useState('');

    // Send the form data to the matching authentication endpoint.
    async function handleSubmit(event) {
        event.preventDefault();
        setMessage('');

        const endpoint = isRegistering
            ? `${API_URL}/api/auth/register`
            : `${API_URL}/api/auth/login`;

        const body = isRegistering
            ? { username, email, password, role }
            : { email, password };

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(body)
            });

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.error || 'Something went wrong');
                return;
            }

            if (isRegistering) {
                setMessage('Account created! You can now log in.');
                setIsRegistering(false);
                setPassword('');
            } else {
                // Keep the session token with the user for authenticated requests.
                onLogin({
                    ...data.user,
                    token: data.token
                });
            }
        } catch (error) {
            setMessage('Could not connect to the server');
        }
    }

    return (
        <main className="auth-container">
            <section className="auth-card">
                <h1>VibeCheck</h1>
                <h2>{isRegistering ? 'Create Account' : 'Welcome Back'}</h2>

                <form onSubmit={handleSubmit}>
                    {isRegistering && (
                        <>
                            <label htmlFor="username">Username</label>
                            <input
                                id="username"
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />

                            <label htmlFor="role">Account Type</label>
                            <select
                                id="role"
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                            >
                                <option value="student">Student</option>
                                <option value="teacher">Teacher</option>
                            </select>
                        </>
                    )}

                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit">
                        {isRegistering ? 'Register' : 'Login'}
                    </button>
                </form>

                {message && <p className="message">{message}</p>}

                <p>
                    {isRegistering
                        ? 'Already have an account?'
                        : "Don't have an account?"}
                </p>

                <button
                    type="button"
                    onClick={() => {
                        setIsRegistering(!isRegistering);
                        setMessage('');
                    }}
                >
                    {isRegistering ? 'Login' : 'Create Account'}
                </button>
            </section>
        </main>
    );
}

export default Login;

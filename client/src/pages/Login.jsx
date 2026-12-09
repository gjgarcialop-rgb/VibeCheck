
import { useState } from 'react';

function Login({ onLogin }) {
    const [isRegistering, setIsRegistering] = useState(false);
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    async function handleSubmit(event) {
        event.preventDefault();
        setMessage('');

        const endpoint = isRegistering
            ? '/api/auth/register'
            : '/api/auth/login';

        const body = isRegistering
            ? { username, email, password }
            : { email, password };

        try {
            const response = await fetch(
                `http://localhost:3000${endpoint}`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(body)
                }
            );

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
        <div className="app">
            <div className="auth-card">
                <h1>VibeCheck</h1>

                <p className="subtitle">
                    Your classroom experience matters.
                </p>

                <h2>
                    {isRegistering ? 'Create Account' : 'Welcome Back'}
                </h2>

                <form onSubmit={handleSubmit}>
                    {isRegistering && (
                        <input
                            type="text"
                            placeholder="Username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    )}

                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit">
                        {isRegistering ? 'Register' : 'Login'}
                    </button>
                </form>

                {message && <p className="message">{message}</p>}

                <p className="switch">
                    {isRegistering
                        ? 'Already have an account?'
                        : "Don't have an account?"}

                    <button
                        type="button"
                        className="switch-button"
                        onClick={() => {
                            setIsRegistering(!isRegistering);
                            setMessage('');
                        }}
                    >
                        {isRegistering ? 'Login' : 'Register'}
                    </button>
                </p>
            </div>
        </div>
    );
}

export default Login;

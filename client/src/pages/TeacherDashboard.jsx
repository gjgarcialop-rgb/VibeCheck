
import { useEffect, useState } from 'react';

function TeacherDashboard({ currentUser, onLogout }) {
    const [ratings, setRatings] = useState([]);
    const [message, setMessage] = useState('');

    useEffect(() => {
        loadRatings();
    }, []);

    async function loadRatings() {
        try {
            const response = await fetch(
                'http://localhost:3000/api/ratings',
                {
                    headers: {
                        Authorization: `Bearer ${currentUser.token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.error || 'Could not load classroom feedback');
                return;
            }

            setRatings(data);
        } catch (error) {
            setMessage('Could not connect to the server');
        }
    }

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <div>
                    <h1>VibeCheck</h1>
                    <p>Welcome, {currentUser.username}!</p>
                    <p>Teacher Dashboard</p>
                </div>

                <button className="logout-button" onClick={onLogout}>
                    Logout
                </button>
            </header>

            <main className="dashboard-content">
                <section className="ratings-list">
                    <h2>Classroom Feedback</h2>
                    <p>View ratings and feedback submitted by students.</p>

                    {ratings.length === 0 ? (
                        <p>No classroom feedback available yet.</p>
                    ) : (
                        ratings.map((rating) => (
                            <div className="rating-item" key={rating.id}>
                                <h3>{rating.class_name}</h3>

                                <p>
                                    Lesson Rating: {rating.lesson_rating}/5
                                </p>

                                <p>
                                    Engagement Rating: {rating.engagement_rating}/5
                                </p>

                                <p>
                                    Overall Rating: {rating.overall_rating}/5
                                </p>

                                {rating.feedback && (
                                    <p>{rating.feedback}</p>
                                )}

                                <p className="rating-date">
                                    Posted {new Date(
                                        rating.created_at
                                    ).toLocaleString()}
                                </p>
                            </div>
                        ))
                    )}
                </section>

                {message && <p className="message">{message}</p>}
            </main>
        </div>
    );
}

export default TeacherDashboard;

import { useEffect, useState } from 'react';
import { API_URL } from '../api';

// Teacher view for reviewing student feedback across classes.
function TeacherDashboard({ currentUser, onLogout }) {
    const [ratings, setRatings] = useState([]);
    const [classes, setClasses] = useState([]);
    const [selectedClass, setSelectedClass] = useState('all');
    const [message, setMessage] = useState('');

    useEffect(() => {
        loadDashboard();
    }, []);

    // Load feedback from the teacher-only route and the available class list.
    async function loadDashboard() {
        try {
            const [ratingResponse, classResponse] = await Promise.all([
                fetch(`${API_URL}/api/teacher/ratings`, {
                    headers: {
                        Authorization: `Bearer ${currentUser.token}`
                    }
                }),
                fetch(`${API_URL}/api/classes`)
            ]);

            const ratingData = await ratingResponse.json();
            const classData = await classResponse.json();

            if (!ratingResponse.ok || !classResponse.ok) {
                setMessage('Could not load classroom information');
                return;
            }

            setRatings(ratingData);
            setClasses(classData);
        } catch (error) {
            setMessage('Could not connect to the server');
        }
    }

    // Filter feedback without making another server request.
    const filteredRatings = selectedClass === 'all'
        ? ratings
        : ratings.filter(
            (rating) => String(rating.class_id) === selectedClass
        );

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
                    <p>View student ratings and feedback.</p>

                    <label htmlFor="teacher-class-filter">
                        Filter by Class
                    </label>

                    <select
                        id="teacher-class-filter"
                        value={selectedClass}
                        onChange={(e) => setSelectedClass(e.target.value)}
                    >
                        <option value="all">All Classes</option>

                        {classes.map((item) => (
                            <option key={item.id} value={String(item.id)}>
                                {item.class_name}
                            </option>
                        ))}
                    </select>

                    {filteredRatings.length === 0 ? (
                        <p>No feedback available for this class.</p>
                    ) : (
                        filteredRatings.map((rating) => (
                            <div className="rating-item" key={rating.id}>
                                <h3>{rating.class_name}</h3>

                                <p>Lesson Rating: {rating.lesson_rating}/5</p>
                                <p>Engagement Rating: {rating.engagement_rating}/5</p>
                                <p>Overall Rating: {rating.overall_rating}/5</p>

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

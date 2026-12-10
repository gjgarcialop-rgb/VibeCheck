
import { useEffect, useState } from 'react';
import RatingSelect from '../components/RatingSelect';

// Student dashboard for submitting ratings and managing the student's feedback.
function Dashboard({ currentUser, onLogout }) {
    const [classes, setClasses] = useState([]);
    const [ratings, setRatings] = useState([]);
    const [advice, setAdvice] = useState('');
    const [message, setMessage] = useState('');

    const [classId, setClassId] = useState('');
    const [lesson, setLesson] = useState('5');
    const [engagement, setEngagement] = useState('5');
    const [overall, setOverall] = useState('5');
    const [feedback, setFeedback] = useState('');
    const [editingId, setEditingId] = useState(null);

    const [selectedClass, setSelectedClass] = useState('all');

    // Load the dashboard's initial data after the page appears.
    useEffect(() => {
        loadDashboard();
    }, []);

    // Attach the signed-in user's session token to protected API requests.
    function getAuthHeaders() {
        return {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${currentUser.token}`
        };
    }

    // Fetch classes, ratings, and daily advice at the same time.
    async function loadDashboard() {
        try {
            const [classResponse, ratingResponse, adviceResponse] =
                await Promise.all([
                    fetch('http://localhost:3000/api/classes'),
                    fetch('http://localhost:3000/api/ratings', {
                        headers: getAuthHeaders()
                    }),
                    fetch('http://localhost:3000/api/advice')
                ]);

            if (!classResponse.ok || !ratingResponse.ok || !adviceResponse.ok) {
                setMessage('Unable to load dashboard information');
                return;
            }

            const classData = await classResponse.json();
            const ratingData = await ratingResponse.json();
            const adviceData = await adviceResponse.json();

            setClasses(classData);
            setRatings(ratingData);
            setAdvice(adviceData.advice || '');
        } catch (error) {
            setMessage('Could not connect to the server');
        }
    }

    // Clear the form after saving or cancelling an edit.
    function resetRatingForm() {
        setEditingId(null);
        setClassId('');
        setLesson('5');
        setEngagement('5');
        setOverall('5');
        setFeedback('');
    }

    // Use POST for a new rating and PUT when editing an existing one.
    async function submitRating(event) {
        event.preventDefault();
        setMessage('');

        const isEditing = editingId !== null;

        const endpoint = isEditing
            ? `http://localhost:3000/api/ratings/${editingId}`
            : 'http://localhost:3000/api/ratings';

        try {
            const response = await fetch(endpoint, {
                method: isEditing ? 'PUT' : 'POST',
                headers: getAuthHeaders(),
                body: JSON.stringify({
                    classId: Number(classId),
                    lesson: Number(lesson),
                    engagement: Number(engagement),
                    overall: Number(overall),
                    feedback
                })
            });

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.error || 'Could not save rating');
                return;
            }

            setMessage(
                isEditing
                    ? 'Rating updated successfully!'
                    : 'Rating submitted successfully!'
            );

            resetRatingForm();
            await loadDashboard();
        } catch (error) {
            setMessage('Could not connect to the server');
        }
    }

    // Copy a selected rating into the form so it can be changed.
    function editRating(rating) {
        setEditingId(rating.id);
        setClassId(String(rating.class_id));
        setLesson(String(rating.lesson_rating));
        setEngagement(String(rating.engagement_rating));
        setOverall(String(rating.overall_rating));
        setFeedback(rating.feedback || '');

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    // Ask before permanently removing a rating from the database.
    async function deleteRating(id) {
        const confirmed = window.confirm(
            'Are you sure you want to delete this rating?'
        );

        if (!confirmed) return;

        try {
            const response = await fetch(
                `http://localhost:3000/api/ratings/${id}`,
                {
                    method: 'DELETE',
                    headers: getAuthHeaders()
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.error || 'Could not delete rating');
                return;
            }

            setMessage('Rating deleted successfully!');
            await loadDashboard();
        } catch (error) {
            setMessage('Could not connect to the server');
        }
    }

    // Filter the loaded ratings locally when the class selection changes.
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
                    <p>Welcome {currentUser.username}! Write a daily/weekly check in or rating for your classes!</p>
                </div>

                <button className="logout-button" onClick={onLogout}>
                    Logout
                </button>
            </header>

            <main className="dashboard-content">
                <section className="advice-card">
                    <h2>Daily Advice</h2>
                    <p>{advice || 'Loading advice...'}</p>
                </section>

                <section className="rating-card">
                    <h2>Rate Your Class</h2>
                    <p>Share your classroom experience.</p>

                    <form onSubmit={submitRating}>
                        <label htmlFor="class">Select Class</label>

                        <select
                            id="class"
                            value={classId}
                            onChange={(e) => setClassId(e.target.value)}
                            required
                        >
                            <option value="">Choose a class</option>

                            {classes.map((item) => (
                                <option key={item.id} value={item.id}>
                                    {item.class_name}
                                </option>
                            ))}
                        </select>

                        <RatingSelect
                            id="lesson"
                            label="Lesson Rating"
                            value={lesson}
                            onChange={setLesson}
                        />

                        <RatingSelect
                            id="engagement"
                            label="Engagement Rating"
                            value={engagement}
                            onChange={setEngagement}
                        />

                        <RatingSelect
                            id="overall"
                            label="Overall Rating"
                            value={overall}
                            onChange={setOverall}
                        />

                        <label htmlFor="feedback">
                            Written Feedback (Optional)
                        </label>

                        <textarea
                            id="feedback"
                            placeholder="Share your thoughts about this class..."
                            value={feedback}
                            onChange={(e) => setFeedback(e.target.value)}
                        />

                        <button type="submit">
                            {editingId !== null ? 'Update Rating' : 'Submit Rating'}
                        </button>

                        {editingId !== null && (
                            <button
                                type="button"
                                className="cancel-button"
                                onClick={resetRatingForm}
                            >
                                Cancel Edit
                            </button>
                        )}
                    </form>
                </section>

                <section className="ratings-list">
                    <h2>Classroom Feedback</h2>

                    <label htmlFor="class-filter">
                        Filter by Class
                    </label>

                    <select
                        id="class-filter"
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
                        <p>No ratings have been submitted for this class yet.</p>
                    ) : (
                        filteredRatings.map((rating) => (
                            <div className="rating-item" key={rating.id}>
                                <h3>{rating.class_name}</h3>
                                <p>Lesson: {rating.lesson_rating}/5</p>
                                <p>Engagement: {rating.engagement_rating}/5</p>
                                <p>Overall: {rating.overall_rating}/5</p>

                                {rating.feedback && (
                                    <p>{rating.feedback}</p>
                                )}
                                <p className="rating-date">
                                    Posted {new Date(rating.created_at).toLocaleString()}
                                </p>

                                {rating.is_own && (
                                    <div className="rating-actions">
                                        <button onClick={() => editRating(rating)}>
                                            Edit
                                        </button>

                                        <button onClick={() => deleteRating(rating.id)}>
                                            Delete
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </section>

                {message && <p className="message">{message}</p>}
            </main>
        </div>
    );
}

export default Dashboard;

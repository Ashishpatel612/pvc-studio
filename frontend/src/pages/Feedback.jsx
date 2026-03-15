import React, { useState, useEffect, useContext } from 'react';
import axios from '../api';
import { AuthContext } from '../context/AuthContext';
import { Star } from 'lucide-react';
import './Feedback.css';

const Feedback = () => {
    const [feedbacks, setFeedbacks] = useState([]);
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchFeedbacks = async () => {
            try {
                const { data } = await axios.get('/api/feedbacks');
                setFeedbacks(data);
            } catch (error) {
                console.error('Error fetching feedbacks:', error);
            }
        };
        fetchFeedbacks();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!user) {
            setMessage('Please login to submit feedback');
            return;
        }

        setLoading(true);
        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const { data } = await axios.post('/api/feedbacks', { rating, comment }, config);
            setFeedbacks([data, ...feedbacks]);
            setComment('');
            setRating(5);
            setMessage('Thank you for your feedback!');
        } catch (error) {
            setMessage(error.response?.data?.message || 'Error submitting feedback');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="section feedback-page">
            <div className="container">
                <h2 className="animate-fade-in">User Feedback</h2>
                <span className="subtitle animate-fade-in" style={{ textAlign: 'center', display: 'block' }}>What our clients say</span>

                {user && (
                    <div className="feedback-form-container animate-fade-in">
                        <h3>Share Your Experience</h3>
                        <form onSubmit={handleSubmit} className="feedback-form">
                            <div className="rating-input">
                                <label>Rating:</label>
                                <div className="stars">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                            key={star}
                                            size={28}
                                            fill={star <= rating ? "var(--accent-color)" : "none"}
                                            color={star <= rating ? "var(--accent-color)" : "#ccc"}
                                            onClick={() => setRating(star)}
                                            style={{ cursor: 'pointer' }}
                                        />
                                    ))}
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Your Comment:</label>
                                <textarea
                                    className="form-control"
                                    value={comment}
                                    onChange={(e) => setComment(e.target.value)}
                                    placeholder="Tell us about your project..."
                                    required
                                    rows="4"
                                ></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary" disabled={loading}>
                                {loading ? 'Submitting...' : 'Submit Feedback'}
                            </button>
                            {message && <p className={`status-msg ${message.includes('Error') ? 'error' : 'success'}`}>{message}</p>}
                        </form>
                    </div>
                )}

                <div className="feedbacks-grid animate-fade-in">
                    {feedbacks.map((fb) => (
                        <div key={fb._id} className="feedback-card">
                            <div className="feedback-header">
                                <img
                                    src={fb.user.profilePicture || "https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg"}
                                    alt={fb.user.name}
                                    className="user-avatar"
                                />
                                <div className="user-info">
                                    <h4>{fb.user.name}</h4>
                                    <div className="stars">
                                        {[...Array(5)].map((_, i) => (
                                            <Star
                                                key={i}
                                                size={16}
                                                fill={i < fb.rating ? "var(--accent-color)" : "none"}
                                                color={i < fb.rating ? "var(--accent-color)" : "#ccc"}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <p className="feedback-comment">"{fb.comment}"</p>
                            <span className="feedback-date">{new Date(fb.createdAt).toLocaleDateString()}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Feedback;

import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from '../api';
import { AuthContext } from '../context/AuthContext';
import './DesignDetail.css';

const DesignDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);

    const [design, setDesign] = useState(null);
    const [loading, setLoading] = useState(true);
    const [enquiryMsg, setEnquiryMsg] = useState('');
    const [enquiryStatus, setEnquiryStatus] = useState(null);

    useEffect(() => {
        const fetchDesign = async () => {
            try {
                const { data } = await axios.get(`/api/designs/${id}`);
                setDesign(data);
            } catch (error) {
                console.error("Error fetching design details", error);
            }
            setLoading(false);
        };
        fetchDesign();
    }, [id]);

    const submitEnquiry = async (e) => {
        e.preventDefault();

        if (!user) {
            navigate('/login');
            return;
        }

        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`
                }
            };

            await axios.post('/api/enquiries', { designId: id, message: enquiryMsg }, config);
            setEnquiryStatus({ type: 'success', text: 'Enquiry sent successfully! We will contact you soon.' });
            setEnquiryMsg('');
        } catch (error) {
            setEnquiryStatus({ type: 'error', text: 'Failed to send enquiry. Please try again.' });
        }
    };

    if (loading) return <div className="container" style={{ marginTop: '120px' }}>Loading...</div>;
    if (!design) return <div className="container" style={{ marginTop: '120px' }}>Design not found.</div>;

    return (
        <div className="container detail-container">
            <div className="detail-media">
                <img src={design.imageUrl} alt={design.title} className="detail-image" />
                {design.videoUrl && (
                    <div className="video-wrapper">
                        <video controls src={design.videoUrl} style={{ width: '100%', borderRadius: '10px' }}></video>
                    </div>
                )}
            </div>

            <div className="detail-info">
                <span className="subtitle">{design.category}</span>
                <h1 className="detail-title">{design.title}</h1>
                <p className="detail-price"><strong>Estimated Price:</strong> {design.price}</p>
                <div className="detail-desc">
                    <p>{design.description}</p>
                </div>

                <div className="enquiry-box">
                    <h3>Interested in this design?</h3>
                    {enquiryStatus && (
                        <div className={`alert alert-${enquiryStatus.type}`}>
                            {enquiryStatus.text}
                        </div>
                    )}
                    <form onSubmit={submitEnquiry}>
                        <div className="form-group">
                            <textarea
                                className="form-control"
                                placeholder={user ? "Write your message here..." : "Please log in to send an enquiry"}
                                value={enquiryMsg}
                                onChange={(e) => setEnquiryMsg(e.target.value)}
                                required
                                disabled={!user}
                                rows="4"
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary" disabled={!user} style={{ width: '100%' }}>
                            {user ? "Send Enquiry" : "Login to Enquire"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default DesignDetail;

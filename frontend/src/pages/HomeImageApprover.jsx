import React, { useState, useEffect, useContext } from 'react';
import axios from '../api';
import { AuthContext } from '../context/AuthContext';
import { Check, X } from 'lucide-react';

const HomeImageApprover = () => {
    const { user } = useContext(AuthContext);
    const [images, setImages] = useState([]);

    useEffect(() => {
        fetchImages();
    }, []);

    const fetchImages = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            // backend needs this route implemention - adding it to plan logic
            const { data } = await axios.get('/api/home-images/pending', config);
            setImages(data);
        } catch (error) {
            console.error("Error fetching images");
        }
    };

    const handleApproval = async (id, isApproved) => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.put(`/api/home-images/${id}`, { approved: isApproved }, config);
            fetchImages();
        } catch (error) {
            alert("Action failed");
        }
    };

    return (
        <div className="approval-manager">
            <div className="admin-card">
                <h2>Pending Gallery Photos</h2>
                {images.length === 0 ? (
                    <p>No pending images to approve.</p>
                ) : (
                    <div className="approval-grid">
                        {images.map(img => (
                            <div key={img._id} className="approval-item">
                                <img src={img.imageUrl} alt="User Upload" />
                                <div className="approval-actions">
                                    <button className="approve-btn" onClick={() => handleApproval(img._id, true)}>
                                        <Check size={18} /> Approve
                                    </button>
                                    <button className="reject-btn" onClick={() => handleApproval(img._id, false)}>
                                        <X size={18} /> Reject
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default HomeImageApprover;

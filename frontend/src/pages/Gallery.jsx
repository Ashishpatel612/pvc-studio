import React, { useState, useEffect, useContext } from 'react';
import axios from '../api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Check, X } from 'lucide-react';
import './Gallery.css';

const Gallery = () => {
    const { user } = useContext(AuthContext);
    const [images, setImages] = useState([]);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        fetchImages();
    }, []);

    const fetchImages = async () => {
        try {
            const isAdmin = user && user.role === 'admin';
            let url = '/api/home-images/approved';
            let config = {};

            if (isAdmin) {
                url = '/api/home-images';
                config = { headers: { Authorization: `Bearer ${user.token}` } };
            }

            const { data } = await axios.get(url, config);
            setImages(data);
        } catch (error) {
            console.error("Error fetching gallery");
        }
    };

    const handleApproval = async (id, isApproved) => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.put(`/api/home-images/${id}`, { approved: isApproved }, config);
            alert(isApproved ? "Image Approved!" : "Image Deleted!");
            fetchImages();
        } catch (error) {
            alert("Action failed");
        }
    };

    const handleUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('media', file);
        setUploading(true);

        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}`, 'Content-Type': 'multipart/form-data' }
            };
            const { data } = await axios.post('/api/upload', formData, config);

            const isAdmin = user.role === 'admin';
            // Register image record in DB
            await axios.post('/api/home-images', {
                imageUrl: data.url,
                approved: isAdmin // Auto-approve if admin
            }, {
                headers: { Authorization: `Bearer ${user.token}` }
            });

            if (isAdmin) {
                alert("Success! Image is now live in the gallery.");
                fetchImages();
            } else {
                alert("Upload successful! It will appear once approved by admin.");
            }
        } catch (error) {
            alert("Upload failed. Please check your connection.");
            console.error(error);
        }
        setUploading(false);
    };

    return (
        <div className="container gallery-page">
            <header className="gallery-header">
                <h2>Before & After Gallery</h2>
                {user && user.role === 'admin' && (
                    <div className="admin-status-indicator">
                        <Check size={16} /> Admin Mode Active
                    </div>
                )}
                <p>Real-life transformations from our customers and studio.</p>

                {user ? (
                    <div className="user-upload-cta">
                        {user.role === 'admin' && (
                            <button
                                className="btn btn-outline"
                                onClick={() => navigate('/admin')}
                                style={{ marginRight: '15px', borderColor: 'var(--accent-color)' }}
                            >
                                Review Pending Images
                            </button>
                        )}
                        <label className="btn btn-primary">
                            Upload Your Renovation
                            <input type="file" onChange={handleUpload} style={{ display: 'none' }} disabled={uploading} />
                        </label>
                        {uploading && <p>Uploading...</p>}
                    </div>
                ) : (
                    <p className="login-prompt">Login to share your project photos with us!</p>
                )}
            </header>

            <div className="gallery-grid">
                {images.map(img => (
                    <div key={img._id} className="gallery-item">
                        <img src={img.imageUrl} alt="Transformation" loading="lazy" />

                        {user && user.role === 'admin' && (
                            <div className="admin-gallery-overlay">
                                {!img.approved ? (
                                    <>
                                        <span className="status-badge pending">Pending Approval</span>
                                        <div className="admin-gallery-actions">
                                            <button
                                                className="gal-approve-btn"
                                                onClick={() => handleApproval(img._id, true)}
                                                title="Approve"
                                            >
                                                <Check size={20} />
                                            </button>
                                            <button
                                                className="gal-reject-btn"
                                                onClick={() => handleApproval(img._id, false)}
                                                title="Delete"
                                            >
                                                <X size={20} />
                                            </button>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <span className="status-badge approved">Live</span>
                                        <div className="admin-gallery-actions">
                                            <button
                                                className="gal-reject-btn"
                                                onClick={() => handleApproval(img._id, false)}
                                                title="Delete from Gallery"
                                            >
                                                <X size={20} />
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>
                        )}
                    </div>
                ))}
                {images.length === 0 && <p className="empty-msg">Gallery is being curated. Check back soon!</p>}
            </div>
        </div>
    );
};

export default Gallery;

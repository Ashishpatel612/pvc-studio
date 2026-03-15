import React, { useState, useEffect, useContext } from 'react';
import axios from '../api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

const Profile = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const [profile, setProfile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [message, setMessage] = useState(null);

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchProfile = async () => {
            try {
                const config = {
                    headers: { Authorization: `Bearer ${user.token}` }
                };
                const { data } = await axios.get('/api/user/profile', config);
                setProfile(data);
            } catch (error) {
                console.error("Error fetching profile", error);
            }
        };
        fetchProfile();
    }, [user, navigate]);

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('media', file);

        setUploading(true);
        try {
            const config = {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: `Bearer ${user.token}`
                }
            };

            const { data } = await axios.post('/api/upload', formData, config);

            // Now update the user's profile with the new image URL
            const updateConfig = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`
                }
            };

            // Assuming we added a PUT route for profile updates in the backend
            // For now, this just demonstrates the front-end flow of uploading
            const updatedProfile = await axios.put('/api/user/profile', { profilePicture: data.url }, updateConfig);

            setProfile(updatedProfile.data);
            setMessage({ type: 'success', text: 'Profile picture updated successfully!' });
        } catch (error) {
            const msg = error.response && error.response.data.message ? error.response.data.message : error.message;
            setMessage({ type: 'error', text: `Failed to upload image: ${msg}` });
            console.error("Profile upload error:", error);
        }
        setUploading(false);

        // Hide message after 3 seconds
        setTimeout(() => setMessage(null), 3000);
    };

    if (!profile) return <div className="container" style={{ marginTop: '120px' }}>Loading profile...</div>;

    return (
        <div className="container profile-container">
            <div className="profile-header">
                <div className="pfp-wrapper">
                    <img
                        src={profile.profilePicture || 'https://via.placeholder.com/150'}
                        alt="Profile"
                        className="profile-pfp"
                    />
                    <label htmlFor="pfp-upload" className="pfp-edit-btn">
                        <i className="camera-icon">📷</i>
                    </label>
                    <input
                        type="file"
                        id="pfp-upload"
                        accept="image/*"
                        onChange={handleImageUpload}
                        style={{ display: 'none' }}
                        disabled={uploading}
                    />
                </div>
                {uploading && <p className="upload-text">Uploading image...</p>}

                <div className="profile-info">
                    <h2>{profile.name}</h2>
                    <div className="badge-container">
                        <span className={`badge ${profile.role === 'admin' ? 'badge-admin' : 'badge-user'}`}>
                            {profile.role.toUpperCase()}
                        </span>
                    </div>
                    <p><strong>Email:</strong> {profile.email}</p>
                    <p><strong>Phone:</strong> {profile.phone}</p>
                </div>

                <div className="profile-actions">
                    {message && <div className={`alert alert-${message.type}`}>{message.text}</div>}
                </div>
            </div>

            <div className="profile-upload-section">
                <h3>Upload Home Renovation Image</h3>
                <p className="subtitle" style={{ textAlign: 'left', marginBottom: '15px' }}>Share your home project with us</p>
                <div className="upload-box">
                    <input
                        type="file"
                        id="home-image-upload"
                        accept="image/*"
                        onChange={async (e) => {
                            const file = e.target.files[0];
                            if (!file) return;
                            setUploading(true);
                            try {
                                const formData = new FormData();
                                formData.append('media', file);
                                const { data: uploadData } = await axios.post('/api/upload', formData, {
                                    headers: { Authorization: `Bearer ${user.token}`, 'Content-Type': 'multipart/form-data' }
                                });
                                await axios.post('/api/home-images', { imageUrl: uploadData.url }, {
                                    headers: { Authorization: `Bearer ${user.token}` }
                                });
                                setMessage({ type: 'success', text: 'Image uploaded! Wait for admin approval.' });
                            } catch (err) {
                                setMessage({ type: 'error', text: 'Upload failed.' });
                            }
                            setUploading(false);
                            setTimeout(() => setMessage(null), 3000);
                        }}
                    />
                    <label htmlFor="home-image-upload" className="btn btn-outline">
                        {uploading ? 'Uploading...' : 'Browse & Upload'}
                    </label>
                </div>
            </div>

            <div className="profile-history">
                <h3>My Selected Designs</h3>
                {profile.selectedDesigns && profile.selectedDesigns.length > 0 ? (
                    <div className="history-grid">
                        {profile.selectedDesigns.map(design => (
                            <div key={design._id} className="history-card">
                                <img src={design.imageUrl} alt={design.title} />
                                <h4>{design.title}</h4>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <p>You haven't enquired about any specific designs yet.</p>
                        <button className="btn btn-primary mt-3" onClick={() => navigate('/')}>Browse Designs</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;

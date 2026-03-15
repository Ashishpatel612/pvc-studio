import React, { useState, useEffect, useContext } from 'react';
import axios from '../api';
import { AuthContext } from '../context/AuthContext';
import { Trash2, Edit, Upload } from 'lucide-react';

const DesignManager = () => {
    const { user } = useContext(AuthContext);
    const [designs, setDesigns] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [currentDesign, setCurrentDesign] = useState({
        title: '', category: 'PVC Panels', description: '', price: '', imageUrl: '', videoUrl: '', brochureUrl: ''
    });
    const [uploading, setUploading] = useState(false);
    const [pdfUploading, setPdfUploading] = useState(false);

    useEffect(() => {
        fetchDesigns();
    }, []);

    const fetchDesigns = async () => {
        try {
            const { data } = await axios.get('/api/designs');
            setDesigns(data);
        } catch (error) {
            console.error("Error fetching designs");
        }
    };

    const handleFileUpload = async (e, type) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('media', file);

        if (type === 'image') setUploading(true);
        else setPdfUploading(true);

        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}`, 'Content-Type': 'multipart/form-data' }
            };
            const { data } = await axios.post('/api/upload', formData, config);

            if (type === 'image') {
                setCurrentDesign({ ...currentDesign, imageUrl: data.url });
            } else {
                setCurrentDesign({ ...currentDesign, brochureUrl: data.url });
            }
        } catch (error) {
            alert("Upload failed");
        }
        setUploading(false);
        setPdfUploading(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            if (isEditing) {
                await axios.put(`/api/designs/${currentDesign._id}`, currentDesign, config);
            } else {
                await axios.post('/api/designs', currentDesign, config);
            }
            setIsEditing(false);
            setCurrentDesign({ title: '', category: 'PVC Panels', description: '', price: '', imageUrl: '', videoUrl: '', brochureUrl: '' });
            fetchDesigns();
        } catch (error) {
            alert("Action failed");
        }
    };

    const deleteDesign = async (id) => {
        if (!window.confirm("Are you sure?")) return;
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.delete(`/api/designs/${id}`, config);
            fetchDesigns();
        } catch (error) {
            alert("Delete failed");
        }
    };

    return (
        <div className="design-manager">
            <div className="admin-card">
                <h2>{isEditing ? 'Edit Design' : 'Upload New Design'}</h2>
                <form className="admin-form" onSubmit={handleSubmit}>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Design Title</label>
                            <input type="text" className="form-control" placeholder="Modern Wall Panel" value={currentDesign.title} onChange={e => setCurrentDesign({ ...currentDesign, title: e.target.value })} required />
                        </div>
                        <div className="form-group">
                            <label>Category</label>
                            <select className="form-control" value={currentDesign.category} onChange={e => setCurrentDesign({ ...currentDesign, category: e.target.value })}>
                                <option>PVC Panels</option>
                                <option>Wall Design</option>
                                <option>Ceiling Design</option>
                                <option>Bedroom</option>
                                <option>Living Room</option>
                            </select>
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Description</label>
                        <textarea className="form-control" rows="3" placeholder="Describe the design style and materials..." value={currentDesign.description} onChange={e => setCurrentDesign({ ...currentDesign, description: e.target.value })} required></textarea>
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Price Range</label>
                            <input type="text" className="form-control" placeholder="e.g. ₹65 /sqft" value={currentDesign.price} onChange={e => setCurrentDesign({ ...currentDesign, price: e.target.value })} required />
                        </div>
                        <div className="form-group">
                            <label>Main Image</label>
                            <div className="upload-input">
                                <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, 'image')} disabled={uploading} />
                                {uploading && <span>Uploading...</span>}
                            </div>
                            {currentDesign.imageUrl && <p className="success-text small">✓ Image Attached</p>}
                        </div>
                        <div className="form-group">
                            <label>Brochure / Catalog (PDF/Image)</label>
                            <div className="upload-input">
                                <input type="file" onChange={(e) => handleFileUpload(e, 'pdf')} disabled={pdfUploading} />
                                {pdfUploading && <span>Uploading...</span>}
                            </div>
                            {currentDesign.brochureUrl && <p className="success-text small">✓ PDF Attached</p>}
                        </div>
                    </div>
                    <div className="form-actions mt-3">
                        <button type="submit" className="btn btn-primary">{isEditing ? 'Save Changes' : 'Publish Design'}</button>
                        {isEditing && <button type="button" className="btn btn-outline ml-2" onClick={() => {
                            setIsEditing(false);
                            setCurrentDesign({ title: '', category: 'PVC Panels', description: '', price: '', imageUrl: '', videoUrl: '', brochureUrl: '' });
                        }}>Cancel</button>}
                    </div>
                </form>
            </div>

            <div className="admin-card mt-4">
                <h2>Existing Designs</h2>
                <div className="admin-table-wrapper">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Image</th>
                                <th>Title</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {designs.map(d => (
                                <tr key={d._id}>
                                    <td><img src={d.imageUrl} width="50" alt="" /></td>
                                    <td>{d.title}</td>
                                    <td>{d.category}</td>
                                    <td>{d.price}</td>
                                    <td>
                                        <button className="icon-btn edit" onClick={() => { setIsEditing(true); setCurrentDesign(d) }}><Edit size={16} /></button>
                                        <button className="icon-btn delete" onClick={() => deleteDesign(d._id)}><Trash2 size={16} /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default DesignManager;

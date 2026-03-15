import React, { useState, useEffect, useContext } from 'react';
import axios from '../api';
import { AuthContext } from '../context/AuthContext';

const EnquiryManager = () => {
    const { user } = useContext(AuthContext);
    const [enquiries, setEnquiries] = useState([]);

    useEffect(() => {
        fetchEnquiries();
    }, []);

    const fetchEnquiries = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const { data } = await axios.get('/api/enquiries', config);
            setEnquiries(data);
        } catch (error) {
            console.error("Error fetching enquiries");
        }
    };

    const updateStatus = async (id, status) => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.put(`/api/enquiries/${id}`, { status }, config);
            fetchEnquiries();
        } catch (error) {
            alert("Update failed");
        }
    };

    return (
        <div className="enquiry-manager">
            <div className="admin-card">
                <h2>Customer Enquiries</h2>
                <div className="admin-table-wrapper">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Customer</th>
                                <th>Design</th>
                                <th>Message</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {enquiries.map(e => (
                                <tr key={e._id}>
                                    <td>
                                        <strong>{e.userId?.name}</strong><br />
                                        <small>{e.userId?.email}</small><br />
                                        <small>{e.userId?.phone}</small>
                                    </td>
                                    <td>{e.designId?.title || 'General Enquiry'}</td>
                                    <td>{e.message}</td>
                                    <td><span className={`status-badge ${e.status.toLowerCase()}`}>{e.status}</span></td>
                                    <td>
                                        <select
                                            value={e.status}
                                            onChange={(val) => updateStatus(e._id, val.target.value)}
                                            className="form-control"
                                        >
                                            <option>Pending</option>
                                            <option>Contacted</option>
                                            <option>Closed</option>
                                        </select>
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

export default EnquiryManager;

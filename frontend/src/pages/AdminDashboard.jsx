import React, { useState } from 'react';
import { LayoutDashboard, PlusCircle, MessageSquare, Image as ImageIcon, LogOut } from 'lucide-react';
import DesignManager from './DesignManager';
import EnquiryManager from './EnquiryManager';
import HomeImageApprover from './HomeImageApprover';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('designs');

    const renderContent = () => {
        switch (activeTab) {
            case 'designs': return <DesignManager />;
            case 'enquiries': return <EnquiryManager />;
            case 'approvals': return <HomeImageApprover />;
            default: return <DesignManager />;
        }
    };

    return (
        <div className="admin-container">
            <aside className="admin-sidebar">
                <div className="sidebar-header">
                    <h3>Admin Panel</h3>
                </div>
                <nav className="sidebar-nav">
                    <button
                        className={`nav-item ${activeTab === 'designs' ? 'active' : ''}`}
                        onClick={() => setActiveTab('designs')}
                    >
                        <PlusCircle size={20} /> Manage Designs
                    </button>
                    <button
                        className={`nav-item ${activeTab === 'enquiries' ? 'active' : ''}`}
                        onClick={() => setActiveTab('enquiries')}
                    >
                        <MessageSquare size={20} /> Enquiries
                    </button>
                    <button
                        className={`nav-item ${activeTab === 'approvals' ? 'active' : ''}`}
                        onClick={() => setActiveTab('approvals')}
                    >
                        <ImageIcon size={20} /> Gallery Approvals
                    </button>
                </nav>
            </aside>
            <main className="admin-main">
                {renderContent()}
            </main>
        </div>
    );
};

export default AdminDashboard;

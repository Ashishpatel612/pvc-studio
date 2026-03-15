import React, { useState, useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, User } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css'; // Will create an isolated CSS file for navbar

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    const checkActive = (path) => location.pathname === path ? 'active' : '';

    return (
        <nav className="navbar">
            <div className="container nav-content">
                <Link to="/" className="logo" onClick={closeMenu}>PVC Studio</Link>

                <div className="menu-toggle" onClick={toggleMenu}>
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </div>

                <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
                    <li><Link to="/" className={checkActive('/')} onClick={closeMenu}>Home</Link></li>
                    <li><Link to="/gallery" className={checkActive('/gallery')} onClick={closeMenu}>Gallery</Link></li>
                    <li><Link to="/feedback" className={checkActive('/feedback')} onClick={closeMenu}>Feedback</Link></li>

                    {user ? (
                        <>
                            {user.role === 'admin' && (
                                <li><Link to="/admin" className={checkActive('/admin')} onClick={closeMenu}>Dashboard</Link></li>
                            )}
                            <li><Link to="/profile" className={checkActive('/profile')} onClick={closeMenu}>Profile</Link></li>
                            <li>
                                <button className="btn btn-outline nav-cta" onClick={() => { handleLogout(); closeMenu(); }}>
                                    Logout
                                </button>
                            </li>
                        </>
                    ) : (
                        <>
                            <li><Link to="/login" className={checkActive('/login')} onClick={closeMenu}>Login</Link></li>
                            <li><Link to="/signup" className="btn btn-primary nav-cta" onClick={closeMenu}>Sign Up</Link></li>
                        </>
                    )}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;

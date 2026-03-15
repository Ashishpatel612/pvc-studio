import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer section">
            <div className="container footer-grid">
                <div className="footer-col brand-col">
                    <Link to="/" className="logo footer-logo">PVC Studio</Link>
                    <p>Premium PVC interior, wall design, and ceiling decoration solutions for modern homes and businesses.</p>
                </div>
                <div className="footer-col">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/gallery">Gallery</Link></li>
                        <li><Link to="/profile">My Profile</Link></li>
                    </ul>
                </div>
                <div className="footer-col">
                    <h3>Our Services</h3>
                    <ul>
                        <li><Link to="/">PVC Wall Panels</Link></li>
                        <li><Link to="/">Ceiling Design</Link></li>
                        <li><Link to="/">Bedroom Interiors</Link></li>
                        <li><Link to="/">Living Room</Link></li>
                    </ul>
                </div>
                <div className="footer-col">
                    <h3>Contact Us</h3>
                    <p>Email: info@pvcstudio.com</p>
                    <p>Phone: +91 9219578372</p>
                    <p>Address: Mehdauri Colony Teliarganj, Prayagraj (Allahabad), 211004 (U.P)</p>
                </div>
            </div>
            <div className="footer-bottom container">
                <p>&copy; {new Date().getFullYear()} PVC Interior Studio. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;

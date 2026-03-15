import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './AuthForm.css';

const AuthForm = ({ type }) => {
    const isLogin = type === 'login';
    const { login, register, user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        adminSecret: ''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // Redirect if already logged in
    useEffect(() => {
        if (user) {
            navigate('/profile');
        }
    }, [user, navigate]);

    const { name, email, phone, password, confirmPassword, adminSecret } = formData;

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            if (isLogin) {
                console.log('Attempting login...');
                const res = await login(email, password);
                if (!res.success) setError(res.message);
            } else {
                if (password !== confirmPassword) {
                    setError('Passwords do not match');
                    setLoading(false);
                    return;
                }
                console.log('Attempting registration...');
                const res = await register(name, email, phone, password, adminSecret);
                console.log('Registration response:', res);
                if (!res.success) setError(res.message);
            }
        } catch (err) {
            console.error('Auth error:', err);
            setError('Something went wrong. Please check your connection.');
        }

        setLoading(false);
    };

    return (
        <div className="auth-container">
            <div className="auth-box">
                <h2>{isLogin ? 'Welcome Back' : 'Create an Account'}</h2>
                <p className="auth-subtitle">
                    {isLogin ? 'Login to continue to PVC Studio' : 'Join to explore luxury interior designs'}
                </p>

                {error && <div className="alert alert-error">{error}</div>}

                <form onSubmit={onSubmit}>
                    {!isLogin && (
                        <>
                            <div className="form-group">
                                <label>Full Name</label>
                                <input type="text" name="name" value={name} onChange={onChange} className="form-control" required />
                            </div>
                            <div className="form-group">
                                <label>Phone Number</label>
                                <input type="tel" name="phone" value={phone} onChange={onChange} className="form-control" required />
                            </div>
                        </>
                    )}

                    <div className="form-group">
                        <label>Email Address</label>
                        <input type="email" name="email" value={email} onChange={onChange} className="form-control" required />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" name="password" value={password} onChange={onChange} className="form-control" required minLength="6" />
                    </div>

                    {!isLogin && (
                        <>
                            <div className="form-group">
                                <label>Confirm Password</label>
                                <input type="password" name="confirmPassword" value={confirmPassword} onChange={onChange} className="form-control" required minLength="6" />
                            </div>
                            <div className="form-group">
                                <label>Admin Secret Key (Optional)</label>
                                <input
                                    type="password"
                                    name="adminSecret"
                                    value={formData.adminSecret}
                                    onChange={onChange}
                                    className="form-control"
                                    placeholder="Only for owners/admins"
                                />
                            </div>
                        </>
                    )}

                    <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
                        {loading ? 'Processing...' : (isLogin ? 'Login' : 'Sign Up')}
                    </button>
                </form>

                <div className="auth-links">
                    {isLogin ? (
                        <p>Don't have an account? <Link to="/signup">Sign up here</Link></p>
                    ) : (
                        <p>Already have an account? <Link to="/login">Login here</Link></p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AuthForm;

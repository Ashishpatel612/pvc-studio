import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from '../api';
import './Home.css';

const Home = () => {
    const [designs, setDesigns] = useState([]);
    const [category, setCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);

    const categories = ['All', 'PVC Panels', 'Wall Design', 'Ceiling Design', 'Bedroom', 'Living Room'];

    useEffect(() => {
        const fetchDesigns = async () => {
            setLoading(true);
            try {
                // If category is all, fetch all, otherwise pass category query
                const url = category === 'All' ? '/api/designs' : `/api/designs?category=${category}`;
                const { data } = await axios.get(url);
                setDesigns(data);
            } catch (error) {
                console.error("Error fetching designs:", error);
            }
            setLoading(false);
        };
        fetchDesigns();
    }, [category]);

    const filteredDesigns = designs.filter(design =>
        design.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        design.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="home-page">
            <div className="bg-decoration">
                {designs.slice(0, 5).map((d, i) => (
                    <img
                        key={i}
                        src={d.imageUrl}
                        alt=""
                        className={`bg-img bg-img-${i}`}
                    />
                ))}
            </div>
            <header className="hero" id="home">
                <div className="hero-overlay"></div>
                <div className="hero-content container animate-fade-in">
                    <span className="subtitle">Luxury Defined</span>
                    <h1>Premium PVC Interior &<br />Home Decoration Solutions</h1>
                    <p>Transform your space with our elegant, durable, and high-quality PVC panels and interior designs.</p>
                    <div className="hero-buttons">
                        <a href="#designs" className="btn btn-primary">View Designs</a>
                    </div>
                </div>
            </header>

            <section id="designs" className="section container">
                <div className="browse-header">
                    <h2>Explore Our Portfolio</h2>
                </div>

                <div className="filters-container">
                    <div className="search-bar">
                        <input
                            type="text"
                            placeholder="Search designs..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="form-control"
                        />
                    </div>
                    <div className="category-filters">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                className={`filter-btn ${category === cat ? 'active' : ''}`}
                                onClick={() => setCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {loading ? (
                    <div className="loading-spinner">Loading designs...</div>
                ) : (
                    <div className="design-grid">
                        {filteredDesigns.length === 0 ? (
                            <p>No designs found for this category or search term.</p>
                        ) : (
                            filteredDesigns.map(design => (
                                <Link to={`/design/${design._id}`} key={design._id} className="design-card">
                                    <div className="card-img-wrapper">
                                        <img src={design.imageUrl} alt={design.title} />
                                    </div>
                                    <div className="card-body">
                                        <span className="card-category">{design.category}</span>
                                        <h3>{design.title}</h3>
                                        <p className="description-truncate">{design.description}</p>
                                        <span className="card-price">{design.price}</span>
                                    </div>
                                </Link>
                            ))
                        )}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Home;

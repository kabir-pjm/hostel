import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <main class="container">
            <section class="hero">
                <h1>Hostel Inspection &<br /><span style={{ color: 'var(--primary-color)' }}>Issue Management</span></h1>
                <p>
                    A comprehensive solution for students, inspectors, and service providers to maintain our hostel
                    standards effortlessly.
                </p>
                <div class="hero-buttons">
                    <Link to="/login" class="btn btn-primary" style={{ marginRight: '16px' }}>Get Started</Link>
                    <a href="#features" class="btn btn-secondary">Learn More</a>
                </div>
            </section>

            <section id="features" style={{ padding: '50px 0' }}>
                <div class="dashboard-grid">
                    <div class="card stat-card">
                        <h3>For Students</h3>
                        <p>Report issues instantly and track their resolution status.</p>
                    </div>
                    <div class="card stat-card">
                        <h3>For Inspectors</h3>
                        <p>Conduct digital inspections with dynamic checklists for rooms, washrooms, and more.</p>
                    </div>
                    <div class="card stat-card">
                        <h3>For Service Providers</h3>
                        <p>Receive and resolve assigned issues efficiently with resolution tracking.</p>
                    </div>
                    <div class="card stat-card">
                        <h3>For Admins</h3>
                        <p>Analyze performance and issue trends with real-time dashboards.</p>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Home;

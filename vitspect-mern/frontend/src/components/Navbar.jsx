import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <header class="header">
            <div class="container header-content">
                <div class="logo">VITSPECT</div>
                <nav class="nav-links">
                    <Link to="/login" class="btn btn-secondary">Login</Link>
                    <Link to="/signup" class="btn btn-primary">Sign Up</Link>
                </nav>
            </div>
        </header>
    );
};

export default Navbar;

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Signup = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'student',
        hostelBlock: ''
    });

    const { name, email, password, role, hostelBlock } = formData;

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json'
                }
            };
            const body = JSON.stringify({ name, email, password, role, hostelBlock });

            await axios.post('http://localhost:5000/api/auth/register', body, config);

            alert('Registration Successful! Please login.');
            navigate('/login');

        } catch (err) {
            console.error(err.response.data);
            alert('Signup failed: ' + (err.response?.data?.msg || 'Error'));
        }
    };

    return (
        <div class="auth-container">
            <div class="card">
                <h2 class="auth-title">Create Account</h2>
                <form onSubmit={onSubmit}>
                    <div class="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="name"
                            value={name}
                            onChange={onChange}
                            required
                        />
                    </div>
                    <div class="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={email}
                            onChange={onChange}
                            required
                        />
                    </div>
                    <div class="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            value={password}
                            onChange={onChange}
                            required
                        />
                    </div>
                    <div class="form-group">
                        <label>Role</label>
                        <select name="role" value={role} onChange={onChange}>
                            <option value="student">Student</option>
                            <option value="admin">Admin</option>
                            <option value="inspector">Inspector</option>
                            <option value="service_provider">Service Provider</option>
                        </select>
                    </div>
                    {role === 'student' && (
                        <div class="form-group">
                            <label>Hostel Block</label>
                            <select name="hostelBlock" value={hostelBlock} onChange={onChange}>
                                <option value="">Select Block</option>
                                <option value="A">Block A</option>
                                <option value="B">Block B</option>
                                <option value="C">Block C</option>
                            </select>
                        </div>
                    )}
                    <button type="submit" class="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
                        Sign Up
                    </button>
                    <p style={{ textAlign: 'center', marginTop: '20px', color: 'var(--text-secondary)' }}>
                        Already have an account? <Link to="/login" style={{ color: 'var(--primary-color)', fontWeight: '600' }}>Login</Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Signup;

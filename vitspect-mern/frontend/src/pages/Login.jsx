import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const { email, password } = formData;

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json'
                }
            };
            const body = JSON.stringify({ email, password });

            
            const res = await axios.post('http://localhost:5000/api/auth/login', body, config);

            
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('userConfig', JSON.stringify(res.data.user)); 

            
            const role = res.data.user.role;
            if (role === 'student') navigate('/student');
            else if (role === 'admin') navigate('/admin');
            else if (role === 'inspector') navigate('/inspector');
            else alert('Unknown role');

        } catch (err) {
            console.error(err.response.data);
            alert('Login failed: ' + (err.response?.data?.msg || 'Error'));
        }
    };

    return (
        <div class="auth-container">
            <div class="card">
                <h2 class="auth-title">Welcome Back</h2>
                <form onSubmit={onSubmit}>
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
                    <button type="submit" class="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
                        Login
                    </button>
                    <p style={{ textAlign: 'center', marginTop: '20px', color: 'var(--text-secondary)' }}>
                        Don't have an account? <Link to="/signup" style={{ color: 'var(--primary-color)', fontWeight: '600' }}>Sign Up</Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Login;

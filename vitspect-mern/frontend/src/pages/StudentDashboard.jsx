import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const StudentDashboard = () => {
    const navigate = useNavigate();
    const [complaints, setComplaints] = useState([]);
    const [newComplaint, setNewComplaint] = useState({
        type: 'electric',
        description: '',
        isEmergency: false
    });

    useEffect(() => {
        const fetchComplaints = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                navigate('/login');
                return;
            }
            try {
                const config = { headers: { 'x-auth-token': token } };
                const res = await axios.get('http://localhost:5000/api/complaints', config);
                setComplaints(res.data);
            } catch (err) {
                console.error(err);
                if (err.response?.status === 401) navigate('/login');
            }
        };
        fetchComplaints();
    }, [navigate]);

    const onSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        try {
            const config = { headers: { 'x-auth-token': token, 'Content-Type': 'application/json' } };
            const res = await axios.post('http://localhost:5000/api/complaints', newComplaint, config);
            setComplaints([res.data, ...complaints]);
            setNewComplaint({ type: 'electric', description: '', isEmergency: false });
        } catch (err) {
            console.error(err);
            alert('Error submitting complaint');
        }
    };

    return (
        <div class="container" style={{ padding: '60px 0' }}>
            <h2>Student Dashboard</h2>

            <div class="dashboard-grid" style={{ marginTop: '30px' }}>
                {}
                <div class="card">
                    <h3>Report Issue</h3>
                    <form onSubmit={onSubmit} style={{ marginTop: '20px' }}>
                        <div class="form-group">
                            <label>Issue Type</label>
                            <select
                                value={newComplaint.type}
                                onChange={(e) => setNewComplaint({ ...newComplaint, type: e.target.value })}
                            >
                                <option value="electric">Electric</option>
                                <option value="furniture">Furniture</option>
                                <option value="cleaning">Cleaning</option>
                                <option value="water">Water</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Description</label>
                            <textarea
                                rows="3"
                                value={newComplaint.description}
                                onChange={(e) => setNewComplaint({ ...newComplaint, description: e.target.value })}
                                required
                            ></textarea>
                        </div>
                        <div class="form-group">
                            <label>
                                <input
                                    type="checkbox"
                                    checked={newComplaint.isEmergency}
                                    onChange={(e) => setNewComplaint({ ...newComplaint, isEmergency: e.target.checked })}
                                /> Emergency?
                            </label>
                        </div>
                        <button type="submit" class="btn btn-primary">Submit Report</button>
                    </form>
                </div>

                {}
                <div class="card" style={{ gridColumn: 'span 2' }}>
                    <h3>My Complaints</h3>
                    <div style={{ marginTop: '20px' }}>
                        {complaints.length === 0 ? <p>No complaints reported.</p> : (
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ textAlign: 'left', borderBottom: '1px solid #ddd' }}>
                                        <th style={{ padding: '10px' }}>Type</th>
                                        <th style={{ padding: '10px' }}>Date</th>
                                        <th style={{ padding: '10px' }}>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {complaints.map(c => (
                                        <tr key={c._id} style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '10px' }}>{c.type} {c.isEmergency && <span style={{ color: 'red' }}>(!)</span>}</td>
                                            <td style={{ padding: '10px' }}>{new Date(c.dateReported).toLocaleDateString()}</td>
                                            <td style={{ padding: '10px' }}>
                                                <span class={`status-badge status-${c.status}`}>
                                                    {c.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;

import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, PenTool, User, Compass, CheckCircle, Clock, Plus, MessageSquare } from 'lucide-react';

const Dashboard = () => {
    const { user } = useAuth();

    if (!user) {
        return <Navigate to="/login" />;
    }

    const renderAdminDashboard = () => (
        <div className="animate-fade-in">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <Shield size={32} color="var(--navy)" />
                <h2 className="heritage-font">Admin Management Console</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                <div className="glass" style={{ padding: '1.5rem', borderRadius: '15px', backgroundColor: 'white' }}>
                    <h4>Pending Content</h4>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>12</p>
                    <button className="btn btn-saffron" style={{ width: '100%', marginTop: '1rem' }}>Review All</button>
                </div>
                <div className="glass" style={{ padding: '1.5rem', borderRadius: '15px', backgroundColor: 'white' }}>
                    <h4>Active Users</h4>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>1,240</p>
                    <button className="btn btn-green" style={{ width: '100%', marginTop: '1rem' }}>Manage Users</button>
                </div>
            </div>
        </div>
    );

    const renderCreatorDashboard = () => (
        <div className="animate-fade-in">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <PenTool size={32} color="var(--navy)" />
                <h2 className="heritage-font">Content Creator Studio</h2>
            </div>
            <button className="btn btn-saffron" style={{ marginBottom: '2rem' }}><Plus size={20} /> Create New Heritage Article</button>
            <div className="glass" style={{ padding: '1.5rem', borderRadius: '15px', backgroundColor: 'white' }}>
                <h3>Your Submissions</h3>
                <table style={{ width: '100%', marginTop: '1rem', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid #eee', textAlign: 'left' }}>
                            <th style={{ padding: '0.5rem' }}>Title</th>
                            <th style={{ padding: '0.5rem' }}>Status</th>
                            <th style={{ padding: '0.5rem' }}>Views</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style={{ borderBottom: '1px solid #eee' }}>
                            <td style={{ padding: '0.5rem' }}>The History of Yoga</td>
                            <td style={{ padding: '0.5rem', color: 'var(--green)' }}>Published</td>
                            <td style={{ padding: '0.5rem' }}>450</td>
                        </tr>
                        <tr>
                            <td style={{ padding: '0.5rem' }}>Ancient Temples of Hampi</td>
                            <td style={{ padding: '0.5rem', color: 'var(--saffron)' }}>Pending Review</td>
                            <td style={{ padding: '0.5rem' }}>-</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );

    const renderGuideDashboard = () => (
        <div className="animate-fade-in">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <User size={32} color="var(--navy)" />
                <h2 className="heritage-font">Tour Guide Portal</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                <div className="glass" style={{ padding: '1.5rem', borderRadius: '15px', backgroundColor: 'white' }}>
                    <h4>Upcoming Virtual Tours</h4>
                    <div style={{ marginTop: '1rem' }}>
                        <div style={{ padding: '0.5rem', borderLeft: '3px solid var(--saffron)', marginBottom: '1rem' }}>
                            <p style={{ fontWeight: 'bold' }}>Taj Mahal Sunrise Tour</p>
                            <p style={{ fontSize: '0.8rem', color: '#666' }}>Tomorrow, 6:00 AM</p>
                        </div>
                    </div>
                </div>
                <div className="glass" style={{ padding: '1.5rem', borderRadius: '15px', backgroundColor: 'white' }}>
                    <h4>User Queries</h4>
                    <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem' }}>
                        <MessageSquare size={16} /> 5 New Messages
                    </p>
                    <button className="btn btn-navy" style={{ width: '100%', marginTop: '1rem', color: 'white', backgroundColor: 'var(--navy)' }}>Answer Questions</button>
                </div>
            </div>
        </div>
    );

    const renderEnthusiastDashboard = () => (
        <div className="animate-fade-in">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <Compass size={32} color="var(--navy)" />
                <h2 className="heritage-font">My Heritage Journey</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                <div className="glass" style={{ padding: '1.5rem', borderRadius: '15px', backgroundColor: 'white' }}>
                    <h3>Bookmarked Sites</h3>
                    <p style={{ color: '#666', marginTop: '1rem' }}>You haven't bookmarked any sites yet.</p>
                </div>
                <div className="glass" style={{ padding: '1.5rem', borderRadius: '15px', backgroundColor: 'white' }}>
                    <h3>Quiz Progress</h3>
                    <div style={{ marginTop: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span>Indian Festivals Quiz</span>
                            <span>80%</span>
                        </div>
                        <div style={{ height: '8px', backgroundColor: '#eee', borderRadius: '4px' }}>
                            <div style={{ width: '80%', height: '100%', backgroundColor: 'var(--green)', borderRadius: '4px' }}></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh', backgroundColor: '#f9f9f9' }}>
            <div className="container" style={{ padding: '2rem 0' }}>
                <div style={{
                    background: 'var(--navy)',
                    color: 'white',
                    padding: '2rem',
                    borderRadius: '20px',
                    marginBottom: '3rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <div>
                        <h1>Namaste, {user.username}!</h1>
                        <p style={{ opacity: 0.8 }}>Current Role: {user.role.toUpperCase()}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <p style={{ fontSize: '0.9rem' }}>{new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    </div>
                </div>

                {user.role === 'admin' && renderAdminDashboard()}
                {user.role === 'creator' && renderCreatorDashboard()}
                {user.role === 'guide' && renderGuideDashboard()}
                {user.role === 'enthusiast' && renderEnthusiastDashboard()}
            </div>
        </div>
    );
};

export default Dashboard;

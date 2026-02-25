import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LogIn, User, Shield, PenTool, Compass } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [selectedRole, setSelectedRole] = useState('enthusiast');

    const handleLogin = (e) => {
        e.preventDefault();
        login(selectedRole);
        navigate('/');
    };

    const roles = [
        { id: 'enthusiast', name: 'Cultural Enthusiast', icon: <Compass size={24} />, desc: 'Explore and learn' },
        { id: 'creator', name: 'Content Creator', icon: <PenTool size={24} />, desc: 'Share your knowledge' },
        { id: 'guide', name: 'Tour Guide', icon: <User size={24} />, desc: 'Lead immersive tours' },
        { id: 'admin', name: 'Administrator', icon: <Shield size={24} />, desc: 'Manage the platform' }
    ];

    return (
        <div style={{ paddingTop: '100px', minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass"
                style={{ padding: '3rem', borderRadius: '25px', maxWidth: '500px', width: '90%', backgroundColor: 'white' }}
            >
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <h2 className="heritage-font" style={{ fontSize: '2rem', color: 'var(--navy)' }}>Welcome Back</h2>
                    <p style={{ color: '#666' }}>Choose your role to continue your journey</p>
                </div>

                <form onSubmit={handleLogin}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                        {roles.map((role) => (
                            <div
                                key={role.id}
                                onClick={() => setSelectedRole(role.id)}
                                style={{
                                    padding: '1rem',
                                    borderRadius: '15px',
                                    border: `2px solid ${selectedRole === role.id ? 'var(--saffron)' : '#eee'}`,
                                    cursor: 'pointer',
                                    textAlign: 'center',
                                    transition: 'all 0.2s ease',
                                    backgroundColor: selectedRole === role.id ? 'rgba(255, 153, 51, 0.05)' : 'transparent'
                                }}
                            >
                                <div style={{ color: selectedRole === role.id ? 'var(--saffron)' : '#666', marginBottom: '0.5rem' }}>
                                    {role.icon}
                                </div>
                                <div style={{ fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '0.2rem' }}>{role.name}</div>
                                <div style={{ fontSize: '0.7rem', color: '#888' }}>{role.desc}</div>
                            </div>
                        ))}
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.9rem' }}>Username</label>
                        <input
                            type="text"
                            defaultValue="heritage_explorer"
                            style={{ width: '100%', padding: '0.8rem', borderRadius: '10px', border: '1px solid #ddd', outline: 'none' }}
                            required
                        />
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.9rem' }}>Password</label>
                        <input
                            type="password"
                            defaultValue="password123"
                            style={{ width: '100%', padding: '0.8rem', borderRadius: '10px', border: '1px solid #ddd', outline: 'none' }}
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-saffron" style={{ width: '100%', justifyContent: 'center', padding: '1rem' }}>
                        <LogIn size={20} /> Sign In
                    </button>
                </form>
            </motion.div>
        </div>
    );
};

export default Login;

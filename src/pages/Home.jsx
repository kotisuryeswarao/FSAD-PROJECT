import { motion } from 'framer-motion';
import { Search, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section style={{
                height: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("https://images.unsplash.com/photo-1548013146-72479768bbaa?auto=format&fit=crop&w=1920&q=80")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                color: 'white',
                textAlign: 'center'
            }}>
                <div className="container animate-fade-in">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        style={{ fontSize: '4rem', marginBottom: '1rem' }}
                    >
                        Discover India's <span style={{ color: 'var(--saffron)' }}>Legacy</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        style={{ fontSize: '1.5rem', maxWidth: '800px', margin: '0 auto 2rem' }}
                    >
                        Explore the rich culture, magnificent monuments, and vibrant heritage of Incredible India through immersive virtual tours and detailed historical insights.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="glass"
                        style={{
                            display: 'flex',
                            padding: '0.5rem',
                            borderRadius: '50px',
                            maxWidth: '600px',
                            margin: '0 auto',
                            alignItems: 'center'
                        }}
                    >
                        <Search style={{ margin: '0 1rem', color: '#ccc' }} />
                        <input
                            type="text"
                            placeholder="Search monuments, festivals, or cities..."
                            style={{
                                background: 'transparent',
                                border: 'none',
                                color: 'white',
                                width: '100%',
                                padding: '0.8rem 0',
                                outline: 'none',
                                fontSize: '1.1rem'
                            }}
                        />
                        <button className="btn btn-saffron">Explore</button>
                    </motion.div>
                </div>
            </section>

            {/* Highlights Section */}
            <section className="container" style={{ padding: '5rem 0' }}>
                <div className="section-title">
                    <h2>Timeless Wonders</h2>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {[
                        { name: "Taj Mahal", location: "Agra, Uttar Pradesh", img: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80" },
                        { name: "Hawa Mahal", location: "Jaipur, Rajasthan", img: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=600&q=80" },
                        { name: "Meenakshi Temple", location: "Madurai, Tamil Nadu", img: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80" }
                    ].map((item, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -10 }}
                            style={{ borderRadius: '15px', overflow: 'hidden', backgroundColor: 'white', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                        >
                            <img src={item.img} alt={item.name} style={{ width: '100%', height: '250px', objectFit: 'cover' }} />
                            <div style={{ padding: '1.5rem' }}>
                                <h3 style={{ color: 'var(--navy)', marginBottom: '0.5rem' }}>{item.name}</h3>
                                <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#666', fontSize: '0.9rem' }}>
                                    <MapPin size={16} color="var(--green)" /> {item.location}
                                </p>
                                <Link to="/monuments" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem', color: 'var(--saffron)', fontWeight: 'bold', textDecoration: 'none' }}>
                                    Learn More <ArrowRight size={16} />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;

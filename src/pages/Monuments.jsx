import { useState } from 'react';
import { Search, Filter, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import tajMahalImg from '../assets/taj_mahal_mausoleum.png';

const monumentsData = [
    { id: 1, name: "Taj Mahal", location: "Agra, Uttar Pradesh", type: "Mausoleum", year: "1632", img: tajMahalImg },
    { id: 2, name: "Qutub Minar", location: "Delhi", type: "Minaret", year: "1192", img: "https://images.unsplash.com/photo-1598333104640-5e3692ee1461?auto=format&fit=crop&w=1200&q=80" },
    { id: 3, name: "Gateway of India", location: "Mumbai, Maharashtra", type: "Arch", year: "1924", img: "https://images.unsplash.com/photo-1566552881560-0be862a7c445?auto=format&fit=crop&w=1200&q=80" },
    { id: 4, name: "Hawa Mahal", location: "Jaipur, Rajasthan", type: "Palace", year: "1799", img: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80" },
    { id: 5, name: "Golden Temple", location: "Amritsar, Punjab", type: "Gurdwara", year: "1577", img: "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=1200&q=80" },
    { id: 6, name: "Amer Fort", location: "Jaipur, Rajasthan", type: "Fort", year: "1592", img: "https://images.unsplash.com/photo-1590050752117-23447938361b?auto=format&fit=crop&w=1200&q=80" },
    { id: 7, name: "Red Fort", location: "Delhi", type: "Fort", year: "1639", img: "https://images.unsplash.com/photo-1588533588400-9e6b9daadecf?auto=format&fit=crop&w=1200&q=80" },
    { id: 8, name: "Konark Sun Temple", location: "Konark, Odisha", type: "Temple", year: "1250", img: "https://images.unsplash.com/photo-1610464242612-4fb325049383?auto=format&fit=crop&w=1200&q=80" }
];

const Monuments = () => {
    const [searchTerm, setSearchTerm] = useState("");

    const filtered = monumentsData.filter(m =>
        m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.location.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div style={{ paddingTop: '80px', minHeight: '100vh', backgroundColor: '#fcfcfc' }}>
            <section className="container" style={{ padding: '3rem 0' }}>
                <div className="section-title">
                    <h2>Heritage Monuments</h2>
                    <p>Explore the architectural brilliance of ancient India</p>
                </div>

                {/* Search and Filters */}
                <div className="glass" style={{
                    padding: '1.5rem',
                    borderRadius: '15px',
                    marginBottom: '3rem',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '1rem',
                    alignItems: 'center',
                    backgroundColor: 'white'
                }}>
                    <div style={{ flex: 1, minWidth: '250px', display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: '8px', padding: '0 1rem' }}>
                        <Search size={20} color="#666" />
                        <input
                            type="text"
                            placeholder="Search by name or city..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ border: 'none', padding: '0.8rem', width: '100%', outline: 'none' }}
                        />
                    </div>
                    <button className="btn" style={{ border: '1px solid #ddd', padding: '0.8rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Filter size={18} /> Filters
                    </button>
                </div>

                {/* Monuments Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
                    {filtered.map((m) => (
                        <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            key={m.id}
                            style={{
                                backgroundColor: 'white',
                                borderRadius: '20px',
                                overflow: 'hidden',
                                boxShadow: '0 15px 35px rgba(0,0,0,0.05)',
                                border: '1px solid #f0f0f0'
                            }}
                        >
                            <div style={{ position: 'relative' }}>
                                <img src={m.img} alt={m.name} style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
                                <div style={{
                                    position: 'absolute',
                                    top: '1rem',
                                    right: '1rem',
                                    backgroundColor: 'var(--saffron)',
                                    color: 'white',
                                    padding: '0.3rem 0.8rem',
                                    borderRadius: '20px',
                                    fontSize: '0.8rem',
                                    fontWeight: 'bold'
                                }}>
                                    {m.type}
                                </div>
                            </div>
                            <div style={{ padding: '1.5rem' }}>
                                <h3 style={{ color: 'var(--navy)', marginBottom: '0.5rem', fontSize: '1.4rem' }}>{m.name}</h3>
                                <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#666', marginBottom: '1rem' }}>
                                    <MapPin size={16} color="var(--green)" /> {m.location}
                                </p>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #eee', paddingTop: '1rem' }}>
                                    <span style={{ fontSize: '0.85rem', color: '#999' }}>Built: {m.year}</span>
                                    <button className="btn btn-saffron" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Details</button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Monuments;

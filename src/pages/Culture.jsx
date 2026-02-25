import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import cultureImg from '../assets/indian_culture.png';
import { Music, Palette, Utensils, Zap } from 'lucide-react';

const regionData = {
    north: {
        title: "North India",
        desc: "The crown of India, characterized by the majestic Himalayas, the fertile plains of Punjab, and the historical grandeur of Delhi and Rajasthan.",
        festivals: "Holi, Diwali, Lohri, Basant Panchami",
        arts: "Kathak Dance, Phulkari Embroidery, Miniature Painting",
        img: "https://images.unsplash.com/photo-1548013146-72479768bbaa?auto=format&fit=crop&w=800&q=80"
    },
    south: {
        title: "South India",
        desc: "A land of ancient Dravidian temples, serene backwaters, and a rich tradition of classical music and dance that has remained vibrant for millennia.",
        festivals: "Pongal, Onam, Ugadi, Mysore Dasara",
        arts: "Bharatanatyam, Kathakali, Tanjore Painting",
        img: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80"
    },
    east: {
        title: "East India",
        desc: "Known for its spiritual depth, colonial architecture, tea gardens, and the vibrant celebration of Durga Puja, the soul of Bengal.",
        festivals: "Durga Puja, Bihu, Chhath Puja, Rath Yatra",
        arts: "Odissi Dance, Madhubani Art, Pattachitra",
        img: "https://images.unsplash.com/photo-1558431382-27e39cbef4bc?auto=format&fit=crop&w=800&q=80"
    },
    west: {
        title: "West India",
        desc: "From the bustling financial hub of Mumbai to the golden beaches of Goa and the colorful desert traditions of Gujarat.",
        festivals: "Ganesh Chaturthi, Navratri, Carnival",
        arts: "Warli Painting, Garba Dance, Bandhani",
        img: "https://images.unsplash.com/photo-1566552881560-0be862a7c445?auto=format&fit=crop&w=800&q=80"
    },
    central: {
        title: "Central India",
        desc: "The heart of India, home to dense tiger reserves, the intricate carvings of Khajuraho, and the Buddhist peace of Sanchi.",
        festivals: "Kumbh Mela (Ujjain), Lokrang Festival",
        arts: "Gond Art, Chanderi Weaving, Dhokra Craft",
        img: "https://images.unsplash.com/photo-1590050752117-23447938361b?auto=format&fit=crop&w=800&q=80"
    }
};

const Culture = () => {
    const [selectedRegion, setSelectedRegion] = useState('north');
    return (
        <div style={{ paddingTop: '80px', minHeight: '100vh', backgroundColor: '#fff' }}>
            {/* Hero Header */}
            <section style={{
                height: '400px',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                textAlign: 'center'
            }}>
                <img
                    src={cultureImg}
                    alt="Indian Culture Collage"
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: 'brightness(0.6)'
                    }}
                />
                <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="heritage-font"
                        style={{ fontSize: '3.5rem', marginBottom: '1rem' }}
                    >
                        Indian <span style={{ color: 'var(--saffron)' }}>Culture</span> & Heritage
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        style={{ fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto' }}
                    >
                        A vibrant tapestry of traditions, arts, and festivals that have shaped the soul of a nation.
                    </motion.p>
                </div>
            </section>

            {/* Cultural Pillars */}
            <section className="container" style={{ padding: '5rem 0' }}>
                <div className="section-title">
                    <h2>The Soul of India</h2>
                    <p>Explore the diverse facets of Indian heritage</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem' }}>
                    {[
                        { icon: <Music size={40} />, title: "Performing Arts", desc: "From the rhythmic complexity of Classical Dance to the soulful melodies of Sitar and Tabla." },
                        { icon: <Palette size={40} />, title: "Visual Arts", desc: "Ancient frescoes, intricate Madhubani paintings, and the architectural brilliance of centuries-old temples." },
                        { icon: <Utensils size={40} />, title: "Culinary Heritage", desc: "A world of spices and flavors where every region tells a unique story through its traditional recipes." },
                        { icon: <Zap size={40} />, title: "Festivals", desc: "The kaleidoscope of colors in Holi, the spiritual light of Diwali, and the vibrant celebrations of regional harvests." }
                    ].map((item, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ scale: 1.05 }}
                            style={{ padding: '2rem', textAlign: 'center', backgroundColor: '#fcfcfc', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}
                        >
                            <div style={{ color: 'var(--saffron)', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                                {item.icon}
                            </div>
                            <h3 style={{ marginBottom: '1rem', color: 'var(--navy)' }}>{item.title}</h3>
                            <p style={{ color: '#666', fontSize: '0.95rem' }}>{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Traditional Art Gallery */}
            <section className="container" style={{ padding: '5rem 0' }}>
                <div className="section-title">
                    <h2>Traditional Arts Gallery</h2>
                    <p>The intricate beauty of India's folk and tribal art forms</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '3rem', alignItems: 'center' }}>
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        style={{ borderRadius: '25px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                    >
                        <img
                            src="https://images.unsplash.com/photo-1561214166-cd7c95619b2c?auto=format&fit=crop&w=800&q=80"
                            alt="Traditional Indian Art"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="heritage-font" style={{ fontSize: '2rem', color: 'var(--navy)', marginBottom: '1.5rem' }}>Madhubani Painting</h3>
                        <p style={{ color: '#666', marginBottom: '1.5rem', lineHeight: '1.8' }}>
                            Originating from the Mithila region of Bihar and Nepal, Madhubani art (or Mithila painting) is one of the most famous folk art forms in India. Traditionally done by women on freshly plastered mud walls and floors of huts, it's now world-renowned for its eye-catching geometrical patterns.
                        </p>
                        <p style={{ color: '#666', marginBottom: '2rem', lineHeight: '1.8' }}>
                            These paintings are created using fingers, twigs, brushes, nib-pens, and matchsticks and using natural dyes and pigments. It is characterized by its use of vibrant colors and bold, double-lined outlines.
                        </p>
                        <button className="btn btn-navy" style={{ backgroundColor: 'var(--navy)', color: 'white' }}>Learn More About Folk Arts</button>
                    </motion.div>
                </div>
            </section>

            {/* Interactive Cultural Map */}
            <section style={{ backgroundColor: '#f9f9f9', padding: '5rem 0' }} id="cultural-map">
                <div className="container">
                    <div className="section-title">
                        <h2>Interactive Cultural Map</h2>
                        <p>Select a region to explore its unique heritage</p>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '2rem',
                        backgroundColor: 'white',
                        borderRadius: '30px',
                        overflow: 'hidden',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
                        border: '1px solid #f0f0f0'
                    }}>
                        {/* Region Selector */}
                        <div style={{ padding: '3rem', backgroundColor: 'var(--navy)', color: 'white' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {[
                                    { id: 'north', name: 'North India', icon: '🏔️' },
                                    { id: 'south', name: 'South India', icon: '🌴' },
                                    { id: 'east', name: 'East India', icon: '🍵' },
                                    { id: 'west', name: 'West India', icon: '🏖️' },
                                    { id: 'central', name: 'Central India', icon: '🐅' }
                                ].map((region) => (
                                    <button
                                        key={region.id}
                                        onClick={() => setSelectedRegion(region.id)}
                                        style={{
                                            padding: '1.2rem',
                                            borderRadius: '15px',
                                            border: 'none',
                                            backgroundColor: selectedRegion === region.id ? 'var(--saffron)' : 'rgba(255,255,255,0.1)',
                                            color: 'white',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '1rem',
                                            fontSize: '1.1rem',
                                            fontWeight: '600',
                                            transition: 'all 0.3s ease',
                                            textAlign: 'left'
                                        }}
                                    >
                                        <span style={{ fontSize: '1.5rem' }}>{region.icon}</span>
                                        {region.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Region Content */}
                        <div style={{ padding: '3rem', position: 'relative' }}>
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={selectedRegion}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.4 }}
                                >
                                    <h3 className="heritage-font" style={{ fontSize: '2.5rem', color: 'var(--navy)', marginBottom: '1.5rem' }}>
                                        {regionData[selectedRegion].title}
                                    </h3>
                                    <p style={{ color: '#666', marginBottom: '2rem', lineHeight: '1.8', fontSize: '1.1rem' }}>
                                        {regionData[selectedRegion].desc}
                                    </p>

                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                                        <div>
                                            <h4 style={{ color: 'var(--saffron)', marginBottom: '0.5rem' }}>Festivals</h4>
                                            <p style={{ fontSize: '0.95rem' }}>{regionData[selectedRegion].festivals}</p>
                                        </div>
                                        <div>
                                            <h4 style={{ color: 'var(--saffron)', marginBottom: '0.5rem' }}>Arts</h4>
                                            <p style={{ fontSize: '0.95rem' }}>{regionData[selectedRegion].arts}</p>
                                        </div>
                                    </div>

                                    <div style={{ borderRadius: '20px', overflow: 'hidden', height: '250px' }}>
                                        <img
                                            src={regionData[selectedRegion].img}
                                            alt={selectedRegion}
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Culture;

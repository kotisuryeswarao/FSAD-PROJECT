import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Info, MessageCircle, X } from 'lucide-react';

// Import local high-quality images
import mainGateImg from '../assets/taj_mahal_main_gate.png';
import gardenImg from '../assets/taj_mahal_garden.png';
import mausoleumImg from '../assets/taj_mahal_mausoleum.png';

const tourScenes = [
    {
        id: 1,
        title: "The Main Gate (Darwaza-i rauza)",
        img: mainGateImg,
        desc: "The main gateway of the Taj Mahal is an architectural marvel on its own, made of red sandstone and inscribed with verses from the Quran.",
        fact: "The gate symbolizes the transition from the worldly market to the spiritual paradise."
    },
    {
        id: 2,
        title: " The Garden (Charbagh)",
        img: gardenImg,
        desc: "The Charbagh is a Persian-style garden divided into four quadrants. It represents the four rivers of paradise mentioned in Islamic texts.",
        fact: "The Taj Mahal's design is unique because the monument is placed at the end of the garden rather than the center."
    },
    {
        id: 3,
        title: "The Main Mausoleum",
        img: mausoleumImg,
        desc: "The white marble structure is the focal point of the entire complex. It houses the cenotaphs of Mumtaz Mahal and Shah Jahan.",
        fact: "The walls are decorated with 'Pietra Dura' - inlay work of semi-precious stones."
    }
];

const Tours = () => {
    const [currentScene, setCurrentScene] = useState(0);
    const [showInfo, setShowInfo] = useState(false);
    const [showChat, setShowChat] = useState(false);
    const [messages, setMessages] = useState([
        { text: "Namaste! I am your guide for today. Any questions about the Taj Mahal?", b: true }
    ]);

    const nextScene = () => setCurrentScene((prev) => (prev + 1) % tourScenes.length);
    const prevScene = () => setCurrentScene((prev) => (prev - 1 + tourScenes.length) % tourScenes.length);

    const sendMessage = (e) => {
        e.preventDefault();
        const input = e.target.msg.value;
        if (!input) return;
        setMessages([...messages, { text: input, b: false }]);
        e.target.reset();
        setTimeout(() => {
            setMessages(prev => [...prev, { text: "That's a great question! This monument was completed in 1653 by over 20,000 artisans.", b: true }]);
        }, 1000);
    };

    return (
        <div style={{ paddingTop: '80px', minHeight: '100vh', backgroundColor: '#111', color: 'white' }}>
            <div className="container" style={{ padding: '2rem 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h2 className="heritage-font">Virtual Tour: Taj Mahal Complex</h2>
                    <span style={{ fontSize: '0.9rem', opacity: 0.7 }}>Scene {currentScene + 1} of {tourScenes.length}</span>
                </div>

                {/* Tour Viewer */}
                <div style={{ position: 'relative', height: '600px', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}>
                    <AnimatePresence mode="wait">
                        <motion.img
                            key={currentScene}
                            src={tourScenes[currentScene].img}
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1 }}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </AnimatePresence>

                    {/* Overlay Controls */}
                    <div style={{ position: 'absolute', top: '50%', width: '100%', transform: 'translateY(-50%)', display: 'flex', justifyContent: 'space-between', padding: '0 1.5rem', pointerEvents: 'none' }}>
                        <button onClick={prevScene} style={{ pointerEvents: 'auto', background: 'rgba(0,0,0,0.5)', border: 'none', color: 'white', padding: '1rem', borderRadius: '50%', cursor: 'pointer' }}>
                            <ChevronLeft size={32} />
                        </button>
                        <button onClick={nextScene} style={{ pointerEvents: 'auto', background: 'rgba(0,0,0,0.5)', border: 'none', color: 'white', padding: '1rem', borderRadius: '50%', cursor: 'pointer' }}>
                            <ChevronRight size={32} />
                        </button>
                    </div>

                    <div style={{ position: 'absolute', bottom: '2rem', left: '2rem', maxWidth: '400px', pointerEvents: 'none' }}>
                        <motion.div
                            initial={{ x: -50, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            key={currentScene + "desc"}
                            className="glass"
                            style={{ padding: '1.5rem', borderRadius: '15px', color: 'white', pointerEvents: 'auto' }}
                        >
                            <h3 style={{ marginBottom: '0.5rem' }}>{tourScenes[currentScene].title}</h3>
                            <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>{tourScenes[currentScene].desc}</p>
                        </motion.div>
                    </div>

                    <div style={{ position: 'absolute', top: '2rem', right: '2rem', display: 'flex', gap: '1rem' }}>
                        <button
                            onClick={() => setShowInfo(!showInfo)}
                            style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', padding: '0.8rem', borderRadius: '15px', backdropFilter: 'blur(10px)', cursor: 'pointer' }}
                        >
                            <Info size={24} />
                        </button>
                        <button
                            onClick={() => setShowChat(!showChat)}
                            style={{ background: 'var(--saffron)', border: 'none', color: 'white', padding: '0.8rem 1.5rem', borderRadius: '15px', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontWeight: 'bold' }}
                        >
                            <MessageCircle size={20} /> Ask a Guide
                        </button>
                    </div>

                    {/* Fact Overlay */}
                    <AnimatePresence>
                        {showInfo && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                style={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '50%',
                                    transform: 'translate(-50%, -50%)',
                                    backgroundColor: 'white',
                                    color: 'black',
                                    padding: '2rem',
                                    borderRadius: '20px',
                                    maxWidth: '350px',
                                    textAlign: 'center'
                                }}
                            >
                                <div style={{ color: 'var(--saffron)', marginBottom: '1rem' }}><Info size={40} /></div>
                                <h4 style={{ marginBottom: '0.5rem' }}>Did You Know?</h4>
                                <p>{tourScenes[currentScene].fact}</p>
                                <button onClick={() => setShowInfo(false)} className="btn btn-saffron" style={{ marginTop: '1.5rem', width: '100%', justifyContent: 'center' }}>Close</button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Chat Sidebar/Overlay */}
                <AnimatePresence>
                    {showChat && (
                        <motion.div
                            initial={{ x: 300, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: 300, opacity: 0 }}
                            style={{
                                position: 'fixed',
                                top: '0',
                                right: '0',
                                width: '350px',
                                height: '100vh',
                                backgroundColor: 'white',
                                zIndex: 2000,
                                color: 'black',
                                boxShadow: '-10px 0 30px rgba(0,0,0,0.2)'
                            }}
                        >
                            <div style={{ padding: '1.5rem', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--navy)', color: 'white' }}>
                                <h3 className="heritage-font">Tour Guide</h3>
                                <X style={{ cursor: 'pointer' }} onClick={() => setShowChat(false)} />
                            </div>
                            <div style={{ padding: '1rem', height: 'calc(100vh - 150px)', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {messages.map((m, i) => (
                                    <div key={i} style={{
                                        alignSelf: m.b ? 'flex-start' : 'flex-end',
                                        backgroundColor: m.b ? '#f0f0f0' : 'var(--saffron)',
                                        color: m.b ? 'black' : 'white',
                                        padding: '0.8rem',
                                        borderRadius: '15px',
                                        maxWidth: '80%',
                                        fontSize: '0.9rem'
                                    }}>
                                        {m.text}
                                    </div>
                                ))}
                            </div>
                            <form onSubmit={sendMessage} style={{ position: 'absolute', bottom: 0, width: '100%', padding: '1rem', borderTop: '1px solid #eee' }}>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <input name="msg" type="text" placeholder="Type your question..." style={{ flex: 1, padding: '0.8rem', borderRadius: '10px', border: '1px solid #ddd', outline: 'none' }} />
                                    <button type="submit" className="btn btn-navy" style={{ padding: '0.8rem', backgroundColor: 'var(--navy)', color: 'white' }}>Send</button>
                                </div>
                            </form>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div style={{ marginTop: '3rem', textAlign: 'center' }}>
                    <h3 className="heritage-font" style={{ marginBottom: '1rem' }}>More Tours</h3>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem' }}>
                        <div style={{ opacity: 0.5 }}>
                            <div style={{ width: '150px', height: '100px', borderRadius: '10px', backgroundColor: '#333', marginBottom: '0.5rem' }}></div>
                            <p style={{ fontSize: '0.8rem' }}>Hawa Mahal (Locked)</p>
                        </div>
                        <div style={{ opacity: 0.5 }}>
                            <div style={{ width: '150px', height: '100px', borderRadius: '10px', backgroundColor: '#333', marginBottom: '0.5rem' }}></div>
                            <p style={{ fontSize: '0.8rem' }}>Ajanta Caves (Locked)</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Tours;

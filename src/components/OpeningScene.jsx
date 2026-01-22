import { motion } from 'framer-motion';
import { useSound } from '../context/SoundContext';
import { useState } from 'react';

const OpeningScene = ({ onNext }) => {
    const { playAudio } = useSound();

    // Internal state mainly for button interaction feedback before switching
    const handleBegin = () => {
        // FIRST LINE: Start audio ONLY on user click (mobile autoplay policy)
        playAudio('main');
        onNext();
    };

    return (
        <div
            className="opening-scene"
            style={{
                width: '100vw',
                height: '100vh',
                maxWidth: '100vw',
                maxHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                padding: 'clamp(24px, 6vh, 40px) clamp(20px, 5vw, 32px)',
                boxSizing: 'border-box',
                overflow: 'hidden',
                overflowX: 'hidden',
                overflowY: 'hidden'
            }}
        >
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 1 }}
            >
                <h1 style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'clamp(2rem, 8vw, 3.1rem)',
                    letterSpacing: '1.5px',
                    marginBottom: 'clamp(12px, 2vh, 18px)',
                    color: 'var(--text-primary)',
                    textShadow: '0 0 40px rgba(255, 236, 179, 0.25)',
                    lineHeight: '1.2',
                    paddingInline: 'clamp(12px, 3vw, 20px)',
                    wordWrap: 'break-word',
                    overflowWrap: 'break-word'
                }}>
                    Happy Birthday, Beautiful
                </h1>
                <p style={{
                    fontFamily: 'var(--font-handwriting)',
                    fontSize: 'clamp(1.1rem, 4vw, 1.5rem)',
                    color: 'var(--accent-warm)',
                    fontStyle: 'normal',
                    marginTop: '0',
                    marginBottom: 'clamp(32px, 5vh, 46px)',
                    letterSpacing: '0.5px',
                    textShadow: '0 0 18px rgba(0,0,0,0.6)',
                    paddingInline: 'clamp(12px, 3vw, 20px)',
                    wordWrap: 'break-word',
                    overflowWrap: 'break-word'
                }}>
                    The one and only, my Kirti Jii
                </p>

                {/* RAW AUDIO TEST - Remove after testing */}
                <button
                    onClick={() => {
                        const audio = new Audio('/audio/main.mp3');
                        audio.volume = 0.5;
                        audio.play()
                            .then(() => console.log('✅ RAW AUDIO PLAYED'))
                            .catch(err => console.error('❌ RAW AUDIO FAILED', err));
                    }}
                    style={{
                        background: '#ff0000',
                        color: '#fff',
                        padding: '10px 20px',
                        marginBottom: '20px',
                        borderRadius: '8px',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontWeight: 'bold'
                    }}
                >
                    RAW AUDIO TEST
                </button>

                <motion.button
                    onClick={handleBegin}
                    whileHover={{ 
                        scale: 1.04,
                        boxShadow: '0 0 32px rgba(232,196,107,0.4), 0 8px 24px rgba(0,0,0,0.6)'
                    }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    style={{
                        background: 'linear-gradient(135deg, rgba(232,196,107,0.12) 0%, rgba(255,179,198,0.08) 100%)',
                        border: '1px solid rgba(232,196,107,0.5)',
                        color: 'rgba(248,243,245,0.95)',
                        padding: '14px 32px',
                        fontFamily: 'var(--font-body)',
                        cursor: 'pointer',
                        borderRadius: '999px',
                        transition: 'all 0.4s cubic-bezier(0.22, 0.61, 0.36, 1)',
                        letterSpacing: '1.2px',
                        textTransform: 'uppercase',
                        fontSize: 'clamp(0.85rem, 2.8vw, 0.95rem)',
                        fontWeight: '400',
                        boxShadow: '0 0 24px rgba(232,196,107,0.25), 0 4px 16px rgba(0,0,0,0.5)',
                        backdropFilter: 'blur(12px)',
                        WebkitBackdropFilter: 'blur(12px)',
                        minHeight: '52px',
                        minWidth: 'clamp(200px, 75vw, 240px)',
                        maxWidth: '85vw',
                        whiteSpace: 'normal',
                        wordWrap: 'break-word',
                        paddingInline: 'clamp(16px, 4vw, 24px)'
                    }}
                >
                    Are you ready for your surprise?
                </motion.button>
            </motion.div>
        </div>
    );
};

export default OpeningScene;

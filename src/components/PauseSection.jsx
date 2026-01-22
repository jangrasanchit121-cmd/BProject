import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useSound } from '../context/SoundContext';

const PauseSection = ({ onNext }) => {
    const [showText, setShowText] = useState(false);
    const [showButton, setShowButton] = useState(false);

    useEffect(() => {
        // Start timers
        const timer1 = setTimeout(() => setShowText(true), 2000); // 2s silence
        const timer2 = setTimeout(() => setShowButton(true), 4500); // 2.5s reading time

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
        };
    }, []);

    return (
        <section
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
                position: 'relative',
                paddingInline: 'clamp(20px, 5vw, 32px)',
                paddingTop: 'clamp(32px, 5vh, 48px)',
                paddingBottom: 'clamp(32px, 5vh, 48px)',
                boxSizing: 'border-box',
                overflow: 'hidden',
                overflowX: 'hidden',
                overflowY: 'hidden'
            }}
        >
            <AnimatePresence>
                {showText && (
                    <motion.p
                        initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        transition={{ duration: 1.6, ease: [0.22, 0.61, 0.36, 1] }}
                        style={{
                            fontFamily: 'var(--font-handwriting)',
                            fontSize: 'clamp(1.3rem, 5vw, 1.8rem)',
                            color: 'var(--accent-warm)',
                            fontWeight: '400',
                            letterSpacing: '1px',
                            marginBottom: 'clamp(40px, 6vh, 60px)',
                            paddingInline: 'clamp(12px, 3vw, 20px)',
                            textShadow: '0 0 20px rgba(0,0,0,0.9)',
                            lineHeight: '1.4',
                            wordWrap: 'break-word',
                            overflowWrap: 'break-word',
                            maxWidth: 'min(85vw, 90%)'
                        }}
                    >
                        Stay with me for a moment.
                    </motion.p>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {showButton && (
                    <motion.button
                        onClick={onNext}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={{ 
                            scale: 1.04,
                            boxShadow: '0 0 32px rgba(232,196,107,0.4), 0 8px 24px rgba(0,0,0,0.6)'
                        }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 1.1, ease: [0.22, 0.61, 0.36, 1] }}
                        style={{
                            background: 'linear-gradient(135deg, rgba(232,196,107,0.12) 0%, rgba(255,179,198,0.08) 100%)',
                            border: '1px solid rgba(232,196,107,0.5)',
                            color: 'rgba(248,243,245,0.95)',
                            padding: 'clamp(12px, 2vh, 14px) clamp(28px, 8vw, 36px)',
                            fontSize: 'clamp(0.85rem, 2.8vw, 0.95rem)',
                            fontFamily: 'var(--font-body)',
                            fontWeight: '400',
                            cursor: 'pointer',
                            borderRadius: '999px',
                            letterSpacing: '1.4px',
                            textTransform: 'uppercase',
                            boxShadow: '0 0 24px rgba(232,196,107,0.25), 0 4px 16px rgba(0,0,0,0.5)',
                            backdropFilter: 'blur(12px)',
                            WebkitBackdropFilter: 'blur(12px)',
                            minHeight: '52px',
                            minWidth: 'clamp(180px, 50vw, 220px)',
                            maxWidth: '85vw',
                            whiteSpace: 'nowrap'
                        }}
                    >
                        Your surprise
                    </motion.button>
                )}
            </AnimatePresence>
        </section>
    );
};

export default PauseSection;

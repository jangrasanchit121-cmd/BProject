import { motion, AnimatePresence } from 'framer-motion';
import { useSound } from '../context/SoundContext';
import { useEffect, useState } from 'react';

const EyesSection = ({ imageSrc, text, onNext }) => {
    const { playAudio, stopAudio } = useSound();
    const [showButton, setShowButton] = useState(false);

    useEffect(() => {
        // Show button after reading time (5s)
        const timer = setTimeout(() => {
            setShowButton(true);
        }, 5000);

        return () => {
            clearTimeout(timer);
        };
    }, []);

    const handleContinue = () => {
        // Stop eyes audio on button click (user gesture)
        stopAudio();
        onNext();
    };

    return (
        <section
            style={{
                width: '100vw',
                minHeight: '100vh', // 🔑 FIXED: Allows growth
                height: 'auto',     // 🔑 FIXED: Content drives height
                maxWidth: '100vw',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-start',
                alignItems: 'center',
                position: 'relative',
                overflow: 'visible', // 🔑 FIXED: No internal clipping
                paddingInline: '0',
                paddingTop: 'clamp(16px, 2vh, 24px)',
                paddingBottom: 'clamp(100px, 15vh, 140px)',
                boxSizing: 'border-box'
            }}
        >
            {/* Image Container - Framed & Anchored */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1.6, ease: [0.22, 0.61, 0.36, 1] }}
                style={{
                    position: 'relative',
                    width: 'min(92vw, 1250px)', // Target ~90% width for confident weight
                    aspectRatio: '16 / 9',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 2,
                    borderRadius: '24px', // Smooth rounded corners
                    overflow: 'hidden',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.1)', // Lift & Framed
                    flexShrink: 0
                }}
            >
                <img
                    src={imageSrc}
                    alt="Her Eyes"
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain', // 🔑 CRITICAL: Show full image, no cropping
                        objectPosition: 'center',
                        transform: 'rotate(-90deg)', // Keep rotation, but remove scale to avoid clipping
                        filter: 'contrast(1.15) brightness(1.1) saturate(1.05)',
                        transition: 'filter 0.3s ease'
                    }}
                    loading="eager"
                />

                {/* Cinematic Vignette - Edge Fade */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.2) 60%, rgba(0,0,0,0.6) 100%)', // Subtle edge fade
                    pointerEvents: 'none'
                }} />
            </motion.div>

            {/* Text Message Box - Glassmorphism */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.6, delay: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
                style={{
                    marginTop: 'clamp(32px, 4vh, 48px)', // Spacing from image
                    marginBottom: 'clamp(24px, 3vh, 32px)',
                    width: 'min(88vw, 600px)',
                    background: 'linear-gradient(180deg, rgba(255, 236, 230, 0.12), rgba(255, 255, 255, 0.04))', // Warm semi-transparent
                    backdropFilter: 'blur(16px) saturate(120%)',
                    WebkitBackdropFilter: 'blur(16px) saturate(120%)',
                    borderRadius: '24px',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
                    padding: 'clamp(24px, 4vh, 32px)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 2
                }}
            >
                <p style={{
                    fontFamily: 'var(--font-handwriting)',
                    fontSize: 'clamp(1.3rem, 5vw, 1.8rem)',
                    color: '#fffafa',
                    textAlign: 'center',
                    margin: 0,
                    lineHeight: '1.6', // Increased slightly for readability
                    textShadow: '0 2px 4px rgba(0,0,0,0.3)',
                    wordWrap: 'break-word',
                    whiteSpace: 'pre-line' // 🔑 CRITICAL: Respects newlines from the prop
                }}>
                    {text}
                </p>
            </motion.div>

            <AnimatePresence>
                {showButton && (
                    <motion.button
                        onClick={handleContinue}
                        whileHover={{
                            scale: 1.04,
                            boxShadow: '0 0 32px rgba(232,196,107,0.4), 0 8px 24px rgba(0,0,0,0.6)'
                        }}
                        whileTap={{ scale: 0.98 }}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
                        style={{
                            position: 'relative', // 🔑 FIXED: No longer absolute overlap
                            marginTop: 'clamp(32px, 4vh, 48px)', // Spacing from text
                            marginBottom: 'clamp(40px, 5vh, 60px)', // Spacing from bottom
                            background: 'linear-gradient(135deg, rgba(232,196,107,0.12) 0%, rgba(255,179,198,0.08) 100%)',
                            border: '1px solid rgba(232,196,107,0.5)',
                            color: 'rgba(248,243,245,0.95)',
                            fontSize: 'clamp(0.85rem, 2.8vw, 0.95rem)',
                            textTransform: 'uppercase',
                            letterSpacing: '1.2px',
                            fontWeight: '400',
                            cursor: 'pointer',
                            zIndex: 10,
                            padding: 'clamp(12px, 2vh, 14px) clamp(22px, 6vw, 28px)',
                            borderRadius: '999px',
                            boxShadow: '0 0 24px rgba(232,196,107,0.25), 0 4px 16px rgba(0,0,0,0.5)',
                            backdropFilter: 'blur(12px)',
                            WebkitBackdropFilter: 'blur(12px)',
                            minHeight: '52px',
                            minWidth: 'clamp(140px, 40vw, 180px)',
                            maxWidth: '85vw',
                            whiteSpace: 'nowrap'
                        }}
                    >
                        Continue
                    </motion.button>
                )}
            </AnimatePresence>
        </section>
    );
};

export default EyesSection;

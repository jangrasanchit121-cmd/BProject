import { motion, AnimatePresence } from 'framer-motion';
import { useSound } from '../context/SoundContext';
import { useEffect, useState } from 'react';

const EyesSection = ({ imageSrc, text, onNext }) => {
    const { stopAudio } = useSound();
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
                height: '100vh',
                maxWidth: '100vw',
                maxHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-start',
                alignItems: 'center',
                position: 'relative',
                overflow: 'hidden',
                overflowX: 'hidden',
                overflowY: 'auto',
                paddingInline: '0',
                paddingTop: 'clamp(24px, 4vh, 40px)',
                paddingBottom: 'clamp(80px, 12vh, 120px)',
                boxSizing: 'border-box'
            }}
        >
            {/* Spotlight Container */}
            <motion.div
                initial={{ opacity: 0, scale: 0.88, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1.6, ease: [0.22, 0.61, 0.36, 1] }}
                style={{
                    position: 'relative',
                    width: '100%',
                    maxWidth: '100vw',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 2,
                    paddingInline: 'clamp(16px, 4vw, 24px)',
                    paddingTop: 'clamp(20px, 4vh, 32px)',
                    paddingBottom: 'clamp(20px, 4vh, 32px)',
                    boxSizing: 'border-box',
                    flexShrink: 0
                }}
            >

                <div style={{
                    width: '100vw',
                    maxWidth: '100vw',
                    aspectRatio: '16 / 9',
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginLeft: 'calc(50% - 50vw)', // Ensure it breaks out of any parent padding
                    marginRight: 'calc(50% - 50vw)',
                }}>
                    <img
  src={imageSrc}
  alt="Her Eyes"
  style={{
      width: '100%',
      height: 'auto',                 // 🔑 CRITICAL FIX
      maxHeight: '100%',
      display: 'block',
      objectFit: 'contain',           // 🔑 NO CROPPING
      objectPosition: 'center',
      transform: 'rotate(-90deg)',     // 🔑 ROTATION (adjust if needed)
      filter: 'contrast(1.1) brightness(0.95)',
      transition: 'filter 0.3s ease'
  }}
  loading="eager"
/>

                    {/* Cinematic Vignette - Subtle */}
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.5) 85%, rgba(0,0,0,0.9) 100%)',
                        pointerEvents: 'none'
                    }} />
                </div>
            </motion.div>

            <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.6, delay: 0.7, ease: [0.22, 0.61, 0.36, 1] }}
                style={{
                    fontFamily: 'var(--font-handwriting)',
                    fontSize: 'clamp(1.3rem, 5vw, 1.9rem)',
                    color: '#fdf7f9',
                    textAlign: 'center',
                    maxWidth: 'min(88vw, 92%)',
                    marginTop: 'clamp(28px, 5vh, 44px)',
                    marginBottom: 'clamp(20px, 3vh, 32px)',
                    paddingInline: 'clamp(16px, 4vw, 24px)',
                    zIndex: 2,
                    textShadow: '0 0 20px rgba(0,0,0,0.95), 0 2px 8px rgba(0,0,0,0.8)',
                    lineHeight: '1.5',
                    wordWrap: 'break-word',
                    overflowWrap: 'break-word',
                    flexShrink: 0
                }}
            >
                {text}
            </motion.p>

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
                            position: 'absolute',
                            bottom: 'clamp(32px, 5vh, 48px)',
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

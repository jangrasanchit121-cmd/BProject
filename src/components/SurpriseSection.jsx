import { motion } from 'framer-motion';
import { useSound } from '../context/SoundContext';
import { useEffect, useRef, useState } from 'react';

const VoiceNote = ({ label, src }) => {
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);

    const togglePlay = () => {
        if (audioRef.current) {
            if (audioRef.current.paused) {
                // Pause all other audios if possible? 
                // For now just play
                audioRef.current.play();
                setIsPlaying(true);
            } else {
                audioRef.current.pause();
                setIsPlaying(false);
            }
        }
    };

    return (
        <div style={{ marginBottom: '20px', width: '100%', maxWidth: '300px' }}>
            <p style={{
                marginBottom: '8px',
                color: 'var(--text-secondary)',
                fontSize: '0.9rem',
                textAlign: 'left',
                paddingLeft: '10px'
            }}>
                {label}
            </p>
            <div style={{
                background: 'rgba(255, 255, 255, 0.1)',
                padding: '10px',
                borderRadius: '30px',
                display: 'flex',
                alignItems: 'center',
                border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
                <button
                    onClick={togglePlay}
                    style={{
                        background: isPlaying ? '#d4af37' : 'var(--accent-gold)',
                        border: 'none',
                        width: '30px',
                        height: '30px',
                        borderRadius: '50%',
                        cursor: 'pointer',
                        marginRight: '15px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#000'
                    }}
                >
                    {isPlaying ? '⏸' : '▶'}
                </button>
                <div style={{ height: '4px', flex: 1, background: 'rgba(255,255,255,0.2)', borderRadius: '2px' }}>
                </div>
                <audio ref={audioRef} src={src} onEnded={() => setIsPlaying(false)} />
            </div>
        </div>
    )
}

const SurpriseSection = () => {
    // Surprise section - no background music, just voice notes
    // Audio is already stopped in PauseSection

    return (
        <section
            style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                // Background managed by Layout but we can add overlay if needed
                padding: '40px 20px'
            }}
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
            >
                <h2 style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '2.5rem',
                    color: 'var(--accent-rose)',
                    marginBottom: '10px',
                    textShadow: '0 0 20px rgba(255, 154, 158, 0.3)'
                }}>
                    Happy Birthday!
                </h2>
                <p style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.2rem',
                    color: '#fff',
                    marginBottom: '50px'
                }}>
                    A little something from my heart to yours.
                </p>

                {/* Voice Notes */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
                    <VoiceNote label="A wish for you..." src="/audio/voice1.mp3" />
                    <VoiceNote label="What you mean to me..." src="/audio/voice2.mp3" />
                    <VoiceNote label="Just a promise..." src="/audio/voice3.mp3" />
                </div>

                <p style={{
                    marginTop: '60px',
                    fontFamily: 'var(--font-handwriting)',
                    fontSize: '2rem',
                    color: 'var(--text-primary)',
                    opacity: 0.8
                }}>
                    I love you.
                </p>
            </motion.div>
        </section>
    );
};

export default SurpriseSection;

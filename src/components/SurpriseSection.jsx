import { motion } from 'framer-motion';
import { useSound } from '../context/SoundContext';
import { useEffect, useRef, useState } from 'react';

const VoiceNote = ({ id, label, src, activeId, onToggle }) => {
    const audioRef = useRef(null);
    const isPlaying = activeId === id;

    useEffect(() => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.play().catch(e => console.error("Playback error", e));
            } else {
                audioRef.current.pause();
                // We don't reset currentTime so user can resume if they tap back? 
                // "Tapping a new... stops the currently playing".
                // I'll leave it paused where it was.
            }
        }
    }, [isPlaying]);

    const handleClick = () => {
        if (isPlaying) {
            onToggle(null); // Stop
        } else {
            onToggle(id); // Play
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
                    onClick={handleClick}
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
                    {/* Progress bar could go here but keeping simple */}
                </div>
                {/* Ensure onEnded resets the state */}
                <audio
                    ref={audioRef}
                    src={src}
                    onEnded={() => onToggle(null)}
                />
            </div>
        </div>
    )
}

const SurpriseSection = () => {
    const { stopAudio } = useSound();
    const [activeNote, setActiveNote] = useState(null);

    // Ensure main background audio is stopped when entering this final section
    useEffect(() => {
        stopAudio();
    }, [stopAudio]);

    return (
        <section
            style={{
                width: '100%',
                minHeight: '100vh', // 🔑 FIXED: Allow scrolling
                height: 'auto',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-start', // Start from top
                alignItems: 'center',
                textAlign: 'center',
                padding: 'clamp(80px, 12vh, 120px) 20px 60px', // 🔑 FIXED: Top visual pause, safe padding
                overflow: 'visible'
            }}
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
            >
                <h2 style={{
                    fontFamily: 'var(--font-handwriting)',
                    fontSize: 'clamp(2.5rem, 6vw, 3.5rem)',
                    color: 'var(--accent-rose)',
                    marginBottom: '40px',
                    marginTop: '0',
                    textShadow: '0 0 15px rgba(255, 154, 158, 0.4)'
                }}>
                    Happy Birthday
                </h2>

                {/* Main Love Letter */}
                <div style={{
                    marginBottom: '50px',
                    width: 'min(90vw, 650px)', // Strict width constraint
                    background: 'linear-gradient(180deg, rgba(80, 40, 50, 0.4), rgba(20, 10, 15, 0.3))',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    borderRadius: '24px',
                    border: '1px solid rgba(255, 180, 190, 0.15)',
                    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.4)',
                    padding: 'clamp(24px, 4vh, 40px)', // Symmetric padding
                    textAlign: 'center', // 🔑 FIXED: Center align text per user request
                    marginLeft: 'auto',   // 🔑 FIXED: Ensure centering
                    marginRight: 'auto',  // 🔑 FIXED: Ensure centering
                    boxSizing: 'border-box',
                    overflow: 'hidden'
                }}>
                    <p style={{
                        fontFamily: 'var(--font-handwriting)',
                        fontSize: 'clamp(1.1rem, 3vw, 1.25rem)',
                        lineHeight: '1.7',
                        color: '#fffafa',
                        whiteSpace: 'pre-line',
                        margin: 0,
                        textShadow: '0 2px 4px rgba(0,0,0,0.2)',
                        overflowWrap: 'break-word',
                        wordBreak: 'break-word',
                        textAlign: 'center' // 🔑 FIXED: Center align text
                    }}>
                        {`Happiest birthday to my prettiest girl.
I love you so, so much.

On your special day, I wish with all my heart that every little dream you carry inside you comes true, and that you receive all the happiness you truly deserve. You deserve more love, more smiles, and more warmth than this world usually gives.

I don’t just want to celebrate this birthday with you. I want to celebrate all of your birthdays with you every single one, for as long as life allows us. I want us to stay together, to grow together, and to always find happiness in each other, even on the ordinary days.

I had been waiting for this day for a long time. Not just because it’s your birthday, but because it gave me a chance to do something special for you. Every website I’ve ever made before was done in a day. This one took me many days, because this one wasn’t just a project it was my way of expressing what I feel for you.

I don’t know if this is “enough” or if it’s perfect, but this is what I’m good at. This is how I know how to create something that lasts. And I wanted to make something for you that you could come back to anytime whenever you miss me, whenever you feel low, whenever you just want to smile.

Just like this, my love for you will always be there. Constant. Unchanging.

There isn’t a single moment when you’re not on my mind. Everything I think about, every plan, every little dream somehow connects back to you. I catch myself thinking about us all the time creating silly imaginary scenarios, living inside my own little fantasy world where it’s always you and me.

I dream of growing old with you. Of building a life together. Of having kids, sharing responsibilities, laughing at the same jokes years later, and still choosing each other every single day. That’s all I truly want in life. Nothing more. Nothing less.

I promise I’ll always try my best to give you the happiest life I possibly can. I’ll work hard, I’ll grow, and I’ll never stop trying because you deserve the best of everything. You are the most precious thing in my life, and I want nothing else in this world except you.

I want to be there for you in every moment in your happiness, in your struggles, in your silence, and in your dreams. I want to support you as you chase your goals, and I genuinely wish that every dream you hold close to your heart comes true.

I want us to celebrate all our birthdays together even the last ones. I want us to always find our way back to each other, no matter what life brings.

I’ll love you more with every passing day, and I’ll keep loving you until my very last breath.

Happy birthday, Kirti ji. 
I love you so, so much.`}
                    </p>
                </div>

                {/* Voice Notes */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
                    <VoiceNote
                        id="wish"
                        label="A wish for you..."
                        src="/audio/A%20wish%20for%20you.m4a"
                        activeId={activeNote}
                        onToggle={setActiveNote}
                    />
                    <VoiceNote
                        id="mean"
                        label="What you mean to me..."
                        src="/audio/What%20you%20mean%20to%20me.m4a"
                        activeId={activeNote}
                        onToggle={setActiveNote}
                    />
                    <VoiceNote
                        id="promise"
                        label="Just a promise..."
                        src="/audio/Just%20a%20promise.m4a"
                        activeId={activeNote}
                        onToggle={setActiveNote}
                    />
                </div>

                <div style={{ marginTop: '60px', marginBottom: '80px', opacity: 0.9 }}>
                    <p style={{
                        fontFamily: 'var(--font-handwriting)',
                        fontSize: '1.5rem',
                        color: 'var(--accent-gold)',
                        margin: 0,
                        textAlign: 'center'
                    }}>
                        Yours only,
                    </p>
                    <p style={{
                        fontFamily: 'var(--font-handwriting)',
                        fontSize: '2.2rem',
                        color: '#fff',
                        marginTop: '8px',
                        textAlign: 'center'
                    }}>
                        Sanchit
                    </p>
                </div>
            </motion.div>
        </section>
    );
};

export default SurpriseSection;

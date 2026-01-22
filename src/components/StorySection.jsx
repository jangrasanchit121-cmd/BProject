import { motion } from 'framer-motion';
import { useRef } from 'react';

const StorySection = ({ imageSrc, text, isVideo = false }) => {
    return (
        <section
            style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '20px',
                position: 'relative'
            }}
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                style={{
                    width: '100%',
                    maxWidth: '400px', // Mobile optimized width
                    marginBottom: '40px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                    borderRadius: '4px',
                    overflow: 'hidden'
                }}
            >
                {isVideo ? (
                    <video
                        src={imageSrc}
                        autoPlay
                        muted
                        loop
                        playsInline
                        style={{ width: '100%', display: 'block' }}
                    />
                ) : (
                    <img
                        src={imageSrc}
                        alt="Her"
                        style={{ width: '100%', display: 'block' }}
                    />
                )}
            </motion.div>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                style={{
                    fontFamily: 'var(--font-handwriting)',
                    fontSize: '1.8rem',
                    color: 'var(--text-primary)',
                    textAlign: 'center',
                    maxWidth: '80%',
                    lineHeight: '1.6',
                    textShadow: '0 2px 4px rgba(0,0,0,0.8)'
                }}
            >
                {text}
            </motion.p>
        </section>
    );
};

export default StorySection;

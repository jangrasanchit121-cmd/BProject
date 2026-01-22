import { motion } from 'framer-motion';

const BackgroundEffect = () => {
    // Generate random positions for particles
    const particles = Array.from({ length: 18 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 7 + 2,
        duration: Math.random() * 26 + 14,
        delay: Math.random() * 6
    }));

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: -1,
            overflow: 'hidden',
            pointerEvents: 'none'
        }}>
            {/* Multi-layer Soft Gradient Glows */}
            <motion.div 
                animate={{
                    x: [0, 30, 0],
                    y: [0, 20, 0],
                    scale: [1, 1.15, 1]
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                style={{
                    position: 'absolute',
                    top: '8%',
                    left: '8%',
                    width: '52vw',
                    height: '52vw',
                    background: 'radial-gradient(circle, rgba(255, 179, 198, 0.22) 0%, rgba(232, 196, 107, 0.12) 40%, transparent 75%)',
                    filter: 'blur(60px)',
                    borderRadius: '50%',
                    opacity: 0.9
                }} 
            />

            <motion.div 
                animate={{
                    x: [0, -25, 0],
                    y: [0, -15, 0],
                    scale: [1, 1.1, 1]
                }}
                transition={{
                    duration: 24,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2
                }}
                style={{
                    position: 'absolute',
                    bottom: '-8%',
                    right: '-8%',
                    width: '48vw',
                    height: '48vw',
                    background: 'radial-gradient(circle, rgba(232, 196, 107, 0.18) 0%, rgba(255, 179, 198, 0.1) 40%, transparent 75%)',
                    filter: 'blur(60px)',
                    borderRadius: '50%',
                    opacity: 0.85
                }} 
            />

            <motion.div 
                animate={{
                    x: [0, 20, -15, 0],
                    y: [0, -25, 10, 0],
                    opacity: [0.4, 0.7, 0.5, 0.4]
                }}
                transition={{
                    duration: 16,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 4
                }}
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '35vw',
                    height: '35vw',
                    background: 'radial-gradient(circle, rgba(255, 179, 198, 0.1) 0%, rgba(232, 196, 107, 0.08) 50%, transparent 80%)',
                    filter: 'blur(50px)',
                    borderRadius: '50%'
                }} 
            />

            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    initial={{ x: `${p.x}vw`, y: `${p.y}vh`, opacity: 0 }}
                    animate={{
                        y: [`${p.y}vh`, `${p.y - 18}vh`], // Float up
                        opacity: [0, 0.18, 0]
                    }}
                    transition={{
                        duration: p.duration,
                        repeat: Infinity,
                        delay: p.delay,
                        ease: [0.25, 0.1, 0.25, 1]
                    }}
                    style={{
                        position: 'absolute',
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        background: 'rgba(232,196,107,0.85)',
                        borderRadius: '50%',
                        filter: 'blur(1.5px)',
                        boxShadow: '0 0 18px rgba(232,196,107,0.55)'
                    }}
                />
            ))}
            <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.2); opacity: 0.8; }
        }
      `}</style>
        </div>
    );
};

export default BackgroundEffect;

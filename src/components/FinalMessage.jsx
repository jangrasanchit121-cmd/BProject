import { motion } from 'framer-motion';

const FinalMessage = () => {
    return (
        <section
            style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '40px',
                background: 'linear-gradient(to top, #000000 0%, transparent 100%)'
            }}
        >
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1.5 }}
                style={{ maxWidth: '600px', width: '100%' }}
            >
                <p style={{
                    fontFamily: 'var(--font-handwriting)',
                    fontSize: '1.5rem',
                    lineHeight: '1.8',
                    color: 'var(--text-primary)',
                    textAlign: 'justify',
                    marginBottom: '40px'
                }}>
                    "Happy Birthday, my love. Getting to know you has been the best part of my year. I hope this little corner of the internet makes you smile whenever you visit it."
                </p>

                <p style={{
                    textAlign: 'right',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.2rem',
                    color: 'var(--accent-gold)',
                    fontStyle: 'italic'
                }}>
                    - Forever yours
                </p>
            </motion.div>
        </section>
    );
};

export default FinalMessage;

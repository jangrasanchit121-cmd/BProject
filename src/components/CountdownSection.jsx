import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const CountdownSection = () => {
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        // Set the date we're counting down to
        // TODO: User should set the correct year/month
        const targetDate = new Date();
        targetDate.setDate(23); // The 23rd
        // If 23rd passed this month, target next month? Or just force a specific date.
        // For now, let's target the NEXT occurrence of the 23rd.
        if (targetDate < new Date()) {
            targetDate.setMonth(targetDate.getMonth() + 1);
        }
        targetDate.setHours(0, 0, 0, 0);

        const interval = setInterval(() => {
            const now = new Date();
            const difference = targetDate - now;

            if (difference > 0) {
                const days = Math.floor(difference / (1000 * 60 * 60 * 24));
                const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
                const minutes = Math.floor((difference / 1000 / 60) % 60);
                const seconds = Math.floor((difference / 1000) % 60);
                setTimeLeft({ days, hours, minutes, seconds });
            } else {
                clearInterval(interval);
            }
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section
            style={{
                minHeight: '80vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '20px'
            }}
        >
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                style={{ textAlign: 'center' }}
            >
                <p style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.2rem',
                    color: 'var(--text-secondary)',
                    marginBottom: '30px',
                    letterSpacing: '1px'
                }}>
                    Until the day the world got a little brighter
                </p>

                <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
                    {Object.entries(timeLeft).map(([unit, value]) => (
                        <div key={unit} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <span style={{
                                fontFamily: 'var(--font-heading)',
                                fontSize: '2.5rem',
                                color: 'var(--accent-rose)',
                                fontWeight: 'bold'
                            }}>
                                {value}
                            </span>
                            <span style={{
                                fontSize: '0.8rem',
                                color: 'var(--text-secondary)',
                                textTransform: 'uppercase',
                                letterSpacing: '1px'
                            }}>
                                {unit}
                            </span>
                        </div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default CountdownSection;

import { motion } from 'framer-motion';

const Layout = ({ children, background }) => {
    return (
        <motion.div
            animate={{ background }}
            transition={{ duration: 1.6, ease: [0.22, 0.61, 0.36, 1] }}
            className="main-layout"
            style={{
                width: '100vw',
                height: '100vh',
                maxWidth: '100vw',
                maxHeight: '100vh',
                position: 'relative',
                overflow: 'hidden',
                overflowX: 'hidden',
                overflowY: 'hidden',
                color: 'var(--text-primary)',
                display: 'flex',
                alignItems: 'stretch',
                justifyContent: 'center',
                boxShadow: '0 0 80px rgba(0,0,0,0.85) inset',
                backdropFilter: 'blur(6px)',
                WebkitBackdropFilter: 'blur(6px)'
            }}
        >
            {children}
        </motion.div>
    );
};

export default Layout;

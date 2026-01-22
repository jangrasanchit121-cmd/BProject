import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect, useMemo } from 'react';
import { useSound } from '../context/SoundContext';

const CarouselSection = ({ memories = [], onNext }) => {
    const { playAudio } = useSound();
    const [hintVisible, setHintVisible] = useState(false);
    const [arrowsVisible, setArrowsVisible] = useState(false);
    const [activeMemoryIndex, setActiveMemoryIndex] = useState(null);
    const [hasInteracted, setHasInteracted] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [endPromptVisible, setEndPromptVisible] = useState(false);
    const [endButtonVisible, setEndButtonVisible] = useState(false);
    const [tapHintVisible, setTapHintVisible] = useState(true);

    // State to track if hint has EVER been dismissed in this session
    const [hasTappedOnce, setHasTappedOnce] = useState(false);

    // Timer refs
    const hintTimer = useRef(null);
    const arrowTimer = useRef(null);
    const scrollContainerRef = useRef(null);
    const endPromptTimer = useRef(null);
    const endButtonTimer = useRef(null);
    const hasTriggeredNextRef = useRef(false);
    const touchStartXRef = useRef(null);

    const lastIndex = useMemo(() => Math.max(0, memories.length - 1), [memories.length]);
    const isAtLast = memories.length > 0 && currentIndex === lastIndex;

    useEffect(() => {
        // Show arrows and hint after a delay if no interaction yet and hasn't tapped once
        hintTimer.current = setTimeout(() => {
            if (!hasInteracted && !hasTappedOnce) setHintVisible(true);
        }, 2000);

        arrowTimer.current = setTimeout(() => {
            if (!hasInteracted) setArrowsVisible(true);
        }, 2500);

        return () => {
            clearTimeout(hintTimer.current);
            clearTimeout(arrowTimer.current);
        };
    }, [hasInteracted, hasTappedOnce]); // Effect re-runs if these change, but timers clear properly

    useEffect(() => {
        // End-of-carousel completion UI
        clearTimeout(endPromptTimer.current);
        clearTimeout(endButtonTimer.current);

        if (isAtLast) {
            endPromptTimer.current = setTimeout(() => setEndPromptVisible(true), 200);
            endButtonTimer.current = setTimeout(() => setEndButtonVisible(true), 1200);
        } else {
            setEndPromptVisible(false);
            setEndButtonVisible(false);
        }

        return () => {
            clearTimeout(endPromptTimer.current);
            clearTimeout(endButtonTimer.current);
        };
    }, [isAtLast]);

    const goNext = () => {
        if (hasTriggeredNextRef.current) return;
        if (typeof onNext !== 'function') return;
        hasTriggeredNextRef.current = true;
        
        // Trigger eyes audio transition on button click (user gesture)
        // Small delay for smooth crossfade from main
        setTimeout(() => {
            playAudio('eyes');
        }, 900);
        
        onNext();
    };

    const computeNearestIndex = () => {
        const el = scrollContainerRef.current;
        if (!el) return 0;
        if (memories.length <= 1) return 0;

        // Each item is 80vw; gap is 20px; we can estimate by measuring first child.
        const firstChild = el.children?.[0];
        if (!firstChild) return 0;

        const itemWidth = firstChild.getBoundingClientRect().width;
        const style = window.getComputedStyle(el);
        const gap = parseFloat(style.columnGap || style.gap || '0') || 0;
        const stride = itemWidth + gap;

        const center = el.scrollLeft + el.clientWidth / 2;
        const approx = Math.round(center / stride);
        return Math.min(lastIndex, Math.max(0, approx));
    };

    const handleScroll = () => {
        if (!hasInteracted) {
            setHasInteracted(true);
            setHintVisible(false); // Hide hint once they start scrolling
            setArrowsVisible(true);
        }

        setCurrentIndex(computeNearestIndex());
    };

    const handleMemoryClick = (index) => {
        // Mark as tapped once -> hint gone forever
        if (!hasTappedOnce) {
            setHasTappedOnce(true);
            setHintVisible(false);
        }
        // Remove tap hint permanently on first tap
        if (tapHintVisible) {
            setTapHintVisible(false);
        }
        setHasInteracted(true);

        if (activeMemoryIndex === index) {
            setActiveMemoryIndex(null); // Toggle off
        } else {
            setActiveMemoryIndex(index);
        }
    };

    const isScrolledToEnd = () => {
        const el = scrollContainerRef.current;
        if (!el) return false;
        return el.scrollLeft >= (el.scrollWidth - el.clientWidth - 2);
    };

    const onTouchStart = (e) => {
        if (!e.touches?.length) return;
        touchStartXRef.current = e.touches[0].clientX;
    };

    const onTouchEnd = (e) => {
        const startX = touchStartXRef.current;
        touchStartXRef.current = null;
        if (startX == null) return;
        if (!isAtLast) return;
        if (!isScrolledToEnd()) return;

        const endX = e.changedTouches?.[0]?.clientX;
        if (endX == null) return;
        const deltaX = endX - startX;
        // Swipe left (forward) beyond the last card triggers the transition
        if (deltaX < -50) goNext();
    };

    return (
        <section style={{
            width: '100vw',
            height: '100vh',
            maxWidth: '100vw',
            maxHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            position: 'relative',
            paddingTop: 'clamp(60px, 8vh, 80px)',
            paddingBottom: 'clamp(60px, 8vh, 80px)',
            paddingInline: 'clamp(16px, 4vw, 24px)',
            boxSizing: 'border-box',
            overflow: 'hidden',
            overflowX: 'hidden',
            overflowY: 'hidden'
        }}>
            {/* Hint - Specific Text */}
            <AnimatePresence>
                {hintVisible && !hasTappedOnce && (
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        style={{
                            position: 'absolute',
                            bottom: 'clamp(90px, 12vh, 120px)',
                            left: 0,
                            right: 0,
                            textAlign: 'center',
                            color: 'rgba(255, 236, 179, 0.85)', // Warmer hint
                            fontFamily: 'var(--font-body)',
                            fontSize: '0.85rem',
                            letterSpacing: '1px',
                            pointerEvents: 'none',
                            zIndex: 20,
                            textShadow: '0 0 16px rgba(0,0,0,0.8)'
                        }}
                    >
                        Tap to see what I feel 🤍
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Tap Hint - First Image Only (Floating) */}
            <AnimatePresence>
                {tapHintVisible && currentIndex === 0 && !hasInteracted && (
                    <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ 
                            opacity: [0, 1, 1, 0],
                            y: [8, 0, -4, -8]
                        }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ 
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        style={{
                            position: 'absolute',
                            bottom: 'clamp(140px, 20vh, 180px)',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            textAlign: 'center',
                            color: 'rgba(255, 255, 255, 0.75)',
                            fontFamily: 'var(--font-handwriting)',
                            fontSize: 'clamp(0.95rem, 3vw, 1.1rem)',
                            letterSpacing: '0.5px',
                            pointerEvents: 'none',
                            zIndex: 25,
                            textShadow: '0 2px 12px rgba(0,0,0,0.8), 0 0 20px rgba(255,255,255,0.2)',
                            padding: '8px 16px',
                            borderRadius: '20px',
                            background: 'rgba(255, 255, 255, 0.08)',
                            backdropFilter: 'blur(8px)',
                            WebkitBackdropFilter: 'blur(8px)'
                        }}
                    >
                        Tap to see what I feel 🤍
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Arrows (Visual cues) */}
            <motion.div
                animate={{ opacity: arrowsVisible ? 0.22 : 0 }}
                style={{
                    position: 'absolute',
                    right: '20px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    zIndex: 10,
                    pointerEvents: 'none',
                    fontSize: '2.1rem',
                    color: 'rgba(232,196,107,0.8)',
                    textShadow: '0 0 12px rgba(0,0,0,0.7)'
                }}
            >
                &rsaquo;
            </motion.div>

            {/* Carousel Container */}
            <div
                ref={scrollContainerRef}
                onScroll={handleScroll}
                onTouchStart={onTouchStart}
                onTouchEnd={onTouchEnd}
                style={{
                    display: 'flex',
                    overflowX: 'auto',
                    overflowY: 'hidden',
                    scrollSnapType: 'x mandatory',
                    scrollBehavior: 'smooth',
                    height: 'clamp(300px, 60vw, 500px)',
                    maxHeight: 'min(75vh, calc(100vh - clamp(120px, 16vh, 160px) - clamp(72px, 10vh, 100px)))',
                    alignItems: 'center',
                    paddingLeft: 'clamp(10vw, 15vw, 18vw)',
                    paddingRight: 'clamp(10vw, 15vw, 18vw)',
                    gap: 'clamp(16px, 3vw, 22px)',
                    boxSizing: 'border-box',
                    width: '100%',
                    maxWidth: '100vw'
                }}
                className="hide-scrollbar"
            >
                <style>{`
                    .hide-scrollbar::-webkit-scrollbar { display: none; }
                    .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
                `}</style>

                {memories.map((memory, index) => (
                    <motion.div
                        key={index}
                        onClick={() => handleMemoryClick(index)}
                        whileHover={{
                            scale: 1.02,
                            boxShadow: '0 28px 70px rgba(0,0,0,0.8), 0 0 40px rgba(232,196,107,0.15)',
                            borderColor: 'rgba(255,255,255,0.1)'
                        }}
                        style={{
                            flex: '0 0 clamp(60vw, 65vw, 70vw)',
                            width: 'clamp(60vw, 65vw, 70vw)',
                            aspectRatio: '1 / 1',
                            maxWidth: '70vw',
                            maxHeight: '70vw',
                            scrollSnapAlign: 'center',
                            position: 'relative',
                            borderRadius: '18px',
                            overflow: 'hidden',
                            boxShadow: '0 24px 60px rgba(0,0,0,0.75), 0 0 30px rgba(0,0,0,0.5)',
                            border: '1px solid rgba(255,255,255,0.06)',
                            background: 'radial-gradient(circle at top, rgba(255,255,255,0.08), rgba(0,0,0,0.9))',
                            transition: 'transform 0.4s cubic-bezier(0.22, 0.61, 0.36, 1), box-shadow 0.4s ease, border-color 0.4s ease',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        <img
                            src={memory.img}
                            alt="Memory"
                            style={{
                                width: '100%',
                                height: '100%',
                                aspectRatio: '1 / 1',
                                objectFit: 'cover',
                                objectPosition: 'center',
                                transition: 'all 0.7s ease',
                                filter: activeMemoryIndex === index ? 'brightness(0.35) blur(3px)' : 'brightness(0.9)', // Less dark, more blur
                                transform: activeMemoryIndex === index ? 'scale(1.05)' : 'scale(1.01)',
                                display: 'block'
                            }}
                            loading="lazy"
                        />

                        <AnimatePresence>
                            {activeMemoryIndex === index && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95, filter: 'blur(8px)' }}
                                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                                    exit={{ opacity: 0, filter: 'blur(4px)' }}
                                    transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
                                    style={{
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        width: '100%',
                                        height: '100%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        padding: '24px',
                                        boxSizing: 'border-box',
                                        // iOS-style Glass Effect
                                        background: 'linear-gradient(180deg, rgba(255, 210, 220, 0.18), rgba(255, 255, 255, 0.06))',
                                        backdropFilter: 'blur(14px) saturate(140%)',
                                        WebkitBackdropFilter: 'blur(14px) saturate(140%)',
                                        borderRadius: '18px',
                                        border: '1px solid rgba(255, 255, 255, 0.25)',
                                        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.35)'
                                    }}
                                >
                                    <p style={{
                                        color: '#fff',
                                        fontFamily: 'var(--font-handwriting)',
                                        fontSize: 'clamp(1.2rem, 4vw, 1.7rem)',
                                        textAlign: 'center',
                                        lineHeight: '1.5',
                                        textShadow: '0 2px 10px rgba(0,0,0,0.5)',
                                        paddingInline: 'clamp(8px, 2vw, 16px)',
                                        wordWrap: 'break-word',
                                        overflowWrap: 'break-word',
                                        filter: 'drop-shadow(0 0 8px rgba(0,0,0,0.3))'
                                    }}>
                                        {memory.text}
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                ))}
            </div>

            {/* End-of-carousel completion state */}
            <div style={{
                width: '100%',
                maxWidth: '100vw',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: 'clamp(20px, 3vh, 32px)',
                minHeight: 'clamp(60px, 8vh, 72px)',
                paddingBottom: 'clamp(12px, 2vh, 20px)',
                paddingInline: 'clamp(12px, 3vw, 20px)',
                boxSizing: 'border-box'
            }}>
                <AnimatePresence>
                    {isAtLast && endPromptVisible && (
                        <motion.div
                            key="endPrompt"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            transition={{ duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
                            style={{
                                color: 'rgba(255,255,255,0.65)',
                                fontFamily: 'var(--font-body)',
                                fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)',
                                letterSpacing: '0.5px',
                                textAlign: 'center',
                                marginBottom: '10px',
                                textShadow: '0 0 14px rgba(0,0,0,0.8)',
                                paddingInline: 'clamp(8px, 2vw, 12px)',
                                wordWrap: 'break-word',
                                overflowWrap: 'break-word'
                            }}
                        >
                            One more thing I need you to see.
                        </motion.div>
                    )}
                </AnimatePresence>

                <AnimatePresence>
                    {isAtLast && endButtonVisible && (
                        <motion.button
                            key="endButton"
                            onClick={goNext}
                            whileHover={{
                                scale: 1.04,
                                boxShadow: '0 0 32px rgba(232,196,107,0.4), 0 8px 24px rgba(0,0,0,0.6)'
                            }}
                            whileTap={{ scale: 0.98 }}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 6 }}
                            transition={{ duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
                            style={{
                                background: 'linear-gradient(135deg, rgba(232,196,107,0.12) 0%, rgba(255,179,198,0.08) 100%)',
                                border: '1px solid rgba(232,196,107,0.5)',
                                color: 'rgba(248,243,245,0.95)',
                                padding: 'clamp(12px, 2vh, 14px) clamp(20px, 5vw, 26px)',
                                borderRadius: '999px',
                                fontSize: 'clamp(0.85rem, 2.8vw, 0.95rem)',
                                letterSpacing: '0.8px',
                                fontWeight: '400',
                                cursor: 'pointer',
                                backdropFilter: 'blur(12px)',
                                WebkitBackdropFilter: 'blur(12px)',
                                boxShadow: '0 0 24px rgba(232,196,107,0.25), 0 4px 16px rgba(0,0,0,0.5)',
                                minHeight: '52px',
                                minWidth: 'clamp(140px, 40vw, 180px)',
                                maxWidth: '85vw'
                            }}
                        >
                            Go on →
                        </motion.button>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default CarouselSection;

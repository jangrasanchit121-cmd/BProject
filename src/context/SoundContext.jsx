import { createContext, useContext, useRef } from 'react';
import { Howl } from 'howler';

const SoundContext = createContext();

export const useSound = () => useContext(SoundContext);

export const SoundProvider = ({ children }) => {
    // NEVER create Howl during render - only inside playAudio after user gesture
    const soundsRef = useRef(null);
    const currentRef = useRef(null);

    const playAudio = (key) => {
        // CRITICAL: Create Howl objects ONLY when playAudio is called (after user gesture)
        if (!soundsRef.current) {
            soundsRef.current = {
                main: new Howl({
                    src: ['/audio/main.mp3'],
                    loop: true,
                    volume: 0.3, // Baseline volume
                    html5: true, // REQUIRED for mobile
                    preload: true
                }),
                eyes: new Howl({
                    src: ['/audio/eyes.mp3'],
                    loop: false,
                    volume: 0.3,
                    html5: false, // Use Web Audio API to avoid mobile HTML5 concurrency limits
                    preload: true,
                    onloaderror: (id, err) => console.error('Eyes Load Error:', err),
                    onplayerror: (id, err) => {
                        console.error('Eyes Play Error:', err);
                        soundsRef.current.eyes.once('unlock', () => {
                            soundsRef.current.eyes.play();
                        });
                    }
                }),
            };
        }

        const sound = soundsRef.current[key];
        const fadeDuration = 2000; // 2 seconds for cinematic fade

        // Fade out current track if different
        if (currentRef.current && currentRef.current !== sound) {
            const current = currentRef.current;
            current.fade(current.volume(), 0, fadeDuration);
            setTimeout(() => current.stop(), fadeDuration); // Stop after fade complete
        }

        // Always reset seek to 0 for a fresh start on button tap
        sound.stop();
        sound.seek(0);

        sound.volume(0);
        sound.play();
        sound.fade(0, sound._volume || 0.3, fadeDuration);

        currentRef.current = sound;
    };

    const stopAudio = () => {
        const fadeDuration = 2000;
        if (currentRef.current) {
            currentRef.current.fade(
                currentRef.current.volume(),
                0,
                fadeDuration
            );
            setTimeout(() => {
                if (currentRef.current) currentRef.current.stop();
            }, fadeDuration);
            currentRef.current = null; // Clear current ref immediately so we know it's "stopping"
        }
    };

    return (
        <SoundContext.Provider value={{ playAudio, stopAudio }}>
            {children}
        </SoundContext.Provider>
    );
};

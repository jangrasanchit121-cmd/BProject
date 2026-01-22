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
                    volume: 0.3,
                    html5: true,      // REQUIRED for mobile
                    preload: true
                }),
                eyes: new Howl({
                    src: ['/audio/eyes.mp3'],
                    loop: false,
                    volume: 0.3,
                    html5: true,      // REQUIRED for mobile
                    preload: true
                }),
            };
        }

        // Fade out current track if different
        if (currentRef.current && currentRef.current !== soundsRef.current[key]) {
            currentRef.current.fade(
                currentRef.current.volume(),
                0,
                800
            );
            setTimeout(() => currentRef.current.stop(), 800);
        }

        const sound = soundsRef.current[key];
        if (!sound.playing()) {
            sound.volume(0);
            sound.play();
            sound.fade(0, sound._volume || (key === 'main' ? 0.3 : 0.3), 800);
        }

        currentRef.current = sound;
    };

    const stopAudio = () => {
        if (currentRef.current) {
            currentRef.current.fade(
                currentRef.current.volume(),
                0,
                600
            );
            setTimeout(() => currentRef.current.stop(), 600);
            currentRef.current = null;
        }
    };

    return (
        <SoundContext.Provider value={{ playAudio, stopAudio }}>
            {children}
        </SoundContext.Provider>
    );
};

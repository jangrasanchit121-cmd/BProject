import { SoundProvider, useSound } from './context/SoundContext';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Layout from './components/Layout';
import OpeningScene from './components/OpeningScene';
import CarouselSection from './components/CarouselSection';
import EyesSection from './components/EyesSection';
import PauseSection from './components/PauseSection';
import SurpriseSection from './components/SurpriseSection';
import BackgroundEffect from './components/BackgroundEffect';

// Memory Carousel - Images loaded from /Images/ in numerical order
const MEMORIES = [
  {
    img: "/Images/img1.jpg",
    text: "Your smile will always be my favourite thing about you."
  },
  {
    img: "/Images/img2.jpg",
    text: "I always think about this image and remember how lucky im to have you(Baddie) in my life."
  },
  {
    img: "/Images/img3.jpg",
    text: "Two most beautiful things together makes it a perfect image."
  },
  {
    img: "/Images/img4.jpg",
    text: "Aah!!! this one is just soooo cute its like getting shot by your smile."
  },
  {
    img: "/Images/img5.jpg",
    text: "This image reminds me how pretty and adorable you are while simpley exesting."
  },
  {
    img: "/Images/img6.jpg",
    text: "This!! This image speaks very loud only one word. 'My Wifey'."
  },
  {
    img: "/Images/img7.jpg",
    text: "My world resting on my shoulders. Its very peasful and heartwarming to see you in this image."
  },
  {
    img: "/Images/img8.jpg",
    text: "My angel picking stars for me."
  },
  {
    img: "/Images/img9.jpg",
    text: "There goes my beautiful wifey flying in the air."
  }
];

const EYES_IMG = "/Images/Eyes.jpg";

function AppContent() {
  const [scene, setScene] = useState(0);

  const nextScene = () => {
    setScene(prev => prev + 1);
  };

  // Define backgrounds for each scene - multi-layer gradients for richness
  const getBackground = (index) => {
    switch (index) {
      case 0:
        // Opening – soft rose dusk with layered warmth
        return 'radial-gradient(circle at 30% 20%, rgba(74,28,44,0.9) 0%, rgba(22,7,18,0.7) 40%, rgba(8,4,10,0.95) 100%), radial-gradient(circle at 70% 80%, rgba(232,196,107,0.15) 0%, transparent 60%), #08040a';
      case 1:
        // Carousel – warm mauve & plum with golden accents
        return 'radial-gradient(circle at 25% 30%, rgba(59,38,56,0.85) 0%, rgba(20,9,21,0.6) 45%, rgba(7,4,10,0.9) 100%), radial-gradient(circle at 75% 70%, rgba(255,179,198,0.12) 0%, transparent 50%), #07040a';
      case 2:
        // Eyes – intimate midnight with a warm halo
        return 'radial-gradient(circle at center, rgba(27,25,48,0.9) 0%, rgba(9,6,20,0.7) 45%, rgba(5,4,11,0.95) 100%), radial-gradient(circle at 50% 50%, rgba(232,196,107,0.08) 0%, transparent 60%), #05040b';
      case 3:
        // Pause – quiet, candlelit dim with soft glow
        return 'radial-gradient(circle at center, rgba(40,21,16,0.85) 0%, rgba(18,8,10,0.7) 40%, rgba(6,3,7,0.95) 100%), radial-gradient(circle at 50% 50%, rgba(255,179,198,0.1) 0%, transparent 55%), #060307';
      case 4:
        // Surprise – celebration warmth with layered light
        return 'radial-gradient(circle at 40% 30%, rgba(61,36,21,0.85) 0%, rgba(26,11,9,0.7) 35%, rgba(8,3,6,0.95) 100%), radial-gradient(circle at 60% 70%, rgba(232,196,107,0.18) 0%, rgba(255,179,198,0.1) 40%, transparent 70%), #080306';
      default:
        return 'radial-gradient(circle at center, #3b1824 0%, #0b060d 40%, #06040b 100%)';
    }
  };

  return (
    <Layout background={getBackground(scene)}>
      <BackgroundEffect />

      <AnimatePresence mode="wait">
        {scene === 0 && (
          <motion.div
            key="scene0"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            style={{ width: '100vw', height: '100vh', maxWidth: '100vw', maxHeight: '100vh', overflow: 'hidden' }}
          >
            <OpeningScene onNext={nextScene} />
          </motion.div>
        )}

        {scene === 1 && (
          <motion.div
            key="scene1"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            style={{ width: '100vw', height: '100vh', maxWidth: '100vw', maxHeight: '100vh', overflow: 'hidden' }}
          >
            <CarouselSection memories={MEMORIES} onNext={nextScene} />
          </motion.div>
        )}

        {scene === 2 && (
          <motion.div
            key="scene2"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            style={{ width: '100vw', height: '100vh', maxWidth: '100vw', maxHeight: '100vh', overflowY: 'auto', overflowX: 'hidden' }}
          >
            <EyesSection imageSrc={EYES_IMG} text={`Oh, these eyes…
Even through a picture, I feel myself getting lost in them. There’s something about them that pulls me in so effortlessly, like they know exactly how to hold my attention without trying.

But when I’m actually with you, it becomes impossible to look away. I find myself staring without realizing it, completely absorbed. And then comes my favorite part—the moment you notice me looking. The way you blush, smile shyly, and make those silly little expressions just to distract me and force me to look away. I love that about you more than I can explain.

I truly, genuinely adore you for that. For the way you make even the smallest moments feel warm and alive.

I feel incredibly lucky that these eyes chose me. That I get to see myself reflected in them, to feel seen and understood without a single word being spoken. Sometimes it feels unreal—like these eyes belong to another world altogether. Nothing I’ve seen compares to them, not even close.

I could keep looking into them endlessly, feeling lighter with every second, as if I’m floating somewhere far away from everything else. In those moments, everything slows down, and nothing else matters.

It just feels… heavenly.`} onNext={nextScene} />
          </motion.div>
        )}

        {scene === 3 && (
          <motion.div
            key="scene3"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            style={{ width: '100vw', height: '100vh', maxWidth: '100vw', maxHeight: '100vh', overflow: 'hidden' }}
          >
            <PauseSection onNext={nextScene} />
          </motion.div>
        )}

        {scene === 4 && (
          <motion.div
            key="scene4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            style={{ width: '100vw', height: '100vh', maxWidth: '100vw', maxHeight: '100vh', overflow: 'auto', overflowX: 'hidden' }}
          >
            <SurpriseSection />
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}

function App() {
  return (
    <SoundProvider>
      <AppContent />
    </SoundProvider>
  )
}

export default App

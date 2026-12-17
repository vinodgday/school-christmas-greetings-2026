import { useState } from 'react';
import { ChristmasCelebration } from './components/ChristmasCelebration';
import { ChristmasMessage } from './components/ChristmasMessage';
import { FamilyParentsSection } from './components/FamilyParentsSection';
import { FinalGreeting } from './components/FinalGreeting';
import { HeroSection } from './components/HeroSection';
import { Lightbox } from './components/Lightbox';
import { MusicPlayer } from './components/MusicPlayer';
import { Navbar } from './components/Navbar';
import { SchoolMemories } from './components/SchoolMemories';
import { Snowfall } from './components/Snowfall';

export default function App() {
  const [lightboxItem, setLightboxItem] = useState(null);

  return (
    <>
      <Snowfall />
      <Navbar />

      <main>
        <HeroSection onOpenLightbox={setLightboxItem} />
        <ChristmasMessage />
        <SchoolMemories onOpenLightbox={setLightboxItem} />
        <FamilyParentsSection onOpenLightbox={setLightboxItem} />
        <ChristmasCelebration />
      </main>

      <FinalGreeting />
      <MusicPlayer />
      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </>
  );
}

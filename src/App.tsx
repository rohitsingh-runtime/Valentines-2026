import { useState, useEffect } from 'react';
import IntroScene from './components/IntroScene';
import ProposalCard from './components/ProposalCard';
import CelebrationScene from './components/CelebrationScene';
import { useAudio } from './hooks/useAudio';

type Scene = 'intro' | 'proposal' | 'celebration';

function App() {
  const [currentScene, setCurrentScene] = useState<Scene>('intro');
  const [audioStarted, setAudioStarted] = useState(false);
  const { playBackgroundMusic, playHeartbeat, playCheer, increaseVolume } = useAudio();

  useEffect(() => {
    const startAudio = () => {
      if (!audioStarted) {
        playBackgroundMusic();
        setAudioStarted(true);
      }
    };

    document.addEventListener('click', startAudio);
    document.addEventListener('touchstart', startAudio);

    return () => {
      document.removeEventListener('click', startAudio);
      document.removeEventListener('touchstart', startAudio);
    };
  }, [audioStarted, playBackgroundMusic]);

  const handleIntroComplete = () => {
    setCurrentScene('proposal');
  };

  const handleYesClick = () => {
    playHeartbeat();
    playCheer();
    increaseVolume();
    setTimeout(() => {
      setCurrentScene('celebration');
    }, 800);
  };

  return (
    <div className="relative">
      {currentScene === 'intro' && <IntroScene onComplete={handleIntroComplete} />}
      {currentScene === 'proposal' && <ProposalCard onYes={handleYesClick} />}
      {currentScene === 'celebration' && <CelebrationScene />}
    </div>
  );
}

export default App;

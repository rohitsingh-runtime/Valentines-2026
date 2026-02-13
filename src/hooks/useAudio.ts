import { useEffect, useRef } from 'react';
import { Howl } from 'howler';

export function useAudio() {
  const bgMusicRef = useRef<Howl | null>(null);
  const heartbeatRef = useRef<Howl | null>(null);
  const cheerRef = useRef<Howl | null>(null);

  useEffect(() => {
    bgMusicRef.current = new Howl({
      src: ['https://assets.mixkit.co/music/preview/mixkit-romantic-piano-and-strings-332.mp3'],
      loop: true,
      volume: 0.3,
      html5: true,
    });

    heartbeatRef.current = new Howl({
      src: ['https://assets.mixkit.co/sfx/preview/mixkit-heart-beat-quick-2058.mp3'],
      volume: 0.5,
      html5: true,
    });

    cheerRef.current = new Howl({
      src: ['https://assets.mixkit.co/sfx/preview/mixkit-audience-light-applause-423.mp3'],
      volume: 0.6,
      html5: true,
    });

    return () => {
      bgMusicRef.current?.unload();
      heartbeatRef.current?.unload();
      cheerRef.current?.unload();
    };
  }, []);

  const playBackgroundMusic = () => {
    if (bgMusicRef.current && !bgMusicRef.current.playing()) {
      bgMusicRef.current.fade(0, 0.3, 2000);
      bgMusicRef.current.play();
    }
  };

  const playHeartbeat = () => {
    heartbeatRef.current?.play();
  };

  const playCheer = () => {
    cheerRef.current?.play();
  };

  const increaseVolume = () => {
    bgMusicRef.current?.fade(0.3, 0.6, 1000);
  };

  return {
    playBackgroundMusic,
    playHeartbeat,
    playCheer,
    increaseVolume,
  };
}

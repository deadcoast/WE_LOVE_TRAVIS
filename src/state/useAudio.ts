import { Howl } from 'howler';

const sounds: Record<string, Howl> = {
  boot: new Howl({ src: ['/sfx/boot.mp3'], volume: 0.5 }),
  hover: new Howl({ src: ['/sfx/hover.mp3'], volume: 0.25 }),
  accept: new Howl({ src: ['/sfx/accept.mp3'], volume: 0.35 }),
  error: new Howl({ src: ['/sfx/error.mp3'], volume: 0.35 }),
};

export const play = (key: keyof typeof sounds) => {
  const s = sounds[key];
  if (s && s.state() === 'loaded') s.play();
};

export const useAudio = () => ({ play });
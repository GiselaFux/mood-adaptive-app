import React, { useEffect, useRef, useState } from 'react';
import MoodPicker from './components/MoodPicker';
import LetterMatch from './components/LetterMatch';
import NumberCount from './components/NumberCount';
import { MOODS } from './data/moods';

export default function App() {
  const [mood, setMood] = useState(() => localStorage.getItem('mood') || 'calm');
  const [musicOn, setMusicOn] = useState(() => localStorage.getItem('musicOn') === 'true' || false);
  const [volume, setVolume] = useState(() => parseFloat(localStorage.getItem('volume')) || 0.5);
  const [game, setGame] = useState('letters');
  const [level, setLevel] = useState(() => parseInt(localStorage.getItem('level')) || 1);
  const audioRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('mood', mood);
    localStorage.setItem('musicOn', musicOn);
    localStorage.setItem('volume', volume);
    localStorage.setItem('level', level);
  }, [mood, musicOn, volume, level]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      if (musicOn) {
        audioRef.current.play().catch(() => {});
      } else {
        audioRef.current.pause();
      }
    }
  }, [musicOn, mood, volume]);

  const theme = MOODS[mood] || MOODS.calm;

  return (
    <div className={`min-h-screen p-4 ${theme.palette.bg} transition-colors duration-500`}>
      <audio ref={audioRef} src={theme.music} loop aria-hidden />

      <header className="max-w-3xl mx-auto text-center mb-6">
        <h1 className="text-2xl font-bold mb-2">Compañero de Letras y Números</h1>
        <p className="mb-4">Seleccioná cómo te sentís y la app se adaptará para acompañarte.</p>

        <MoodPicker current={mood} onChange={setMood} />

        <div className="mt-3 flex justify-center gap-4 items-center">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={musicOn}
              onChange={(e) => setMusicOn(e.target.checked)}
            />{' '}
            Música
          </label>
          <label className="flex items-center gap-2">
            Volumen
            <input
              aria-label="Volumen"
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
            />
          </label>
          <label className="flex items-center gap-2">
            Juego
            <select value={game} onChange={(e) => setGame(e.target.value)}>
              <option value="letters">Letras</option>
              <option value="numbers">Números</option>
            </select>
          </label>
        </div>
      </header>

      <main className="max-w-3xl mx-auto">
        <div className={`p-4 rounded-2xl shadow-md ${theme.palette.card}`}>
          {game === 'letters' ? (
            <LetterMatch level={level} mood={mood} onSuccess={() => setLevel((l) => l + 1)} />
          ) : (
            <NumberCount level={level} mood={mood} onSuccess={() => setLevel((l) => l + 1)} />
          )}
        </div>

        <footer className="mt-6 text-sm text-center opacity-80">
          <p>Progreso guardado localmente • Ideal para pruebas de usuario</p>
        </footer>
      </main>
    </div>
  );
}

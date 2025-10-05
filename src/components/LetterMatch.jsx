import React, { useEffect, useState } from 'react';
import { LETTERS } from '../data/letters';
import { randomLetter, makeOptions } from '../utils/random';
import { MOODS } from '../data/moods';

export default function LetterMatch({ level, mood, onSuccess }) {
  const [target, setTarget] = useState(() => randomLetter(level, LETTERS));
  const [options, setOptions] = useState(() => makeOptions(target, LETTERS));
  const [feedback, setFeedback] = useState(null);
  const [selected, setSelected] = useState(null);

  const theme = MOODS[mood] || MOODS.calm;

  useEffect(() => {
    const newTarget = randomLetter(level, LETTERS);
    setTarget(newTarget);
    setOptions(makeOptions(newTarget, LETTERS));
    setFeedback(null);
    setSelected(null);
  }, [level]);

  function pick(opt) {
    setSelected(opt);
    if (opt === target) {
      setFeedback('correct');
      const newTarget = randomLetter(level, LETTERS);
      setTimeout(() => {
        setFeedback(null);
        setSelected(null);
        setTarget(newTarget);
        setOptions(makeOptions(newTarget, LETTERS));
        onSuccess();
      }, 700);
    } else {
      setFeedback('wrong');
      setTimeout(() => setFeedback(null), 700);
    }
  }

  return (
    <section aria-label="Juego de letras">
      <h2 className="text-xl font-semibold mb-2">Seleccioná la letra: </h2>

      <div className={`text-6xl mb-4 p-4 rounded-lg inline-block transform transition duration-500 ${feedback === 'correct' ? 'scale-110' : ''}`}>{target}</div>

      <div className="grid grid-cols-2 gap-3">
        {options.map((o) => {
          const isSelected = selected === o;
          const correctNow = feedback === 'correct' && isSelected;
          const wrongNow = feedback === 'wrong' && isSelected;
          const btnBase = `p-4 rounded-lg shadow-md focus:outline-none transform transition-transform duration-200 ${theme.button}`;
          const dynamic = correctNow ? 'bg-green-200 scale-110 animate-bounce' : wrongNow ? 'bg-red-200 animate-shake' : 'hover:scale-105';
          return (
            <button
              key={o}
              onClick={() => pick(o)}
              className={`${btnBase} ${dynamic}`}
              aria-label={`Opción ${o}`}
            >
              <span className="text-3xl">{o}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4">
        <small>Nivel {level}</small>
      </div>
    </section>
  );
}

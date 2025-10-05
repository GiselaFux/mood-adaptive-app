/* import React, { useEffect, useState } from 'react';
import { MOODS } from '../data/moods';

export default function NumberCount({ level, mood, onSuccess }) {
  const [target, setTarget] = useState(() => Math.min(10, 1 + Math.floor(Math.random() * (1 + level))));
  const [selectedSet, setSelectedSet] = useState(new Set());
  const [feedback, setFeedback] = useState(null);

  const theme = MOODS[mood] || MOODS.calm;

  useEffect(() => {
    setTarget(Math.min(10, 1 + Math.floor(Math.random() * (1 + level))));
    setSelectedSet(new Set());
    setFeedback(null);
  }, [level]); 




  function toggleItem(i) {
    setSelectedSet(prev => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i); else next.add(i);
      return next;
    });
  }

  function submit(opt) {
    const count = selectedSet.size;
    if (count === target) {
      setFeedback('correct');
      setTimeout(() => {
        setFeedback(null);
        onSuccess();
        setSelectedSet(new Set());
        setTarget(Math.min(10, 1 + Math.floor(Math.random() * (1 + level))));
      }, 700);
    } else {
      setFeedback('wrong');
      setTimeout(() => setFeedback(null), 700);
    }
  }

  const items = new Array(10).fill(0).map((_, i) => i + 1);

  return (
    <section aria-label="Juego de números">
      <h2 className="text-xl font-semibold mb-2">Seleccioná la cantidad correcta: {target}</h2>
      <div className="flex flex-wrap gap-2 mb-3">
        {items.map((i) => {
          const selected = selectedSet.has(i);
          const btn = `p-3 rounded-lg w-12 h-12 flex items-center justify-center transform transition-transform duration-200 ${selected ? 'scale-110' : ''} ${theme.button}`;
          return (
            <button key={i} onClick={() => toggleItem(i)} className={btn} aria-pressed={selected}>
              {i}
            </button>
          );
        })}
      </div>

      <button onClick={submit} className="mt-2 p-3 rounded-lg bg-blue-500 text-white">Enviar</button>

      {feedback === 'correct' && <div className="mt-3 text-green-600">¡Bien hecho!</div>}
      {feedback === 'wrong' && <div className="mt-3 text-red-600">Intentá de nuevo</div>}

      <div className="mt-4">
        <small>Nivel {level}</small>
      </div>
    </section>
  );
}
 */
import React, { useEffect, useState } from 'react';
import { MOODS } from '../data/moods';

export default function NumberCount({ level, mood, onSuccess }) {
  const [target, setTarget] = useState(() =>
    Math.min(10, 1 + Math.floor(Math.random() * (1 + level)))
  );
  const [selectedSet, setSelectedSet] = useState(new Set());
  const [feedback, setFeedback] = useState(null);

  const theme = MOODS[mood] || MOODS.calm;

  useEffect(() => {
    setTarget(Math.min(10, 1 + Math.floor(Math.random() * (1 + level))));
    setSelectedSet(new Set());
    setFeedback(null);
  }, [level]);

  function toggleItem(i) {
    setSelectedSet(prev => {
      const next = new Set();
      // ✅ solo permitimos UN número seleccionado
      if (!prev.has(i)) {
        next.add(i);
      }
      return next;
    });
  }

  function submit() {
    if (selectedSet.size === 1) {
      const chosen = Array.from(selectedSet)[0];
      if (chosen === target) {
        setFeedback('correct');
        setTimeout(() => {
          setFeedback(null);
          onSuccess();
          setSelectedSet(new Set());
          setTarget(Math.min(10, 1 + Math.floor(Math.random() * (1 + level))));
        }, 700);
        return;
      }
    }
    setFeedback('wrong');
    setTimeout(() => setFeedback(null), 700);
  }

  const items = new Array(10).fill(0).map((_, i) => i + 1);

  return (
    <section aria-label="Juego de números">
      <h2 className="text-xl font-semibold mb-2">
        Seleccioná el número correcto: {target}
      </h2>

      <div className="flex flex-wrap gap-2 mb-3">
        {items.map((i) => {
          const selected = selectedSet.has(i);
          const btn = `p-3 rounded-lg w-12 h-12 flex items-center justify-center transform transition-transform duration-200 ${
            selected ? 'scale-110' : ''
          } ${theme.button}`;
          return (
            <button
              key={i}
              onClick={() => toggleItem(i)}
              className={btn}
              aria-pressed={selected}
            >
              {i}
            </button>
          );
        })}
      </div>

      <button
        onClick={submit}
        className="mt-2 p-3 rounded-lg bg-blue-500 text-white"
      >
        Enviar
      </button>

      {feedback === 'correct' && (
        <div className="mt-3 text-green-600">¡Bien hecho!</div>
      )}
      {feedback === 'wrong' && (
        <div className="mt-3 text-red-600">Intentá de nuevo</div>
      )}

      <div className="mt-4">
        <small>Nivel {level}</small>
      </div>
    </section>
  );
}

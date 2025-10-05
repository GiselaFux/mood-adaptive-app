import React from 'react';
 import { MOODS, MOOD_EMOJI } from '../data/moods'; 
/* import { MOODS } from "../data/moods"; */

export default function MoodPicker({ current, onChange }) {
  return (
    <div className="flex justify-center gap-3" role="tablist" aria-label="Seleccionar estado de ánimo">
      {Object.keys(MOODS).map((m) => (
        <button
          key={m}
          onClick={() => onChange(m)}
          aria-pressed={current === m}
          className={`p-3 rounded-xl focus:outline-none focus:ring-2 ${current === m ? 'ring-4 ring-offset-2' : ''}`}
          title={MOODS[m].label}
        >
          <span className="text-xl" aria-hidden>
            {MOOD_EMOJI[m]}
          </span>
          <div className="sr-only">{MOODS[m].label}</div>
        </button>
      ))}
    </div>
  );
}

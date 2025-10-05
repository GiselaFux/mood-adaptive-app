export const MOODS = {
  happy: {
    label: 'Alegre',
    palette: { bg: 'bg-yellow-100', card: 'bg-yellow-50' },
    button: 'bg-yellow-200 text-yellow-900 hover:bg-yellow-300',
    music: '/audio/happy.mp3',
    motion: 'high'
  },
  calm: {
    label: 'Tranquilo',
    palette: { bg: 'bg-sky-50', card: 'bg-sky-100' },
    button: 'bg-sky-200 text-sky-900 hover:bg-sky-300',
    music: '/audio/calm.mp3',
    motion: 'low'
  },
  sad: {
    label: 'Triste',
    palette: { bg: 'bg-indigo-50', card: 'bg-indigo-100' },
    button: 'bg-indigo-200 text-indigo-900 hover:bg-indigo-300',
    music: '/audio/uplift_gentle.mp3',
    motion: 'low'
  },
  angry: {
    label: 'Enojado',
    palette: { bg: 'bg-emerald-50', card: 'bg-emerald-100' },
    button: 'bg-emerald-200 text-emerald-900 hover:bg-emerald-300',
    music: '/audio/soothing.mp3',
    motion: 'low'
  },
  tired: {
    label: 'Cansado',
    palette: { bg: 'bg-gray-50', card: 'bg-gray-100' },
    button: 'bg-gray-200 text-gray-900 hover:bg-gray-300',
    music: '/audio/soft.mp3',
    motion: 'minimal'
  },
};
export const MOOD_EMOJI = {
happy: '😀',
calm: '🙂',
sad: '😢',
angry: '😠',
tired: '😴',
};
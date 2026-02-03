import { Question } from './types';

export const QUIZ_QUESTIONS: Question[] = [
  {
    id: 1,
    imageEmoji: "📖",
    imageUrl: "https://i.postimg.cc/BbVxKZLj/Gemini-Generated-Image-c8sqakc8sqakc8sq.png",
    title: "Cuando lees la Biblia, ¿qué describe mejor tu experiencia actual?",
    options: [
      { id: 'a', emoji: "📖", text: "Leo, pero muchas partes no las entiendo" },
      { id: 'b', emoji: "😕", text: "Entiendo algunas cosas, pero no sé cómo aplicarlas" },
      { id: 'c', emoji: "⏳", text: "Me esfuerzo, pero termino abandonando" },
      { id: 'd', emoji: "🙏", text: "Siento que Dios habla, pero no siempre comprendo el mensaje" }
    ]
  },
  {
    id: 2,
    imageEmoji: "🧩",
    imageUrl: "https://i.postimg.cc/KYDB5D3y/Gemini-Generated-Image-tmabzutmabzutmab.png",
    title: "¿Cómo te sientes después de terminar tu tiempo de lectura?",
    options: [
      { id: 'a', emoji: "😐", text: "Igual que antes, sin cambios profundos" },
      { id: 'b', emoji: "🌫️", text: "Confundido por versículos difíciles" },
      { id: 'c', emoji: "😴", text: "Cansado o con sueño" },
      { id: 'd', emoji: "✨", text: "Inspirado, pero se me olvida rápido" }
    ]
  },
  {
    id: 3,
    imageEmoji: "🗺️",
    imageUrl: "https://i.postimg.cc/QxZ1KMMC/Gemini-Generated-Image-mv1emv1emv1emv1e.png",
    title: "Si tuvieras que explicar el contexto histórico de lo que leíste hoy...",
    options: [
      { id: 'a', emoji: "😶", text: "No podría hacerlo" },
      { id: 'b', emoji: "🤏", text: "Podría dar una idea vaga" },
      { id: 'c', emoji: "📚", text: "Necesitaría buscar en Google primero" },
      { id: 'd', emoji: "🗣️", text: "Lo explicaría con confianza (rara vez)" }
    ]
  },
  {
    id: 4,
    imageEmoji: "🎯",
    imageUrl: "https://i.postimg.cc/xTjjZrxp/Gemini-Generated-Image-ukfo3dukfo3dukfo.png",
    title: "¿Cuál es tu mayor obstáculo ahora mismo?",
    options: [
      { id: 'a', emoji: "⏰", text: "Falta de tiempo y constancia" },
      { id: 'b', emoji: "🧠", text: "Falta de comprensión profunda" },
      { id: 'c', emoji: "🥱", text: "Me aburro o me distraigo fácil" },
      { id: 'd', emoji: "🚶", text: "No sé por dónde empezar" }
    ]
  },
  {
    id: 5,
    imageEmoji: "🔥",
    imageUrl: "https://i.postimg.cc/kGpHwthJ/Gemini-Generated-Image-j598fxj598fxj598.png",
    title: "¿Qué es lo que más deseas lograr espiritualmente este año?",
    options: [
      { id: 'a', emoji: "👂", text: "Escuchar la voz de Dios claramente" },
      { id: 'b', emoji: "💡", text: "Entender los misterios bíblicos" },
      { id: 'c', emoji: "💪", text: "Tener una disciplina inquebrantable" },
      { id: 'd', emoji: "❤️", text: "Enamorarme de la Palabra otra vez" }
    ]
  }
];

export const COLOR_PALETTE = {
  orange500: '#f97316',
  orange600: '#ea580c',
  yellowGlow: '#fbbf24',
};
export interface Option {
  id: string;
  emoji: string;
  text: string;
}

export interface Question {
  id: number;
  imageEmoji: string;
  imageUrl: string;
  title: string;
  options: Option[];
}

export type QuizState = 'HERO' | 'QUIZ' | 'LOADING' | 'RESULT' | 'PITCH';

export interface Diagnosis {
  insight: string;
  score: number;
}

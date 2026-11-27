// Learning content lives in code: one file per module in ./modules.
// Text fields support **bold** and line breaks (\n).

export interface ContentSection {
  type: 'text' | 'tip';
  content: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonContent {
  slug: string;
  title: string;
  description: string;
  /** Minutes. */
  estimatedTime: number;
  sections: ContentSection[];
  quiz: QuizQuestion[];
}

export interface ModuleContent {
  slug: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  lessons: LessonContent[];
}

export interface GlossaryTerm {
  term: string;
  definition: string;
  category: string;
}

// Interactive simulation engine — shared types.
// A scenario is a realistic, guided task inside a simulated app environment.
// Each step requires the learner to perform the CORRECT interaction on the
// CORRECT element; wrong interactions produce a gentle nudge, never progress.

export type SimApp =
  | 'outlook'
  | 'explorer'
  | 'chrome'
  | 'word'
  | 'excel'
  | 'keep'
  | 'printer'
  | 'facebook'
  | 'instagram'
  | 'store'
  | 'spotify'
  | 'ai'
  | 'security';

export type SimActionType = 'click' | 'dblclick' | 'type' | 'drag';

export interface SimStep {
  // Human instruction shown in the guidance panel (supports **bold**).
  instruction: string;
  // Extra contextual hint revealed via the "Preciso de ajuda" button.
  hint?: string;
  // The element id the learner must interact with (surface vocabulary).
  target: string;
  action: SimActionType;
  // For 'type' steps: the text the learner must enter (matched loosely).
  expectText?: string;
  // For 'drag' steps: the element id to drop onto.
  dropTarget?: string;
  // Feedback shown after the step is done correctly.
  success: string;
}

export interface SimScenario {
  id: string;
  app: SimApp;
  title: string;
  goal: string;
  difficulty: 1 | 2 | 3; // 1 = básico, 2 = intermédio, 3 = avançado
  // Free-form initial data for the surface (emails, files, cells, ...).
  data?: Record<string, any>;
  steps: SimStep[];
}

export interface SurfaceProps {
  scenario: SimScenario;
  stepIndex: number;
  fullName: string;
  firstName: string;
  initials: string;
  email: string;
  // Call when the learner performs the current step correctly.
  onCorrect: () => void;
  // Call when the learner interacts with the wrong element / wrong input.
  onWrong: (message?: string) => void;
  completed: boolean;
}

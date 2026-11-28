// Interactive simulation engine — shared types.
// A scenario is a realistic, guided task inside a faithful copy of a real app.
// Each step requires the learner to perform the CORRECT interaction (the same
// gesture as in real life) on the CORRECT element; wrong interactions produce
// a gentle nudge, never progress. See docs/SIMULATIONS.md.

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
  | 'security'
  | 'youtube'
  | 'onedrive'
  | 'big-tech'
  | 'win11-desktop';

/**
 * - click / dblclick / rightclick: mouse gestures on `target`.
 * - longpress: holding a touch target until it is selected.
 * - type: text typed into `target` must contain `expectText` (loose match).
 * - key: keyboard key or shortcut on `target` (e.g. 'Enter', 'F2', 'Ctrl+C').
 *   Use target 'window' for shortcuts that work anywhere in the app.
 * - drag: drag `target` and drop it on `dropTarget`.
 */
export type SimActionType = 'click' | 'dblclick' | 'rightclick' | 'longpress' | 'type' | 'key' | 'drag';

/** Official help for a scenario, shown under "Tenho dúvidas". */
export interface SimHelpLink {
  label: string;
  url: string;
  kind: 'video' | 'article';
}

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
  // For 'key' steps: the key or shortcut, e.g. 'Enter', 'Delete', 'Ctrl+C'.
  key?: string;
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
  // Official articles / videos explaining the same task in the real app.
  help?: SimHelpLink[];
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

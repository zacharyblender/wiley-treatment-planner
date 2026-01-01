// --- Interfaces (Based on PRD Section 8 & 5) ---

export interface Intervention {
  id: string;
  label: string;
  modality: string; // e.g., "CBT", "Response Prevention"
}

export interface ShortTermObjective {
  id: string;
  label: string; // Text with variable placeholder if needed
  hasVariable: boolean; // Triggers the text input in UI
  variablePlaceholder?: string; // Hint text for the input (e.g., "3 nights per week")
  interventions: Intervention[]; // Children of ST Obj
}

export interface LongTermGoal {
  id: string;
  label: string;
  defaultTargetDays: number; // Default 90 days
  objectives: ShortTermObjective[]; // Children of LT Goal
}

export interface BehavioralDefinition {
  id: string;
  label: string;
}

export interface Problem {
  id: string;
  label: string;
  definitions: BehavioralDefinition[]; // Children of Problem
  goals: LongTermGoal[]; // Children of Problem
}
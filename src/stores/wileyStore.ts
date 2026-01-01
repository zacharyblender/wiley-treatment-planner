import { perinatalLibrary } from '../data/perinatal-library';
import { Problem, BehavioralDefinition, LongTermGoal, ShortTermObjective, Intervention } from '../types/wiley';

// Define the state structure
export interface WileyState {
  selectedProblemId: string | null;
  selectedDefinitionIds: string[];
  selectedGoalId: string | null;
  selectedObjectiveIds: string[];
  objectiveVariables: Record<string, string>; // Maps objective ID to user input value
  selectedInterventionIds: string[];
  targetDate: Date | null;
}
import { createContext, useContext, useReducer, ReactNode } from 'react';
import { perinatalLibrary } from '../data/perinatal-library';
import { Problem, BehavioralDefinition, LongTermGoal, ShortTermObjective, Intervention } from '../types/wiley';
import { WileyState } from './wileyStore';

// Define action types
type WileyAction =
  | { type: 'SELECT_PROBLEM'; payload: string }
  | { type: 'TOGGLE_DEFINITION'; payload: string }
  | { type: 'SELECT_GOAL'; payload: string }
  | { type: 'TOGGLE_OBJECTIVE'; payload: string }
  | { type: 'SET_OBJECTIVE_VARIABLE'; payload: { objectiveId: string; value: string } }
  | { type: 'TOGGLE_INTERVENTION'; payload: string }
  | { type: 'SET_TARGET_DATE'; payload: Date }
  | { type: 'RESET_ALL' };

// Initial state
const initialState: WileyState = {
  selectedProblemId: null,
  selectedDefinitionIds: [],
  selectedGoalId: null,
  selectedObjectiveIds: [],
  objectiveVariables: {},
  selectedInterventionIds: [],
  targetDate: null,
};

// Reducer function
const wileyReducer = (state: WileyState, action: WileyAction): WileyState => {
  switch (action.type) {
    case 'SELECT_PROBLEM':
      // When problem changes, reset all downstream selections
      return {
        ...state,
        selectedProblemId: action.payload,
        selectedDefinitionIds: [],
        selectedGoalId: null,
        selectedObjectiveIds: [],
        objectiveVariables: {},
        selectedInterventionIds: [],
        targetDate: null,
      };

    case 'TOGGLE_DEFINITION':
      const defId = action.payload;
      const isCurrentlySelected = state.selectedDefinitionIds.includes(defId);
      return {
        ...state,
        selectedDefinitionIds: isCurrentlySelected
          ? state.selectedDefinitionIds.filter((id: string) => id !== defId)
          : [...state.selectedDefinitionIds, defId],
      };

    case 'SELECT_GOAL':
      return {
        ...state,
        selectedGoalId: action.payload,
      };

    case 'TOGGLE_OBJECTIVE':
      const objId = action.payload;
      const isObjCurrentlySelected = state.selectedObjectiveIds.includes(objId);
      const newState = { ...state };
      
      if (isObjCurrentlySelected) {
        // Remove objective and its variable
        newState.selectedObjectiveIds = state.selectedObjectiveIds.filter((id: string) => id !== objId);
        delete newState.objectiveVariables[objId];
        // Also remove any interventions associated with this objective
        const problem = perinatalLibrary.find(p => p.id === state.selectedProblemId);
        if (problem) {
          const goal = problem.goals.find(g => g.id === state.selectedGoalId);
          if (goal) {
            const objective = goal.objectives.find(o => o.id === objId);
            if (objective) {
              newState.selectedInterventionIds = state.selectedInterventionIds.filter(
                (id: string) => !objective.interventions.some((i: Intervention) => i.id === id)
              );
            }
          }
        }
      } else {
        // Add objective
        newState.selectedObjectiveIds = [...state.selectedObjectiveIds, objId];
      }
      
      return newState;

    case 'SET_OBJECTIVE_VARIABLE':
      return {
        ...state,
        objectiveVariables: {
          ...state.objectiveVariables,
          [action.payload.objectiveId]: action.payload.value,
        },
      };

    case 'TOGGLE_INTERVENTION':
      const intId = action.payload;
      const isIntCurrentlySelected = state.selectedInterventionIds.includes(intId);
      return {
        ...state,
        selectedInterventionIds: isIntCurrentlySelected
          ? state.selectedInterventionIds.filter((id: string) => id !== intId)
          : [...state.selectedInterventionIds, intId],
      };

    case 'SET_TARGET_DATE':
      return {
        ...state,
        targetDate: action.payload,
      };

    case 'RESET_ALL':
      return initialState;

    default:
      return state;
  }
};

// Create context
const WileyContext = createContext<{
  state: WileyState;
  dispatch: React.Dispatch<WileyAction>;
  isValidPlan: boolean;
} | undefined>(undefined);

// Provider component
export const WileyProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(wileyReducer, initialState);
  
  // Calculate if plan is valid
  const isValidPlan = 
    state.selectedGoalId !== null && 
    state.selectedDefinitionIds.length >= 2 && 
    state.selectedObjectiveIds.length >= 2 && 
    state.selectedInterventionIds.length >= 2;

  return (
    <WileyContext.Provider value={{ state, dispatch, isValidPlan }}>
      {children}
    </WileyContext.Provider>
  );
};

// Custom hook to use the store
export const useWileyStore = () => {
  const context = useContext(WileyContext);
  if (!context) {
    throw new Error('useWileyStore must be used within a WileyProvider');
  }
  return context;
};
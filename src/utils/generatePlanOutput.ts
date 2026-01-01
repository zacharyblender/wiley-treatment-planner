import { WileyState } from '../stores/wileyStore';
import { perinatalLibrary } from '../data/perinatal-library';

export const generatePlanOutput = (state: WileyState): string => {
  // Get selected problem
  const problem = perinatalLibrary.find(p => p.id === state.selectedProblemId);
  if (!problem) return '';

  // Get selected goal
  const goal = problem.goals.find(g => g.id === state.selectedGoalId);
  if (!goal) return '';

  // Get selected definitions
  const selectedDefinitions = problem.definitions.filter(def => 
    state.selectedDefinitionIds.includes(def.id)
  );

  // Get selected objectives
  const selectedObjectives = goal.objectives.filter(obj => 
    state.selectedObjectiveIds.includes(obj.id)
  );

  // Get selected interventions
  const selectedInterventions = selectedObjectives.flatMap(obj => 
    obj.interventions.filter(intervention => 
      state.selectedInterventionIds.includes(intervention.id)
    )
  );

  // Format target date
  const targetDate = state.targetDate 
    ? state.targetDate.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric', year: 'numeric' })
    : '90 days';

  // Build the output string
  let output = '';

  // Problem section
  output += `PROBLEM: ${problem.label.toUpperCase()}\n`;
  
  // Definitions
  output += 'Definitions:\n';
  selectedDefinitions.forEach(def => {
    output += `${def.label}\n`;
  });
  output += '\n';

  // Long-term goal
  output += `LONG-TERM GOAL:\n`;
  output += `${goal.label.replace('[TARGET_DATE]', targetDate)}\n\n`;

  // Short-term objectives and interventions
  selectedObjectives.forEach((obj, index) => {
    // Replace variable placeholder with user input
    const objectiveText = obj.label.replace('{variable}', state.objectiveVariables[obj.id] || '');
    
    output += `SHORT-TERM OBJECTIVE ${index + 1}:\n`;
    output += `${objectiveText} by ${targetDate}.\n`;
    
    // Find interventions for this objective that are selected
    const objInterventions = obj.interventions.filter(intervention => 
      state.selectedInterventionIds.includes(intervention.id)
    );
    
    objInterventions.forEach((intervention, intIndex) => {
      output += `INTERVENTION ${index + 1}.${intIndex + 1}:\n`;
      output += `${intervention.label}\n`;
    });
    
    output += '\n';
  });

  // Plan details
  output += `PLAN DETAILS:\n`;
  output += `Frequency: 1x Weekly (45 mins).\n`;
  output += `Modality: Individual Therapy.`;

  return output;
};
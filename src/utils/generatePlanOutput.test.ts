import { generatePlanOutput } from './generatePlanOutput';

// Mock state for testing
const mockState = {
  selectedProblemId: 'prob_ppa',
  selectedDefinitionIds: ['def_check', 'def_sleep'],
  selectedGoalId: 'goal_restorative_sleep',
  selectedObjectiveIds: ['obj_reduce_checking', 'obj_cognitive_distortions'],
  objectiveVariables: {
    'obj_reduce_checking': '1x',
    'obj_sleep_hygiene': '3 nights per week'
  },
  selectedInterventionIds: ['int_response_prevention', 'int_cbt_challenge'],
  targetDate: new Date('2026-03-30')
};

describe('generatePlanOutput', () => {
  test('should generate a properly formatted treatment plan', () => {
    const output = generatePlanOutput(mockState);
    
    // Check that the output contains the expected sections
    expect(output).toContain('PROBLEM: ANXIETY - PERINATAL');
    expect(output).toContain('Definitions:');
    expect(output).toContain('Excessive checking behaviors regarding infant safety');
    expect(output).toContain('Sleep disturbance unrelated to infant feeding needs');
    expect(output).toContain('LONG-TERM GOAL:');
    expect(output).toContain('Client will eliminate compulsive checking behaviors to allow for restorative sleep and daily functioning.');
    expect(output).toContain('SHORT-TERM OBJECTIVE 1:');
    expect(output).toContain('Client will reduce frequency of checking infant\'s breathing from 20x/night to 1x per night.');
    expect(output).toContain('INTERVENTION 1.1:');
    expect(output).toContain('Clinician will teach "Response Prevention" techniques');
    expect(output).toContain('PLAN DETAILS:');
    expect(output).toContain('Frequency: 1x Weekly (45 mins).');
    expect(output).toContain('Modality: Individual Therapy.');
  });

  test('should handle missing problem', () => {
    const emptyState = {
      ...mockState,
      selectedProblemId: null
    };
    
    const output = generatePlanOutput(emptyState);
    expect(output).toBe('');
  });

  test('should handle missing goal', () => {
    const emptyState = {
      ...mockState,
      selectedGoalId: null
    };
    
    const output = generatePlanOutput(emptyState);
    expect(output).toBe('');
  });

  test('should replace variable placeholders with user input', () => {
    const stateWithVariables = {
      ...mockState,
      selectedObjectiveIds: ['obj_reduce_checking'],
      objectiveVariables: {
        'obj_reduce_checking': '2x'
      },
      selectedInterventionIds: ['int_response_prevention']
    };
    
    const output = generatePlanOutput(stateWithVariables);
    expect(output).toContain('Client will reduce frequency of checking infant\'s breathing from 20x/night to 2x per night.');
  });

  test('should format date correctly', () => {
    const dateState = {
      ...mockState,
      targetDate: new Date('2026-03-30')
    };
    
    const output = generatePlanOutput(dateState);
    expect(output).toContain('by 3/30/2026');
  });
});
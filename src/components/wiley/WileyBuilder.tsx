import React, { useState } from 'react';
import { useWileyStore } from '../../stores/WileyContext';
import { perinatalLibrary } from '../../data/perinatal-library';
import { ObjectiveInput } from './ObjectiveInput';
import { generatePlanOutput } from '../../utils/generatePlanOutput';

export const WileyBuilder: React.FC = () => {
  const { state, dispatch, isValidPlan } = useWileyStore();
  
  // Get selected problem data
  const selectedProblem = perinatalLibrary.find(p => p.id === state.selectedProblemId);
  const selectedGoal = selectedProblem?.goals.find(g => g.id === state.selectedGoalId);
  
  // Get selected objectives with their data
  const selectedObjectives = selectedGoal?.objectives.filter(obj => 
    state.selectedObjectiveIds.includes(obj.id)
  ) || [];

  // Get selected interventions
  const selectedInterventions = selectedObjectives.flatMap(obj => 
    obj.interventions.filter(intervention => 
      state.selectedInterventionIds.includes(intervention.id)
    )
  );

  // Handle problem selection
  const handleProblemChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch({ type: 'SELECT_PROBLEM', payload: e.target.value });
  };

  // Handle definition toggle
  const handleDefinitionToggle = (id: string) => {
    dispatch({ type: 'TOGGLE_DEFINITION', payload: id });
  };

  // Handle goal selection
  const handleGoalChange = (id: string) => {
    dispatch({ type: 'SELECT_GOAL', payload: id });
  };

  // Handle objective toggle
  const handleObjectiveToggle = (id: string) => {
    dispatch({ type: 'TOGGLE_OBJECTIVE', payload: id });
  };

  // Handle intervention toggle
  const handleInterventionToggle = (id: string) => {
    dispatch({ type: 'TOGGLE_INTERVENTION', payload: id });
  };

  // Handle target date change
  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const date = e.target.value ? new Date(e.target.value) : new Date();
    dispatch({ type: 'SET_TARGET_DATE', payload: date });
  };

  // Set default date (90 days from now)
  const defaultDate = new Date();
  defaultDate.setDate(defaultDate.getDate() + 90);
  const defaultDateString = defaultDate.toISOString().split('T')[0];

  // Copy to clipboard function
  const handleCopyToClipboard = () => {
    const output = generatePlanOutput(state);
    navigator.clipboard.writeText(output);
    alert('Treatment plan copied to clipboard!');
  };

  // Get generated output for preview
  const generatedOutput = generatePlanOutput(state);

  return (
    <div className="wiley-builder">
      <h1>Phoenix Maternal Wiley Treatment Plan Builder</h1>
      
      {/* Problem Selection */}
      <div className="section">
        <h2>Select Problem</h2>
        <select 
          value={state.selectedProblemId || ''} 
          onChange={handleProblemChange}
          className="problem-selector"
        >
          <option value="">-- Select a Problem --</option>
          {perinatalLibrary.map(problem => (
            <option key={problem.id} value={problem.id}>
              {problem.label}
            </option>
          ))}
        </select>
      </div>

      {/* Definition List */}
      {selectedProblem && (
        <div className="section">
          <h2>Verify Definitions</h2>
          <p>Select at least 2 definitions:</p>
          {state.selectedDefinitionIds.length < 2 && (
            <p className="warning">Please select at least 2 definitions</p>
          )}
          <div className="definition-list">
            {selectedProblem.definitions.map(definition => (
              <label key={definition.id} className="definition-item">
                <input
                  type="checkbox"
                  checked={state.selectedDefinitionIds.includes(definition.id)}
                  onChange={() => handleDefinitionToggle(definition.id)}
                />
                {definition.label}
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Goal Selection */}
      {selectedProblem && (
        <div className="section">
          <h2>Select Long-Term Goal</h2>
          <div className="goal-list">
            {selectedProblem.goals.map(goal => (
              <label key={goal.id} className="goal-item">
                <input
                  type="radio"
                  name="goal"
                  checked={state.selectedGoalId === goal.id}
                  onChange={() => handleGoalChange(goal.id)}
                />
                {goal.label}
              </label>
            ))}
          </div>
          
          {/* Target Date */}
          <div className="date-picker">
            <label>
              Target Date:
              <input
                type="date"
                value={state.targetDate ? state.targetDate.toISOString().split('T')[0] : defaultDateString}
                onChange={handleDateChange}
              />
            </label>
          </div>
        </div>
      )}

      {/* Objective List */}
      {selectedGoal && (
        <div className="section">
          <h2>Select Short-Term Objectives</h2>
          <p>Select at least 2 objectives:</p>
          {state.selectedObjectiveIds.length < 2 && (
            <p className="warning">Please select at least 2 objectives</p>
          )}
          <div className="objective-list">
            {selectedGoal.objectives.map(objective => (
              <ObjectiveInput
                key={objective.id}
                objective={objective}
                isSelected={state.selectedObjectiveIds.includes(objective.id)}
                onToggle={handleObjectiveToggle}
                variableValue={state.objectiveVariables[objective.id] || ''}
                onVariableChange={(value) => 
                  dispatch({ 
                    type: 'SET_OBJECTIVE_VARIABLE', 
                    payload: { objectiveId: objective.id, value } 
                  })
                }
              />
            ))}
          </div>
        </div>
      )}

      {/* Intervention List */}
      {selectedGoal && (
        <div className="section">
          <h2>Select Interventions</h2>
          <p>Select at least 2 interventions:</p>
          {state.selectedInterventionIds.length < 2 && (
            <p className="warning">Please select at least 2 interventions</p>
          )}
          <div className="intervention-list">
            {selectedGoal.objectives.flatMap(obj => 
              obj.interventions.map(intervention => (
                <label key={intervention.id} className="intervention-item">
                  <input
                    type="checkbox"
                    checked={state.selectedInterventionIds.includes(intervention.id)}
                    onChange={() => handleInterventionToggle(intervention.id)}
                  />
                  <span className="modality-tag">[{intervention.modality}]</span> {intervention.label}
                </label>
              ))
            )}
          </div>
        </div>
      )}

      {/* Output Preview */}
      <div className="section">
        <h2>Generated Plan Preview</h2>
        <div className="output-preview">
          <pre>{generatedOutput}</pre>
        </div>
      </div>

      {/* Copy Button */}
      <div className="section">
        <button 
          onClick={handleCopyToClipboard} 
          disabled={!isValidPlan}
          className={`copy-button ${isValidPlan ? 'enabled' : 'disabled'}`}
        >
          Copy Treatment Plan to Clipboard
        </button>
        {!isValidPlan && (
          <p className="validation-message">
            Please select: 1 goal, at least 2 definitions, at least 2 objectives, and at least 2 interventions
          </p>
        )}
      </div>
    </div>
  );
};
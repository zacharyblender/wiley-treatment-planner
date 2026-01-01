import React from 'react';
import { ShortTermObjective } from '../../types/wiley';

interface ObjectiveInputProps {
  objective: ShortTermObjective;
  isSelected: boolean;
  onToggle: (id: string) => void;
  variableValue: string;
  onVariableChange: (value: string) => void;
}

export const ObjectiveInput: React.FC<ObjectiveInputProps> = ({
  objective,
  isSelected,
  onToggle,
  variableValue,
  onVariableChange
}) => {
  const handleCheckboxChange = () => {
    onToggle(objective.id);
  };

  const handleVariableChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onVariableChange(e.target.value);
  };

  return (
    <div className={`objective-item ${isSelected ? 'selected' : ''}`}>
      <label>
        <input
          type="checkbox"
          checked={isSelected}
          onChange={handleCheckboxChange}
        />
        {objective.label.includes('{variable}')
          ? objective.label.replace('{variable}',
              objective.hasVariable && isSelected
                ? variableValue || objective.variablePlaceholder || '{variable}'
                : '{variable}'
            )
          : objective.label
        }
      </label>

      {isSelected && objective.hasVariable && (
        <div className="variable-input-container">
          <input
            type="text"
            value={variableValue}
            onChange={handleVariableChange}
            placeholder={objective.variablePlaceholder}
            className="variable-input"
          />
        </div>
      )}
    </div>
  );
};
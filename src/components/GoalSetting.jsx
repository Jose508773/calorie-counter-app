import React, { useState } from 'react';
import { Target, Edit3, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { useCalorie } from '../contexts/CalorieContext.jsx';

const GoalSetting = ({ date }) => {
  const { getDayData, updateDayGoal, dailyGoal } = useCalorie();
  const [isEditing, setIsEditing] = useState(false);
  const [tempGoal, setTempGoal] = useState('');

  const dayData = getDayData(date);
  const currentGoal = dayData.goal;

  const handleEditStart = () => {
    setTempGoal(currentGoal.toString());
    setIsEditing(true);
  };

  const handleSave = () => {
    const newGoal = parseInt(tempGoal, 10);
    if (!isNaN(newGoal) && newGoal > 0) {
      updateDayGoal(date, newGoal);
    }
    setIsEditing(false);
    setTempGoal('');
  };

  const handleCancel = () => {
    setIsEditing(false);
    setTempGoal('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div className="bg-card rounded-lg border p-4 mb-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Target className="h-5 w-5 text-primary" />
          <span className="font-medium text-foreground">Daily Goal</span>
        </div>
        
        {!isEditing && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleEditStart}
            className="hover:bg-accent"
          >
            <Edit3 className="h-4 w-4" />
          </Button>
        )}
      </div>

      <div className="mt-3">
        {isEditing ? (
          <div className="flex items-center gap-2">
            <Input
              type="number"
              value={tempGoal}
              onChange={(e) => setTempGoal(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Enter calorie goal"
              className="flex-1"
              min="1"
              max="10000"
              autoFocus
            />
            <Button
              variant="default"
              size="sm"
              onClick={handleSave}
              disabled={!tempGoal || isNaN(parseInt(tempGoal, 10)) || parseInt(tempGoal, 10) <= 0}
            >
              <Check className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCancel}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <div className="text-2xl font-bold text-primary">
            {currentGoal.toLocaleString()} calories
          </div>
        )}
      </div>

      {!isEditing && (
        <div className="mt-2 text-sm text-muted-foreground">
          Click the edit button to change your goal for this day
        </div>
      )}
    </div>
  );
};

export default GoalSetting;

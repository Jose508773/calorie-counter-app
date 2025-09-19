import React, { useState } from 'react';
import { Plus, Trash2, Utensils } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { useCalorie } from '../contexts/CalorieContext.jsx';

const FoodEntry = ({ date }) => {
  const { getDayData, addFoodEntry, removeFoodEntry } = useCalorie();
  const [foodName, setFoodName] = useState('');
  const [calories, setCalories] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const dayData = getDayData(date);
  const entries = dayData.entries || [];

  const handleAddFood = () => {
    if (foodName.trim() && calories && !isNaN(parseInt(calories, 10))) {
      addFoodEntry(date, foodName.trim(), parseInt(calories, 10));
      setFoodName('');
      setCalories('');
      setIsAdding(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddFood();
    } else if (e.key === 'Escape') {
      setIsAdding(false);
      setFoodName('');
      setCalories('');
    }
  };

  const handleRemoveEntry = (entryId) => {
    removeFoodEntry(date, entryId);
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="bg-card rounded-lg border p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Utensils className="h-5 w-5 text-primary" />
          <span className="font-medium text-foreground">Food Entries</span>
        </div>
        
        {!isAdding && (
          <Button
            variant="default"
            size="sm"
            onClick={() => setIsAdding(true)}
            className="hover:bg-primary/90"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Food
          </Button>
        )}
      </div>

      {/* Add Food Form */}
      {isAdding && (
        <div className="mb-4 p-3 bg-accent/50 rounded-lg border">
          <div className="space-y-3">
            <Input
              type="text"
              placeholder="Food name (e.g., Apple, Chicken Breast)"
              value={foodName}
              onChange={(e) => setFoodName(e.target.value)}
              onKeyDown={handleKeyPress}
              autoFocus
            />
            <Input
              type="number"
              placeholder="Calories"
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
              onKeyDown={handleKeyPress}
              min="1"
              max="5000"
            />
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleAddFood}
                disabled={!foodName.trim() || !calories || isNaN(parseInt(calories, 10))}
                className="flex-1"
              >
                Add Entry
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setIsAdding(false);
                  setFoodName('');
                  setCalories('');
                }}
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Food Entries List */}
      <div className="space-y-2">
        {entries.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Utensils className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p>No food entries for this day</p>
            <p className="text-sm">Click "Add Food" to get started</p>
          </div>
        ) : (
          entries.map((entry) => (
            <div
              key={entry.id}
              className="flex items-center justify-between p-3 bg-accent/30 rounded-lg border hover:bg-accent/50 transition-colors"
            >
              <div className="flex-1">
                <div className="font-medium text-foreground">{entry.name}</div>
                <div className="text-sm text-muted-foreground">
                  {entry.calories} calories • {formatTime(entry.timestamp)}
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleRemoveEntry(entry.id)}
                className="text-destructive hover:text-destructive hover:bg-destructive/10"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))
        )}
      </div>

      {/* Total Calories */}
      {entries.length > 0 && (
        <div className="mt-4 pt-4 border-t">
          <div className="flex justify-between items-center">
            <span className="font-medium text-foreground">Total Calories:</span>
            <span className="text-xl font-bold text-primary">
              {entries.reduce((total, entry) => total + entry.calories, 0)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default FoodEntry;

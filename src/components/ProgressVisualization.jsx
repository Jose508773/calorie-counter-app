import React from 'react';
import { TrendingUp, TrendingDown, Target, AlertTriangle } from 'lucide-react';
import { useCalorie } from '../contexts/CalorieContext.jsx';

const ProgressVisualization = ({ date }) => {
  const { getCalorieProgress } = useCalorie();
  const progress = getCalorieProgress(date);

  const getProgressColor = () => {
    if (progress.isOverGoal) {
      return 'bg-destructive';
    } else if (progress.percentage >= 80) {
      return 'bg-yellow-500';
    } else if (progress.percentage >= 50) {
      return 'bg-primary';
    } else {
      return 'bg-green-500';
    }
  };

  const getProgressIcon = () => {
    if (progress.isOverGoal) {
      return <AlertTriangle className="h-5 w-5 text-destructive" />;
    } else if (progress.percentage >= 90) {
      return <TrendingUp className="h-5 w-5 text-yellow-600" />;
    } else {
      return <Target className="h-5 w-5 text-primary" />;
    }
  };

  const getStatusMessage = () => {
    if (progress.total === 0) {
      return "No calories logged yet today";
    } else if (progress.isOverGoal) {
      const excess = progress.total - progress.goal;
      return `${excess} calories over your goal`;
    } else if (progress.percentage >= 90) {
      return `Almost there! ${progress.remaining} calories remaining`;
    } else if (progress.percentage >= 50) {
      return `Good progress! ${progress.remaining} calories remaining`;
    } else {
      return `${progress.remaining} calories remaining`;
    }
  };

  return (
    <div className="bg-card rounded-lg border p-4">
      <div className="flex items-center gap-2 mb-4">
        {getProgressIcon()}
        <span className="font-medium text-foreground">Daily Progress</span>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-muted-foreground">
            {progress.total.toLocaleString()} / {progress.goal.toLocaleString()} calories
          </span>
          <span className="text-sm font-medium text-foreground">
            {Math.round(progress.percentage)}%
          </span>
        </div>
        
        <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ease-out ${getProgressColor()}`}
            style={{ width: `${Math.min(100, progress.percentage)}%` }}
          />
          {progress.isOverGoal && (
            <div
              className="h-full bg-destructive/30 transition-all duration-500 ease-out"
              style={{ 
                width: `${Math.min(100, ((progress.total - progress.goal) / progress.goal) * 100)}%`,
                marginTop: '-12px'
              }}
            />
          )}
        </div>
      </div>

      {/* Status Message */}
      <div className="text-sm text-muted-foreground mb-4">
        {getStatusMessage()}
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center p-3 bg-accent/30 rounded-lg">
          <div className="text-2xl font-bold text-primary">
            {progress.total.toLocaleString()}
          </div>
          <div className="text-xs text-muted-foreground">Consumed</div>
        </div>
        
        <div className="text-center p-3 bg-accent/30 rounded-lg">
          <div className={`text-2xl font-bold ${progress.isOverGoal ? 'text-destructive' : 'text-green-600'}`}>
            {progress.isOverGoal ? '+' : ''}{progress.isOverGoal ? (progress.total - progress.goal).toLocaleString() : progress.remaining.toLocaleString()}
          </div>
          <div className="text-xs text-muted-foreground">
            {progress.isOverGoal ? 'Over Goal' : 'Remaining'}
          </div>
        </div>
      </div>

      {/* Visual Indicators */}
      <div className="mt-4 flex justify-center">
        {progress.percentage === 0 && (
          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="w-2 h-2 bg-muted rounded-full"></div>
            <span className="text-xs">Ready to start</span>
          </div>
        )}
        
        {progress.percentage > 0 && progress.percentage < 50 && (
          <div className="flex items-center gap-2 text-green-600">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-xs">On track</span>
          </div>
        )}
        
        {progress.percentage >= 50 && progress.percentage < 90 && (
          <div className="flex items-center gap-2 text-primary">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
            <span className="text-xs">Good progress</span>
          </div>
        )}
        
        {progress.percentage >= 90 && !progress.isOverGoal && (
          <div className="flex items-center gap-2 text-yellow-600">
            <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
            <span className="text-xs">Almost there</span>
          </div>
        )}
        
        {progress.isOverGoal && (
          <div className="flex items-center gap-2 text-destructive">
            <div className="w-2 h-2 bg-destructive rounded-full animate-pulse"></div>
            <span className="text-xs">Over goal</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProgressVisualization;

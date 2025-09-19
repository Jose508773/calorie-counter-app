import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';

const Calendar = ({ selectedDate, onDateSelect, calorieData }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }

    return days;
  };

  const navigateMonth = (direction) => {
    setCurrentMonth(prev => {
      const newMonth = new Date(prev);
      newMonth.setMonth(prev.getMonth() + direction);
      return newMonth;
    });
  };

  const isToday = (date) => {
    if (!date) return false;
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isSelected = (date) => {
    if (!date || !selectedDate) return false;
    return date.toDateString() === selectedDate.toDateString();
  };

  const getDateKey = (date) => {
    if (!date) return '';
    return date.toISOString().split('T')[0];
  };

  const hasCalorieData = (date) => {
    if (!date || !calorieData) return false;
    const dateKey = getDateKey(date);
    return calorieData[dateKey] && calorieData[dateKey].entries.length > 0;
  };

  const getCalorieInfo = (date) => {
    if (!date || !calorieData) return null;
    const dateKey = getDateKey(date);
    const dayData = calorieData[dateKey];
    
    if (!dayData || !dayData.entries.length) return null;
    
    const consumed = dayData.entries.reduce((total, entry) => total + entry.calories, 0);
    const goal = dayData.goal || 2000;
    
    return { consumed, goal };
  };

  const days = getDaysInMonth(currentMonth);

  return (
    <div className="bg-card rounded-lg shadow-lg p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigateMonth(-1)}
          className="hover:bg-accent"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        
        <h2 className="text-2xl font-semibold text-foreground">
          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </h2>
        
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigateMonth(1)}
          className="hover:bg-accent"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Days of week header */}
      <div className="grid grid-cols-7 gap-2 mb-4">
        {daysOfWeek.map(day => (
          <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-2">
        {days.map((date, index) => (
          <div key={index} className="aspect-square">
            {date ? (
              <Button
                variant={isSelected(date) ? "default" : "ghost"}
                className={`
                  w-full h-full p-1 text-xs relative flex flex-col justify-between
                  ${isToday(date) ? 'ring-2 ring-primary ring-offset-2' : ''}
                  ${isSelected(date) ? 'bg-primary text-primary-foreground' : ''}
                  ${hasCalorieData(date) ? 'bg-accent/50' : ''}
                  hover:bg-accent transition-colors
                `}
                onClick={() => onDateSelect(date)}
              >
                <span className="font-medium">
                  {date.getDate()}
                </span>
                {(() => {
                  const calorieInfo = getCalorieInfo(date);
                  if (!calorieInfo) return null;
                  
                  const percentage = Math.min(100, (calorieInfo.consumed / calorieInfo.goal) * 100);
                  const isOverGoal = calorieInfo.consumed > calorieInfo.goal;
                  
                  return (
                    <div className="w-full">
                      {/* Progress bar */}
                      <div className="w-full h-1 bg-muted rounded-full mb-1 overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${
                            isOverGoal ? 'bg-red-500' : 
                            percentage >= 80 ? 'bg-yellow-500' : 
                            'bg-green-500'
                          }`}
                          style={{ width: `${Math.min(100, percentage)}%` }}
                        />
                      </div>
                      {/* Calorie text */}
                      <div className="text-[9px] leading-tight text-center">
                        <div className={`font-bold ${
                          isSelected(date) ? 'text-primary-foreground' : 
                          isOverGoal ? 'text-red-600' :
                          percentage >= 80 ? 'text-yellow-600' :
                          'text-green-600'
                        }`}>
                          {calorieInfo.consumed}
                        </div>
                        <div className={`${isSelected(date) ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                          /{calorieInfo.goal}
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </Button>
            ) : (
              <div className="w-full h-full"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calendar;

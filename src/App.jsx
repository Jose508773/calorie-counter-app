import React from 'react';
import { CalorieProvider, useCalorie } from './contexts/CalorieContext.jsx';
import Calendar from './components/Calendar.jsx';
import GoalSetting from './components/GoalSetting.jsx';
import FoodEntry from './components/FoodEntry.jsx';
import ProgressVisualization from './components/ProgressVisualization.jsx';
import './App.css';

function AppContent() {
  const { selectedDate, setSelectedDate, calorieData } = useCalorie();

  const handleDateSelect = (date) => {
    setSelectedDate(date);
  };

  const formatSelectedDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Calorie Counter
          </h1>
          <p className="text-muted-foreground">
            Track your daily nutrition and reach your goals
          </p>
        </header>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar Section */}
          <div className="lg:col-span-2">
            <Calendar
              selectedDate={selectedDate}
              onDateSelect={handleDateSelect}
              calorieData={calorieData}
            />
          </div>

          {/* Daily Summary Section */}
          <div className="lg:col-span-1 space-y-6">
            {/* Selected Date Header */}
            <div className="bg-card rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-semibold mb-2 text-foreground">
                {formatSelectedDate(selectedDate)}
              </h2>
              <p className="text-sm text-muted-foreground">
                Manage your nutrition for this day
              </p>
            </div>

            {/* Goal Setting */}
            <GoalSetting date={selectedDate} />

            {/* Progress Visualization */}
            <ProgressVisualization date={selectedDate} />

            {/* Food Entry */}
            <FoodEntry date={selectedDate} />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-muted-foreground">
          <p>
            Your data is stored locally in your browser and never leaves your device.
          </p>
        </footer>
      </div>
    </div>
  );
}

function App() {
  return (
    <CalorieProvider>
      <AppContent />
    </CalorieProvider>
  );
}

export default App;

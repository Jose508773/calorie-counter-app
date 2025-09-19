import React, { createContext, useContext, useState, useEffect } from 'react';

const CalorieContext = createContext();

export const useCalorie = () => {
  const context = useContext(CalorieContext);
  if (!context) {
    throw new Error('useCalorie must be used within a CalorieProvider');
  }
  return context;
};

export const CalorieProvider = ({ children }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [calorieData, setCalorieData] = useState({});
  const [dailyGoal, setDailyGoal] = useState(2000);

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedData = localStorage.getItem('calorieData');
    const savedGoal = localStorage.getItem('dailyGoal');
    
    console.log('Loading data from localStorage...');
    console.log('Saved data:', savedData);
    console.log('Saved goal:', savedGoal);
    
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        console.log('Parsed data:', parsedData);
        setCalorieData(parsedData);
      } catch (error) {
        console.error('Error parsing saved calorie data:', error);
      }
    }
    
    if (savedGoal) {
      setDailyGoal(parseInt(savedGoal, 10));
    }
  }, []);

  // Save data to localStorage whenever calorieData changes
  useEffect(() => {
    // Only save if calorieData is not empty (avoid saving empty initial state)
    if (Object.keys(calorieData).length > 0) {
      localStorage.setItem('calorieData', JSON.stringify(calorieData));
      console.log('Data saved to localStorage:', calorieData);
    }
  }, [calorieData]);

  // Save daily goal to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('dailyGoal', dailyGoal.toString());
  }, [dailyGoal]);

  const getDateKey = (date) => {
    return date.toISOString().split('T')[0];
  };

  const getDayData = (date) => {
    const dateKey = getDateKey(date);
    return calorieData[dateKey] || { entries: [], goal: dailyGoal };
  };

  const addFoodEntry = (date, foodName, calories) => {
    const dateKey = getDateKey(date);
    const newEntry = {
      id: Date.now(),
      name: foodName,
      calories: parseInt(calories, 10),
      timestamp: new Date().toISOString()
    };

    setCalorieData(prev => ({
      ...prev,
      [dateKey]: {
        ...prev[dateKey],
        entries: [...(prev[dateKey]?.entries || []), newEntry],
        goal: prev[dateKey]?.goal || dailyGoal
      }
    }));
  };

  const removeFoodEntry = (date, entryId) => {
    const dateKey = getDateKey(date);
    
    setCalorieData(prev => ({
      ...prev,
      [dateKey]: {
        ...prev[dateKey],
        entries: prev[dateKey]?.entries.filter(entry => entry.id !== entryId) || []
      }
    }));
  };

  const updateDayGoal = (date, goal) => {
    const dateKey = getDateKey(date);
    
    setCalorieData(prev => ({
      ...prev,
      [dateKey]: {
        ...prev[dateKey],
        entries: prev[dateKey]?.entries || [],
        goal: parseInt(goal, 10)
      }
    }));
  };

  const getTotalCalories = (date) => {
    const dayData = getDayData(date);
    return dayData.entries.reduce((total, entry) => total + entry.calories, 0);
  };

  const getCalorieProgress = (date) => {
    const dayData = getDayData(date);
    const total = getTotalCalories(date);
    const goal = dayData.goal;
    return {
      total,
      goal,
      remaining: Math.max(0, goal - total),
      percentage: goal > 0 ? Math.min(100, (total / goal) * 100) : 0,
      isOverGoal: total > goal
    };
  };

  const value = {
    selectedDate,
    setSelectedDate,
    calorieData,
    dailyGoal,
    setDailyGoal,
    getDayData,
    addFoodEntry,
    removeFoodEntry,
    updateDayGoal,
    getTotalCalories,
    getCalorieProgress
  };

  return (
    <CalorieContext.Provider value={value}>
      {children}
    </CalorieContext.Provider>
  );
};

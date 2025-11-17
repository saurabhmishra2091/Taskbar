"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {

  //-------------------------------------------
  // 1) MAIN STATES
  //-------------------------------------------
  const [tasks, setTasks] = useState([]);
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [lastCompletedDay, setLastCompletedDay] = useState(null);

  //-------------------------------------------
  // 2) LOAD FROM LOCAL STORAGE (offline mode)
  //-------------------------------------------
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    const savedXp = localStorage.getItem("xp");
    const savedStreak = localStorage.getItem("streak");
    const savedDay = localStorage.getItem("lastCompletedDay");

    if (savedTasks) setTasks(JSON.parse(savedTasks));
    if (savedXp) setXp(Number(savedXp));
    if (savedStreak) setStreak(Number(savedStreak));
    if (savedDay) setLastCompletedDay(Number(savedDay));
  }, []);

  //-------------------------------------------
  // 3) SAVE TO LOCAL STORAGE
  //-------------------------------------------
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    localStorage.setItem("xp", xp);
    localStorage.setItem("streak", streak);
    localStorage.setItem("lastCompletedDay", lastCompletedDay);
  }, [tasks, xp, streak, lastCompletedDay]);

  //-------------------------------------------
  // 4) ADD TASK
  //-------------------------------------------
  const addTask = (name, desc) => {
    setTasks(prev => [
      ...prev,
      {
        id: Date.now(),
        name,
        desc,
        status: "pending",
        createdAt: new Date().toISOString(),
        completedAt: null,
        xpAwarded: 0
      }
    ]);
  };

  //-------------------------------------------
  // 5) COMPLETE TASK (XP + Streak + Timestamp)
  //-------------------------------------------
  const completeTask = id => {
    setTasks(prev =>
      prev.map(t =>
        t.id === id
          ? { 
              ...t,
              status: "completed",
              completedAt: new Date().toISOString(),
              xpAwarded: 10
            }
          : t
      )
    );

    // XP increment
    setXp(prev => prev + 10);

    // Streak logic
    const today = new Date().getDay();

    if (lastCompletedDay === null || lastCompletedDay === today) {
      setStreak(prev => prev + 1);
    } else {
      setStreak(1);
    }

    setLastCompletedDay(today);
  };

  //-------------------------------------------
  // 6) DELETE TASK
  //-------------------------------------------
  const deleteTask = id => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  //-------------------------------------------
  // 7) PROVIDE CONTEXT VALUES
  //-------------------------------------------
  return (
    <TaskContext.Provider 
      value={{ 
        tasks, 
        addTask, 
        completeTask, 
        deleteTask,
        xp,
        streak,
        lastCompletedDay,
        setXp,
        setStreak
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => useContext(TaskContext);

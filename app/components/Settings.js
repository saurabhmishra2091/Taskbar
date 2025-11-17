"use client";
import { useState } from "react";
import { useTasks } from "../TaskContext";

export default function Settings() {
  const { tasks, deleteTask } = useTasks();
  const [theme, setTheme] = useState("dark");
  const [language, setLanguage] = useState("English");

  return (
    <div className="p-6 w-full">
      <h1 className="text-3xl font-bold mb-6">Settings</h1>

      {/* Theme */}
      <div className="bg-gray-800 p-5 rounded-xl mb-4">
        <h2 className="text-xl font-semibold mb-3">Theme</h2>
        <select
          className="p-2 rounded text-black"
          value={theme}
          onChange={e => setTheme(e.target.value)}
        >
          <option>dark</option>
          <option>light</option>
        </select>
      </div>

      {/* Language */}
      <div className="bg-gray-800 p-5 rounded-xl mb-4">
        <h2 className="text-xl font-semibold mb-3">Language</h2>
        <select
          className="p-2 rounded text-black"
          value={language}
          onChange={e => setLanguage(e.target.value)}
        >
          <option>English</option>
          <option>Hindi</option>
        </select>
      </div>

      {/* Reset All Tasks */}
      <div className="bg-gray-800 p-5 rounded-xl mb-4">
        <h2 className="text-xl font-semibold mb-3">Reset All Data</h2>
        <button
          className="bg-red-600 px-3 py-2 rounded"
          onClick={() => {
            if (confirm("Are you sure? This will delete ALL tasks!")) {
              tasks.forEach(t => deleteTask(t.id));
            }
          }}
        >
          Clear All Tasks
        </button>
      </div>
    </div>
  );
}

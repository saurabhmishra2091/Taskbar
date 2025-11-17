"use client";
import { useTasks } from "../TaskContext";
import confetti from "canvas-confetti";
import { useState } from "react";

const PendingList = ({ back }) => {
  const { tasks, completeTask, deleteTask, setXp, setStreak } = useTasks();
  const [message, setMessage] = useState("");

  const pending = tasks.filter(t => t.status === "pending");

  // 🔥 Random AI-style motivation messages
  const motivationalMessages = [
    "🔥 Great job! Keep pushing!",
    "🚀 You're getting closer to your goals!",
    "💪 One step at a time. You're doing amazing!",
    "✨ Small progress = Big results!",
    "🌱 Growth happens when you take action."
  ];

  const handleComplete = (id) => {
    // 🎉 Confetti burst when completing task
    confetti({ particleCount: 120, spread: 80 });

    // 🌟 Increase XP (from context)
    if (setXp) setXp(prev => prev + 10);

    // 🔥 Increase streak
    if (setStreak) setStreak(prev => prev + 1);

    // 🤖 AI motivational message
    const msg = motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)];
    setMessage(msg);

    // ✔ Complete task
    completeTask(id);

    // Auto remove message after 4 seconds
    setTimeout(() => setMessage(""), 4000);
  };

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-4">Pending Tasks</h2>

      {/* Floating Motivation Message */}
      {message && (
        <div className="mb-4 bg-green-700 text-white p-3 rounded-lg animate-pulse text-center shadow-lg">
          {message}
        </div>
      )}

      {/* Task List */}
      {pending.map(task => (
        <div 
          key={task.id} 
          className="bg-gray-700 p-4 rounded mb-3 flex justify-between items-center transition-all duration-200 hover:scale-[1.02] hover:bg-gray-600 shadow-lg"
        >
          <div>
            <p className="font-semibold text-lg">{task.name}</p>
            <p className="text-gray-300 text-sm">{task.desc}</p>
          </div>

          <div className="flex gap-2">
            {/* Complete Button */}
            <button
              onClick={() => handleComplete(task.id)}
              className="px-3 py-1 bg-green-600 hover:bg-green-700 transition-all rounded"
            >
              Complete
            </button>

            {/* Delete Button */}
            <button
              onClick={() => deleteTask(task.id)}
              className="px-3 py-1 bg-red-600 hover:bg-red-700 transition-all rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}

      {/* Back Button */}
      <button onClick={back} className="mt-4 underline">← Back</button>
    </div>
  );
};

export default PendingList;

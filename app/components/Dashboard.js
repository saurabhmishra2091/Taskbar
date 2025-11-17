"use client";
import { useTasks } from "../TaskContext";
import { CheckCircle, Clock, BarChart3 } from "lucide-react";
import { useState } from "react";
import PendingList from "./PendingList.js";
import CompletedList from "./CompletedList.js";
import Productivity from "./Productivity.js";
import AddTaskModal from "./AddTaskModal.js";





const Dashboard = () => {
  const { tasks } = useTasks();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [showAddTask, setShowAddTask] = useState(false);

  const pending = tasks.filter(t => t.status === "pending");
  const completed = tasks.filter(t => t.status === "completed");

  return (
    <div className="p-6 w-full">
      <div className="flex justify-between">
        <h1 className="text-3xl font-bold">Dashboard Overview</h1>
        <button onClick={() => setShowAddTask(true)}
          className="px-4 py-2 bg-blue-600 rounded-lg">
          + Add Task
        </button>
      </div>

      {/* 3 CARDS */}
      {activeTab === "dashboard" && (
        <div className="grid grid-cols-3 gap-6 mt-6">
          <div
            onClick={() => setActiveTab("completed")}
            className="bg-gray-800 p-6 rounded-2xl cursor-pointer hover:scale-105"
          >
            <CheckCircle className="text-green-400 mb-4" size={48} />
            <h2 className="text-xl font-semibold">Completed Tasks</h2>
            <p className="text-gray-400">{completed.length} completed</p>
          </div>

          <div
            onClick={() => setActiveTab("pending")}
            className="bg-gray-800 p-6 rounded-2xl cursor-pointer hover:scale-105"
          >
            <Clock className="text-yellow-400 mb-4" size={48} />
            <h2 className="text-xl font-semibold">Pending Tasks</h2>
            <p className="text-gray-400">{pending.length} pending</p>
          </div>

          <div
            onClick={() => setActiveTab("productivity")}
            className="bg-gray-800 p-6 rounded-2xl cursor-pointer hover:scale-105"
          >
            <BarChart3 className="text-blue-400 mb-4" size={48} />
            <h2 className="text-xl font-semibold">Productivity</h2>
            <p className="text-gray-400">Click to view chart</p>
          </div>
        </div>
      )}

      {/* IMPORT SECTIONS */}
      {activeTab === "pending" && <PendingList back={() => setActiveTab("dashboard")} />}
      {activeTab === "completed" && <CompletedList back={() => setActiveTab("dashboard")} />}
      {activeTab === "productivity" && <Productivity back={() => setActiveTab("dashboard")} />}

      {showAddTask && <AddTaskModal close={() => setShowAddTask(false)} />}
    </div>
  );
};

export default Dashboard;

"use client"
import React, { useState } from "react";
import Sidebar from "./components/Sidebar";

const Page = () => {
  const [selectedPage, setSelectedPage] = useState("Dashboard");
  const [darkMode, setDarkMode] = useState(true); 

  const handlePageChange = (page) => setSelectedPage(page);
  const dash =["Dashboard", "My Tasks", "Analytics", "Settings"];

  return (
    <div className={`flex ${darkMode ? "bg-gray-900" : "bg-gray-100"} min-h-screen`}>
      <aside
        className={`w-64 p-5 shadow-lg ${
          darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"
        }`}
      >
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-extrabold text-2xl">Taskbar</h1>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-sm px-2 py-1 border rounded hover:bg-gray-700 transition"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>
        <nav className="space-y-2">
          {dash.map((page) => (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              className={`w-full text-left px-3 py-2 rounded-lg font-medium transition-colors duration-200 ${
                selectedPage === page
                  ? "bg-blue-600 text-white"
                  : darkMode
                  ? "text-gray-300 hover:bg-gray-800"
                  : "text-gray-700 hover:bg-gray-200"
              }`}
            >
              {page}
            </button>
          ))}
        </nav>
      </aside>

      <main className={`relative flex flex-col md:flex-row flex-1 p-4 md:p-8 gap-4 ${ 
        darkMode ? "bg-gray-800 text-white": "bg-white text-black"
      }`}>
        <Sidebar selectedPage={selectedPage} />
        
      </main>
    </div>
  );
};

export default Page;

import { useState } from "react";
import { useTasks } from "../TaskContext";

const AddTaskModal = ({ close }) => {
  const { addTask } = useTasks();
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [ai, setAi] = useState("");

  const generateAIHelper = async () => {
    if (!navigator.onLine) {
      setAi("📴 Offline: Break task into small steps and focus on one at a time.");
      return;
    }

    const suggestion = `
💡 Recommended Approach:
• Break task into 3–5 steps
• Prioritize the hardest task first
• Allocate 45–90 minutes
• Ideal Time: Morning
• Stay consistent 💪
`;
    setAi(suggestion);
  };

  const startListening = () => {
    const speech = new window.webkitSpeechRecognition();
    speech.lang = "en-US";
    speech.onresult = (e) => setName(e.results[0][0].transcript);
    speech.start();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex justify-center items-center 
                    animate-fadeIn">
      
      <div className="bg-gray-900 p-6 rounded-2xl w-96 shadow-xl 
                      transform animate-scaleIn">

        <h2 className="text-xl font-bold mb-4 text-white tracking-wide">
          Add New Task
        </h2>

        <input
          className="w-full p-3 rounded-lg mb-3 text-white bg-gray-800 placeholder-gray-400
                     focus:ring-2 focus:ring-purple-500 focus:outline-none transition"
          placeholder="Task name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          className="w-full p-3 rounded-lg mb-3 text-white bg-gray-800 placeholder-gray-400
                     focus:ring-2 focus:ring-purple-500 focus:outline-none transition"
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />

        <button
          onClick={generateAIHelper}
          className="bg-purple-600 p-2 rounded-lg w-full mb-2 text-white font-semibold
                     hover:bg-purple-700 active:scale-95 transition-transform"
        >
          🤖 AI Task Helper
        </button>

        {ai && (
          <div className="bg-gray-700 p-3 rounded-lg mt-2 text-sm text-white whitespace-pre-line 
                          animate-slideUp">
            {ai}
          </div>
        )}

        <button
          onClick={startListening}
          className="bg-red-500 w-full p-2 rounded-lg text-white font-semibold mt-3
                     hover:bg-red-600 active:scale-95 transition-transform"
        >
          🎤 Speak Task
        </button>

        <button
          onClick={() => {
            addTask(name, desc);
            close();
          }}
          className="w-full bg-green-600 py-2 rounded-lg mt-4 text-white font-semibold
                     hover:bg-green-700 active:scale-95 transition-transform"
        >
          Save Task
        </button>

        <button
          onClick={close}
          className="w-full bg-red-600 py-2 rounded-lg mt-2 text-white font-semibold
                     hover:bg-red-700 active:scale-95 transition-transform"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default AddTaskModal;

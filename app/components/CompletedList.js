import { useTasks } from "../TaskContext";

const CompletedList = ({ back }) => {
  const { tasks, deleteTask } = useTasks();

  const completed = tasks.filter(t => t.status === "completed");

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-4">Completed Tasks</h2>

      {completed.map(task => (
        <div key={task.id} className="bg-gray-700 p-4 rounded mb-3 flex justify-between">
          <div>
            <p className="font-semibold">{task.name}</p>
            <p className="text-gray-300">{task.desc}</p>
          </div>

          <button onClick={() => deleteTask(task.id)} className="px-3 py-1 bg-red-600 rounded">
            Delete
          </button>
        </div>
      ))}

      <button onClick={back} className="mt-4 underline">← Back</button>
    </div>
  );
};

export default CompletedList;

import { useTasks } from "../TaskContext";

const MyTasks = () => {
  const { tasks, completeTask, deleteTask } = useTasks();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Tasks</h1>
    {tasks.length === 0 ? (
        <p className="font-bold text-xl text-center mt-10">
          Your tasks will appear here once added...
        </p>
      ) : (
        <p className="font-bold text-xl mb-4">Your Tasks are here:</p>
      )}
      {tasks.map(task => (
        <div key={task.id} className="bg-gray-800 p-4 rounded-lg mb-3 flex justify-between">
          <div>
            <p className="font-semibold">{task.name}</p>
            <p className="text-gray-300">{task.desc}</p>
            <p className="text-sm text-blue-400">{task.status}</p>
          </div>

          <div className="flex gap-2">
            {task.status === "pending" && (
              <button onClick={() => completeTask(task.id)} className="px-3 py-1 bg-green-600 rounded">
                Complete
              </button>
            )}
            <button onClick={() => deleteTask(task.id)} className="px-3 py-1 bg-red-600 rounded">
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MyTasks;

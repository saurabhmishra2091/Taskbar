import { useTasks } from "../TaskContext";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS } from "chart.js/auto";

const Productivity = ({ back }) => {
  const { tasks } = useTasks();

  const completed = tasks.filter(t => t.status === "completed").length;
  const pending = tasks.filter(t => t.status === "pending").length;

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-4">Productivity</h2>

      <Bar
        data={{
          labels: ["Completed", "Pending"],
          datasets: [
            {
              label: "Tasks",
              data: [completed, pending],
            }
          ]
        }}
      />

      <button onClick={back} className="mt-4 underline">← Back</button>
    </div>
  );
};

export default Productivity;

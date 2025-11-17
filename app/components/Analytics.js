"use client";
import { useTasks } from "../TaskContext";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function Analytics() {
  const { tasks } = useTasks();


  const completed = tasks.filter(t => t.status === "completed").length;
  const pending = tasks.filter(t => t.status === "pending").length;
  const productivityScore = completed * 10 - pending * 2;

  const aiInsight = () => {
  if (completed > pending) return "🚀 You're crushing your goals!";
  if (pending > completed * 2) return "⚠ You may need a lighter workflow.";
  return "💡 Nice balance! Keep going.";
};


  const barData = [
    { name: "Completed", value: completed },
    { name: "Pending", value: pending }
  ];

  
  const categories = {};
  tasks.forEach(t => {
    const cat = t.category || "General";
    categories[cat] = (categories[cat] || 0) + 1;
  });

  const pieData = Object.entries(categories).map(([cat, count]) => ({
    name: cat,
    value: count
  }));

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  // 3. Productivity Trend (Fake until you add timestamps)
  const trendData = [
    { day: "Mon", tasks: Math.floor(Math.random() * 5) },
    { day: "Tue", tasks: Math.floor(Math.random() * 5) },
    { day: "Wed", tasks: Math.floor(Math.random() * 5) },
    { day: "Thu", tasks: Math.floor(Math.random() * 5) },
    { day: "Fri", tasks: Math.floor(Math.random() * 5) },
    { day: "Sat", tasks: Math.floor(Math.random() * 5) },
    { day: "Sun", tasks: Math.floor(Math.random() * 5) },
  ];

  
  const mostActive = trendData.reduce((a, b) => (a.tasks > b.tasks ? a : b));

  return (
    <div className="p-6 w-full">
      <h1 className="text-3xl font-bold mb-6">Analytics Dashboard</h1>

      
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-gray-800 p-6 rounded-xl text-center">
          <h2 className="text-lg font-semibold">Total Tasks</h2>
          <p className="text-3xl mt-2">{tasks.length}</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-xl text-center">
          <h2 className="text-lg font-semibold">Completed</h2>
          <p className="text-3xl mt-2">{completed}</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-xl text-center">
          <h2 className="text-lg font-semibold">Pending</h2>
          <p className="text-3xl mt-2">{pending}</p>
        </div>
      </div>
      <div className="bg-gray-800 p-4 rounded-xl">
  <p className="text-lg font-semibold">🔥 Productivity Score: {productivityScore}</p>
</div>
<div className="bg-gray-800 p-4 rounded-xl mt-4">
  <p>{aiInsight()}</p>
</div>


      {/* LINE CHART */}
      <h2 className="text-xl font-semibold mb-3">📈 Productivity Trend</h2>
      <div className="bg-gray-800 p-4 rounded-xl mb-8">
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={trendData}>
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="tasks" stroke="#00C49F" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* PIE CHART */}
      <h2 className="text-xl font-semibold mb-3">🥧 Task Distribution</h2>
      <div className="bg-gray-800 p-4 rounded-xl mb-8">
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} label>
              {pieData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]}/>
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* BAR CHART */}
      <h2 className="text-xl font-semibold mb-3">📊 Completed vs Pending</h2>
      <div className="bg-gray-800 p-4 rounded-xl mb-8">
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={barData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* INSIGHT */}
      <div className="bg-gray-800 p-6 rounded-xl text-center text-lg">
        🕒 Most Active Day: <span className="font-bold">{mostActive.day}</span>
      </div>
    </div>
  );
}

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
const data = [
  { name: "Jan", performance: 88 },
  { name: "Feb", performance: 76 },
  { name: "Mar", performance: 81 },
  { name: "Apr", performance: 42 },
  { name: "May", performance: 87 },
  { name: "Jun", performance: 79 },
  { name: "Jul", performance: 55 },
  { name: "Aug", performance: 87 },
  { name: "Sept", performance: 78 },
  { name: "Oct", performance: 55 },
  { name: "Nov", performance: 88 },
  { name: "Dec", performance: 78 },
];
const PerformanceChart = () => {
  return (
    <div className="w-full h-[322] bg-white p-6">
      <h3 style={{ textAlign: "center" }}>12-Month Performance</h3>
      <ResponsiveContainer>
        <BarChart
          data={data}
          margin={{
            top: 5,
            right: 10,
            left: 0,
            bottom: 5,
          }}
        >
          <defs>
            <linearGradient id="colorPerformance" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0078D7" stopOpacity={1} />
              <stop offset="100%" stopColor="#ffffff" stopOpacity={0.3} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#f1f1f1"
            vertical={false}
          />
          <XAxis dataKey="name" axisLine={false} tickLine={false} />
          <YAxis domain={[0, 100]} axisLine={false} tickLine={false} />
          <Tooltip cursor={{ fill: "rgba(0, 0, 0, 0.05)" }} />
          <Bar
            dataKey="performance"
            fill="url(#colorPerformance)"
            radius={[8, 8, 0, 0]}
            barSize={25}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PerformanceChart;

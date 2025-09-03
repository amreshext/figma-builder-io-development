import Card from "@/components/common/Card";
import { Pie, PieChart, Cell, ResponsiveContainer } from "recharts";

const data = [
  { name: "Resolved", value: 16, color: "#059669" },
  { name: "Assigned", value: 9, color: "#f59e0b" },
  { name: "Unassigned", value: 5, color: "#ef4444" },
];

export default function CaseOverview() {
  const total = data.reduce((s, d) => s + d.value, 0);
  return (
    <Card title="Case Overview" action={<span className="text-xs text-gray-600">This Month</span>}>
      <div className="relative h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} innerRadius={60} outerRadius={80} paddingAngle={3} dataKey="value" stroke="transparent">
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-800">{total}</div>
            <div className="text-xs text-gray-500">Total Cases</div>
          </div>
        </div>
      </div>
      <div className="mt-2 grid grid-cols-3 gap-3 text-sm">
        {data.map((d) => (
          <div key={d.name} className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: d.color }} />
            <span className="text-gray-700">{d.name}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

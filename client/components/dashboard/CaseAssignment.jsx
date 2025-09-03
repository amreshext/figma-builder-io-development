import Card from "@/components/common/Card";
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "David", resolved: 12, pending: 28 },
  { name: "Tom", resolved: 8, pending: 20 },
  { name: "Juan", resolved: 14, pending: 16 },
  { name: "Mike", resolved: 4, pending: 24 },
  { name: "Sergio", resolved: 10, pending: 18 },
  { name: "Luiz", resolved: 6, pending: 22 },
  { name: "Edward", resolved: 11, pending: 15 },
  { name: "Pedro", resolved: 5, pending: 21 },
  { name: "Yamail", resolved: 9, pending: 10 },
  { name: "Aria", resolved: 2, pending: 19 },
  { name: "William", resolved: 1, pending: 17 },
];

export default function CaseAssignment() {
  return (
    <Card title="Case Assignment" action={<span className="text-xs text-gray-600">All Case Types</span>}>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ left: -20, right: 10 }}>
            <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#6b7280" }} tickLine={false} axisLine={{ stroke: "#e5e7eb" }} />
            <Tooltip cursor={{ fill: "#f9fafb" }} />
            <Bar dataKey="pending" fill="#f59e0b" radius={[3, 3, 0, 0]} />
            <Bar dataKey="resolved" fill="#059669" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 flex items-center gap-6 text-sm">
        <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-600" /> <span className="text-gray-700">Resolved</span></div>
        <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-amber-500" /> <span className="text-gray-700">Pending</span></div>
      </div>
    </Card>
  );
}

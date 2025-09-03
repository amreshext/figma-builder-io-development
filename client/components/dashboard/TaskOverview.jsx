import Card from "@/components/common/Card";

const tasks = [
  {
    time: "11:00 AM",
    title: "Customer Profile Update",
    priority: { label: "Urgent", color: "bg-red-100 text-red-700" },
    status: { label: "Overdue", color: "bg-red-600 text-white" },
    desc:
      "Customer has requested an update to their mailing address and phone number. Supporting documents (utility bill and government-issued ID) are attached.",
  },
  {
    time: "10:20 AM",
    title: "M2M Transfer Review",
    priority: { label: "High", color: "bg-orange-100 text-orange-700" },
    status: { label: "Pending", color: "bg-yellow-100 text-yellow-800" },
    desc:
      "Customer has initiated a mobile-to-mobile transfer of $12,700. This triggered flags for manual verification due to the large transaction amount.",
  },
  {
    time: "10:10 AM",
    title: "P2P Transfer Review",
    priority: { label: "High", color: "bg-orange-100 text-orange-700" },
    status: { label: "Pending", color: "bg-yellow-100 text-yellow-800" },
    desc:
      "Customer attempted a peer-to-peer transfer of $2,300 to an unapproved payee. Due to recent fraud alerts on the account, manual review is required.",
  },
  {
    time: "9:30 AM",
    title: "M2Y Transfer Review",
    priority: { label: "Normal", color: "bg-gray-100 text-gray-700" },
    status: { label: "Completed", color: "bg-emerald-100 text-emerald-800" },
    desc:
      "Customer has initiated a Mobile-to-Yourself (M2Y) transfer of $5,800 from checking to savings account.",
  },
];

export default function TaskOverview() {
  return (
    <Card
      title="Task Overview"
      action={<div className="flex items-center gap-2 text-xs"><span>Today</span></div>}
    >
      <ul className="space-y-4">
        {tasks.map((t, i) => (
          <li key={i}>
            <div className="mb-1 flex items-center gap-2 text-xs text-gray-500">
              <span className="rounded border border-gray-200 bg-gray-50 px-1.5 py-0.5 font-medium">{t.time}</span>
              <span className={`rounded px-1.5 py-0.5 font-medium ${t.priority.color}`}>{t.priority.label}</span>
              <span className={`rounded px-1.5 py-0.5 font-medium ${t.status.color}`}>{t.status.label}</span>
            </div>
            <h4 className="text-sm font-semibold text-gray-800">{t.title}</h4>
            <p className="mt-1 text-sm leading-6 text-gray-600">{t.desc}</p>
          </li>
        ))}
      </ul>
      <div className="mt-4 text-right">
        <button className="text-sm font-medium text-gray-700 underline offset-2 hover:text-gray-900">View all</button>
      </div>
    </Card>
  );
}

import Card from "@/components/common/Card";
import { Link } from "react-router-dom";
import { SquarePlus, CreditCard, FileBarChart2, ShieldAlert, Repeat2 } from "lucide-react";

const links = [
  { label: "Transfers", to: "/transfers", icon: Repeat2 },
  { label: "Credit Card Payment", to: "/transfers/create/credit-card", icon: CreditCard },
  { label: "Reports", to: "/transfers", icon: FileBarChart2 },
  { label: "Fraud Alerts", to: "/frauds", icon: ShieldAlert },
];

export default function QuickLinks() {
  return (
    <Card title="Quick Links">
      <div className="space-y-3">
        <Link
          to="/transfers/create"
          className="flex items-center gap-3 rounded-md px-2 py-2 text-base font-medium text-blue-700 hover:text-blue-900"
        >
          <SquarePlus className="h-5 w-5" />
          <span>Create M2M Transfer</span>
        </Link>
        <hr className="mx-2 border-gray-200" />
        {links.map((l, i) => (
          <>
            <Link
              key={l.label}
              to={l.to}
              className="flex items-center gap-3 px-2 py-2 text-base text-blue-700 hover:text-blue-900"
            >
              <l.icon className="h-5 w-5" />
              <span>{l.label}</span>
            </Link>
            {i < links.length - 1 ? <hr className="mx-2 border-gray-200" /> : null}
          </>
        ))}
      </div>
    </Card>
  );
}

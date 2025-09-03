import { Home, Users, Repeat2, ShieldAlert } from "lucide-react";
import { NavLink } from "react-router-dom";

const items = [
  { to: "/", label: "Home", icon: Home },
  { to: "/customers", label: "Customers", icon: Users },
  { to: "/transfers", label: "Transfers", icon: Repeat2 },
  { to: "/frauds", label: "Frauds", icon: ShieldAlert },
];

export default function Sidebar() {
  return (
    <aside className="hidden shrink-0 border-r bg-white md:block" style={{ width: 80 }}>
      <nav className="sticky top-14 flex h-[calc(100vh-56px)] flex-col items-center gap-3 p-3">
        {items.map((it) => (
          <NavLink
            key={it.to}
            to={it.to}
            className={({ isActive }) =>
              `group w-full rounded-md px-2 py-2 text-xs font-medium ${
                isActive ? "bg-blue-100 text-blue-900" : "text-gray-700 hover:bg-gray-50"
              } flex flex-col items-center gap-2`
            }
            end
          >
            <it.icon className="h-5 w-5" />
            <span className="text-[11px] leading-none">{it.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

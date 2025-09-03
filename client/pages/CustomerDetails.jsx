import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Card from "@/components/common/Card";
import { listCustomers } from "@/services/customers";
import {
  Pie,
  PieChart,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
} from "recharts";
import { Pencil, ChevronDown } from "lucide-react";

export default function CustomerDetails() {
  const { idx } = useParams();
  const index = Number(idx);
  const [customer, setCustomer] = useState(undefined);
  const [error, setError] = useState("");
  useEffect(() => {
    let mounted = true;
    listCustomers()
      .then((rows) => {
        const c = Number.isFinite(index) ? rows[index] : undefined;
        if (mounted) setCustomer(c);
      })
      .catch((e) => setError(e?.message || "Failed to load customer"));
    return () => {
      mounted = false;
    };
  }, [index]);

  if (error) {
    return (
      <main className="mx-auto max-w-screen-2xl px-4 py-6 sm:px-6">
        <p className="text-red-600">{error}</p>
      </main>
    );
  }

  if (!customer) {
    return (
      <main className="mx-auto max-w-screen-2xl px-4 py-6 sm:px-6">
        <p className="text-gray-600">
          Customer not found.{" "}
          <Link className="text-blue-600 underline" to="/customers">
            Back to list
          </Link>
        </p>
      </main>
    );
  }

  const [firstName, ...last] = customer.name.split(" ");

  const pieData = [
    { name: "Resolved", value: 6, color: "#059669" },
    { name: "Assigned", value: 2, color: "#f59e0b" },
    { name: "Unassigned", value: 1, color: "#ef4444" },
  ];
  const barData = [
    { name: "Apr", k2m: 6, m2y: 12, p2p: 8 },
    { name: "May", k2m: 8, m2y: 20, p2p: 10 },
    { name: "Jun", k2m: 5, m2y: 30, p2p: 6 },
    { name: "Jul", k2m: 7, m2y: 12, p2p: 3 },
    { name: "Aug", k2m: 3, m2y: 18, p2p: 6 },
    { name: "Sep", k2m: 4, m2y: 22, p2p: 5 },
    { name: "Oct", k2m: 6, m2y: 17, p2p: 9 },
    { name: "Nov", k2m: 9, m2y: 25, p2p: 4 },
    { name: "Dec", k2m: 4, m2y: 19, p2p: 7 },
    { name: "Jan", k2m: 5, m2y: 16, p2p: 3 },
    { name: "Feb", k2m: 6, m2y: 13, p2p: 2 },
    { name: "Mar", k2m: 7, m2y: 15, p2p: 5 },
  ];

  const totalPie = pieData.reduce((s, d) => s + d.value, 0);

  return (
    <main className="mx-auto max-w-screen-2xl px-4 py-6 sm:px-6">
      {/* Breadcrumb */}
      <div className="mb-2 text-sm text-gray-500">
        <Link to="/customers" className="hover:underline">
          Customer List
        </Link>
        <span className="mx-1 text-gray-400">›</span>
        <span className="font-semibold text-gray-700">Customer Details</span>
      </div>

      <h1 className="text-2xl font-semibold text-gray-900">{customer.name}</h1>

      {/* Summary bar */}
      <div className="mt-3 flex flex-col gap-3 rounded-md bg-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between">
        <dl className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-6">
          <SummaryItem label="Customer ID" value={customer.id} />
          <SummaryItem
            label="Email"
            value={customer.email ?? "Not Available"}
            emphasizeMissing={!customer.email}
          />
          <SummaryItem label="Phone Number" value={customer.phone} />
          <SummaryItem label="Date of Birth" value={customer.dob} />
          <SummaryItem
            label="KYC Status"
            value={customer.kyc}
            color={customer.kyc === "Verified" ? "green" : "red"}
          />
          <SummaryItem
            label="Account Status"
            value={customer.account}
            color={customer.account === "Active" ? "green" : "red"}
          />
        </dl>
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-2 rounded-md bg-white px-3 py-2 text-sm font-medium text-gray-700 ring-1 ring-gray-300 hover:bg-gray-50">
            <Pencil className="h-4 w-4" /> Edit
          </button>
          <Link
            to="/transfers/create"
            className="inline-flex items-center gap-1 rounded-md bg-gray-900 px-3 py-2 text-sm font-semibold text-white hover:bg-gray-800"
          >
            Create Transfer <ChevronDown className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-12 gap-4">
        {/* Sidebar */}
        <aside className="col-span-12 sm:col-span-3 lg:col-span-2">
          <nav className="rounded-md border bg-white">
            {[
              "Overview",
              "General Details",
              "Address Details",
              "Account Details",
              "Transfer History",
              "Activity Log",
              "Cases",
              "Frauds",
            ].map((item, i) => (
              <div
                key={item}
                className={`${i === 0 ? "bg-gray-900 text-white" : "text-gray-700 hover:bg-gray-50"} flex items-center gap-3 border-b px-4 py-3 last:border-b-0`}
              >
                <span
                  className={`h-3 w-3 rounded-full ${i === 0 ? "bg-white" : "bg-gray-300"}`}
                />
                <span className="text-sm font-medium">{item}</span>
              </div>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <section className="col-span-12 sm:col-span-9 lg:col-span-10">
          <h2 className="mb-3 text-sm font-semibold text-gray-800">Overview</h2>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <Card
              title="Transfers Made"
              action={
                <span className="text-xs text-gray-600">2024 - 2025</span>
              }
            >
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData} margin={{ left: -20, right: 10 }}>
                    <XAxis
                      dataKey="name"
                      tick={{ fontSize: 12, fill: "#6b7280" }}
                      tickLine={false}
                      axisLine={{ stroke: "#e5e7eb" }}
                    />
                    <Tooltip cursor={{ fill: "#f9fafb" }} />
                    <Bar
                      dataKey="k2m"
                      stackId="a"
                      fill="#111827"
                      radius={[2, 2, 0, 0]}
                    />
                    <Bar
                      dataKey="m2y"
                      stackId="a"
                      fill="#9ca3af"
                      radius={[2, 2, 0, 0]}
                    />
                    <Bar
                      dataKey="p2p"
                      stackId="a"
                      fill="#e5e7eb"
                      radius={[2, 2, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-2 flex items-center gap-6 text-sm">
                <LegendDot color="#111827" label="K2M" />
                <LegendDot color="#9ca3af" label="M2Y" />
                <LegendDot color="#e5e7eb" label="P2P" />
              </div>
            </Card>

            <Card
              title="Case Overview"
              action={
                <span className="text-xs text-gray-600">2024 - 2025</span>
              }
            >
              <div className="relative h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={3}
                      dataKey="value"
                      stroke="transparent"
                    >
                      {pieData.map((e, i) => (
                        <Cell key={i} fill={e.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-800">
                      {totalPie.toString().padStart(2, "0")}
                    </div>
                    <div className="text-xs text-gray-500">Total Cases</div>
                  </div>
                </div>
              </div>
              <div className="mt-2 flex items-center gap-6 text-sm">
                <LegendDot color="#059669" label="Resolved" />
                <LegendDot color="#f59e0b" label="Assigned" />
                <LegendDot color="#ef4444" label="Unassigned" />
              </div>
            </Card>

            <div className="lg:col-span-3">
              <h3 className="mb-2 text-sm font-semibold text-gray-800">
                General Details
              </h3>
              <div className="rounded-md border bg-white p-4">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                  <Detail label="First Name" value={firstName} />
                  <Detail label="Last Name" value={last.join(" ")} />
                  <Detail label="Customer ID" value={customer.id} />
                  <Detail label="Date of Birth" value={customer.dob} />
                  <Detail label="Phone Number" value={customer.phone} />
                  <Detail
                    label="Secondary Phone Number"
                    value={customer.phoneSecondary}
                  />
                </div>
              </div>
            </div>

            {/* Address Details */}
            <div className="lg:col-span-3">
              <h3 className="mb-2 text-sm font-semibold text-gray-800">
                Address Details
              </h3>
              <div className="rounded-md border bg-white p-4">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                  {(() => {
                    const addr = customer.address ?? "";
                    const parts = addr.split(",").map((s) => s.trim());
                    const line1 = parts[0] || "Not Available";
                    const line2 = parts[1] || "Not Available";
                    const city = parts[2] || "Not Available";
                    let state = "Not Available";
                    let zip = "Not Available";
                    if (parts[3]) {
                      const segs = parts[3].split(" ").filter(Boolean);
                      if (segs.length >= 2) {
                        state = segs[0];
                        zip = segs[1];
                      }
                    }
                    const country = "USA";
                    return (
                      <>
                        <Detail label="Address Line 1" value={line1} />
                        <Detail label="Address Line 2" value={line2} />
                        <Detail label="City" value={city} />
                        <Detail label="State" value={state} />
                        <Detail label="Country" value={country} />
                        <Detail label="Zip Code" value={zip} />
                      </>
                    );
                  })()}
                </div>
              </div>
            </div>

            {/* Account Details */}
            <div className="lg:col-span-3">
              <h3 className="mb-2 text-sm font-semibold text-gray-800">
                Account Details
              </h3>
              <div className="rounded-md border bg-white p-4">
                <h4 className="mb-3 text-sm font-semibold text-gray-800">
                  Account 1
                </h4>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                  <Detail label="Account Number" value="XXXX-XXXX-5678" />
                  <Detail label="Account Type" value="Deposit" />
                  <Detail label="Branch" value="New York - Midtown" />
                  <Detail label="Currency" value="USD" />
                  <Detail label="Available Balance" value="USD 42,560.80" />
                  <Detail label="Status" value="Active" />
                  <div className="sm:col-span-3">
                    <Detail
                      label="Last Transaction"
                      value="Aug 15 2025 – Debit USD 1,250.00 – Vendor Payment"
                    />
                  </div>
                </div>
                <hr className="my-4" />
                <h4 className="mb-3 text-sm font-semibold text-gray-800">
                  Account 2
                </h4>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                  <Detail label="Account Number" value="XXXX-XXXX-3451" />
                  <Detail label="Account Type" value="Deposit" />
                  <Detail label="Branch" value="New York - Midtown" />
                  <Detail label="Currency" value="USD" />
                  <Detail label="Available Balance" value="USD 76,920.00" />
                  <Detail label="Status" value="Active" />
                  <div className="sm:col-span-3">
                    <Detail
                      label="Last Transaction"
                      value="Aug 10 2025 – Debit USD 2,350.00 – Vendor Payment"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function SummaryItem({ label, value, color, emphasizeMissing }) {
  return (
    <div className="rounded bg-white p-3 text-sm shadow-sm ring-1 ring-gray-200">
      <div className="text-xs font-medium text-gray-500">{label}</div>
      <div
        className={`mt-0.5 font-semibold ${
          color === "green"
            ? "text-emerald-600"
            : color === "red"
              ? "text-red-600"
              : "text-gray-800"
        }`}
      >
        {emphasizeMissing ? (
          <span className="text-red-600">Not Available</span>
        ) : (
          value
        )}
      </div>
    </div>
  );
}

function LegendDot({ color, label }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className="h-2 w-2 rounded-full"
        style={{ backgroundColor: color }}
      />
      <span className="text-gray-700">{label}</span>
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div>
      <div className="text-xs font-medium text-gray-500">{label}</div>
      <div className="mt-1 text-sm font-semibold text-gray-800">{value}</div>
    </div>
  );
}

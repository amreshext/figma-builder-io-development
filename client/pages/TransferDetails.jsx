import { Link, useParams } from "react-router-dom";
import Card from "@/components/common/Card";
import { listTransfers } from "@/services/transfers";
import { Pencil } from "lucide-react";
import { useEffect, useState } from "react";

const STATUS_COLORS = {
  Pending: "text-amber-600",
  "In Process": "text-emerald-600",
  Completed: "text-emerald-600",
  Failed: "text-red-600",
  Reversed: "text-red-600",
  Scheduled: "text-amber-600",
};

const SECTIONS = [
  { id: "account-details", label: "Account Details" },
  { id: "transfer-amount", label: "Transfer Amount" },
  { id: "scheduling-details", label: "Scheduling Details" },
  { id: "activity-log", label: "Activity Log" },
];

export default function TransferDetails() {
  const { idx } = useParams();
  const index = Number(idx);
  const [t, setTransfer] = useState(undefined);
  const [error, setError] = useState("");
  const [active, setActive] = useState(SECTIONS[0].id);
  useEffect(() => {
    let mounted = true;
    listTransfers()
      .then((rows) => {
        if (mounted)
          setTransfer(Number.isFinite(index) ? rows[index] : undefined);
      })
      .catch((e) => setError(e?.message || "Failed to load transfer"));
    return () => {
      mounted = false;
    };
  }, [index]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.2, 0.6, 1] },
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  if (error) {
    return (
      <main className="mx-auto max-w-screen-2xl px-4 py-6 sm:px-6">
        <p className="text-red-600">
          {error}{" "}
          <Link className="text-blue-600 underline" to="/transfers">
            Back to list
          </Link>
        </p>
      </main>
    );
  }

  if (!t) {
    return (
      <main className="mx-auto max-w-screen-2xl px-4 py-6 sm:px-6">
        <p className="text-gray-600">
          Transfer not found.{" "}
          <Link className="text-blue-600 underline" to="/transfers">
            Back to list
          </Link>
        </p>
      </main>
    );
  }

  const subType =
    t.status === "In Process" || t.status === "Scheduled"
      ? "Scheduled Recurring"
      : "One-time";

  return (
    <main className="mx-auto max-w-screen-2xl px-4 py-6 sm:px-6">
      {/* Breadcrumb */}
      <div className="mb-2 text-sm text-gray-500">
        <Link to="/transfers" className="hover:underline">
          Transfer List
        </Link>
        <span className="mx-1 text-gray-400">›</span>
        <span className="font-semibold text-gray-700">Transfer Details</span>
      </div>

      <h1 className="text-2xl font-semibold text-gray-900">{t.id}</h1>

      {/* Summary bar */}
      <div className="mt-3 flex flex-col gap-3 rounded-md bg-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between">
        <dl className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-6">
          <SummaryItem
            label="Transfer Amount"
            value={`USD ${t.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          />
          <SummaryItem label="From Account" value={t.from} emphasize />
          <SummaryItem label="To Account" value={t.to} emphasize />
          <SummaryItem label="Transfer Type" value={t.type} />
          <SummaryItem label="Transfer Sub-Type" value={subType} />
          <SummaryItem
            label="Status"
            value={t.status}
            color={
              STATUS_COLORS[t.status]
                ? STATUS_COLORS[t.status].replace("text-", "")
                : undefined
            }
          />
        </dl>
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-2 rounded-md bg-white px-3 py-2 text-sm font-medium text-gray-700 ring-1 ring-gray-300 hover:bg-gray-50">
            <Pencil className="h-4 w-4" /> Edit
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-12 gap-4">
        {/* Sidebar */}
        <aside className="col-span-12 sm:col-span-3 lg:col-span-2">
          <nav className="rounded-md border bg-white">
            {SECTIONS.map((s, i) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={`${active === s.id ? "bg-gray-900 text-white" : "text-gray-700 hover:bg-gray-50"} flex items-center gap-3 border-b px-4 py-3 last:border-b-0`}
              >
                <span
                  className={`h-3 w-3 rounded-full ${active === s.id ? "bg-white" : "bg-gray-300"}`}
                />
                <span className="text-sm font-medium">{s.label}</span>
              </a>
            ))}
          </nav>
        </aside>

        {/* Content sections */}
        <section className="col-span-12 space-y-4 sm:col-span-9 lg:col-span-10">
          <div id="account-details" className="scroll-mt-24">
            <Card title="From Account Details (Sender)">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                <Detail label="Account Nick Name" value={t.customer} />
                <Detail label="Account Number" value={t.from} />
                <Detail label="Account Type" value="Deposit" />
                <Detail label="Current Balance" value="USD 176,000" />
                <Detail label="Daily Transfer Limit" value="USD 25,000" />
              </div>
            </Card>

            <Card
              title="To Account Details (Beneficiary)"
              action={<span className="text-xs text-gray-600">&nbsp;</span>}
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                <Detail label="Account Nick Name" value="Tony Rudolph" />
                <Detail label="Account Number" value={t.to} />
                <Detail label="Account Type" value="Deposit" />
                <Detail label="Current Balance" value="USD 127,560" />
                <Detail
                  label="Memo"
                  value="Amount transferred on recurring basis"
                />
              </div>
            </Card>
          </div>

          <div id="transfer-amount" className="scroll-mt-24">
            <Card title="Transfer Amount">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                <Detail label="Transfer Type" value={t.type} />
                <Detail
                  label="Transfer Amount"
                  value={`USD ${t.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                />
                <Detail label="Sub Type" value={`${t.type}, ${subType}`} />
                <Detail label="Current Balance" value="USD 176,000" />
                <Detail
                  label="Memo"
                  value="Amount transferred on recurring basis."
                />
              </div>
            </Card>
          </div>

          <div id="scheduling-details" className="scroll-mt-24">
            <Card title="Scheduling Details">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                <Detail label="Transfer Schedule Type" value={subType} />
                <Detail
                  label="Transfer Frequency"
                  value={subType === "Scheduled Recurring" ? "Weekly" : "—"}
                />
                <Detail
                  label="Transfer Day & Time"
                  value={
                    subType === "Scheduled Recurring"
                      ? "Every Monday at 10:00 AM"
                      : "—"
                  }
                />
                <Detail
                  label="End Date"
                  value={
                    subType === "Scheduled Recurring"
                      ? "Dec 01, 2025 (after 20 occurrences)"
                      : "—"
                  }
                />
              </div>
            </Card>
          </div>

          <div id="activity-log" className="scroll-mt-24">
            <Card title="Activity Log">
              <ol className="relative pl-0">
                {[
                  {
                    stage: 1,
                    title: "Transfer Initiation",
                    status: "Completed",
                    start: "Aug 20 2025 at 9:58 AM",
                    end: "Aug 21 2025 at 10:25 AM",
                    tone: "emerald",
                  },
                  {
                    stage: 2,
                    title: "Funds Reservation",
                    status: "Completed",
                    start: "Aug 21 2025 at 10:26 AM",
                    end: "Aug 21 2025 at 10:36 AM",
                    tone: "emerald",
                  },
                  {
                    stage: 3,
                    title: "Security Verification",
                    status: "In Progress",
                    start: "Aug 21 2025 at 10:36 AM",
                    end: null,
                    tone: "amber",
                  },
                  {
                    stage: 4,
                    title: "Settlement with Beneficiary Bank",
                    status: "To be Started",
                    start: null,
                    end: null,
                    tone: "gray",
                  },
                  {
                    stage: 5,
                    title: "Transfer Completion",
                    status: "To be Started",
                    start: null,
                    end: null,
                    tone: "gray",
                  },
                ].map((s, i) => (
                  <li
                    key={i}
                    className={`mb-4 rounded border p-4 ${
                      s.tone === "emerald"
                        ? "border-emerald-300 bg-emerald-50"
                        : s.tone === "amber"
                          ? "border-amber-300 bg-amber-50"
                          : "border-gray-200 bg-white"
                    }`}
                  >
                    <div className="mb-1 flex items-center justify-between text-sm font-semibold text-gray-800">
                      <span>Stage {s.stage}</span>
                      <span
                        className={
                          s.tone === "emerald"
                            ? "text-emerald-700"
                            : s.tone === "amber"
                              ? "text-amber-700"
                              : "text-gray-500"
                        }
                      >
                        {s.status}
                      </span>
                    </div>
                    <div className="text-gray-700">{s.title}</div>
                    <div className="mt-2 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
                      <div>
                        <div className="text-xs text-gray-500">
                          Start Date & Time
                        </div>
                        <div className="font-medium text-gray-800">
                          {s.start ?? "—"}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500">
                          Completion Date & Time
                        </div>
                        <div className="font-medium text-gray-800">
                          {s.end ?? "—"}
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </Card>
          </div>
        </section>
      </div>
    </main>
  );
}

function SummaryItem({ label, value, color, emphasize }) {
  const colorClass = color ? `text-${color}` : "text-gray-800";
  return (
    <div className="rounded bg-white p-3 text-sm shadow-sm ring-1 ring-gray-200">
      <div className="text-xs font-medium text-gray-500">{label}</div>
      <div className={`mt-0.5 font-semibold ${colorClass}`}>{value}</div>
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

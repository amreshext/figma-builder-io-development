import { useMemo, useState } from "react";
import { useEffect, useMemo, useState } from "react";
import Card from "@/components/common/Card";
import { Search, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { listTransfers } from "@/services/transfers";
import { Link } from "react-router-dom";

const STATUS_COLORS = {
  Pending: "text-amber-600",
  "In Process": "text-emerald-600",
  Completed: "text-emerald-600",
  Failed: "text-red-600",
  Reversed: "text-red-600",
  Scheduled: "text-amber-600",
};

const TABS = ["All Transfers", "Pending", "In Process", "Completed"];

export default function Transfers() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [type, setType] = useState("all");
  const [status, setStatus] = useState("all");
  const [date, setDate] = useState("");
  const [tab, setTab] = useState(TABS[0]);
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const [transfers, setTransfers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    listTransfers()
      .then((rows) => {
        if (mounted) setTransfers(rows || []);
      })
      .catch((e) => setError(e?.message || "Failed to load transfers"))
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

  const filtered = useMemo(() => {
    let rows = transfers.filter((t) => {
      const q = query.trim().toLowerCase();
      const matchesQ =
        !q ||
        t.id.toLowerCase().includes(q) ||
        t.customer.toLowerCase().includes(q) ||
        t.type.toLowerCase().includes(q);
      const matchesType = type === "all" || t.type.toLowerCase() === type;
      const matchesStatus =
        status === "all" || t.status.toLowerCase() === status;
      const matchesTab = tab === TABS[0] || t.status === tab;
      const matchesDate = !date || t.date.startsWith(date);
      return (
        matchesQ && matchesType && matchesStatus && matchesTab && matchesDate
      );
    });
    return rows;
  }, [query, type, status, date, tab, transfers]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = filtered.slice((page - 1) * pageSize, page * pageSize);

  const clear = () => {
    setQuery("");
    setType("all");
    setStatus("all");
    setDate("");
    setTab(TABS[0]);
    setPage(1);
  };

  return (
    <main className="mx-auto max-w-screen-2xl px-4 py-6 sm:px-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-900">Transfer List</h1>
        <div
          className="relative"
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(false);
          }}
        >
          <button
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center gap-2 rounded-md bg-gray-900 px-3 py-2 text-sm font-semibold text-white hover:bg-gray-800"
          >
            <Plus className="h-4 w-4" />
            Create Transfer
          </button>
          {open && (
            <div className="absolute right-0 mt-2 w-48 overflow-hidden rounded-md border bg-white text-sm text-gray-800 shadow-md">
              <Link
                onClick={() => setOpen(false)}
                className="block px-3 py-2 hover:bg-gray-50"
                to="/transfers/create"
              >
                M2M Transfer
              </Link>
              <Link
                onClick={() => setOpen(false)}
                className="block px-3 py-2 hover:bg-gray-50"
                to="/transfers/create/credit-card"
              >
                Credit Card Payment
              </Link>
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="mb-3 rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}
      {/* Filters */}
      <div className="mb-3 grid grid-cols-1 items-center gap-3 sm:grid-cols-12">
        <div className="relative sm:col-span-3">
          <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <Search className="h-4 w-4" />
          </div>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            className="w-full rounded-md bg-white pl-9 pr-3 py-2 text-sm ring-1 ring-gray-300 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
        </div>
        <div className="sm:col-span-3">
          <select
            value={type}
            onChange={(e) => {
              setType(e.target.value);
              setPage(1);
            }}
            className="w-full rounded-md bg-white px-3 py-2 text-sm ring-1 ring-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            <option value="all">Select Transfer Type</option>
            <option value="m2m">M2M</option>
            <option value="p2p">P2P</option>
            <option value="m2y">M2Y</option>
          </select>
        </div>
        <div className="sm:col-span-3">
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            className="w-full rounded-md bg-white px-3 py-2 text-sm ring-1 ring-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            <option value="all">Select Status</option>
            {Object.keys(STATUS_COLORS).map((s) => (
              <option key={s} value={s.toLowerCase()}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <input
            type="date"
            value={date}
            onChange={(e) => {
              setDate(
                e.target.value
                  ? new Date(e.target.value)
                      .toLocaleString("en-US", {
                        month: "short",
                        day: "2-digit",
                        year: "numeric",
                      })
                      .replace(",", "")
                  : "",
              );
              setPage(1);
            }}
            className="w-full rounded-md bg-white px-3 py-2 text-sm ring-1 ring-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
        </div>
        <div className="flex gap-2 sm:col-span-1 sm:justify-end">
          <button
            onClick={clear}
            className="rounded-md bg-white px-3 py-2 text-sm font-medium text-gray-700 ring-1 ring-gray-300 hover:bg-gray-50"
          >
            Clear
          </button>
          <button
            onClick={() => setPage(1)}
            className="rounded-md bg-gray-900 px-3 py-2 text-sm font-semibold text-white hover:bg-gray-800"
          >
            Apply Filters
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => {
              setTab(t);
              setPage(1);
            }}
            className={`rounded-md px-3 py-2 text-sm font-medium ring-1 ring-gray-300 ${tab === t ? "bg-gray-900 text-white" : "bg-white text-gray-800 hover:bg-gray-50"}`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Table */}
      <Card title="">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-100 text-gray-700">
                {[
                  "Transfer ID",
                  "Transfer Type",
                  "Customer Name",
                  "From Account",
                  "To Account",
                  "Amount (USD)",
                  "Date & Time",
                  "Status",
                  "Actions",
                ].map((h) => (
                  <th
                    key={h}
                    className="whitespace-nowrap border-b border-gray-200 px-4 py-2 font-semibold"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td
                    colSpan={9}
                    className="px-4 py-10 text-center text-gray-500"
                  >
                    Loading...
                  </td>
                </tr>
              )}
              {!loading &&
                current.map((t, idx) => {
                  const globalIndex = transfers.findIndex((x) => x.id === t.id);
                  return (
                    <tr key={t.id ?? idx} className="even:bg-gray-50">
                      <td className="whitespace-nowrap border-b px-4 py-3 text-gray-700">
                        <Link
                          to={`/transfers/${globalIndex}`}
                          className="text-blue-700 hover:underline"
                        >
                          {t.id}
                        </Link>
                      </td>
                      <td className="whitespace-nowrap border-b px-4 py-3">
                        {t.type}
                      </td>
                      <td className="whitespace-nowrap border-b px-4 py-3 font-medium text-gray-900">
                        {t.customer}
                      </td>
                      <td className="whitespace-nowrap border-b px-4 py-3 text-gray-700">
                        {t.from}
                      </td>
                      <td className="whitespace-nowrap border-b px-4 py-3 text-gray-700">
                        {t.to}
                      </td>
                      <td className="whitespace-nowrap border-b px-4 py-3 tabular-nums">
                        {t.amount.toLocaleString(undefined, {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </td>
                      <td className="whitespace-nowrap border-b px-4 py-3 text-gray-700">
                        {t.date}
                      </td>
                      <td
                        className={`whitespace-nowrap border-b px-4 py-3 font-medium ${STATUS_COLORS[t.status] || "text-gray-600"}`}
                      >
                        {t.status}
                      </td>
                      <td className="whitespace-nowrap border-b px-4 py-3 text-gray-500">
                        •••
                      </td>
                    </tr>
                  );
                })}
              {!loading && current.length === 0 && (
                <tr>
                  <td
                    colSpan={9}
                    className="px-4 py-10 text-center text-gray-500"
                  >
                    No transfers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="mt-4 flex items-center justify-end gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="inline-flex h-8 w-8 items-center justify-center rounded bg-gray-200 text-gray-700 hover:bg-gray-300"
            aria-label="Previous page"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`h-8 w-8 rounded border text-sm ${page === i + 1 ? "border-gray-900 bg-gray-900 font-semibold text-white" : "border-gray-300 bg-white text-gray-800 hover:bg-gray-50"}`}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="inline-flex h-8 w-8 items-center justify-center rounded bg-gray-200 text-gray-700 hover:bg-gray-300"
            aria-label="Next page"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </Card>
    </main>
  );
}

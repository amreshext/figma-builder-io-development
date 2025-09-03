import { useMemo, useState } from "react";
import { useEffect, useMemo, useState } from "react";
import Card from "@/components/common/Card";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { listCustomers } from "@/services/customers";

const BadgeText = ({ children, color = "gray" }) => (
  <span
    className={
      color === "green"
        ? "font-medium text-emerald-600"
        : color === "red"
          ? "font-medium text-red-600"
          : "text-gray-500"
    }
  >
    {children}
  </span>
);

export default function Customers() {
  const [query, setQuery] = useState("");
  const [account, setAccount] = useState("all");
  const [kyc, setKyc] = useState("all");
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    listCustomers()
      .then((rows) => {
        if (mounted) setCustomers(rows || []);
      })
      .catch((e) => setError(e?.message || "Failed to load customers"))
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let rows = customers.filter((c) => {
      const matchesQ =
        !q ||
        c.id.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        (c.email ?? "").toLowerCase().includes(q);
      const matchesAcc =
        account === "all" || c.account.toLowerCase() === account;
      const matchesKyc = kyc === "all" || c.kyc.toLowerCase() === kyc;
      return matchesQ && matchesAcc && matchesKyc;
    });
    return rows;
  }, [query, account, kyc, customers]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = filtered.slice((page - 1) * pageSize, page * pageSize);

  const clear = () => {
    setQuery("");
    setAccount("all");
    setKyc("all");
    setPage(1);
  };

  return (
    <main className="mx-auto max-w-screen-2xl px-4 py-6 sm:px-6">
      <h1 className="mb-4 text-xl font-semibold text-gray-900">
        Customer List
      </h1>

      {/* Filters */}
      <div className="mb-4 grid grid-cols-1 items-center gap-3 sm:grid-cols-12">
        <div className="relative sm:col-span-4">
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
            value={account}
            onChange={(e) => {
              setAccount(e.target.value);
              setPage(1);
            }}
            className="w-full rounded-md bg-white px-3 py-2 text-sm ring-1 ring-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            <option value="all">Select Account Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
        <div className="sm:col-span-3">
          <select
            value={kyc}
            onChange={(e) => {
              setKyc(e.target.value);
              setPage(1);
            }}
            className="w-full rounded-md bg-white px-3 py-2 text-sm ring-1 ring-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            <option value="all">Select KYC Status</option>
            <option value="verified">Verified</option>
            <option value="not verified">Not Verified</option>
          </select>
        </div>
        <div className="flex gap-2 sm:col-span-2 sm:justify-end">
          <button
            onClick={clear}
            className="rounded-md bg-white px-3 py-2 text-sm font-medium text-gray-700 ring-1 ring-gray-300 hover:bg-gray-50"
          >
            Clear
          </button>
          <button
            onClick={() => setPage(1)}
            className="rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white hover:bg-gray-800"
          >
            Apply Filters
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-3 rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}
      {/* Table */}
      <Card title="">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="bg-blue-50 text-gray-700">
                {[
                  "Customer ID",
                  "Customer Name",
                  "Email",
                  "Phone Number",
                  "Date of Birth",
                  "Address",
                  "KYC Status",
                  "Account Status",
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
                    colSpan={8}
                    className="px-4 py-10 text-center text-gray-500"
                  >
                    Loading...
                  </td>
                </tr>
              )}
              {!loading &&
                current.map((c, idx) => {
                  const globalIndex = customers.findIndex((x) => x.id === c.id);
                  return (
                    <tr key={c.id ?? idx} className="even:bg-gray-50">
                      <td className="whitespace-nowrap border-b px-4 py-3 text-gray-700">
                        <Link
                          to={`/customers/${globalIndex}`}
                          className="text-blue-700 hover:underline"
                        >
                          {c.id}
                        </Link>
                      </td>
                      <td className="whitespace-nowrap border-b px-4 py-3 text-gray-900 font-medium">
                        <Link
                          to={`/customers/${(page - 1) * pageSize + idx}`}
                          className="hover:underline"
                        >
                          {c.name}
                        </Link>
                      </td>
                      <td className="whitespace-nowrap border-b px-4 py-3">
                        {c.email ? (
                          <span className="text-gray-700">{c.email}</span>
                        ) : (
                          <BadgeText color="red">Not Available</BadgeText>
                        )}
                      </td>
                      <td className="whitespace-nowrap border-b px-4 py-3 text-gray-700">
                        {c.phone}
                      </td>
                      <td className="whitespace-nowrap border-b px-4 py-3 text-gray-700">
                        {c.dob}
                      </td>
                      <td className="border-b px-4 py-3 text-gray-700">
                        {c.address ?? (
                          <span className="text-red-600">Not Available</span>
                        )}
                      </td>
                      <td className="whitespace-nowrap border-b px-4 py-3">
                        {c.kyc === "Verified" ? (
                          <BadgeText color="green">Verified</BadgeText>
                        ) : (
                          <BadgeText color="red">Not Verified</BadgeText>
                        )}
                      </td>
                      <td className="whitespace-nowrap border-b px-4 py-3">
                        {c.account === "Active" ? (
                          <BadgeText color="green">Active</BadgeText>
                        ) : (
                          <BadgeText color="red">Inactive</BadgeText>
                        )}
                      </td>
                    </tr>
                  );
                })}
              {!loading && current.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="px-4 py-10 text-center text-gray-500"
                  >
                    No customers found.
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
              className={`h-8 w-8 rounded border text-sm ${
                page === i + 1
                  ? "border-gray-900 bg-gray-900 font-semibold text-white"
                  : "border-gray-300 bg-white text-gray-800 hover:bg-gray-50"
              }`}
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

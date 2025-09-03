import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Card from "@/components/common/Card";
import { Search } from "lucide-react";

function Labeled({ label, children, required }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 inline-block text-xs font-medium text-gray-700">
        {label} {required ? <span className="text-red-600">*</span> : null}
      </span>
      {children}
    </label>
  );
}

export default function TransferCreateCard() {
  const [autoPay, setAutoPay] = useState(false);
  const cards = [
    { last4: "1103", outstanding: 750, status: "Pending", active: true },
    { last4: "4235", outstanding: 0, status: "—", active: false },
    { last4: "2356", outstanding: 0, status: "—", active: false },
  ];

  return (
    <main className="mx-auto max-w-screen-2xl px-4 py-6 sm:px-6">
      {/* Breadcrumb */}
      <div className="mb-2 text-sm text-gray-500">
        <Link to="/transfers" className="hover:underline">Transfer List</Link>
        <span className="mx-1 text-gray-400">›</span>
        <span className="hover:underline">Create Transfer</span>
        <span className="mx-1 text-gray-400">›</span>
        <span className="font-semibold text-gray-700">Credit Card Payment</span>
      </div>

      <h1 className="mb-4 text-2xl font-semibold text-gray-900">Credit Card Payment</h1>

      <Card title="Customer Details">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-5">
          <Labeled label="Customer Name" required>
            <input className="w-full rounded-md bg-white px-3 py-2 text-sm ring-1 ring-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-600" defaultValue="John Smith" />
          </Labeled>
          <div className="flex items-end justify-center text-sm text-gray-500">or</div>
          <Labeled label="Customer ID" required>
            <input className="w-full rounded-md bg-white px-3 py-2 text-sm ring-1 ring-gray-300" defaultValue="CU-4958-3495" />
          </Labeled>
          <div className="sm:col-span-1">
            <div className="text-xs font-medium text-gray-500">Total Credit Cards</div>
            <div className="mt-1 text-sm font-semibold text-gray-800">3</div>
          </div>
          <div className="sm:col-span-1">
            <div className="text-xs font-medium text-gray-500">Total Outstanding Amount</div>
            <div className="mt-1 text-sm font-semibold text-gray-800">USD 2,000</div>
          </div>
        </div>
      </Card>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Cards list */}
        <aside className="lg:col-span-3">
          <div className="rounded-md border bg-white">
            {cards.map((c, i) => (
              <div key={i} className={`flex items-center gap-3 border-b px-4 py-4 last:border-b-0 ${c.active ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-800'}`}>
                <div className={`h-6 w-10 rounded ${c.active ? 'bg-white' : 'bg-gray-300'}`} />
                <div className="flex-1">
                  <div className="text-sm font-semibold">XXXX-XXXX-{c.last4}</div>
                  {c.active && (
                    <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <div className="opacity-80">Outstanding Amount</div>
                        <div className="text-base font-semibold">USD {c.outstanding}</div>
                      </div>
                      <div>
                        <div className="opacity-80">Status</div>
                        <div className="text-base font-semibold">{c.status}</div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Payment details */}
        <section className="lg:col-span-9 space-y-4">
          <Card title="Payment Details">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <Labeled label="From Account Number" required>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input className="w-full rounded-md bg-white pl-9 pr-3 py-2 text-sm ring-1 ring-gray-300" placeholder="Enter Last 4 Digits" />
                </div>
              </Labeled>
              <Labeled label="Payment Amount" required>
                <input className="w-full rounded-md bg-white px-3 py-2 text-sm ring-1 ring-gray-300" defaultValue="USD 750" />
              </Labeled>
              <Labeled label="Payment Description" required>
                <input className="w-full rounded-md bg-white px-3 py-2 text-sm ring-1 ring-gray-300" defaultValue="Credit card payment processing" />
              </Labeled>
            </div>
          </Card>

          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-800">Setup Autopay</span>
            <button onClick={() => setAutoPay((s) => !s)} aria-pressed={autoPay} className={`relative h-6 w-11 rounded-full transition-colors ${autoPay ? 'bg-emerald-600' : 'bg-gray-300'}`}>
              <span className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${autoPay ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          <Card title="">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <Labeled label="Payment Frequency" required>
                <select disabled={!autoPay} className="w-full rounded-md bg-white px-3 py-2 text-sm ring-1 ring-gray-300 disabled:bg-gray-100 disabled:text-gray-500">
                  <option>Monthly</option>
                  <option>Weekly</option>
                  <option>Daily</option>
                </select>
              </Labeled>
              <Labeled label="Start Date" required>
                <input type="date" disabled={!autoPay} className="w-full rounded-md bg-white px-3 py-2 text-sm ring-1 ring-gray-300 disabled:bg-gray-100 disabled:text-gray-500" />
              </Labeled>
              <Labeled label="End Date" required>
                <input type="date" disabled={!autoPay} className="w-full rounded-md bg-white px-3 py-2 text-sm ring-1 ring-gray-300 disabled:bg-gray-100 disabled:text-gray-500" />
              </Labeled>
            </div>
          </Card>
        </section>
      </div>

      {/* Footer actions */}
      <div className="mt-6 flex items-center justify-end gap-3">
        <Link to="/transfers" className="rounded-md bg-white px-4 py-2 text-sm font-medium text-gray-700 ring-1 ring-gray-300 hover:bg-gray-50">Cancel</Link>
        <button className="rounded-md bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-800">Confirm Payment</button>
      </div>
    </main>
  );
}

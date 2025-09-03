import { useState } from "react";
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

export default function TransferCreate() {
  const [schedule, setSchedule] = useState(false);

  return (
    <main className="mx-auto max-w-screen-2xl px-4 py-6 sm:px-6">
      {/* Breadcrumb */}
      <div className="mb-2 text-sm text-gray-500">
        <Link to="/transfers" className="hover:underline">Transfer List</Link>
        <span className="mx-1 text-gray-400">›</span>
        <span className="hover:underline">Create Transfer</span>
        <span className="mx-1 text-gray-400">›</span>
        <span className="font-semibold text-gray-700">M2M Transfer</span>
      </div>

      <h1 className="mb-4 text-2xl font-semibold text-gray-900">M2M Transfer</h1>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* From Account */}
        <Card title="From Account (Sender)">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Labeled label="Account Nick Name" required>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input className="w-full rounded-md bg-white pl-9 pr-3 py-2 text-sm ring-1 ring-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-600" placeholder="Enter Account Nick Name" />
              </div>
            </Labeled>
            <Labeled label="Account Number" required>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input className="w-full rounded-md bg-white pl-9 pr-3 py-2 text-sm ring-1 ring-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-600" placeholder="Enter Last 4 Digits" />
              </div>
            </Labeled>
            <Labeled label="Account Type" required>
              <select className="w-full rounded-md bg-white px-3 py-2 text-sm ring-1 ring-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-600">
                <option>Select Account Type</option>
                <option>Checking</option>
                <option>Savings</option>
              </select>
            </Labeled>
            <div className="text-sm">
              <div className="text-xs font-medium text-gray-500">Current Balance</div>
              <div className="mt-1 font-semibold text-gray-800">USD 186,000</div>
            </div>
            <Labeled label="Transfer Amount" required>
              <input className="w-full rounded-md bg-white px-3 py-2 text-sm ring-1 ring-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-600" placeholder="Enter Transfer Amount" />
            </Labeled>
            <div className="text-sm">
              <div className="text-xs font-medium text-gray-500">Daily Transfer Limit</div>
              <div className="mt-1 font-semibold text-gray-800">USD 25,000</div>
            </div>
          </div>
        </Card>

        {/* To Account */}
        <Card title="To Account (Beneficiary)">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Labeled label="Account Nick Name" required>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input className="w-full rounded-md bg-white pl-9 pr-3 py-2 text-sm ring-1 ring-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-600" placeholder="Enter Account Nick Name" />
              </div>
            </Labeled>
            <Labeled label="Account Number" required>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input className="w-full rounded-md bg-white pl-9 pr-3 py-2 text-sm ring-1 ring-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-600" placeholder="Enter Last 4 Digits" />
              </div>
            </Labeled>
            <Labeled label="Account Type" required>
              <select className="w-full rounded-md bg-white px-3 py-2 text-sm ring-1 ring-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-600">
                <option>Select Account Type</option>
                <option>Checking</option>
                <option>Savings</option>
              </select>
            </Labeled>
            <div className="text-sm">
              <div className="text-xs font-medium text-gray-500">Current Balance</div>
              <div className="mt-1 font-semibold text-gray-800">USD 117,560</div>
            </div>
            <Labeled label="Memo">
              <input className="w-full rounded-md bg-white px-3 py-2 text-sm ring-1 ring-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-600" placeholder="Enter Comments" />
            </Labeled>
            <div />
          </div>
        </Card>
      </div>

      {/* Schedule toggle */}
      <div className="mt-4 flex items-center gap-3">
        <span className="text-sm font-medium text-gray-800">Schedule Transfer</span>
        <button
          onClick={() => setSchedule((s) => !s)}
          aria-pressed={schedule}
          className={`relative h-6 w-11 rounded-full transition-colors ${schedule ? 'bg-emerald-600' : 'bg-gray-300'}`}
        >
          <span className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${schedule ? 'translate-x-5' : ''}`} />
        </button>
      </div>

      {/* Schedule section */}
      <Card title="" action={<span className="text-xs text-gray-600">{schedule ? 'Enabled' : 'Disabled'}</span>}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
          <Labeled label="Transfer Schedule Type" required>
            <select disabled={!schedule} className="w-full rounded-md bg-white px-3 py-2 text-sm ring-1 ring-gray-300 disabled:bg-gray-100 disabled:text-gray-500">
              <option>Scheduled Recurring</option>
              <option>One-time</option>
            </select>
          </Labeled>
          <Labeled label="Transfer Frequency" required>
            <select disabled={!schedule} className="w-full rounded-md bg-white px-3 py-2 text-sm ring-1 ring-gray-300 disabled:bg-gray-100 disabled:text-gray-500">
              <option>Weekly</option>
              <option>Monthly</option>
              <option>Daily</option>
            </select>
          </Labeled>
          <Labeled label="Transfer Day & Time" required>
            <input disabled={!schedule} defaultValue="Every Monday at 10:00 AM" className="w-full rounded-md bg-white px-3 py-2 text-sm ring-1 ring-gray-300 disabled:bg-gray-100 disabled:text-gray-500" />
          </Labeled>
          <Labeled label="End Date" required>
            <input type="text" disabled={!schedule} defaultValue="Dec 01 2025, 20 Occurrences" className="w-full rounded-md bg-white px-3 py-2 text-sm ring-1 ring-gray-300 disabled:bg-gray-100 disabled:text-gray-500" />
          </Labeled>
        </div>
      </Card>

      {/* Footer actions */}
      <div className="mt-6 flex items-center justify-end gap-3">
        <Link to="/transfers" className="rounded-md bg-white px-4 py-2 text-sm font-medium text-gray-700 ring-1 ring-gray-300 hover:bg-gray-50">Cancel</Link>
        <button className="rounded-md bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-800">Confirm Transfer</button>
      </div>
    </main>
  );
}

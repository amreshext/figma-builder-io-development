import { useEffect, useState } from "react";
import TaskOverview from "@/components/dashboard/TaskOverview";
import CaseOverview from "@/components/dashboard/CaseOverview";
import CaseAssignment from "@/components/dashboard/CaseAssignment";
import QuickLinks from "@/components/dashboard/QuickLinks";

export default function Index() {
  const [greeting, setGreeting] = useState("");
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  }, []);

  return (
    <main className="mx-auto max-w-screen-2xl px-4 py-5 sm:px-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">{greeting} John!</h1>
        <button className="inline-flex items-center gap-2 rounded-md bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm ring-1 ring-gray-200 hover:bg-gray-50">Re-arrange Widgets</button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <TaskOverview />
        </div>
        <div className="lg:col-span-4 space-y-2">
          <CaseOverview />
          <QuickLinks />
        </div>
        <div className="lg:col-span-4">
          <CaseAssignment />
        </div>
      </div>
    </main>
  );
}

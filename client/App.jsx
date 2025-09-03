import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Transfers from "./pages/Transfers";
import Customers from "./pages/Customers";
import CustomerDetails from "./pages/CustomerDetails";
import TransferCreate from "./pages/TransferCreate";
import TransferCreateCard from "./pages/TransferCreateCard";
import TransferDetails from "./pages/TransferDetails";
import Frauds from "./pages/Frauds";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Header />
        <div className="mx-auto flex max-w-screen-2xl">
          <Sidebar />
          <main className="min-h-[calc(100vh-56px)] flex-1 bg-[#f6f8fc]">
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/customers/:idx" element={<CustomerDetails />} />
              <Route path="/transfers" element={<Transfers />} />
              <Route path="/transfers/create" element={<TransferCreate />} />
              <Route path="/transfers/create/credit-card" element={<TransferCreateCard />} />
              <Route path="/transfers/:idx" element={<TransferDetails />} />
              <Route path="/frauds" element={<Frauds />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

const rootEl = document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(<App />);
}

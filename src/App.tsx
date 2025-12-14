import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import Pendaftaran from "./pages/Pendaftaran";
import Antrean from "./pages/Antrean";
import Kamar from "./pages/Kamar";
import RawatJalan from "./pages/RawatJalan";
import RawatInap from "./pages/RawatInap";
import IGD from "./pages/IGD";
import Farmasi from "./pages/Farmasi";
import Laboratorium from "./pages/Laboratorium";
import Billing from "./pages/Billing";
import KlaimAsuransi from "./pages/KlaimAsuransi";
import Inventory from "./pages/Inventory";
import SDM from "./pages/SDM";
import BPJS from "./pages/BPJS";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/pendaftaran" element={<Pendaftaran />} />
          <Route path="/antrean" element={<Antrean />} />
          <Route path="/kamar" element={<Kamar />} />
          <Route path="/rawat-jalan" element={<RawatJalan />} />
          <Route path="/rawat-inap" element={<RawatInap />} />
          <Route path="/igd" element={<IGD />} />
          <Route path="/farmasi" element={<Farmasi />} />
          <Route path="/laboratorium" element={<Laboratorium />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/klaim" element={<KlaimAsuransi />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/sdm" element={<SDM />} />
          <Route path="/bpjs" element={<BPJS />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

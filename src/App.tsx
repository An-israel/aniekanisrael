import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import Speaking from "./pages/Speaking";
import Coaching from "./pages/Coaching";
import Resources from "./pages/Resources";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminPortfolio from "./pages/admin/AdminPortfolio";
import AdminSpeaking from "./pages/admin/AdminSpeaking";
import AdminResources from "./pages/admin/AdminResources";
import AdminCoaching from "./pages/admin/AdminCoaching";
import AdminImages from "./pages/admin/AdminImages";
import AdminMessages from "./pages/admin/AdminMessages";
import AdminContent from "./pages/admin/AdminContent";
import AdminBrands from "./pages/admin/AdminBrands";
import AdminWebProjects from "./pages/admin/AdminWebProjects";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/speaking" element={<Speaking />} />
          <Route path="/coaching" element={<Coaching />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/portfolio" element={<AdminPortfolio />} />
          <Route path="/admin/speaking" element={<AdminSpeaking />} />
          <Route path="/admin/resources" element={<AdminResources />} />
          <Route path="/admin/coaching" element={<AdminCoaching />} />
          <Route path="/admin/images" element={<AdminImages />} />
          <Route path="/admin/messages" element={<AdminMessages />} />
          <Route path="/admin/content" element={<AdminContent />} />
          <Route path="/admin/brands" element={<AdminBrands />} />
          <Route path="/admin/web-projects" element={<AdminWebProjects />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

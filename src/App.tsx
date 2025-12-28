import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages - NEW FLOW: Home → Metal → Category → Items → Details
import Index from "./pages/Index";
import MetalCategories from "./pages/MetalCategories";
import CategoryItems from "./pages/CategoryItems";
import ItemDetails from "./pages/ItemDetails";
import CustomOrder from "./pages/CustomOrder";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Admin from "./pages/Admin";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Home - Metal Selection */}
          <Route path="/" element={<Index />} />
          
          {/* Metal Type → Categories */}
          <Route path="/:metal" element={<MetalCategories />} />
          
          {/* Metal + Category → Items List */}
          <Route path="/:metal/:category" element={<CategoryItems />} />
          
          {/* Metal + Category + Item ID → Item Details */}
          <Route path="/:metal/:category/:itemId" element={<ItemDetails />} />
          
          {/* Custom Order */}
          <Route path="/custom-order" element={<CustomOrder />} />

          {/* Admin */}
          <Route path="/admin" element={<Admin />} />
          
          {/* Contact */}
          <Route path="/contact" element={<Contact />} />
          
          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

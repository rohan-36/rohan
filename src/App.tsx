
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "@/components/Layout";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Resume from "./pages/Resume";
import Blog from "./pages/Blog";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import InterestDetail from "./pages/InterestDetail";
import Milestones from "./pages/Milestones";
import EssentialTips from "./pages/blog/EssentialTips";
import ReactHooks from "./pages/blog/ReactHooks";
import FutureWebDev from "./pages/blog/FutureWebDev";
import Certificates from "./pages/Certificates";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/blogs" element={<Blog />} />
            <Route path="/blogs/essential-tips" element={<EssentialTips />} />
            <Route path="/blogs/react-hooks" element={<ReactHooks />} />
            <Route path="/blogs/future-web-dev" element={<FutureWebDev />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/milestones" element={<Milestones />} />
            <Route path="/certificates" element={<Certificates />} />
            <Route path="/interests/:interest" element={<InterestDetail />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

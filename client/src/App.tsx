import { Route, Switch } from "wouter";
import { Router } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import HomePage from "@/pages/home";
import ProgramsPage from "@/pages/programs";
import ContactPage from "@/pages/contact";
import DonatePage from "@/pages/donate";
import AboutPage from "@/pages/about";
import OurChildrenPage from "@/pages/children";
import AdoptPage from "@/pages/adopt";

function Routes() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/programs" component={ProgramsPage} />
      <Route path="/children" component={OurChildrenPage} />
      <Route path="/adopt" component={AdoptPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/donate" component={DonatePage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <TooltipProvider>
          <Toaster />
          <Routes />
        </TooltipProvider>
      </Router>
    </QueryClientProvider>
  );
}

export default App;

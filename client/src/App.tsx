import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Library from "@/pages/Library";
import BookEditor from "@/pages/BookEditor";
import CoverCreator from "@/pages/CoverCreator";
import Reader from "@/pages/Reader";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Library} />
      <Route path="/editor/:id" component={BookEditor} />
      <Route path="/cover/:id" component={CoverCreator} />
      <Route path="/reader/:id" component={Reader} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

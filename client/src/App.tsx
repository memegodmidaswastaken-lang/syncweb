import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import LoginForm from "@/components/LoginForm";
import BrowserPage from "@/pages/browser";
import NotFound from "@/pages/not-found";

function Router() {
  const [user, setUser] = useState<{ username: string; isAdmin: boolean } | null>(null);

  const handleLogin = (username: string, password: string, isAdmin: boolean) => {
    setUser({ username, isAdmin });
  };

  if (!user) {
    return <LoginForm onLogin={handleLogin} />;
  }

  return (
    <Switch>
      <Route path="/">
        <BrowserPage username={user.username} isAdmin={user.isAdmin} />
      </Route>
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

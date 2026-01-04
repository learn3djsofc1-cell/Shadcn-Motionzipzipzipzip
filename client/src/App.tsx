import { Switch, Route, useLocation, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import LoginPage from "@/pages/login";
import SignupPage from "@/pages/signup";
import { DashboardLayout } from "@/components/dashboard-layout";
import DashboardOverview from "@/pages/dashboard/overview";
import CardsPage from "@/pages/dashboard/cards";
import TransactionsPage from "@/pages/dashboard/transactions";
import TopUpPage from "@/pages/dashboard/topup";
import SettingsPage from "@/pages/dashboard/settings";
import { useAuth } from "@/hooks/use-auth";
import { Loader2 } from "lucide-react";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const [location] = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F5F5]">
        <Loader2 className="w-8 h-8 animate-spin text-[#2D5A4A]" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Redirect to="/login" />;
  }

  return <>{children}</>;
}

function DashboardRoutes() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <Switch>
          <Route path="/dashboard" component={DashboardOverview} />
          <Route path="/dashboard/cards" component={CardsPage} />
          <Route path="/dashboard/transactions" component={TransactionsPage} />
          <Route path="/dashboard/topup" component={TopUpPage} />
          <Route path="/dashboard/settings" component={SettingsPage} />
        </Switch>
      </DashboardLayout>
    </ProtectedRoute>
  );
}

function Router() {
  const [location] = useLocation();
  
  if (location.startsWith("/dashboard")) {
    return <DashboardRoutes />;
  }
  
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/login" component={LoginPage} />
      <Route path="/signup" component={SignupPage} />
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

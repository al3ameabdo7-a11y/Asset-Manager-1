import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

// Pages
import HomePage from "@/pages/HomePage";
import CreationSitesWebPage from "@/pages/CreationSitesWebPage";
import DeveloppementApplicationsPage from "@/pages/DeveloppementApplicationsPage";
import FlashDeblocagePage from "@/pages/FlashDeblocagePage";
import SolutionsNumeriquesPage from "@/pages/SolutionsNumeriquesPage";
import LogoDesignPage from "@/pages/LogoDesignPage";
import CarteVisitePage from "@/pages/CarteVisitePage";
import ContactPage from "@/pages/ContactPage";
import AboutPage from "@/pages/AboutPage";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/creation-sites-web" component={CreationSitesWebPage} />
      <Route path="/developpement-applications" component={DeveloppementApplicationsPage} />
      <Route path="/flash-deblocage" component={FlashDeblocagePage} />
      <Route path="/solutions-numeriques" component={SolutionsNumeriquesPage} />
      <Route path="/logo-design" component={LogoDesignPage} />
      <Route path="/carte-visite" component={CarteVisitePage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/about" component={AboutPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <div className="flex min-h-screen flex-col bg-background text-foreground selection:bg-primary/30">
            <Navbar />
            <main className="flex-1">
              <Router />
            </main>
            <Footer />
          </div>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

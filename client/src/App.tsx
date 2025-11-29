import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import FlightSearch from "@/pages/FlightSearch";
import TrainSearch from "@/pages/TrainSearch";
import HotelSearch from "@/pages/HotelSearch";
import Booking from "@/pages/Booking";
import Payment from "@/pages/Payment";
import Confirmation from "@/pages/Confirmation";
import Promo from "@/pages/Promo";
import FlightLanding from "@/pages/FlightLanding";
import TrainLanding from "@/pages/TrainLanding";
import HotelLanding from "@/pages/HotelLanding";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/pesawat" component={FlightLanding} />
      <Route path="/pesawat/search" component={FlightSearch} />
      <Route path="/kereta" component={TrainLanding} />
      <Route path="/kereta/search" component={TrainSearch} />
      <Route path="/hotel" component={HotelLanding} />
      <Route path="/hotel/search" component={HotelSearch} />
      <Route path="/booking/:type/:id" component={Booking} />
      <Route path="/payment/:id" component={Payment} />
      <Route path="/confirmation/:id" component={Confirmation} />
      <Route path="/promo" component={Promo} />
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

import { registerWidget } from "@/components/applicative/renderers/registry";
import FlightDetails from "@/components/applicative/widgets/flight-details";
import FlightDetailsSchema from "@/schemas/widget/flight-details";

export function registerAllWidgets() {
    registerWidget({
        contentType: "flight-details",
        description: "Flight itinerary card with airline, route, times, and optional price.",
        propsSchema: FlightDetailsSchema,
        propsShape: `{
  airline: string,
  flightNumber: string,
  departure: { code: string, city: string, time: string },
  arrival: { code: string, city: string, time: string },
  duration: string,
  price?: string
}`,
        component: FlightDetails,
    });
}

registerAllWidgets();

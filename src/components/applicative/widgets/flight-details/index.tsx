import { PlaneIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import FlightDetailsSchema from "@/schemas/widget/flight-details";

type FlightDetailsData = {
    airline: string;
    flightNumber: string;
    departure: { code: string; city: string; time: string };
    arrival: { code: string; city: string; time: string };
    duration: string;
    price?: string;
};

type FlightDetailsProps = {
    data: unknown;
};

function FlightDetails({ data }: FlightDetailsProps) {
    const flight = FlightDetailsSchema.parse(data) as FlightDetailsData;

    return (
        <Card className="w-full max-w-md">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between gap-2">
                    <CardTitle className="flex items-center gap-2 text-base">
                        <PlaneIcon className="size-4" />
                        {flight.airline}
                    </CardTitle>
                    <Badge variant="secondary">{flight.flightNumber}</Badge>
                </div>
                <CardDescription>{flight.duration}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <p className="text-2xl font-semibold">{flight.departure.code}</p>
                        <p className="text-sm text-muted-foreground">{flight.departure.city}</p>
                        <p className="text-sm font-medium">{flight.departure.time}</p>
                    </div>
                    <div className="flex flex-1 flex-col items-center gap-1">
                        <Separator className="w-full" />
                        <PlaneIcon className="size-4 rotate-90 text-muted-foreground" />
                    </div>
                    <div className="text-right">
                        <p className="text-2xl font-semibold">{flight.arrival.code}</p>
                        <p className="text-sm text-muted-foreground">{flight.arrival.city}</p>
                        <p className="text-sm font-medium">{flight.arrival.time}</p>
                    </div>
                </div>
                {flight.price && (
                    <p className="text-right text-sm font-semibold">{flight.price}</p>
                )}
            </CardContent>
        </Card>
    );
}

export default FlightDetails;

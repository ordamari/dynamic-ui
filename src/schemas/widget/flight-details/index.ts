import { z } from "zod";

const FlightEndpointSchema = z
    .object({
        code: z.string(),
        city: z.string(),
        time: z.string(),
    })
    .strict();

const FlightDetailsSchema = z
    .object({
        airline: z.string(),
        flightNumber: z.string(),
        departure: FlightEndpointSchema,
        arrival: FlightEndpointSchema,
        duration: z.string(),
        price: z.string().optional(),
    })
    .strict();

export default FlightDetailsSchema;

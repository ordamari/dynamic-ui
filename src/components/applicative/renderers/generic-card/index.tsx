import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

type GenericCardProps = {
    contentType: string;
    data: Record<string, unknown>;
};

function formatValue(value: unknown): string {
    if (value === null || value === undefined) {
        return "—";
    }
    if (typeof value === "object") {
        return JSON.stringify(value);
    }
    return String(value);
}

function GenericCard({ contentType, data }: GenericCardProps) {
    const entries = Object.entries(data);

    return (
        <Card className="w-full max-w-md">
            <CardHeader className="pb-3">
                <CardTitle className="text-base">{contentType}</CardTitle>
                <CardDescription>Unknown widget — showing raw data</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
                {entries.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No data provided.</p>
                ) : (
                    entries.map(([key, value]) => (
                        <div key={key} className="flex justify-between gap-4 text-sm">
                            <span className="text-muted-foreground">{key}</span>
                            <span className="text-right font-medium">{formatValue(value)}</span>
                        </div>
                    ))
                )}
            </CardContent>
        </Card>
    );
}

export default GenericCard;

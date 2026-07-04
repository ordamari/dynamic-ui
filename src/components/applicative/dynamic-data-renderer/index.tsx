import GenericCard from "@/components/applicative/renderers/generic-card";
import { resolveWidget } from "@/components/applicative/renderers/registry";

type DynamicDataRendererProps = {
    contentType: string;
    data: string;
};

function DynamicDataRenderer({ contentType, data }: DynamicDataRendererProps) {
    let parsed: unknown;

    try {
        parsed = JSON.parse(data);
    } catch {
        return (
            <GenericCard
                contentType={contentType}
                data={{ error: "Invalid JSON in widget data" }}
            />
        );
    }

    const registration = resolveWidget(contentType);

    if (!registration) {
        const record =
            parsed && typeof parsed === "object" && !Array.isArray(parsed)
                ? (parsed as Record<string, unknown>)
                : { value: parsed };
        return <GenericCard contentType={contentType} data={record} />;
    }

    const validation = registration.propsSchema.safeParse(parsed);

    if (!validation.success) {
        return (
            <GenericCard
                contentType={contentType}
                data={{
                    error: "Props validation failed",
                    details: validation.error.message,
                }}
            />
        );
    }

    const Component = registration.component;
    return <Component data={validation.data} />;
}

export default DynamicDataRenderer;

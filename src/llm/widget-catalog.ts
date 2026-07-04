import { getRegisteredWidgets } from "@/components/applicative/renderers/registry";

export function getWidgetCatalog(): string {
    const widgets = getRegisteredWidgets();

    if (widgets.length === 0) {
        return "No widgets are registered.";
    }

    const lines = widgets.map(
        (widget) =>
            `- contentType "${widget.contentType}": ${widget.description}\n  data JSON shape: ${widget.propsShape}`,
    );

    return `Registered widgets (use type 4 WIDGET when a match exists):\n${lines.join("\n")}`;
}

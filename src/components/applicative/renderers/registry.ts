import type { ComponentType } from "react";
import type { z } from "zod";

export type WidgetRegistration = {
    contentType: string;
    description: string;
    propsSchema: z.ZodType;
    propsShape: string;
    component: ComponentType<{ data: unknown }>;
};

const registry: Record<string, WidgetRegistration> = {};

export function registerWidget(registration: WidgetRegistration) {
    registry[registration.contentType] = registration;
}

export function resolveWidget(contentType: string): WidgetRegistration | null {
    return registry[contentType] ?? null;
}

export function getRegisteredWidgets(): WidgetRegistration[] {
    return Object.values(registry);
}

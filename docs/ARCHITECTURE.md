# Generative UI & Dynamic Design Architecture Specification

This document specifies the technical architecture for a maximally dynamic chat application built with **React**, **Tailwind CSS**, **shadcn/ui**, and **Base UI**. The application uses an LLM (e.g., GPT-4o-mini) with **Structured Outputs** to dynamically toggle between rendering arbitrary structured data and requesting user input via dynamically-generated forms.

The system is intentionally domain-agnostic. Any domain (travel, e-commerce, HR, finance, etc.) is handled by registering a widget — there are no hard-coded content types in the core routing logic.

---

## 1. Architectural Overview

The core principle is to treat the LLM as a **state machine** that outputs a strict **Tagged Union** (Discriminated Union) JSON payload.

The React client interprets the `type` field at runtime on `LlmMessage` entries:

- `type: LlmMessageType.SIMPLE` — the assistant `message` is shown as a bubble in the message list.
- `type: LlmMessageType.RENDER` — the assistant `message` (optional intro) plus **sanitized Tailwind HTML** in `html`, rendered inline below the intro.
- `type: LlmMessageType.FORM_REQUEST` — the assistant `message` is shown as a bubble in the message list, and the `form` is lifted into the **input area**, replacing the free-text input until the user submits.
- `type: LlmMessageType.WIDGET` — the assistant `message` (optional intro) plus a **registered React widget** resolved via `contentType` and `data` (JSON string props).

The form is never rendered inside a message bubble. It is the current *input mechanism* for the active turn.

```mermaid
flowchart LR
  LLM[LLM State Machine] -->|"type: RENDER"| HtmlBlock["Message list\n(sanitized Tailwind HTML)"]
  LLM -->|"type: WIDGET"| WidgetBlock["Message list\n(DynamicDataRenderer)"]
  LLM -->|"type: FORM_REQUEST"| MsgBubble["Message list\n(message bubble only)"]
  LLM -->|"type: FORM_REQUEST"| InputArea["Input area\n(form replaces text input)"]
  InputArea -->|submit| History[Conversation History]
  History --> LLM
```

User turns are modeled separately as `UserMessage` entries with their own `type` discriminator (`SIMPLE` or `FORM_SUBMISSION`).

---

## 2. JSON Response Schemas (Zod)

The model must strictly adhere to the following schema structure for all LLM responses. Schemas live under `src/schemas/` and are composed from small, focused modules. TypeScript types are inferred via `z.infer` in `src/types/`.

### A. LLM Message Structure

Every LLM response is a discriminated union on numeric `type` (see `src/enums/llm-message-type.ts`):

```typescript
// src/enums/llm-message-type.ts
export const LlmMessageType = {
  SIMPLE: 1,
  RENDER: 2,
  FORM_REQUEST: 3,
  WIDGET: 4,
} as const;
```

```typescript
// src/schemas/llm-message/index.ts
import SimpleLlmMessageSchema from "@/schemas/llm-message/simple-llm-message";
import FormRequestMessageSchema from "@/schemas/llm-message/form-request-message";

const LlmMessageSchema = SimpleLlmMessageSchema.or(FormRequestMessageSchema);
```

**Base fields** (shared by all LLM message variants):

```typescript
// src/schemas/llm-message/base-llm-message/index.tsx
const BaseLlmMessageSchema = z.object({
  message: z.string(),
}).strict();
```

**`SIMPLE` variant** — plain assistant text:

```typescript
const SimpleLlmMessageSchema = BaseLlmMessageSchema.extend({
  type: z.literal(LlmMessageType.SIMPLE),
});
```

**`FORM_REQUEST` variant** — assistant asks a question and supplies a dynamic form:

```typescript
const FormRequestMessageSchema = BaseLlmMessageSchema.extend({
  type: z.literal(LlmMessageType.FORM_REQUEST),
  form: FormRequestSchema,
}).strict();
```

**`RENDER` variant** — assistant intro plus free Tailwind HTML:

```typescript
const RenderLlmMessageSchema = BaseLlmMessageSchema.extend({
  type: z.literal(LlmMessageType.RENDER),
  html: z.string(),
}).strict();
```

**`WIDGET` variant** — assistant intro plus registered component props:

```typescript
const WidgetLlmMessageSchema = BaseLlmMessageSchema.extend({
  type: z.literal(LlmMessageType.WIDGET),
  contentType: z.string(),
  data: z.string(), // JSON string — validated client-side against widget schema
}).strict();
```

### B. Form Request Schema

When the LLM needs input, it emits a `form` object (not `formConfig`):

```typescript
// src/schemas/form-request/index.ts
const FormRequestSchema = z.object({
  fields: z.array(FormRequestFieldSchema),
}).strict();
```

Form fields are themselves a discriminated union on numeric `type` (see `src/enums/form-request-field-type.ts`):

| `FormRequestFieldType` | Value |
| ---------------------- | ----- |
| `TEXT`                 | 1     |
| `NUMBER`               | 2     |
| `SELECT`               | 3     |
| `DATE`                 | 4     |
| `DATE_RANGE`           | 5     |
| `CHECKBOX`             | 6     |

**Regular fields** (all types except `SELECT`):

```typescript
// src/schemas/form-request-field/regular-form-request-field/index.ts
const RegularFormRequestFieldBaseSchema = BaseFormRequestFieldSchema.extend({
  type: z.literal(FormRequestFieldType.TEXT)
    .or(z.literal(FormRequestFieldType.NUMBER))
    .or(z.literal(FormRequestFieldType.DATE))
    .or(z.literal(FormRequestFieldType.DATE_RANGE))
    .or(z.literal(FormRequestFieldType.CHECKBOX)),
});

// BaseFormRequestFieldSchema: { label: string, fieldId: string }
```

**Select fields** — require `options`:

```typescript
const SelectFormRequestFieldSchema = FormRequestFieldBaseSchema.extend({
  options: z.array(z.object({ label: z.string(), value: z.string() })),
  type: z.literal(FormRequestFieldType.SELECT),
}).strict();
```

### C. LLM Message Variants

| `type`          | Purpose                              | Key fields                    | Status      |
| --------------- | ------------------------------------ | ----------------------------- | ----------- |
| `SIMPLE`        | Plain assistant text                 | `message`                     | Implemented |
| `RENDER`        | Free Tailwind HTML layout            | `message`, `html`             | Implemented |
| `FORM_REQUEST`  | Collect missing user input           | `message`, `form`             | Implemented |
| `WIDGET`        | Registered React component           | `message`, `contentType`, `data` | Implemented |

### D. Widget Registry (`WIDGET`)

`contentType` is an **open string**. The client resolves the correct React component at runtime via a **widget registry** (`src/components/applicative/renderers/registry.ts`):

```typescript
registerWidget({
  contentType: "flight-details",
  description: "...",
  propsSchema: FlightDetailsSchema,
  propsShape: "...",
  component: FlightDetails,
});
```

- Any new domain requires only a `registerWidget(...)` call at app startup (`src/lib/register-widgets.ts`).
- `GenericCard` is the fallback for unknown `contentType` values or invalid props.
- The widget catalog is injected into the system prompt so the LLM knows when to use `WIDGET` vs `RENDER`.

### E. Free HTML Render (`RENDER`)

When no registered widget fits, the LLM emits Tailwind HTML in the `html` field. The client:

1. Sanitizes markup with DOMPurify (strips scripts, event handlers).
2. Renders via `HtmlRenderContent` inside the message bubble.
3. Relies on a Tailwind safelist (`@source inline(...)` in `index.css`) so LLM-emitted classes survive production builds.

Design-system rules live in `src/llm/design-system-context.ts` and are included in the system prompt.

### F. Supported Field Types (`FORM_REQUEST`)

| Field `type`  | UI primitive                                      | Status    |
| ------------- | ------------------------------------------------- | --------- |
| `TEXT`        | shadcn/ui `Input`                                 | Planned   |
| `NUMBER`      | shadcn/ui `Input` (`type="number"`)               | Planned   |
| `SELECT`      | shadcn/ui `Select` driven by `field.options`      | Planned   |
| `DATE`        | Date picker                                       | Planned   |
| `DATE_RANGE`  | `Popover` + range-based `Calendar`                | Planned   |
| `CHECKBOX`    | shadcn/ui `Checkbox`                              | Planned   |

Field schemas are defined; `DynamicFormRenderer` in the input area is not yet implemented.

---

## 3. User Message Schemas (Zod)

User turns are modeled independently from LLM turns via `UserMessageSchema`:

```typescript
// src/enums/user-message-type.ts
export const UserMessageType = {
  SIMPLE: 1,
  FORM_SUBMISSION: 2,
} as const;
```

```typescript
// src/schemas/user-message/index.ts
const UserMessageSchema = RegularUserMessageSchema.or(FormSubmissionUserMessageSchema);
```

**`SIMPLE` variant** — plain user text:

```typescript
const RegularUserMessageSchema = BaseUserMessageSchema.extend({
  type: z.literal(UserMessageType.SIMPLE),
  message: z.string().min(1),
});
```

**`FORM_SUBMISSION` variant** — structured form answers pushed into history after submit:

```typescript
const FormSubmissionUserMessageSchema = BaseUserMessageSchema.extend({
  type: z.literal(UserMessageType.FORM_SUBMISSION),
  formId: z.string(),
  fields: z.array(FormSubmissionFieldSchema),
});

// FormSubmissionFieldSchema: { value: string, fieldId: string, prettyValue?: string }
```

`formId` ties the submission back to the originating `FORM_REQUEST` form definition. `prettyValue` is an optional display-friendly override (e.g., a select option label instead of its raw value).

---

## 4. Frontend Implementation Strategy (React)

### A. LlmMessage Component

`src/components/applicative/llm-message/index.tsx` renders **only the message bubble** for an assistant turn. It never renders form fields.

- For `type: SIMPLE`: shows `message`.
- For `type: RENDER`: shows optional `message` + `HtmlRenderContent` (sanitized Tailwind HTML).
- For `type: FORM_REQUEST`: shows only `message`. The `form` is handled separately by the input area (see §4C).
- For `type: WIDGET`: shows optional `message` + `DynamicDataRenderer` below it.

`LlmMessage` routes to subcomponents under `llm-message/` (`simple-llm-message`, `render-llm-message`, `widget-llm-message`, `form-request-llm-message`).

### B. UserMessage Component

`src/components/applicative/user-message/index.tsx` routes on `message.type`:

- `SIMPLE` — renders `message` inside a right-aligned bubble.
- `FORM_SUBMISSION` — resolves the original form definition via `WithForm` (keyed by `formId`) and renders `UserFormSubmission`, a compact labeled key/value card.

```tsx
<Message align="end">
  {message.type === UserMessageType.FORM_SUBMISSION && (
    <WithForm formId={message.formId}>
      {(form) => (
        <UserFormSubmission formFields={form.fields} userFields={message.fields} />
      )}
    </WithForm>
  )}
  {message.type === UserMessageType.SIMPLE && (
    <BubbleContent>{message.message}</BubbleContent>
  )}
</Message>
```

`UserFormSubmission` matches each submitted `fieldId` to the original form field's `label` and displays `prettyValue ?? value`.

### C. Input Area — Controlled by `useChat` *(planned)*

`App.tsx` currently renders a basic `UserInput` text field. The target design reads `useChat.activeForm`. When non-null the text input is replaced by `DynamicFormRenderer`:

```tsx
{activeForm ? (
  <DynamicFormRenderer
    config={activeForm}
    onSubmit={(data) => submitForm(activeForm.formId, data)}
  />
) : (
  <UserInput onSend={sendMessage} />
)}
```

`activeForm` will be set when the LLM responds with `type: FORM_REQUEST` and cleared on form submission.

### D. Dynamic Form Interpreter Guidelines *(planned)*

`DynamicFormRenderer.tsx` should loop over `form.fields` and map each item to a functional shadcn/ui / Base UI primitive:

| Field type   | Implementation                                                                 |
| ------------ | ------------------------------------------------------------------------------ |
| `TEXT`       | Styled `Input` component                                                       |
| `NUMBER`     | Styled `Input` with numeric validation                                         |
| `SELECT`     | Custom `Select` loop using `field.options`                                     |
| `DATE`       | Date picker component                                                          |
| `DATE_RANGE` | `Popover` embedding a range-based `Calendar` component                         |
| `CHECKBOX`   | Styled `Checkbox` component                                                    |

### E. Dynamic Data Renderer (`WIDGET`)

`DynamicDataRenderer` parses the `data` JSON string, validates props against the widget's Zod schema via `resolveWidget(contentType)`, and renders the registered component or `GenericCard` fallback.

This means adding a new widget never touches `DynamicDataRenderer` — only a new component + `registerWidget` call is needed.

---

## 5. Conversation State Flow (Lifecycle)

```mermaid
sequenceDiagram
  participant User
  participant Client as React Client
  participant LLM

  User->>Client: Any open-ended intent
  Client->>LLM: User prompt
  LLM->>Client: type: FORM_REQUEST + form (fields decided by LLM)
  Client->>User: Renders message bubble in list
  Client->>User: Replaces input bar with DynamicFormRenderer
  User->>Client: Submits form via input area
  Client->>Client: Push FORM_SUBMISSION UserMessage to history
  Client->>LLM: Form submission context
  LLM->>Client: type: WIDGET + contentType + data
  Client->>User: Renders resolveWidget(contentType)
  LLM->>Client: type: RENDER + html
  Client->>User: Renders sanitized Tailwind HTML
```

### Step-by-step

1. **User Prompt** — User types any open-ended intent (`UserMessageType.SIMPLE`). No domain is assumed by the client.

2. **LLM Evaluation** — The model analyzes the request, detects what information it needs, and decides whether to collect input first (`FORM_REQUEST`) or render a result immediately (`RENDER`).

3. **Form Generation** — If the model needs input, it emits a `form` with fields it invented at runtime (field IDs, types, labels, and options are all LLM-generated). The `message` (the LLM's question) is appended to the message list as a normal bubble.

4. **UI Render** — The `form` will be stored in `useChat.activeForm`. The input bar detects a non-null `activeForm` and renders `DynamicFormRenderer` instead of the text input. No pre-defined form schema exists on the frontend.

5. **User Submission** — The user fills out the form in the input area and submits. `activeForm` is cleared, the input bar reverts to the normal text input, and a `FORM_SUBMISSION` `UserMessage` is pushed into the conversation history.

6. **State Sync** — The frontend serializes the form into both a visual entry (`FORM_SUBMISSION`) and a structured context string for the LLM:

   ```
   [System Context: User filled form '<formId>' with data: <fieldId>=<value>, ...]
   ```

7. **Final Output** — The model returns `type: WIDGET` with a registered `contentType` and JSON `data`, or `type: RENDER` with Tailwind `html` for one-off layouts. The client renders via the widget registry or `HtmlRenderContent`.

---

## 6. Conversation Entry Types

The conversation is an ordered list of `LlmMessage` and `UserMessage` entries — not a single `role`-based union:

```typescript
type ConversationEntry = LlmMessage | UserMessage;
```

`Conversation` maps each entry to its visual component:

| Message type                         | Component rendered              | Alignment |
| ------------------------------------ | ------------------------------- | --------- |
| `UserMessageType.SIMPLE`             | `UserMessage` (text bubble)     | end       |
| `UserMessageType.FORM_SUBMISSION`    | `UserMessage` → `UserFormSubmission` | end  |
| `LlmMessageType.SIMPLE`              | `LlmMessage` (text bubble)           | start     |
| `LlmMessageType.RENDER`              | `LlmMessage` + HTML render           | start     |
| `LlmMessageType.FORM_REQUEST`        | `LlmMessage` (text bubble only)      | start     |
| `LlmMessageType.WIDGET`              | `LlmMessage` + widget renderer       | start     |

`UserFormSubmission` renders on the **user side** (align end) as a compact labeled key/value card — making the submitted form data a permanent, readable part of the conversation thread. It resolves field labels via `WithForm`, which looks up the original `FormRequest` by `formId`.

---

## 7. File Structure

```
src/
├── enums/
│   ├── llm-message-type.ts
│   ├── user-message-type.ts
│   └── form-request-field-type.ts
├── schemas/
│   ├── llm-message/
│   │   ├── index.ts                          # LlmMessageSchema union
│   │   ├── base-llm-message/index.tsx
│   │   ├── simple-llm-message/index.ts
│   │   └── form-request-message/index.ts
│   ├── user-message/
│   │   ├── index.ts                          # UserMessageSchema union
│   │   ├── base-user-message/index.ts
│   │   ├── regular-user-message/index.ts
│   │   └── form-submission-user-message/
│   │       ├── index.ts
│   │       └── form-submission-field/index.ts
│   ├── form-request/
│   │   └── index.ts
│   ├── form-request-field/
│   │   ├── index.ts
│   │   ├── base-form-request-field/index.ts
│   │   ├── regular-form-request-field/index.ts
│   │   └── select-form-field-request-field/
│   │       ├── index.ts
│   │       └── select-form-field-option/index.ts
│   └── user-input.ts
├── types/
│   ├── llm-message.ts                        # z.infer<typeof LlmMessageSchema>
│   ├── user-message.ts
│   ├── form-request.ts
│   ├── form-submission-user-message.ts
│   └── user-input.ts
├── components/
│   ├── applicative/
│   │   ├── conversation.tsx                 # Renders message list
│   │   ├── llm-message/index.tsx            # Assistant bubble
│   │   ├── user-message/
│   │   │   ├── index.tsx                    # User bubble router
│   │   │   ├── user-form-submission/index.tsx
│   │   │   └── with-form.tsx                # formId → FormRequest lookup
│   │   └── user-input.tsx                   # Text input (basic; dynamic form planned)
│   ├── renderers/                           # planned
│   │   ├── registry.ts
│   │   ├── GenericCardRenderer.tsx
│   │   └── [domain].tsx
│   └── ui/                                  # shadcn/ui primitives
└── hooks/
    └── useChat.ts                           # planned — conversation state + form sync
```

Domain-specific renderers under `renderers/` are purely additive. The core routing pipeline (`LlmMessage` → `DynamicDataRenderer` → `resolveRenderer`) never changes when a new renderer is added.

---

## 8. Key Design Constraints

- **Strict schema validation** — All LLM responses must pass `LlmMessageSchema.parse()` before rendering.
- **Discriminated routing** — Never infer intent from payload shape alone; always branch on numeric `type`.
- **Separate message models** — `LlmMessage` and `UserMessage` are independent discriminated unions, not a shared `role` field.
- **Field identity** — Form fields use `fieldId` (not `name`). Submissions reference the same `fieldId` values.
- **Form identity** — `formId` on `FORM_SUBMISSION` user messages ties submissions back to the originating request for label resolution and deduplication.
- **Input-area forms** — `DynamicFormRenderer` always renders in the input area, replacing the text input. It is never embedded inside a message bubble.
- **Inline data rendering** — `DynamicDataRenderer` renders inside the assistant message bubble, below the `message`. *(planned)*
- **Open widget registry** — New `contentType` values require only a new component + `registerWidget` call. The router and `DynamicDataRenderer` never change.
- **Domain-agnostic core** — No business domain (travel, HR, finance, etc.) is embedded in the core codebase. All domain knowledge lives in optional registered renderers.

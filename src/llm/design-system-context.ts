export const DESIGN_SYSTEM_CONTEXT = `Design system for type 2 (RENDER) — HTML ONLY, NO MARKDOWN:
- CRITICAL: Never output Markdown. Forbidden: pipe tables (| a | b |), **bold**, *italic*, # headings, \`code\`, [links](url), - bullet lists.
- The "html" field MUST start with "<" and contain real HTML tags. Plain text or Markdown in "html" is invalid.
- Put ALL layout content in "html". Keep "message" to one short plain-text sentence at most (no tables, no formatting).
- Output a single root <div> with Tailwind utility classes only.
- Do NOT use <style> tags, inline style attributes, or <script>.
- Prefer semantic design tokens: bg-card, bg-muted, bg-background, text-foreground, text-muted-foreground, text-primary, border-border, border, rounded-lg, rounded-xl, shadow-sm.
- Layout: flex, flex-col, flex-row, items-center, justify-between, gap-1, gap-2, gap-3, gap-4, p-2, p-3, p-4, px-3, py-2, w-full, min-w-0.
- Typography: text-xs, text-sm, text-base, text-lg, font-medium, font-semibold, font-bold. Use <strong> not **.
- Tables: MUST use <table>, <thead>, <tbody>, <tr>, <th>, <td> — never pipe syntax. Example:
  <div class="w-full overflow-x-auto rounded-lg border border-border"><table class="w-full border-collapse"><thead class="bg-muted"><tr><th class="px-3 py-2 text-left text-sm font-semibold">Plan</th><th class="px-3 py-2 text-left text-sm font-semibold">Price</th></tr></thead><tbody><tr class="border-t border-border"><td class="px-3 py-2 text-sm">Basic</td><td class="px-3 py-2 text-sm">$10/mo</td></tr></tbody></table></div>
- Links: <a class="text-primary underline" href="..."> — not Markdown links.
- Keep markup accessible and readable inside a chat bubble.`;

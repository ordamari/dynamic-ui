/**
 * Future feature: Markdown → HTML conversion for RENDER responses.
 * Not wired up yet — the LLM must return HTML directly (see render-llm-message schema validation).
 */

function expandCollapsedTable(input: string): string {
    if (input.includes("\n")) {
        return input;
    }
    return input.replace(/\s\|\s\|\s/g, " |\n| ");
}

function parseRow(line: string): string[] {
    return line
        .split("|")
        .slice(1, -1)
        .map((cell) => cell.trim());
}

function isSeparatorRow(cells: string[]): boolean {
    return cells.length > 0 && cells.every((cell) => /^:?-{2,}:?$/.test(cell));
}

function escapeHtml(text: string): string {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function buildTableHtml(header: string[], rows: string[][]): string {
    const headerHtml = header
        .map(
            (cell) =>
                `<th class="px-3 py-2 text-left text-sm font-semibold text-foreground">${escapeHtml(cell)}</th>`,
        )
        .join("");

    const bodyHtml = rows
        .map((row) => {
            const cells = row
                .map(
                    (cell) =>
                        `<td class="px-3 py-2 text-sm text-muted-foreground">${escapeHtml(cell)}</td>`,
                )
                .join("");
            return `<tr class="border-t border-border">${cells}</tr>`;
        })
        .join("");

    return `<div class="w-full overflow-x-auto rounded-lg border border-border"><table class="w-full border-collapse text-left"><thead class="bg-muted"><tr>${headerHtml}</tr></thead><tbody>${bodyHtml}</tbody></table></div>`;
}

function convertMarkdownTableToHtml(input: string): string | null {
    const trimmed = input.trim();
    if (!trimmed.includes("|")) {
        return null;
    }

    const lines = expandCollapsedTable(trimmed)
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line.startsWith("|") && line.endsWith("|"));

    if (lines.length < 2) {
        return null;
    }

    const header = parseRow(lines[0]);
    if (header.length === 0) {
        return null;
    }

    let bodyStart = 1;
    if (lines[1] && isSeparatorRow(parseRow(lines[1]))) {
        bodyStart = 2;
    }

    const rows = lines.slice(bodyStart).map(parseRow).filter((row) => row.length > 0);

    if (rows.length === 0) {
        return null;
    }

    return buildTableHtml(header, rows);
}

function looksLikeMarkdownTable(input: string): boolean {
    const trimmed = input.trim();
    return trimmed.includes("|") && (trimmed.includes("---") || trimmed.split("|").length > 4);
}

/** @deprecated Not used yet — enable when adding Markdown support for RENDER. */
export function normalizeRenderHtml(input: string): string {
    const trimmed = input.trim();
    if (!trimmed) {
        return trimmed;
    }

    const hasHtmlTags = /<\s*[a-z][\s\S]*>/i.test(trimmed);
    if (hasHtmlTags) {
        return trimmed;
    }

    if (!looksLikeMarkdownTable(trimmed)) {
        return trimmed;
    }

    const tableHtml = convertMarkdownTableToHtml(trimmed);
    return tableHtml ?? trimmed;
}

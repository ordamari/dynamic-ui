/** Returns true when content looks like Markdown instead of HTML. */
export function looksLikeMarkdown(content: string): boolean {
    const trimmed = content.trim();
    if (!trimmed) {
        return false;
    }

    const hasHtmlTags = /<\s*[a-z][\s\S]*>/i.test(trimmed);
    if (hasHtmlTags) {
        return false;
    }

    const markdownPatterns = [
        /\|.+\|.+\|/, // pipe tables
        /^#{1,6}\s/m, // headings
        /\*\*[^*]+\*\*/, // bold
        /^[-*+]\s/m, // unordered lists
        /^\d+\.\s/m, // ordered lists
    ];

    return markdownPatterns.some((pattern) => pattern.test(trimmed));
}

export function assertHtmlNotMarkdown(content: string): boolean {
    if (looksLikeMarkdown(content)) {
        return false;
    }
    return /<\s*[a-z]/i.test(content.trim());
}

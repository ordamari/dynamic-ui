import DOMPurify from "dompurify";
import { cn } from "@/lib/utils";

type HtmlRenderContentProps = {
    html: string;
    className?: string;
};

const ALLOWED_TAGS = [
    "div",
    "p",
    "span",
    "h1",
    "h2",
    "h3",
    "h4",
    "ul",
    "ol",
    "li",
    "strong",
    "em",
    "table",
    "thead",
    "tbody",
    "tr",
    "th",
    "td",
    "br",
    "hr",
    "blockquote",
    "a",
];

function sanitizeHtml(html: string): string {
    return DOMPurify.sanitize(html, {
        ALLOWED_TAGS,
        ALLOWED_ATTR: ["class", "href", "target", "rel"],
        ALLOW_DATA_ATTR: false,
    });
}

function HtmlRenderContent({ html, className }: HtmlRenderContentProps) {
    const sanitized = sanitizeHtml(html);

    return (
        <div
            className={cn("html-render-content mt-2 w-full min-w-0", className)}
            dangerouslySetInnerHTML={{ __html: sanitized }}
        />
    );
}

export default HtmlRenderContent;

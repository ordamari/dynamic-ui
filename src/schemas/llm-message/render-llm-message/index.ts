import BaseLlmMessageSchema from "@/schemas/llm-message/base-llm-message";
import LlmMessageTypeEnum from "@/enums/llm-message-type";
import { looksLikeMarkdown } from "@/lib/render-html-validation";
import { z } from "zod";

const RenderLlmMessageSchema = BaseLlmMessageSchema.extend({
    type: z.literal(LlmMessageTypeEnum.RENDER),
    html: z
        .string()
        .min(1)
        .refine((html) => /<\s*[a-z]/i.test(html.trim()), {
            message: "html must contain HTML tags",
        })
        .refine((html) => !looksLikeMarkdown(html), {
            message: "html must not be Markdown — use HTML tags such as <table>, <div>, <p>",
        }),
})
    .strict()
    .superRefine((value, ctx) => {
        if (value.message && looksLikeMarkdown(value.message)) {
            ctx.addIssue({
                code: "custom",
                message:
                    "message must not contain Markdown tables or formatting — put HTML in html",
                path: ["message"],
            });
        }
    });

export default RenderLlmMessageSchema;

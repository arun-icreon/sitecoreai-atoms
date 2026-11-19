import { textFieldSchema } from "@sitecore-content-sdk/nextjs/atoms";
import { z } from "zod";

export const cardCatalogDefinition = {
  props: z.object({
    title: textFieldSchema()
      .optional()
      .describe("Optional Single-Line Text field shown as the card title."),
    className: z.string().optional().describe("Optional extra classes."),
  }),
  description:
    "Category: Layout. A bordered card with an optional title. Place other atoms, such as a Badge, in its default slot.",
  slots: ["default"],
  allowedChildren: ["Badge"],
};

export type CardProps = z.infer<typeof cardCatalogDefinition.props>;

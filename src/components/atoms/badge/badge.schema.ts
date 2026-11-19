import { textFieldSchema } from "@sitecore-content-sdk/nextjs/atoms";
import { z } from "zod";

export const badgeCatalogDefinition = {
  props: z.object({
    text: textFieldSchema().describe("Single-Line Text field shown in the badge."),
    tone: z
      .enum(["neutral", "info", "success", "warning"])
      .default("neutral")
      .describe("Colour role."),
    className: z.string().optional().describe("Optional extra classes."),
  }),
  description:
    'Category: Typography. A small label for a status or category, such as "New" or "Beta". Use the tone to signal meaning.',
  slots: [],
};

export type BadgeProps = z.infer<typeof badgeCatalogDefinition.props>;

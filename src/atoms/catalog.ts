import { z } from "zod";
import { defineAtomsCatalog, textFieldSchema } from "@sitecore-content-sdk/nextjs/atoms";

import { buttonCatalogDefinition } from "components/atoms/button/button.schema";
import { containerCatalogDefinition } from "components/atoms/container/container.schema";
import { headingCatalogDefinition } from "components/atoms/heading/heading.schema";
import { imageCatalogDefinition } from "components/atoms/image/image.schema";
import { numberCatalogDefinition } from "components/atoms/number/number.schema";
import { paragraphCatalogDefinition } from "components/atoms/paragraph/paragraph.schema";

export const catalog = defineAtomsCatalog({
  version: "1.0.0",
  stylingSolution: "tailwind",
  components: {
    Button: buttonCatalogDefinition,
    Heading: headingCatalogDefinition,
    Paragraph: paragraphCatalogDefinition,
    Image: imageCatalogDefinition,
    Number: numberCatalogDefinition,
    Container: containerCatalogDefinition,
    // our own atom from part 2, next to the Content Kit atoms
    Badge: {
      description:
        'A small label for a status or category, such as "New" or "Beta". Use the tone to signal meaning.',
      props: z.object({
        text: textFieldSchema(),
        tone: z.enum(["neutral", "info", "success", "warning"]).default("neutral"),
        className: z.string().optional(),
      }),
    },
  },
  actions: {},
});

"use client";

import { defineAtomsRegistry } from "@sitecore-content-sdk/nextjs/atoms";

import { Button } from "components/atoms/button/button";
import { Container } from "components/atoms/container/container";
import { Heading } from "components/atoms/heading/heading";
import { Image } from "components/atoms/image/image";
import { NumericInput } from "components/atoms/number/number";
import { Paragraph } from "components/atoms/paragraph/paragraph";

import { catalog } from "./catalog";

const toneClasses = {
  neutral: "bg-neutral-100 text-neutral-800",
  info: "bg-blue-100 text-blue-800",
  success: "bg-green-100 text-green-800",
  warning: "bg-amber-100 text-amber-900",
} as const;

export const registry = defineAtomsRegistry(catalog, {
  components: {
    Button: ({ props }) => <Button {...props} />,
    Heading: ({ props }) => <Heading {...props} />,
    Paragraph: ({ props }) => <Paragraph {...props} />,
    Image: ({ props }) => <Image {...props} />,
    Number: ({ props }) => <NumericInput {...props} />,
    Container: ({ props, children }) => <Container {...props}>{children}</Container>,
    Badge: ({ props }) => (
      <span
        className={[
          "inline-block rounded-full px-3 py-1 text-sm font-medium",
          toneClasses[props.tone ?? "neutral"],
          props.className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {props.text?.value}
      </span>
    ),
  },
  actions: {},
});

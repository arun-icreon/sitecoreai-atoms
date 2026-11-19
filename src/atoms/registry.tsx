"use client";

import { defineAtomsRegistry } from "@sitecore-content-sdk/nextjs/atoms";

import { Badge } from "components/atoms/badge/badge";
import { Button } from "components/atoms/button/button";
import { Card } from "components/atoms/card/card";
import { Container } from "components/atoms/container/container";
import { Heading } from "components/atoms/heading/heading";
import { Image } from "components/atoms/image/image";
import { NumericInput } from "components/atoms/number/number";
import { Paragraph } from "components/atoms/paragraph/paragraph";

import { catalog } from "./catalog";

export const registry = defineAtomsRegistry(catalog, {
  components: {
    Button: ({ props }) => <Button {...props} />,
    Heading: ({ props }) => <Heading {...props} />,
    Paragraph: ({ props }) => <Paragraph {...props} />,
    Image: ({ props }) => <Image {...props} />,
    Number: ({ props }) => <NumericInput {...props} />,
    Container: ({ props, children }) => <Container {...props}>{children}</Container>,
    // our own atoms
    Badge: ({ props }) => <Badge {...props} />,
    Card: ({ props, children }) => <Card {...props}>{children}</Card>,
  },
  actions: {},
});

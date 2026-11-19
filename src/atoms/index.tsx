import { z } from 'zod';
import {
  defineAtomsCatalog,
  defineAtomsRegistry,
  textFieldSchema,
} from '@sitecore-content-sdk/nextjs/atoms';

export const catalog = defineAtomsCatalog({
  // Class names used in layouts are compiled at runtime by the Tailwind compiler
  // registered in instrumentation-node.ts.
  stylingSolution: 'tailwind',
  components: {
    Badge: {
      description:
        'A small label for a status or category, such as "New" or "Beta". Use the tone to signal meaning.',
      props: z.object({
        text: textFieldSchema(),
        tone: z.enum(['neutral', 'info', 'success', 'warning']).default('neutral'),
        className: z.string().optional(),
      }),
    },
  },
  actions: {},
});

const toneClasses = {
  neutral: 'bg-neutral-100 text-neutral-800',
  info: 'bg-blue-100 text-blue-800',
  success: 'bg-green-100 text-green-800',
  warning: 'bg-amber-100 text-amber-900',
} as const;

export const registry = defineAtomsRegistry(catalog, {
  components: {
    Badge: ({ props }) => {
      const classes = [
        'inline-block rounded-full px-3 py-1 text-sm font-medium',
        toneClasses[props.tone ?? 'neutral'],
        props.className,
      ]
        .filter(Boolean)
        .join(' ');

      return <span className={classes}>{props.text?.value}</span>;
    },
  },
});

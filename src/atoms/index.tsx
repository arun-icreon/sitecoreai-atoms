import { z } from 'zod';
import { defineAtomsCatalog, defineAtomsRegistry } from '@sitecore-content-sdk/nextjs/atoms';

export const catalog = defineAtomsCatalog({
  components: {
    Badge: {
      props: z.object({
        text: z.string(),
        tone: z.enum(['neutral', 'info', 'success', 'warning']).default('neutral'),
      }),
      description: 'A small label for a status or category, such as "New" or "Beta".',
    },
  },
  actions: {},
});

const toneClasses = {
  neutral: 'bg-gray-100 text-gray-800',
  info: 'bg-blue-100 text-blue-800',
  success: 'bg-green-100 text-green-800',
  warning: 'bg-yellow-100 text-yellow-800',
} as const;

export const registry = defineAtomsRegistry(catalog, {
  components: {
    Badge: ({ props }) => (
      <span
        className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
          toneClasses[props.tone ?? 'neutral']
        }`}
      >
        {props.text}
      </span>
    ),
  },
});

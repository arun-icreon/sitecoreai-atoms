import { Text, TextField } from '@sitecore-content-sdk/nextjs';
import { Badge } from 'components/atoms/badge/badge';
import { badgeCatalogDefinition } from 'components/atoms/badge/badge.schema';
import { ComponentProps } from 'lib/component-props';

type TeaserProps = ComponentProps & {
  fields: {
    Title: TextField;
    Status: TextField;
  };
};

const Teaser = ({ fields, params }: TeaserProps) => {
  // Reuse the atom's own schema to read the tone from a rendering parameter.
  // A missing or unknown value falls back to the schema's default, "neutral".
  const parsed = badgeCatalogDefinition.props.shape.tone.safeParse(params.Tone);
  const tone = parsed.success ? parsed.data : 'neutral';

  return (
    <div className={`teaser ${params.styles ?? ''}`} id={params.RenderingIdentifier}>
      <Badge text={fields.Status} tone={tone} />
      <h2>
        <Text field={fields.Title} />
      </h2>
    </div>
  );
};

export default Teaser;

import Chip from './Chip';

type Props = {
  label: string;
  icon?: string;
};

/** @deprecated Use Chip with variant="feature" */
export default function FeatureChip({ label }: Props) {
  return <Chip label={label} variant="feature" />;
}

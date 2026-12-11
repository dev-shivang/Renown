import { Chip } from '@/components/atoms';
import styles from './FilterBar.module.css';

export interface FilterOption {
  id: string;
  label: string;
  count?: number;
}

interface FilterBarProps {
  options: FilterOption[];
  value: string;
  onChange: (id: string) => void;
  /** Accessible name for the group. */
  label: string;
  className?: string;
}

/** A row of toggle chips where exactly one is selected. */
export function FilterBar({ options, value, onChange, label, className }: FilterBarProps) {
  return (
    <div className={[styles.bar, className].filter(Boolean).join(' ')} role="group" aria-label={label}>
      {options.map((o) => (
        <Chip key={o.id} pressed={value === o.id} count={o.count} onClick={() => onChange(o.id)}>
          {o.label}
        </Chip>
      ))}
    </div>
  );
}

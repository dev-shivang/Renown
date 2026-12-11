import { Button } from '@/components/atoms';

interface SoundToggleProps {
  on: boolean;
  onToggle: () => void;
}

export function SoundToggle({ on, onToggle }: SoundToggleProps) {
  return (
    <Button icon={on ? 'sound' : 'mute'} aria-pressed={on} onClick={onToggle}>
      Sound {on ? 'on' : 'off'}
    </Button>
  );
}

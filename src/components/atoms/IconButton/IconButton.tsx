import type { ButtonHTMLAttributes } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import styles from './IconButton.module.css';

interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: IconName;
  /** Accessible name, also shown as a styled tooltip on hover and keyboard focus. */
  label: string;
  /** Where the tooltip sits. */
  tip?: 'bottom' | 'top';
  /** Horizontal alignment of the tooltip, so it stays on screen near edges. */
  tipAlign?: 'center' | 'start' | 'end';
}

/** Round 48px button holding a single icon. */
export function IconButton({ icon, label, tip = 'bottom', tipAlign = 'center', className, type = 'button', ...rest }: IconButtonProps) {
  return (
    <button {...rest} type={type} aria-label={label} className={[styles.iconButton, className].filter(Boolean).join(' ')}>
      <Icon name={icon} />
      <span className={`${styles.tip} ${styles[tip]} ${styles[tipAlign]}`} aria-hidden="true">
        {label}
      </span>
    </button>
  );
}

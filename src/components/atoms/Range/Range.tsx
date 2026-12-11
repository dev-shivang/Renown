import type { InputHTMLAttributes, Ref } from 'react';
import styles from './Range.module.css';

/** Slider with a hairline track and accent thumb; 44px tall for touch. */
export function Range({ className, ...rest }: Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { ref?: Ref<HTMLInputElement> }) {
  return <input {...rest} type="range" className={[styles.range, className].filter(Boolean).join(' ')} />;
}

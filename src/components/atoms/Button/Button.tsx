import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode, Ref } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import styles from './Button.module.css';

type Variant = 'outline' | 'solid';

interface Common {
  variant?: Variant;
  /** Leading icon. */
  icon?: IconName;
  /** Label shown in the custom cursor while hovering, e.g. "play". */
  cursor?: string;
  children: ReactNode;
  className?: string;
}

type AsButton = Common & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined; ref?: Ref<HTMLButtonElement> };
type AsLink = Common & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; ref?: Ref<HTMLAnchorElement> };

export type ButtonProps = AsButton | AsLink;

/** Pill button. Pass `href` to render a link with the same look. */
export function Button(props: ButtonProps) {
  const { variant = 'outline', icon, cursor, children, className, ref, ...rest } = props;
  const cls = [styles.button, styles[variant], className].filter(Boolean).join(' ');
  const inner = (
    <>
      {icon && <Icon name={icon} size={15} />}
      {children}
    </>
  );

  if (rest.href !== undefined) {
    return (
      <a {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)} ref={ref as Ref<HTMLAnchorElement>} className={cls} data-cursor={cursor}>
        {inner}
      </a>
    );
  }
  const { type = 'button', ...buttonRest } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button {...buttonRest} type={type} ref={ref as Ref<HTMLButtonElement>} className={cls} data-cursor={cursor}>
      {inner}
    </button>
  );
}

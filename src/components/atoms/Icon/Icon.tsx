import type { SVGProps } from 'react';

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6 } as const;

const paths = {
  play: <path d="M7 4.5v15l13-7.5z" fill="currentColor" />,
  pause: <path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor" />,
  prev: <path d="M15 5l-7 7 7 7" {...stroke} />,
  next: <path d="M9 5l7 7-7 7" {...stroke} />,
  close: <path d="M6 6l12 12M18 6L6 18" {...stroke} />,
  sound: <path d="M4 9h4l5-4v14l-5-4H4zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" {...stroke} />,
  mute: <path d="M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6" {...stroke} />,
  sun: (
    <g {...stroke}>
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
    </g>
  ),
  moon: <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" {...stroke} />,
  link: (
    <path
      d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"
      {...stroke}
    />
  ),
  expand: <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" {...stroke} />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" {...stroke} />,
  chevron: <path d="M6 9l6 6 6-6" {...stroke} />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" {...stroke} />,
} as const;

export type IconName = keyof typeof paths;

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number;
}

/** Decorative icon. Label the control that holds it, not the icon. */
export function Icon({ name, size = 18, ...rest }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false" style={{ flex: 'none' }} {...rest}>
      {paths[name]}
    </svg>
  );
}

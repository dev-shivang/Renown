'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Icon } from '@/components/atoms';
import styles from './Select.module.css';

interface SelectProps {
  id: string;
  /** Form field name; the value is submitted through a hidden input. */
  name?: string;
  options: string[];
  defaultValue?: string;
  /** id of the visible label, used as the accessible name. */
  labelledBy: string;
  onChange?: (value: string) => void;
  className?: string;
}

const TYPEAHEAD_MS = 500;

/**
 * A styled single-choice dropdown (WAI-ARIA "select-only combobox").
 * Focus stays on the trigger; the list follows the keyboard:
 * ↑ ↓ Home End to move, Enter / Space to choose, Esc to close,
 * and typing jumps to the first matching option.
 */
export function Select({ id, name, options, defaultValue, labelledBy, onChange, className }: SelectProps) {
  const listId = useId();
  const [value, setValue] = useState(defaultValue ?? options[0]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(() => Math.max(0, options.indexOf(value)));
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: '', at: 0 });

  const optionId = (i: number) => `${listId}-${i}`;

  const show = (index = options.indexOf(value)) => {
    setActive(Math.max(0, index));
    setOpen(true);
  };

  const choose = (i: number) => {
    const v = options[i];
    setValue(v);
    setOpen(false);
    if (v !== value) onChange?.(v);
  };

  // Close when clicking or tapping outside.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  // Keep the highlighted option visible inside the list.
  useEffect(() => {
    if (!open) return;
    const el = list.current?.children[active] as HTMLElement | undefined;
    el?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const typeahead = (key: string) => {
    const now = Date.now();
    const t = typed.current;
    t.text = now - t.at > TYPEAHEAD_MS ? key : t.text + key;
    t.at = now;
    const from = open ? active : options.indexOf(value);
    const order = [...options.keys()].map((k) => (from + 1 + k) % options.length);
    const match = order.find((k) => options[k].toLowerCase().startsWith(t.text.toLowerCase()));
    if (match === undefined) return;
    if (open) setActive(match);
    else choose(match);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = options.length - 1;
    const keys: Record<string, () => void> = open
      ? {
          ArrowDown: () => setActive((a) => Math.min(last, a + 1)),
          ArrowUp: () => (e.altKey ? choose(active) : setActive((a) => Math.max(0, a - 1))),
          Home: () => setActive(0),
          End: () => setActive(last),
          PageDown: () => setActive((a) => Math.min(last, a + 10)),
          PageUp: () => setActive((a) => Math.max(0, a - 10)),
          Enter: () => choose(active),
          ' ': () => choose(active),
          Escape: () => setOpen(false),
        }
      : {
          ArrowDown: () => show(),
          ArrowUp: () => show(),
          Enter: () => show(),
          ' ': () => show(),
          Home: () => show(0),
          End: () => show(last),
        };

    if (keys[e.key]) {
      e.preventDefault();
      // Keep Esc from also closing a surrounding dialog.
      if (e.key === 'Escape') e.stopPropagation();
      keys[e.key]();
    } else if (e.key === 'Tab' && open) {
      choose(active);
    } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      typeahead(e.key);
    }
  };

  return (
    <div ref={root} className={[styles.select, open && styles.open, className].filter(Boolean).join(' ')}>
      <button
        id={id}
        type="button"
        role="combobox"
        className={styles.trigger}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={`${labelledBy} ${id}`}
        aria-activedescendant={open ? optionId(active) : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
      >
        <span className={styles.value}>{value}</span>
        <Icon name="chevron" size={16} className={styles.chevron} />
      </button>

      <ul ref={list} id={listId} role="listbox" aria-labelledby={labelledBy} tabIndex={-1} className={styles.list} data-lenis-prevent hidden={!open}>
        {options.map((o, i) => (
          <li
            key={o}
            id={optionId(i)}
            role="option"
            aria-selected={o === value}
            className={[styles.option, i === active && styles.active].filter(Boolean).join(' ')}
            onPointerMove={() => i !== active && setActive(i)}
            // Keep focus on the trigger while choosing with the mouse.
            onPointerDown={(e) => e.preventDefault()}
            onClick={() => choose(i)}
          >
            <span>{o}</span>
            {o === value && <Icon name="check" size={16} className={styles.check} />}
          </li>
        ))}
      </ul>

      {name && <input type="hidden" name={name} value={value} />}
    </div>
  );
}

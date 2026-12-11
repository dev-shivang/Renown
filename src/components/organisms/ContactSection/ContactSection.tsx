'use client';

import { useRef, useState, type FormEvent } from 'react';
import { Button, Eyebrow, Heading, Text } from '@/components/atoms';
import { FormField } from '@/components/molecules';
import { useReveal } from '@/lib/motion/reveal';
import styles from './ContactSection.module.css';

type Errors = Partial<Record<'name' | 'email', string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(get: (k: string) => string): Errors {
  const errors: Errors = {};
  if (!get('name')) errors.name = 'Tell us who we are talking to.';
  if (!get('email')) errors.email = 'We need an email to reply to.';
  else if (!EMAIL.test(get('email'))) errors.email = 'That email address looks incomplete.';
  return errors;
}

interface ContactSectionProps {
  email: string;
  industries: string[];
  copy: {
    eyebrow: string;
    title: string;
    body: string;
    messageLabel: string;
    submit: string;
    budgets: readonly string[];
  };
}

/**
 * Brief form. Until a backend or form service is connected, sending opens
 * the visitor's email app with the brief filled in, addressed to the studio.
 */
export function ContactSection({ email, industries, copy }: ContactSectionProps) {
  const title = useRef<HTMLHeadingElement>(null);
  const [status, setStatus] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  useReveal(title);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const get = (k: string) => String(f.get(k) ?? '').trim();

    // Our own messages instead of the browser's validation bubbles.
    const found = validate(get);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.querySelector<HTMLElement>(`#${first}`)?.focus();
      setStatus('');
      return;
    }
    const subject = `Brief from ${get('brand') || get('name')}`;
    const body = [
      `Name: ${get('name')}`,
      `Email: ${get('email')}`,
      `Brand: ${get('brand')}`,
      `Industry: ${get('industry')}`,
      `Budget: ${get('budget')}`,
      '',
      get('message'),
    ].join('\n');
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus(`Your email app should open with the brief filled in. If it doesn't, write to ${email}.`);
  };

  const clearError = (id: string) => {
    if (!(id in errors)) return;
    setErrors((prev) => {
      const next = { ...prev };
      delete next[id as keyof Errors];
      return next;
    });
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.intro}>
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <Heading ref={title} className={styles.title}>
            {copy.title}
          </Heading>
          <Text tone="muted" size="lead" className={styles.body}>
            {copy.body}
          </Text>
          <a className={styles.mail} href={`mailto:${email}`}>
            {email}
          </a>
        </div>

        <form className={styles.form} onSubmit={submit} onInput={(e) => clearError((e.target as HTMLElement).id)} noValidate>
          <FormField id="name" label="Name" autoComplete="name" aria-required error={errors.name} />
          <FormField id="email" label="Email" type="email" inputMode="email" autoComplete="email" aria-required error={errors.email} />
          <FormField id="brand" label="Brand" autoComplete="organization" />
          <FormField id="industry" label="Industry" as="select" options={[...industries, 'Other']} />
          <FormField id="budget" label="Budget" as="select" options={[...copy.budgets]} full />
          <FormField id="message" label={copy.messageLabel} as="textarea" rows={4} full />
          <div className={styles.submit}>
            <Button variant="solid" type="submit">
              {copy.submit}
            </Button>
          </div>
          {status && (
            <p className={styles.status} role="status">
              {status}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

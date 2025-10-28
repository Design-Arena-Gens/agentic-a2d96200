import { ReactNode } from 'react';

interface SectionProps {
  title: string;
  eyebrow?: string;
  description?: string;
  children?: ReactNode;
  className?: string;
}

export default function Section({ title, eyebrow, description, children, className }: SectionProps) {
  return (
    <section className={`mx-auto max-w-6xl px-6 py-12 ${className ?? ''}`}>
      <div className="max-w-3xl">
        {eyebrow ? <span className="pill">{eyebrow}</span> : null}
        <h2 className="mt-3 text-3xl font-semibold text-slate-900">{title}</h2>
        {description ? <p className="mt-4 text-base text-slate-600">{description}</p> : null}
      </div>
      <div className="mt-8 space-y-6">{children}</div>
    </section>
  );
}

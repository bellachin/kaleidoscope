import type { CSSProperties, ReactNode } from 'react';
import './ResourceBlocks.css';

export type LinkItem = { label: string; href: string };
export type Meeting = { date: string; time: string; room: string };

/** Grid of bordered link cards with a trailing arrow. */
export function LinkGrid({ links }: { links: readonly LinkItem[] }) {
  return (
    <div className="res-links">
      {links.map((link) => (
        <a key={link.label} className="res-links__item" href={link.href}>
          {link.label}
          <span aria-hidden="true" className="res-links__arrow">
            →
          </span>
        </a>
      ))}
    </div>
  );
}

export function MeetingGrid({ meetings }: { meetings: readonly Meeting[] }) {
  return (
    <div className="res-meetings">
      {meetings.map((m) => (
        <div key={m.date} className="res-meetings__card">
          <span className="res-meetings__date">{m.date}</span>
          <span className="res-meetings__time">{m.time}</span>
          <span className="res-meetings__room">{m.room}</span>
        </div>
      ))}
    </div>
  );
}

export function Paragraph({ children }: { children: ReactNode }) {
  return <p className="res-text">{children}</p>;
}

export function Reminder({
  label = 'Reminder',
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <p className="res-reminder">
      {label && <strong>{label}: </strong>}
      {children}
    </p>
  );
}

type TopicProps = {
  title: string;
  /** Anchor id so the "On this page" list can link here. */
  id?: string;
  /** topic = h3, step and card = h4 (card is boxed), minor = h5. Match the heading level to the nesting. */
  level?: 'topic' | 'step' | 'card' | 'minor';
  children: ReactNode;
};

const headingTags = { topic: 'h3', step: 'h4', card: 'h4', minor: 'h5' } as const;

/** A heading with body content beneath it, used for "header, body, header, body" panels. */
export function Topic({ title, id, level = 'topic', children }: TopicProps) {
  const Heading = headingTags[level];
  return (
    <div id={id} className={`res-topic res-topic--${level}`}>
      <Heading className="res-topic__heading">{title}</Heading>
      {children}
    </div>
  );
}

export function InlineLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="res-inline-link" href={href}>
      {children}
    </a>
  );
}

/** Tinted bar with a prompt and a pill button. */
export function CtaBar({ text, label, href }: { text: string; label: string; href: string }) {
  return (
    <div className="res-cta">
      <span className="res-cta__text">{text}</span>
      <a
        className="res-cta__button"
        href={href}
        {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {label}
      </a>
    </div>
  );
}

export function SubList({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <div className="res-sublist">
      <h3 className="res-sublist__heading">{heading}</h3>
      <ul className="res-sublist__list">{children}</ul>
    </div>
  );
}

export function BulletList({ children }: { children: ReactNode }) {
  return <ul className="res-bullets">{children}</ul>;
}

export function ContactGrid({ children }: { children: ReactNode }) {
  return <div className="res-contacts">{children}</div>;
}

export function ContactCard({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="res-contacts__card">
      <span className="res-contacts__label">{label}</span>
      {children}
    </div>
  );
}

/** One line inside a Callout that holds several lines. */
export function CalloutLine({ children }: { children: ReactNode }) {
  return <span className="res-callout__line">{children}</span>;
}

/** Blue-tinted note box; `label` is optional bold lead-in text. */
export function Callout({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <div className="res-callout">
      {label && <strong>{label} </strong>}
      {children}
    </div>
  );
}

export function NumberedList({ children }: { children: ReactNode }) {
  return <ol className="res-bullets res-numbered">{children}</ol>;
}

type DetailListProps = {
  /** Optional heading shown above the rows. */
  title?: string;
  /** Optional lead-in sentence between the heading and the rows. */
  description?: string;
  items: readonly { label: string; text: ReactNode }[];
};

/** Two-column rows (bold label, description), each separated by a line. */
export function DetailList({ title, description, items }: DetailListProps) {
  return (
    <div className="res-details-group">
      {title && <h5 className="res-details__title">{title}</h5>}
      {description && <p className="res-details__description">{description}</p>}
      <dl className="res-details">
        {items.map((item) => (
          <div key={item.label} className="res-details__row">
            <dt className="res-details__label">{item.label}</dt>
            <dd className="res-details__text">{item.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Short items shown as pills. */
export function TagList({ items }: { items: readonly string[] }) {
  return (
    <ul className="res-tags">
      {items.map((item) => (
        <li key={item} className="res-tags__item">
          {item}
        </li>
      ))}
    </ul>
  );
}

type LogoShowcaseProps = {
  note: ReactNode;
  /** Optional yellow box shown between the note and the logos. */
  reminder?: ReactNode;
  logos: readonly { src: string; alt: string; filename: string; small?: boolean }[];
};

/** Note on top, then the logos side by side. Each card downloads its image when clicked. */
export function LogoShowcase({ note, reminder, logos }: LogoShowcaseProps) {
  return (
    <div className="res-logos">
      <Callout>{note}</Callout>
      {reminder && <Reminder label="">{reminder}</Reminder>}
      <div
        className="res-logos__images"
        style={
          {
            gridTemplateColumns: logos.map((l) => (l.small ? '1fr' : '2.4fr')).join(' '),
          } as CSSProperties
        }
      >
        {logos.map((logo) => (
          <a
            key={logo.src}
            className="res-logos__card"
            href={logo.src}
            download={logo.filename}
            aria-label={`Download ${logo.alt}`}
            title="Click to download"
          >
            <img
              className={`res-logos__img${logo.small ? ' res-logos__img--small' : ''}`}
              src={logo.src}
              alt={logo.alt}
            />
            <svg
              className="res-logos__download"
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
            </svg>
          </a>
        ))}
      </div>
    </div>
  );
}

/** Boxed, collapsible group. Closed by default; uses native <details> for keyboard + a11y. */
export function Disclosure({
  title,
  defaultOpen = false,
  variant = 'card',
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  /** card = its own bordered box; plain = sits inside another box. */
  variant?: 'card' | 'plain';
  children: ReactNode;
}) {
  return (
    <details className={`res-disclosure res-disclosure--${variant}`} open={defaultOpen}>
      <summary className="res-disclosure__summary">
        <span className="res-disclosure__title">{title}</span>
        <svg
          className="res-disclosure__chevron"
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </summary>
      <div className="res-disclosure__body">{children}</div>
    </details>
  );
}

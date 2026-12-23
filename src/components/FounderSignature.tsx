import s from './FounderSignature.module.css';

interface Props {
  role?: string;
  variant?: 'dark' | 'light' | 'pill' | 'inline';
  name?: string;
}

export function FounderSignature({
  name = 'Sam',
  role = 'Founder & CEO, Trade Minds Groups',
  variant = 'dark',
}: Props) {
  if (variant === 'inline') {
    return (
      <strong className={s.inline}>
        {name}
      </strong>
    );
  }

  if (variant === 'pill') {
    return (
      <span className={s.eyebrow}>
        <strong className={s.eyebrowName}>{name}</strong>
        <span className={s.slash} aria-hidden="true">/</span>
        <span className={s.eyebrowRole}>{role}</span>
      </span>
    );
  }

  const cleanRole = role.replace(/^Founder\s*(?:&|and)\s*CEO\s*[,·]\s*/i, '').replace(/^CEO\s*[,·]\s*/i, '');

  return (
    <div className={`${s.sig} ${variant === 'light' ? s.light : s.dark}`}>
      <span className={s.bar} aria-hidden="true" />
      <div className={s.content}>
        <span className={s.row}>
          <strong className={s.wordmark}>{name}</strong>
          <span className={s.dot} aria-hidden="true" />
          <span className={s.tag}>Founder &amp; CEO</span>
        </span>
        <span className={s.role}>{cleanRole}</span>
      </div>
    </div>
  );
}

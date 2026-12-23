'use client';
import { useHydrated } from './useHydrated';
import { serviceErrors } from '@/lib/serviceFields';
import { office } from '@/content/company';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { productSlugs, services, type Field as ServiceField } from '@/content/services';
import s from './forms.module.css';

/** What the visitor typed, kept in page memory only, so it is still here after a look at another page. */
let typed: Record<string, string> = {};
let typedAt = '';
// the history entry is marked once, so Back can be told from a new press on the same link
const keep = (address: string, answers: Record<string, string>) => {
  if (history.state?.typed !== address) history.replaceState({ ...history.state, typed: address }, '');
  typedAt = address; typed = { ...typed, ...answers };
};
const forget = () => { typed = {}; typedAt = ''; };

const ASK = 'Please send a proposal.';
/** A new link chooses the service. Going back to the form keeps what the visitor changed there. */
function opening(address: string, link: { service: string; product: string; proposal: boolean }): Record<string, string> {
  const back = typedAt === address && !!typed.service && history.state?.typed === address;
  const goal = !back && typed.objective === ASK ? '' : typed.objective ?? '';
  return { service: '', product: '', contactMethod: 'Email', ...typed,
    ...(link.service && !back ? { service: link.service } : {}), ...(link.product && !back ? { product: link.product } : {}),
    objective: !link.proposal || back || /proposal/i.test(goal) ? goal : [ASK, goal].filter(Boolean).join(' ') };
}

type Status = { kind: 'idle' | 'sending' } | { kind: 'accepted'; reference: string; test: boolean } | { kind: 'not-configured' | 'failed' | 'limited' };

export function ContactForm({ connected }: { connected: boolean }) {
  const params = useSearchParams();
  return <Enquiry connected={connected} key={params.toString()} params={params} />;
}

function Enquiry({ params, connected }: { connected: boolean; params: ReturnType<typeof useSearchParams> }) {
  const ready = useHydrated();
  const fromUrl = services.find((x) => x.slug === params.get('service'))?.slug ?? '';
  const slug = params.get('product') ?? '';
  const tool = params.get('tool') || '';
  const product = fromUrl === 'technologies' && Object.hasOwn(productSlugs, slug) ? productSlugs[slug] : '';
  const [values, setValues] = useState(() => opening(params.toString(), { service: fromUrl, product, proposal: params.get('intent') === 'proposal' }));
  const [privacy, setPrivacy] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);
  const key = useRef('');
  const invalidField = useRef('');
  useEffect(() => {
    if (status.kind === 'sending') return;
    if (invalidField.current) {
      const target = form.current?.elements.namedItem(invalidField.current);
      invalidField.current = '';
      if (target instanceof HTMLElement) {
        const section = target.closest('details');
        if (section) section.open = true;
        target.focus();
      }
    } else if (status.kind !== 'idle') result.current?.focus();
  }, [status]);
  const service = services.find((x) => x.slug === values.service);

  const set = (name: string, value: string) => {
    key.current = '';
    setStatus({ kind: 'idle' });
    setErrors(prev => {
      if (name === 'service') return {};
      const next = { ...prev };
      delete next[name];
      return next;
    });
    keep(params.toString(), { service: values.service, product: values.product, objective: values.objective, [name]: value });
    setValues(prev => ({ ...prev, [name]: value }));
  };
  const brief = () => {
    const fields = [...(service?.fields ?? []), {name:'objective',label:'My goal'}, {name:'timeframe',label:'Timeframe'}];
    return [office.name, office.phone + ' · ' + office.domain, '', 'Service — ' + service?.name,
      ...fields.flatMap(({name,label}) => values[name]?.trim() ? [label + ' — ' + values[name].trim()] : []),
    ].join('\n');
  };

  const field = (name: string, label: string, opts: { type?: ServiceField['type'] | 'email' | 'tel'; options?: string[]; required?: boolean; autoComplete?: string; wide?: boolean } = {}) => {
    const props = { name, id: `f-${name}`, value: values[name] ?? '', 'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? `${name}-error` : undefined, 'aria-required': opts.required, autoComplete: opts.autoComplete,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => set(name, e.target.value) };
    return (
      <div key={name} className={`${s.field}${opts.wide || opts.type === 'textarea' ? ` ${s.wide}` : ''}`}>
        <label htmlFor={`f-${name}`}>{label}{opts.required ? '' : ' (optional)'}</label>
        {opts.type === 'select' ? <select {...props}><option value="">Choose…</option>{opts.options!.map((o) => <option key={o}>{o}</option>)}</select>
          : opts.type === 'textarea' ? <textarea {...props} /> : <input {...props} type={opts.type ?? 'text'} inputMode={opts.type === 'number' ? 'numeric' : undefined} />}
        {errors[name] && <span className={s.error} id={`${name}-error`}>{errors[name]}</span>}
      </div>
    );
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status.kind === 'sending') return;
    if (!connected && service) {
      const errors = serviceErrors(service, key => values[key]?.trim() ?? '');
      if (!values.objective?.trim()) errors.objective = 'Tell us one thing you want to achieve.';
      else if (values.objective.length > 1000) errors.objective = 'Keep this under 1,000 characters.';
      invalidField.current = Object.keys(errors)[0] ?? '';
      setErrors(errors);
      setStatus({ kind: invalidField.current ? 'idle' : 'not-configured' });
      return;
    }
    key.current ||= crypto.randomUUID();
    setStatus({ kind: 'sending' }); setErrors({});
    let next: Status = { kind: 'failed' };
    try {
      const res = await fetch('/api/enquiries', { method: 'POST', headers: { 'content-type': 'application/json', 'idempotency-key': key.current }, body: JSON.stringify({ ...values, privacy, marketing, source: location.pathname, tool: values.service === fromUrl ? tool : '', intent: values.service === fromUrl ? params.get('intent') : '', locale: navigator.language, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone, campaign: {source: params.get('utm_source'), medium: params.get('utm_medium'), name: params.get('utm_campaign')}, website_confirm: (form.current?.elements.namedItem('website_confirm') as HTMLInputElement)?.value }) });
      const data = await res.json();
      if (res.status === 422) {
        setErrors(data.errors); setStatus({ kind: 'idle' });
        invalidField.current = Object.keys(data.errors)[0] ?? '';
        return;
      }
      if (data.status === 'accepted') { forget(); next = { kind: 'accepted', reference: data.reference, test: data.test }; }
      else if (data.status === 'not-configured' || data.status === 'limited') next = { kind: data.status };
    } catch { /* network failure: keep the answers and offer retry */ }
    setStatus(next);

  }

  const download = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([brief()], { type: 'text/plain' }));
    a.download = 'trade-minds-enquiry-brief.txt'; a.click(); URL.revokeObjectURL(a.href);
  };

  if (status.kind === 'accepted') {
    return (
      <div className={s.panel} ref={result} tabIndex={-1} role="status">
        <h2>Enquiry received</h2>
        <p>Reference <strong data-testid="reference">{status.reference}</strong> · {service?.name}</p>
        <p>{status.test ? 'This came from the test CRM fixture: no real team has received it.' : 'The team that handles this service will reply using your preferred method.'}</p>
      </div>
    );
  }

  return (
    <form aria-busy={status.kind === 'sending'} ref={form} className={s.panel} onSubmit={submit} noValidate>
      <fieldset disabled={!ready || status.kind === 'sending'} className={s.group}>
        <legend>1. What do you need?</legend>
        <label className={s.field}>Service
          <select name="service" value={values.service} onChange={(e) => set('service', e.target.value)} aria-invalid={!!errors.service} aria-describedby={errors.service ? 'service-error' : undefined}>
            <option value="">Choose a service…</option>{services.map((x) => <option key={x.slug} value={x.slug}>{x.name}</option>)}
          </select>
          {errors.service && <span id="service-error" className={s.error}>{errors.service}</span>}
        </label>
      </fieldset>
      {!service ? <p className="note">The questions that apply will appear once you choose.</p> : (
        <>
          <fieldset disabled={!ready || status.kind === 'sending'} className={s.group}>
            <legend>2. About this requirement</legend>
            <div className={s.grid}>
              {service.fields.filter((f) => f.type !== 'textarea').map((f) => field(f.name, f.label, { type: f.type, options: f.options }))}
              {field('timeframe', 'Timeframe', { type: 'select', options: ['Within a month', '1–3 months', '3–6 months', 'Just exploring'] })}
              {service.fields.filter((f) => f.type === 'textarea').map((f) => field(f.name, f.label, { type: f.type, options: f.options }))}
              {field('objective', 'What do you want to achieve?', { type: 'textarea', required: !connected })}
            </div>
          </fieldset>
          {connected && <>
            <fieldset disabled={!ready || status.kind === 'sending'} className={s.group}>
              <legend>3. You and your company</legend>
              <div className={s.grid}>
                {field('name', 'Your name', { required: true, autoComplete: 'name' })}
                {field('company', 'Company', { required: true, autoComplete: 'organization' })}
                {field('email', 'Business email', { required: true, type: 'email', autoComplete: 'email' })}
                {field('country', 'Country', { required: true, autoComplete: 'country-name' })}
                {field('phone', 'Phone with country code', { type: 'tel', autoComplete: 'tel' })}
                {field('contactMethod', 'Preferred contact', { type: 'select', options: ['Email', 'Phone'] })}
              </div>
              <details style={{ marginTop: 16 }}>
                <summary>Add company details</summary>
                <div className={s.grid} style={{ marginTop: 12 }}>
                  {field('challenge', 'Main business challenge', {type:'textarea'})}
                  {field('designation', 'Your role', { autoComplete: 'organization-title' })}
                  {field('city', 'City or time zone')}
                  {field('industry', 'Industry')}
                  {field('companySize', 'Company size', { type: 'select', options: ['1–10', '11–50', '51–200', 'Over 200'] })}
                  {field('revenue', 'Revenue range and currency')}
                </div>
              </details>
            </fieldset>
            <label className={s.check}><input type="checkbox" name="privacy" disabled={!ready || status.kind === 'sending'} checked={privacy} onChange={(e) => { key.current = ''; setPrivacy(e.target.checked); setStatus({kind:'idle'}); }} aria-invalid={!!errors.privacy} aria-describedby={errors.privacy ? 'privacy-error' : undefined} /><span>Use these details to answer this enquiry (see <Link href="/privacy">privacy</Link>). Required.</span></label>
            {errors.privacy && <p id="privacy-error" className={s.error} role="alert">{errors.privacy}</p>}
            <label className={s.check} style={{ marginTop: 8 }}><input type="checkbox" name="marketing" disabled={!ready || status.kind === 'sending'} checked={marketing} onChange={(e) => { key.current = ''; setMarketing(e.target.checked); setStatus({kind:'idle'}); }} />Send me occasional growth resources. Optional.</label>
            <input className={s.trap} name="website_confirm" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          </>}
          {Object.keys(errors).length > 0 && <p className={s.error} role="alert" style={{ marginTop: 14 }}>Check the {Object.keys(errors).length} highlighted {Object.keys(errors).length === 1 ? 'field' : 'fields'}.</p>}
          <div className={s.row}><button className="btn" type="submit" disabled={!ready || status.kind === 'sending'}>{status.kind === 'sending' ? 'Checking…' : connected ? service.cta : 'Prepare my brief'}</button></div>
          {(status.kind === 'not-configured' || status.kind === 'failed' || status.kind === 'limited') && (
            <div className={s.status} ref={result} tabIndex={-1} role="alert">
              {status.kind === 'not-configured' ? <><h3>Your brief is ready. It has not been sent.</h3><p>Save this brief and call us to discuss the next step.</p></>
                : status.kind === 'limited' ? <><h3>Too many attempts</h3><p>Wait a minute, then try again. Your answers are still here.</p></>
                  : <><h3>That did not go through.</h3><p>Your answers are still here. Retry with the same enquiry reference.</p></>}
              {status.kind === 'not-configured' && <><pre>{brief()}</pre><button type="button" className="btn quiet" onClick={download}>Download the brief</button></>}
              <p><a className="link" href={office.tel}>Call {office.phone}</a></p>
              {status.kind === 'failed' && <button type="submit" className="btn quiet">Try again</button>}
            </div>
          )}
        </>
      )}
    </form>
  );
}

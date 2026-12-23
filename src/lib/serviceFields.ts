import type { Service } from '../content/services';

// Shared by the local call planner and the server-side enquiry validator.
export function serviceErrors(service: Service, text: (key: string) => string) {
  const errors: Record<string,string> = {};
  for (const field of service.fields) {
    const value = text(field.name);
    if (!value) continue;
    if (value.length>1000) errors[field.name]='Keep this under 1,000 characters.';
    if (field.options && !field.options.includes(value)) errors[field.name] = 'Choose one of the listed options.';
    if (field.type === 'number') {
      const min = field.name === 'salesTeam' ? 0 : 1;
      if (!/^\d+$/.test(value) || !Number.isSafeInteger(Number(value)) || Number(value) < min)
        errors[field.name] = 'Enter a whole number of ' + min + ' or more.';
    }
    if (field.type === 'url') {
      let url: URL | undefined;
      try { url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(value) ? value : 'https://' + value); } catch { /* report below */ }
      if (!url || !['https:', 'http:'].includes(url.protocol) || !/\w\.[a-z][a-z0-9-]+$/i.test(url.hostname) || url.username)
        errors[field.name] = 'Enter a valid website address with a domain name.';
    }
  }
  return errors;
}

// Pure calculations for the growth tools. Precision is kept until display.
export interface Result<T> { ok: true; value: T }
export interface Failure { ok: false; errors: Record<string, string> }

const LIMITS = { amount: 1e12, years: 10, rate: 100, count: 1e7 };

function read(errors: Record<string, string>, key: string, raw: string | number, label: string, max: number, whole = false): number {
  // accept amounts the way they are written here: 25,00,000 or ₹25,00,000. A comma that does not group digits stays,
  // so 7,5 is reported and never read as 75
  const plain = typeof raw === 'number' ? '' : raw.replace(/[\s₹]/g, '');
  const text = /^-?\d{1,3}(,\d{2,3})*,\d{3}(\.\d*)?$/.test(plain) ? plain.replaceAll(',', '') : plain;
  const n = typeof raw === 'number' ? raw : text === '' ? NaN : Number(text);
  if (!Number.isFinite(n)) errors[key] = `Enter ${label} as a number.`;
  else if (n < 0) errors[key] = `${label[0].toUpperCase() + label.slice(1)} cannot be negative.`;
  else if (n > max) errors[key] = `${label[0].toUpperCase() + label.slice(1)} must be ${max.toLocaleString('en-GB')} or less.`;
  else if (whole && !Number.isInteger(n)) errors[key] = `Enter ${label} as a whole number.`;
  return n;
}

export interface CostResult { years: { year: number; profit: number }[]; total: number; flat: number; gap: number }
export function stagnationCost(input: { profit: string | number; rate: string | number; years: string | number }): Result<CostResult> | Failure {
  const errors: Record<string, string> = {};
  const profit = read(errors, 'profit', input.profit, 'annual profit', LIMITS.amount);
  const rate = read(errors, 'rate', input.rate, 'the yearly change', LIMITS.rate);
  const years = read(errors, 'years', input.years, 'the number of years', LIMITS.years, true);
  if (!errors.years && years < 1) errors.years = 'Choose at least one year.';
  if (Object.keys(errors).length) return { ok: false, errors };
  const list = Array.from({ length: years }, (_, i) => ({ year: i + 1, profit: profit * (1 + rate / 100) ** (i + 1) }));
  const total = list.reduce((sum, y) => sum + y.profit, 0);
  return { ok: true, value: { years: list, total, flat: profit * years, gap: total - profit * years } };
}

export interface FunnelResult { enquiries: number; qualified: number; customers: number; revenue: number | null }
export function salesFunnel(input: { enquiries: string | number; qualification: string | number; conversion: string | number; orderValue?: string | number }): Result<FunnelResult> | Failure {
  const errors: Record<string, string> = {};
  const enquiries = read(errors, 'enquiries', input.enquiries, 'monthly enquiries', LIMITS.count, true);
  const qualification = read(errors, 'qualification', input.qualification, 'the qualification rate', LIMITS.rate);
  const conversion = read(errors, 'conversion', input.conversion, 'the conversion rate', LIMITS.rate);
  const hasValue = input.orderValue !== undefined && String(input.orderValue).trim() !== '';
  const orderValue = hasValue ? read(errors, 'orderValue', input.orderValue as string, 'the average order value', LIMITS.amount) : 0;
  if (Object.keys(errors).length) return { ok: false, errors };
  const qualified = (enquiries * qualification) / 100;
  const customers = (qualified * conversion) / 100;
  return { ok: true, value: { enquiries, qualified, customers, revenue: hasValue ? customers * orderValue : null } };
}

/** Full units with Indian or international digit grouping; no abbreviations and no exchange conversion. */
export function money(value: number, currency: 'INR' | 'USD' | 'GBP' | 'EUR' | 'AED' | 'SGD' | 'AUD'): string {
  return new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-GB', { style: 'currency', currency, maximumFractionDigits: 0 }).format(value);
}
export const count = (value: number) => new Intl.NumberFormat('en-GB', { maximumFractionDigits: 1 }).format(value);

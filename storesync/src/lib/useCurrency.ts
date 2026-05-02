// Backend integration point: read regional.currency from AppSetting entity
const CURRENCY_SYMBOLS: Record<string, string> = {
  NGN: '₦',
  USD: '$',
  GBP: '£',
  EUR: '€',
  GHS: '₵',
  KES: 'KSh',
  ZAR: 'R',
  EGP: 'E£',
};

const DEFAULT_CURRENCY = 'NGN';

export function useCurrency() {
  // Backend integration: replace with fetch from AppSetting where key = 'regional.currency'
  const currency = DEFAULT_CURRENCY;
  const symbol = CURRENCY_SYMBOLS[currency] ?? '₦';

  const format = (amount: number, opts?: { compact?: boolean }) => {
    if (opts?.compact) {
      if (Math.abs(amount) >= 1_000_000)
        return `${symbol}${(amount / 1_000_000).toFixed(1)}M`;
      if (Math.abs(amount) >= 1_000)
        return `${symbol}${(amount / 1_000).toFixed(1)}K`;
    }
    return `${symbol}${amount.toLocaleString('en-NG', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  return { symbol, currency, format };
}
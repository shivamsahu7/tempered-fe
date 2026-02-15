/**
 * Format a number as currency
 */
export const formatCurrency = (amount: number, currency = 'USD', locale = 'en-US'): string => {
    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency,
    }).format(amount);
};

/**
 * Format a number with thousand separators
 */
export const formatNumber = (value: number, locale = 'en-US'): string => {
    return new Intl.NumberFormat(locale).format(value);
};

/**
 * Format percentage
 */
export const formatPercentage = (value: number, decimals = 0): string => {
    return `${value.toFixed(decimals)}%`;
};

/**
 * Format discount
 */
export const calculateDiscount = (price: number, compareAtPrice: number): number => {
    if (compareAtPrice <= price) return 0;
    return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
};

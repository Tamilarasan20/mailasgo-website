const numberFormat = new Intl.NumberFormat("en-US");
const compactFormat = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });
const dateFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export function formatNumber(value) {
	return numberFormat.format(value || 0);
}

// "1.4M"
export function formatCompact(value) {
	return compactFormat.format(value || 0);
}

// "Dec 14, 2026", in UTC.
export function formatDate(value) {
	return dateFormat.format(new Date(value));
}

// 0.0008 -> "0.08%"
export function formatPercent(rate) {
	return `${Number((rate * 100).toFixed(2))}%`;
}

// 0.00009 -> "0.009%": complaints are too rare for two decimals.
export function formatSmallPercent(value) {
	return `${Number((value * 100).toFixed(3))}%`;
}

// 0.9999 -> "99.9%": cut, never rounded up, so a rate can't read better than it is.
export function formatDeliveryRate(value) {
	return `${Math.floor(Number((value * 1000).toFixed(6))) / 10}%`;
}

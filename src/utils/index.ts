import { INCOME_STORAGE_KEY, PERSONS_COUNT } from "@/config/income";

export function formatTabLabel(href: string) {
	if (href === "/") return "Dashboard";

	const label = href.replace(/^\//, "");
	return label.charAt(0).toUpperCase() + label.slice(1);
}

export function getInitialIncomes(): number[] {
	return Array.from({ length: PERSONS_COUNT }, (_, index) => {
		const storageKey = `${INCOME_STORAGE_KEY}-person-${index}`;
		const stored = localStorage.getItem(storageKey);
		if (stored) {
			try {
				const parsed = JSON.parse(stored);
				return parsed.salary || 0;
			} catch {
				return 0;
			}
		}
		return 0;
	});
}

export function formatCurrency(value: number) {
	return new Intl.NumberFormat("es-CO", {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
	}).format(value);
}

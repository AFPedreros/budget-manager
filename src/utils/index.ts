import { INCOME_STORAGE_KEY, PERSONS_COUNT } from "@/config/income";
import { BUDGET_STORAGE_KEY } from "@/config/budget";
import { BUDGET_CATEGORIES } from "@/config/budget-categories";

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

export function getTotalIncome(): number {
	return getInitialIncomes().reduce((sum, income) => sum + income, 0);
}

export function getInitialBudgets(): Record<string, number> {
	const budgets: Record<string, number> = {};
	for (const category of BUDGET_CATEGORIES) {
		const storageKey = `${BUDGET_STORAGE_KEY}-${category.id}`;
		const stored = localStorage.getItem(storageKey);
		if (stored) {
			try {
				const parsed = JSON.parse(stored);
				budgets[category.id] = parsed.amount || 0;
			} catch {
				budgets[category.id] = 0;
			}
		} else {
			budgets[category.id] = 0;
		}
	}
	return budgets;
}

export function formatCurrency(value: number) {
	return new Intl.NumberFormat("es-CO", {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
	}).format(value);
}

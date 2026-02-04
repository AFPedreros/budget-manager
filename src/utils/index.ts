import { INCOME_STORAGE_KEY } from "@/config/income";
import { BUDGET_STORAGE_KEY } from "@/config/budget";
import { BUDGET_CATEGORIES } from "@/config/budget";
import { EXPENSES_STORAGE_KEY } from "@/config/expenses";
import type { Expense } from "@/types";
import { PERSONS } from "@/config/persons";

export function formatTabLabel(href: string) {
	if (href === "/") return "Dashboard";

	const label = href.replace(/^\//, "");
	return label.charAt(0).toUpperCase() + label.slice(1);
}

export function getInitialIncomes(): number[] {
	return Array.from({ length: PERSONS.length }, (_, index) => {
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

export function getExpenses(): Expense[] {
	const stored = localStorage.getItem(EXPENSES_STORAGE_KEY);
	if (stored) {
		try {
			return JSON.parse(stored);
		} catch {
			return [];
		}
	}
	return [];
}

export function saveExpenses(expenses: Expense[]): void {
	localStorage.setItem(EXPENSES_STORAGE_KEY, JSON.stringify(expenses));
}

export function getExpensesByCategory(): Record<string, number> {
	const expenses = getExpenses();
	const expensesByCategory: Record<string, number> = {};

	for (const expense of expenses) {
		if (expensesByCategory[expense.categoryId]) {
			expensesByCategory[expense.categoryId] += expense.amount;
		} else {
			expensesByCategory[expense.categoryId] = expense.amount;
		}
	}

	return expensesByCategory;
}

export function formatDate(dateString: string): string {
	const date = new Date(dateString + "T00:00:00");
	return date.toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric",
	});
}

export function getCategoryById(categoryId: string) {
	return BUDGET_CATEGORIES.find((cat) => cat.id === categoryId);
}

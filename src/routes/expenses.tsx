import { useState, useCallback, useMemo } from "react";
import { CategoryStatusCard } from "@/components/category-status-card";
import { AddExpenseForm } from "@/components/add-expense-form";
import { ExpenseHistory } from "@/components/expense-history";
import { createFileRoute } from "@tanstack/react-router";
import { getExpenses, saveExpenses } from "@/utils";
import type { Expense } from "@/types";

export const Route = createFileRoute("/expenses")({
	component: Expenses,
});

function Expenses() {
	const [expenses, setExpenses] = useState<Expense[]>(() => getExpenses());

	const handleAddExpense = useCallback((expense: Expense) => {
		setExpenses((prev) => {
			const newExpenses = [...prev, expense];
			saveExpenses(newExpenses);
			return newExpenses;
		});
	}, []);

	const handleDeleteExpense = useCallback((id: string) => {
		setExpenses((prev) => {
			const newExpenses = prev.filter((e) => e.id !== id);
			saveExpenses(newExpenses);
			return newExpenses;
		});
	}, []);

	const expensesByCategory = useMemo(() => {
		const result: Record<string, number> = {};
		for (const expense of expenses) {
			if (result[expense.categoryId]) {
				result[expense.categoryId] += expense.amount;
			} else {
				result[expense.categoryId] = expense.amount;
			}
		}
		return result;
	}, [expenses]);

	return (
		<main className="flex-1 grid lg:grid-cols-3 gap-6 w-full">
			<div className="lg:col-span-1 space-y-6">
				<AddExpenseForm onAddExpense={handleAddExpense} />
				<CategoryStatusCard expenses={expensesByCategory} />
			</div>

			<ExpenseHistory
				expenses={expenses}
				onDeleteExpense={handleDeleteExpense}
			/>
		</main>
	);
}

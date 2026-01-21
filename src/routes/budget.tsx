import { useState, useCallback } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BUDGET_CATEGORIES } from "@/config/budget";
import { BudgetAllocationCard } from "@/components/budget-allocation-card";
import { BudgetCategoryCard } from "@/components/budget-category-card";
import { getTotalIncome, getInitialBudgets } from "@/utils";

export const Route = createFileRoute("/budget")({
	component: Budget,
});

function Budget() {
	const [budgets, setBudgets] =
		useState<Record<string, number>>(getInitialBudgets);
	const totalIncome = getTotalIncome();

	const handleBudgetChange = useCallback(
		(categoryId: string, amount: number) => {
			setBudgets((prev) => ({
				...prev,
				[categoryId]: amount,
			}));
		},
		[],
	);

	const totalAllocated = Object.values(budgets).reduce(
		(sum, amount) => sum + amount,
		0,
	);

	return (
		<main className="flex-1 flex flex-col gap-6 w-full">
			<BudgetAllocationCard
				totalAllocated={totalAllocated}
				totalIncome={totalIncome}
			/>

			<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
				{BUDGET_CATEGORIES.map((category) => (
					<BudgetCategoryCard
						key={category.id}
						category={category}
						totalIncome={totalIncome}
						totalAllocated={totalAllocated}
						currentBudget={budgets[category.id] || 0}
						onBudgetChange={handleBudgetChange}
					/>
				))}
			</div>
		</main>
	);
}

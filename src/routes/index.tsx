import { useMemo } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
	SummaryCard,
	ChartCard,
	BudgetComparisonChart,
	PieChartWithLegend,
} from "@/components/dashboard";
import {
	getTotalIncome,
	getInitialBudgets,
	getExpensesByCategory,
} from "@/utils";
import { BUDGET_CATEGORIES } from "@/config/budget";

export const Route = createFileRoute("/")({
	component: Index,
});

const sumValues = (obj: Record<string, number>) =>
	Object.values(obj).reduce((sum, amount) => sum + amount, 0);

const buildPieData = (
	categories: typeof BUDGET_CATEGORIES,
	data: Record<string, number>,
) =>
	categories
		.filter((cat) => data[cat.id] > 0)
		.map((cat) => ({ name: cat.name, value: data[cat.id] }));

function Index() {
	const totalIncome = getTotalIncome();
	const budgets = getInitialBudgets();
	const expensesByCategory = getExpensesByCategory();

	const budgetAllocated = useMemo(() => sumValues(budgets), [budgets]);
	const totalSpent = useMemo(
		() => sumValues(expensesByCategory),
		[expensesByCategory],
	);
	const remaining = totalIncome - totalSpent;

	const hasBudgetData = budgetAllocated > 0;
	const hasExpenseData = totalSpent > 0;

	const budgetPieData = useMemo(
		() => buildPieData(BUDGET_CATEGORIES, budgets),
		[budgets],
	);

	const expensePieData = useMemo(
		() => buildPieData(BUDGET_CATEGORIES, expensesByCategory),
		[expensesByCategory],
	);

	const comparisonData = useMemo(
		() =>
			BUDGET_CATEGORIES.map((cat) => ({
				name: cat.name,
				budget: budgets[cat.id] || 0,
				actual: -(expensesByCategory[cat.id] || 0),
			})).filter((item) => item.budget > 0 || item.actual < 0),
		[budgets, expensesByCategory],
	);

	const getRemainingVariant = () => {
		if (remaining < 0) return "danger";
		if (remaining < totalIncome * 0.1) return "warning";
		return "success";
	};

	return (
		<main className="flex-1 flex flex-col gap-6 w-full">
			<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
				<SummaryCard
					title="Total Income"
					description="Total monthly income from all sources"
					value={totalIncome}
					footer="Monthly combined income"
				/>

				<SummaryCard
					title="Budget Allocated"
					description="Total monthly budget allocated"
					value={budgetAllocated}
					footer="Planned spending"
				/>

				<SummaryCard
					title="Total Spent"
					description="Total monthly spent"
					value={totalSpent}
					footer={
						hasExpenseData ? "Current spending" : "Track expenses to see data"
					}
				/>

				<SummaryCard
					title="Remaining"
					description="Total remaining budget"
					value={remaining}
					footer="Available to spend"
					variant={getRemainingVariant()}
				/>
			</div>

			<div className="grid gap-6 lg:grid-cols-2">
				<ChartCard
					title="Budget Allocation"
					description="How you've planned to spend your income"
					emptyMessage="Set up your budget to see allocation chart"
					hasData={hasBudgetData}
				>
					<PieChartWithLegend data={budgetPieData} color="success" />
				</ChartCard>

				<ChartCard
					title="Actual Spending"
					description="Where your money has actually gone"
					emptyMessage="Add expenses to see spending charts"
					hasData={hasExpenseData}
				>
					<PieChartWithLegend data={expensePieData} color="accent" />
				</ChartCard>
			</div>

			<BudgetComparisonChart
				title="Budget vs. Spent Comparison"
				description="Compare your planned budget with actual spending by category"
				emptyMessage="Set up your budget and add expenses to see comparison"
				hasData={hasBudgetData && hasExpenseData}
				chartData={comparisonData}
			/>
		</main>
	);
}

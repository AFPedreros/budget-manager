import { useMemo } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import {
	SummaryCard,
	ChartCard,
	BudgetComparisonChart,
} from "@/components/dashboard";
import {
	getTotalIncome,
	getInitialBudgets,
	getExpensesByCategory,
	formatCurrency,
} from "@/utils";
import { BUDGET_CATEGORIES } from "@/config/budget";

export const Route = createFileRoute("/")({
	component: Index,
});

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8"];

function Index() {
	const totalIncome = getTotalIncome();
	const budgets = getInitialBudgets();
	const expensesByCategory = getExpensesByCategory();

	const budgetAllocated = useMemo(
		() => Object.values(budgets).reduce((sum, amount) => sum + amount, 0),
		[budgets],
	);

	const totalSpent = useMemo(
		() =>
			Object.values(expensesByCategory).reduce(
				(sum, amount) => sum + amount,
				0,
			),
		[expensesByCategory],
	);

	const remaining = totalIncome - totalSpent;

	const hasBudgetData = budgetAllocated > 0;
	const hasExpenseData = totalSpent > 0;

	const budgetPieData = useMemo(
		() =>
			BUDGET_CATEGORIES.filter((cat) => budgets[cat.id] > 0).map((cat) => ({
				name: cat.name,
				value: budgets[cat.id],
			})),
		[budgets],
	);

	const expensePieData = useMemo(
		() =>
			BUDGET_CATEGORIES.filter((cat) => expensesByCategory[cat.id] > 0).map(
				(cat) => ({
					name: cat.name,
					value: expensesByCategory[cat.id],
				}),
			),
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
					<ResponsiveContainer width="100%" height={300}>
						<PieChart>
							<Pie
								data={budgetPieData}
								cx="50%"
								cy="50%"
								labelLine={false}
								label={({ name, percent }) =>
									`${name} ${((percent ?? 0) * 100).toFixed(0)}%`
								}
								outerRadius={100}
								fill="#8884d8"
								dataKey="value"
							>
								{budgetPieData.map((_, index) => (
									<Cell
										key={`cell-${index}`}
										fill={COLORS[index % COLORS.length]}
									/>
								))}
							</Pie>
							<Tooltip
								formatter={(value) => `${formatCurrency(value as number)} COP`}
							/>
						</PieChart>
					</ResponsiveContainer>
				</ChartCard>

				<ChartCard
					title="Actual Spending"
					description="Where your money has actually gone"
					emptyMessage="Add expenses to see spending charts"
					hasData={hasExpenseData}
				>
					<ResponsiveContainer width="100%" height={300}>
						<PieChart>
							<Pie
								data={expensePieData}
								cx="50%"
								cy="50%"
								labelLine={false}
								label={({ name, percent }) =>
									`${name} ${((percent ?? 0) * 100).toFixed(0)}%`
								}
								outerRadius={100}
								fill="#8884d8"
								dataKey="value"
							>
								{expensePieData.map((_, index) => (
									<Cell
										key={`cell-${index}`}
										fill={COLORS[index % COLORS.length]}
									/>
								))}
							</Pie>
							<Tooltip
								formatter={(value) => `${formatCurrency(value as number)} COP`}
							/>
						</PieChart>
					</ResponsiveContainer>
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

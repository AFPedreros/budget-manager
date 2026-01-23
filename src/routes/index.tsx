import { createFileRoute } from "@tanstack/react-router";
import { SummaryCard, ChartCard } from "@/components/dashboard";

export const Route = createFileRoute("/")({
	component: Index,
});

function Index() {
	const totalIncome = 0;
	const budgetAllocated = 0;
	const totalSpent = 0;
	const remaining = totalIncome - totalSpent;

	const hasBudgetData = budgetAllocated > 0;
	const hasExpenseData = totalSpent > 0;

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
					footer="Track expenses to see data"
				/>

				<SummaryCard
					title="Remaining"
					description="Total remaining budget"
					value={remaining}
					footer="Available to spend"
					variant="success"
				/>
			</div>

			<div className="grid gap-6 lg:grid-cols-2">
				<ChartCard
					title="Budget Allocation"
					description="How you've planned to spend your income"
					emptyMessage="Set up your budget to see allocation chart"
					hasData={hasBudgetData}
				/>

				<ChartCard
					title="Actual Spending"
					description="Where your money has actually gone"
					emptyMessage="Add expenses to see spending charts"
					hasData={hasExpenseData}
				/>
			</div>

			<ChartCard
				title="Budget vs. Actual Comparison"
				description="Compare your planned budget with actual spending by category"
				emptyMessage="Set up your budget and add expenses to see comparison"
				hasData={hasBudgetData && hasExpenseData}
			/>
		</main>
	);
}

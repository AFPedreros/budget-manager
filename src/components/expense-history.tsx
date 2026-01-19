import { Card, Button } from "@heroui/react";
import { BUDGET_CATEGORIES } from "@/config/budget";
import { formatCurrency } from "@/utils";
import type { Expense } from "@/types";

interface ExpenseHistoryProps {
	expenses: Expense[];
	onDeleteExpense: (id: string) => void;
}

function formatDate(dateString: string): string {
	const date = new Date(dateString + "T00:00:00");
	return date.toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric",
	});
}

function getCategoryById(categoryId: string) {
	return BUDGET_CATEGORIES.find((cat) => cat.id === categoryId);
}

function getCategoryColor(categoryId: string): string {
	const colors: Record<string, string> = {
		housing: "bg-red-100 text-red-700",
		groceries: "bg-green-100 text-green-700",
		transportation: "bg-blue-100 text-blue-700",
		utilities: "bg-yellow-100 text-yellow-700",
		savings: "bg-purple-100 text-purple-700",
	};
	return colors[categoryId] || "bg-gray-100 text-gray-700";
}

function getCategoryIconBg(categoryId: string): string {
	const colors: Record<string, string> = {
		housing: "text-red-500",
		groceries: "text-green-500",
		transportation: "text-blue-500",
		utilities: "text-yellow-500",
		savings: "text-purple-500",
	};
	return colors[categoryId] || "text-gray-500";
}

function ExpenseItem({
	expense,
	onDelete,
}: {
	expense: Expense;
	onDelete: () => void;
}) {
	const category = getCategoryById(expense.categoryId);
	const Icon = category?.icon;

	return (
		<div className="flex border items-center justify-between py-3 border-border">
			<div className="flex items-center gap-3">
				{Icon && (
					<div className={getCategoryIconBg(expense.categoryId)}>
						<Icon className="w-5 h-5" />
					</div>
				)}
				<div className="flex flex-col">
					<div className="flex items-center gap-2">
						<span
							className={`text-xs px-2 py-0.5 rounded-full font-medium ${getCategoryColor(expense.categoryId)}`}
						>
							{category?.name || "Unknown"}
						</span>
						<span className="text-sm text-muted">
							{formatDate(expense.date)}
						</span>
					</div>
					<span className="text-sm text-foreground">
						{expense.description || "No description"}
					</span>
				</div>
			</div>
			<div className="flex items-center gap-3">
				<span className="font-medium">${formatCurrency(expense.amount)}</span>
				<Button
					variant="ghost"
					size="sm"
					onPress={onDelete}
					className="text-danger hover:bg-danger/10 p-1 h-auto min-w-0"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="16"
						height="16"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
					>
						<path d="M3 6h18" />
						<path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
						<path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
					</svg>
				</Button>
			</div>
		</div>
	);
}

export function ExpenseHistory({
	expenses,
	onDeleteExpense,
}: ExpenseHistoryProps) {
	const sortedExpenses = [...expenses].sort(
		(a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
	);

	return (
		<Card className="h-105 lg:col-span-2">
			<Card.Header>
				<Card.Title>Transaction History</Card.Title>
				<Card.Description>
					All your recorded expenses ({expenses.length} total)
				</Card.Description>
			</Card.Header>
			<Card.Content className="overflow-y-auto">
				{expenses.length === 0 ? (
					<div className="flex items-center text-center justify-center h-full text-muted">
						No expenses recorded yet.
						<br />
						Start tracking your spending to see insights!
					</div>
				) : (
					<div className="flex flex-col">
						{sortedExpenses.map((expense) => (
							<ExpenseItem
								key={expense.id}
								expense={expense}
								onDelete={() => onDeleteExpense(expense.id)}
							/>
						))}
					</div>
				)}
			</Card.Content>
		</Card>
	);
}

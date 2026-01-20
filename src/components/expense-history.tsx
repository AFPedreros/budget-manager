import { Card } from "@heroui/react";
import { ExpenseItem } from "./expense-item";
import type { Expense } from "@/types";

interface ExpenseHistoryProps {
	expenses: Expense[];
	onDeleteExpense: (id: string) => void;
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
					<div className="flex flex-col gap-2">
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

import { Card, cn } from "@heroui/react";
import { ExpenseItem } from "./expense-item";
import type { Expense } from "@/types";

type ExpenseHistoryProps = {
	expenses: Expense[];
	onDeleteExpense: (id: string) => void;
};

export function ExpenseHistory({
	expenses,
	onDeleteExpense,
}: ExpenseHistoryProps) {
	const sortedExpenses = [...expenses].sort(
		(a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
	);

	return (
		<Card
			className={cn("lg:col-span-2 bg-accent-soft h-fit", {
				"h-105 ": expenses.length === 0,
			})}
		>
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

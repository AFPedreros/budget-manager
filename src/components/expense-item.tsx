import { Card, Button, Chip } from "@heroui/react";
import { formatCurrency, formatDate, getCategoryById } from "@/utils";
import type { Expense } from "@/types";
import { Trash } from "./icons/trash";

type ExpenseItemProps = {
	expense: Expense;
	onDelete: () => void;
};

export function ExpenseItem({ expense, onDelete }: ExpenseItemProps) {
	const category = getCategoryById(expense.categoryId);
	const Icon = category?.icon;

	return (
		<Card className="border border-muted/25">
			<Card.Content className="flex items-center flex-row justify-between">
				<div className="flex items-center gap-3">
					{Icon && <Icon className="w-5 h-5" />}
					<div className="flex flex-col">
						<div className="flex items-center gap-2">
							<Chip variant="soft" color="warning" size="md">
								{category?.name || "Unknown"}
							</Chip>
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
					<Button isIconOnly variant="danger" size="sm" onPress={onDelete}>
						<Trash />
					</Button>
				</div>
			</Card.Content>
		</Card>
	);
}

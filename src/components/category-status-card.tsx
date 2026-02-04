import { Card } from "@heroui/react";
import { CATEGORIES } from "@/config/categories";
import { formatCurrency, getInitialBudgets } from "@/utils";

type CategoryStatusCardProps = {
	expenses?: Record<string, number>;
};

export function CategoryStatusCard({ expenses = {} }: CategoryStatusCardProps) {
	const budgets = getInitialBudgets();

	return (
		<Card className="gap-0 border border-muted/25">
			<Card.Header>
				<Card.Title className="flex flex-row gap-2">Category Status</Card.Title>
				<Card.Description>Budget vs. actual spending</Card.Description>
			</Card.Header>
			<Card.Content className="pt-6 space-y-3">
				{CATEGORIES.map((category) => {
					const Icon = category.icon;
					const spent = expenses[category.id] || 0;
					const budget = budgets[category.id] || 0;

					return (
						<div
							key={category.id}
							className="flex items-center justify-between"
						>
							<div className="flex items-center gap-2">
								{Icon && <Icon />}
								<span>{category.name}</span>
							</div>
							<span className="text-muted">
								${formatCurrency(spent)} / ${formatCurrency(budget)}
							</span>
						</div>
					);
				})}
			</Card.Content>
		</Card>
	);
}

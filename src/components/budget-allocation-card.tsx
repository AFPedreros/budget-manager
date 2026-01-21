import { Card, Label, Slider } from "@heroui/react";
import { formatCurrency } from "@/utils";

type BudgetAllocationCardProps = {
	totalAllocated: number;
	totalIncome: number;
};

export function BudgetAllocationCard({
	totalAllocated,
	totalIncome,
}: BudgetAllocationCardProps) {
	const isOverBudget = totalAllocated > totalIncome;

	return (
		<Card className="border border-muted">
			<Card.Header>
				<Card.Title>Budget Allocation</Card.Title>
				<Card.Description>
					Allocate your monthly income of {formatCurrency(totalIncome)} COP
					across categories
				</Card.Description>
			</Card.Header>
			<Card.Content>
				<Slider
					formatOptions={{ style: "currency", currency: "COP" }}
					className="w-full pt-6"
					value={Math.min(totalAllocated, totalIncome)}
					maxValue={totalIncome || 1}
					isDisabled
				>
					<Label>Total Allocated</Label>
					<Slider.Output className={isOverBudget ? "text-danger" : undefined}>
						{formatCurrency(totalAllocated)} / {formatCurrency(totalIncome)} COP
					</Slider.Output>
					<Slider.Track>
						<Slider.Fill className={isOverBudget ? "bg-danger" : undefined} />
					</Slider.Track>
				</Slider>
				{isOverBudget && (
					<p className="text-danger text-sm mt-2">
						Warning: You have exceeded your total income by{" "}
						{formatCurrency(totalAllocated - totalIncome)} COP
					</p>
				)}
			</Card.Content>
		</Card>
	);
}

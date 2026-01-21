import { useForm } from "@tanstack/react-form";
import { useLocalStorage } from "usehooks-ts";
import { DollarLinear } from "@/components/icons/dollar-linear";
import { Card, InputGroup, Label, TextField } from "@heroui/react";
import { BUDGET_STORAGE_KEY } from "@/config/budget";
import type { BudgetCategory } from "@/types";

type BudgetCategoryCardProps = {
	category: BudgetCategory;
	totalIncome: number;
	totalAllocated: number;
	currentBudget: number;
	onBudgetChange?: (categoryId: string, amount: number) => void;
};

export function BudgetCategoryCard({
	category,
	totalIncome,
	totalAllocated,
	currentBudget,
	onBudgetChange,
}: BudgetCategoryCardProps) {
	const storageKey = `${BUDGET_STORAGE_KEY}-${category.id}`;
	const Icon = category.icon;
	const percentage = totalIncome > 0 ? (currentBudget / totalIncome) * 100 : 0;

	const [storedBudget, setStoredBudget] = useLocalStorage<{ amount: number }>(
		storageKey,
		{ amount: 0 },
	);

	const form = useForm({
		defaultValues: {
			amount: storedBudget.amount,
		},
		onSubmit: async ({ value }) => {
			setStoredBudget({ amount: value.amount });
			onBudgetChange?.(category.id, value.amount);
		},
	});

	const handleBlur = () => {
		const currentAmount = form.getFieldValue("amount");
		setStoredBudget({ amount: currentAmount });
	};

	const handleChange = (value: number) => {
		onBudgetChange?.(category.id, value);
	};

	const otherAllocations = totalAllocated - currentBudget;
	const remainingBudget = totalIncome - otherAllocations;

	return (
		<Card className="gap-0 border border-muted/25">
			<Card.Header>
				<Card.Title className="flex flex-row gap-2">
					<Icon />
					{category.name}
				</Card.Title>
				<Card.Description className="sr-only">
					Monthly budget allocation for {category.name.toLowerCase()}
				</Card.Description>
			</Card.Header>
			<Card.Content className="pt-6">
				<form
					onSubmit={(e) => {
						e.preventDefault();
						e.stopPropagation();
						form.handleSubmit();
					}}
				>
					<form.Field
						name="amount"
						validators={{
							onChange: ({ value }) => {
								if (value > remainingBudget) {
									return `Exceeds available budget. Max: ${remainingBudget.toLocaleString(
										"es-CO",
									)} COP`;
								}
								if (value < 0) {
									return "Budget cannot be negative";
								}
								return undefined;
							},
						}}
					>
						{(field) => (
							<div className="flex flex-col gap-1">
								<TextField
									value={String(field.state.value)}
									onChange={(value) => {
										const numValue = Number(value) || 0;
										field.handleChange(numValue);
										handleChange(numValue);
									}}
									onBlur={handleBlur}
									name={`budget-${category.id}`}
									isInvalid={field.state.meta.errors.length > 0}
								>
									<Label htmlFor={`budget-${category.id}`}>
										Monthly Budget
									</Label>
									<InputGroup>
										<InputGroup.Prefix>
											<DollarLinear />
										</InputGroup.Prefix>
										<InputGroup.Input className="w-full" type="number" />
										<InputGroup.Suffix>COP</InputGroup.Suffix>
									</InputGroup>
								</TextField>
								{field.state.meta.errors.length > 0 && (
									<p className="text-danger text-sm">
										{field.state.meta.errors[0]}
									</p>
								)}
							</div>
						)}
					</form.Field>
				</form>
			</Card.Content>
			<Card.Footer className="pt-4 text-warning">
				{percentage.toFixed(1)}% of income
			</Card.Footer>
		</Card>
	);
}

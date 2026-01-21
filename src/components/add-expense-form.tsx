import { useForm } from "@tanstack/react-form";
import { parseDate, today, getLocalTimeZone } from "@internationalized/date";
import { DollarLinear } from "@/components/icons/dollar-linear";
import {
	Button,
	Card,
	DateField,
	DateInputGroup,
	Input,
	InputGroup,
	Label,
	ListBox,
	Select,
	TextField,
} from "@heroui/react";
import { BUDGET_CATEGORIES } from "@/config/budget";
import type { Expense } from "@/types";

type AddExpenseFormProps = {
	onAddExpense: (expense: Expense) => void;
};

export function AddExpenseForm({ onAddExpense }: AddExpenseFormProps) {
	const form = useForm({
		defaultValues: {
			categoryId: "",
			amount: 0,
			description: "",
			date: today(getLocalTimeZone()).toString(),
		},
		onSubmit: async ({ value }) => {
			const expense: Expense = {
				id: crypto.randomUUID(),
				categoryId: value.categoryId,
				amount: value.amount,
				description: value.description,
				date: value.date,
			};
			onAddExpense(expense);
			form.reset();
		},
	});

	return (
		<Card className="gap-0 border border-muted/25">
			<Card.Header>
				<Card.Title className="flex flex-row gap-2">Add Expense</Card.Title>
				<Card.Description>
					Track your spending across categories
				</Card.Description>
			</Card.Header>
			<Card.Content className="pt-6">
				<form
					onSubmit={(e) => {
						e.preventDefault();
						e.stopPropagation();
						form.handleSubmit();
					}}
					className="space-y-4"
				>
					<form.Field
						name="categoryId"
						validators={{
							onChange: ({ value }) => {
								if (!value) {
									return "Please select a category";
								}
								return undefined;
							},
						}}
					>
						{(field) => (
							<Select
								value={field.state.value}
								onChange={(key) => field.handleChange(key as string)}
								placeholder="Select category"
								name="category"
								isInvalid={field.state.meta.errors.length > 0}
							>
								<Label>Category</Label>
								<Select.Trigger>
									<Select.Value />
									<Select.Indicator />
								</Select.Trigger>
								<Select.Popover>
									<ListBox>
										{BUDGET_CATEGORIES.map((category) => {
											const Icon = category.icon;
											return (
												<ListBox.Item
													key={category.id}
													id={category.id}
													textValue={category.name}
												>
													<div className="flex items-center gap-2">
														<Icon className="w-4 h-4" />
														{category.name}
													</div>
													<ListBox.ItemIndicator />
												</ListBox.Item>
											);
										})}
									</ListBox>
								</Select.Popover>
							</Select>
						)}
					</form.Field>

					<form.Field
						name="amount"
						validators={{
							onChange: ({ value }) => {
								if (value <= 0) {
									return "Amount must be greater than 0";
								}
								return undefined;
							},
						}}
					>
						{(field) => (
							<TextField
								value={String(field.state.value)}
								onChange={(value) => field.handleChange(Number(value))}
								name="amount"
								isInvalid={field.state.meta.errors.length > 0}
							>
								<Label>Amount</Label>
								<InputGroup>
									<InputGroup.Prefix>
										<DollarLinear />
									</InputGroup.Prefix>
									<InputGroup.Input type="number" />
									<InputGroup.Suffix>COP</InputGroup.Suffix>
								</InputGroup>
								{field.state.meta.errors.length > 0 && (
									<p className="text-danger text-sm mt-1">
										{field.state.meta.errors[0]}
									</p>
								)}
							</TextField>
						)}
					</form.Field>

					<form.Field name="description">
						{(field) => (
							<div className="flex flex-col gap-1">
								<Label htmlFor="description">Description</Label>
								<Input
									aria-describedby="description-description"
									id="description"
									placeholder="What was this for?"
									type="text"
									value={field.state.value}
									onChange={(e) => field.handleChange(e.target.value)}
								/>
							</div>
						)}
					</form.Field>

					<form.Field name="date">
						{(field) => (
							<DateField
								name="date"
								value={parseDate(field.state.value)}
								onChange={(value) => {
									if (value) {
										field.handleChange(value.toString());
									}
								}}
							>
								<Label>Date</Label>
								<DateInputGroup>
									<DateInputGroup.Input>
										{(segment) => <DateInputGroup.Segment segment={segment} />}
									</DateInputGroup.Input>
								</DateInputGroup>
							</DateField>
						)}
					</form.Field>

					<form.Subscribe
						selector={(state) => [state.canSubmit, state.isSubmitting]}
					>
						{([canSubmit, isSubmitting]) => (
							<Button
								type="submit"
								className="w-full"
								isDisabled={!canSubmit}
								isPending={isSubmitting}
							>
								Add Expense
							</Button>
						)}
					</form.Subscribe>
				</form>
			</Card.Content>
		</Card>
	);
}

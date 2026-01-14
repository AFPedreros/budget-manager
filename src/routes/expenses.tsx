import { DollarLinear } from "@/components/icons/dollar-linear";
import {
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
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/expenses")({
	component: Expenses,
});

function Expenses() {
	return (
		<main className="flex-1 grid lg:grid-cols-3 gap-6 w-full">
			<div className="lg:col-span-1 space-y-6">
				<Card className="gap-0">
					<Card.Header>
						<Card.Title className="flex flex-row gap-2">Add Expense</Card.Title>
						<Card.Description>
							Track your spending across categories
						</Card.Description>
					</Card.Header>
					<Card.Content className="pt-6 space-y-4">
						<Select placeholder="Select category" name="category">
							<Label>Category</Label>
							<Select.Trigger>
								<Select.Value />
								<Select.Indicator />
							</Select.Trigger>
							<Select.Popover>
								<ListBox>
									<ListBox.Item id="florida" textValue="Florida">
										Florida
										<ListBox.ItemIndicator />
									</ListBox.Item>
									<ListBox.Item id="delaware" textValue="Delaware">
										Delaware
										<ListBox.ItemIndicator />
									</ListBox.Item>
									<ListBox.Item id="california" textValue="California">
										California
										<ListBox.ItemIndicator />
									</ListBox.Item>
									<ListBox.Item id="texas" textValue="Texas">
										Texas
										<ListBox.ItemIndicator />
									</ListBox.Item>
									<ListBox.Item id="new-york" textValue="New York">
										New York
										<ListBox.ItemIndicator />
									</ListBox.Item>
									<ListBox.Item id="washington" textValue="Washington">
										Washington
										<ListBox.ItemIndicator />
									</ListBox.Item>
								</ListBox>
							</Select.Popover>
						</Select>

						<TextField defaultValue="0" name="amount">
							<Label>Amount</Label>
							<InputGroup>
								<InputGroup.Prefix>
									<DollarLinear />
								</InputGroup.Prefix>
								<InputGroup.Input type="number" />
								<InputGroup.Suffix>COP</InputGroup.Suffix>
							</InputGroup>
						</TextField>

						<div className="flex flex-col gap-1">
							<Label htmlFor="description">Description</Label>
							<Input
								aria-describedby="description-description"
								id="description"
								placeholder="What was this for?"
								type="text"
							/>
						</div>

						<DateField name="date">
							<Label>Date</Label>
							<DateInputGroup>
								<DateInputGroup.Input>
									{(segment) => <DateInputGroup.Segment segment={segment} />}
								</DateInputGroup.Input>
							</DateInputGroup>
						</DateField>
					</Card.Content>
				</Card>

				<Card className="gap-0">
					<Card.Header>
						<Card.Title className="flex flex-row gap-2">
							Category Status
						</Card.Title>
						<Card.Description>Budget vs. actual spending</Card.Description>
					</Card.Header>
					<Card.Content className="pt-6 space-y-4"></Card.Content>
				</Card>
			</div>

			<Card className="h-105 lg:col-span-2">
				<Card.Header>
					<Card.Title>Transaction History</Card.Title>
					<Card.Description>
						All your recorded expenses (0 total)
					</Card.Description>
				</Card.Header>
				<Card.Content className="flex items-center text-center justify-center">
					No expenses recorded yet.
					<br />
					Start tracking your spending to see insights!
				</Card.Content>
			</Card>
		</main>
	);
}

import { Card, Input, Label } from "@heroui/react";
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
						<Card.Title className="flex flex-row gap-2">Name</Card.Title>
						<Card.Description className="sr-only">
							Monthly budget allocation for
						</Card.Description>
					</Card.Header>
					<Card.Content className="pt-6">
						<div className="flex flex-col gap-1">
							<Label htmlFor={`budget-`}>Monthly Budget</Label>
							<Input
								aria-describedby={`budget--description`}
								id={`budget-`}
								placeholder="0.00"
								type="number"
							/>
						</div>
					</Card.Content>
				</Card>

				<Card className="gap-0">
					<Card.Header>
						<Card.Title className="flex flex-row gap-2">Name</Card.Title>
						<Card.Description className="sr-only">
							Monthly budget allocation for
						</Card.Description>
					</Card.Header>
					<Card.Content className="pt-6">
						<div className="flex flex-col gap-1">
							<Label htmlFor={`budget-`}>Monthly Budget</Label>
							<Input
								aria-describedby={`budget--description`}
								id={`budget-`}
								placeholder="0.00"
								type="number"
							/>
						</div>
					</Card.Content>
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

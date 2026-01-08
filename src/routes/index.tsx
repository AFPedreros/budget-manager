import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@heroui/react";

export const Route = createFileRoute("/")({
	component: Index,
});

function Index() {
	return (
		<main className="flex-1 flex flex-col gap-6 w-full">
			<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
				<Card className="gap-0">
					<Card.Header>
						<Card.Title>Total Income</Card.Title>
						<Card.Description className="sr-only">
							Total monthly income from all sources
						</Card.Description>
					</Card.Header>
					<Card.Content className="pt-6">0.00</Card.Content>

					<Card.Footer className="text-sm text-muted">
						Monthly combined income
					</Card.Footer>
				</Card>

				<Card className="gap-0">
					<Card.Header>
						<Card.Title>Budget Allocated</Card.Title>
						<Card.Description className="sr-only">
							Total monthly budget allocated
						</Card.Description>
					</Card.Header>
					<Card.Content className="pt-6">0.00</Card.Content>

					<Card.Footer className="text-sm text-muted">
						Total monthly income from all sources
					</Card.Footer>
				</Card>

				<Card className="gap-0">
					<Card.Header>
						<Card.Title>Total Spent</Card.Title>
						<Card.Description className="sr-only">
							Total monthly spent
						</Card.Description>
					</Card.Header>
					<Card.Content className="pt-6">0.00</Card.Content>

					<Card.Footer className="text-sm text-muted">
						Track expenses to see data
					</Card.Footer>
				</Card>

				<Card className="gap-0 bg-success/10 text-success">
					<Card.Header>
						<Card.Title>Remaining</Card.Title>
						<Card.Description className="sr-only">
							Total remaining budget
						</Card.Description>
					</Card.Header>
					<Card.Content className="pt-6">0.00</Card.Content>

					<Card.Footer className="text-sm text-muted">
						Available to spend
					</Card.Footer>
				</Card>
			</div>

			<div className="grid gap-6 lg:grid-cols-2">
				<Card className="h-105">
					<Card.Header>
						<Card.Title>Budget Allocation</Card.Title>
						<Card.Description>
							How you've planned to spend your income
						</Card.Description>
					</Card.Header>
					<Card.Content className="flex items-center text-center justify-center">
						Set up your budget to see allocation chart
					</Card.Content>
				</Card>

				<Card className="h-105">
					<Card.Header>
						<Card.Title>Actual Spending</Card.Title>
						<Card.Description>
							Where your money has actually gone
						</Card.Description>
					</Card.Header>
					<Card.Content className="flex items-center text-center justify-center">
						Add expenses to see spending charts
					</Card.Content>
				</Card>
			</div>

			<Card className="h-105">
				<Card.Header>
					<Card.Title>Budget vs. Actual Comparison</Card.Title>
					<Card.Description>
						Compare your planned budget with actual spending by category
					</Card.Description>
				</Card.Header>
				<Card.Content className="flex items-center text-center justify-center">
					Set up your budget and add expenses to see comparison
				</Card.Content>
			</Card>
		</main>
	);
}

import { Card, InputGroup, Label, Slider, TextField } from "@heroui/react";
import { createFileRoute } from "@tanstack/react-router";
import { BUDGET_CATEGORIES } from "@/config/budget-categories";
import { DollarLinear } from "@/components/icons/dollar-linear";

export const Route = createFileRoute("/budget")({
	component: Budget,
});

function Budget() {
	return (
		<main className="flex-1 flex flex-col gap-6 w-full">
			<Card>
				<Card.Header>
					<Card.Title>Budget Allocation</Card.Title>
					<Card.Description>
						Allocate your monthly income of 0 across categories
					</Card.Description>
				</Card.Header>
				<Card.Content>
					<Slider
						formatOptions={{ style: "currency", currency: "COP" }}
						className="w-full pt-6"
						value={3000000}
						maxValue={14000000}
					>
						<Label>Total Allocated</Label>
						<Slider.Output>$3000000 / $14000000</Slider.Output>
						<Slider.Track>
							<Slider.Fill />
						</Slider.Track>
					</Slider>
				</Card.Content>
			</Card>

			<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
				{BUDGET_CATEGORIES.map((category) => {
					const Icon = category.icon;
					return (
						<Card className="gap-0" key={category.id}>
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
								{/* <div className="flex flex-col gap-1">
									<Label htmlFor={`budget-${category.id}`}>
										Monthly Budget
									</Label>
									<Input
										aria-describedby={`budget-${category.id}-description`}
										id={`budget-${category.id}`}
										placeholder="0.00"
										type="number"
									/>
								</div> */}
								<TextField
									className="w-full"
									defaultValue="0"
									name="amount"
									aria-describedby={`budget-${category.id}-description`}
									id={`budget-${category.id}`}
								>
									<Label htmlFor={`budget-${category.id}`}>
										Monthly Budget
									</Label>
									<InputGroup>
										<InputGroup.Prefix>
											<DollarLinear />
										</InputGroup.Prefix>
										<InputGroup.Input className="w-full " type="number" />
										<InputGroup.Suffix>COP</InputGroup.Suffix>
									</InputGroup>
								</TextField>
							</Card.Content>
						</Card>
					);
				})}
			</div>
		</main>
	);
}

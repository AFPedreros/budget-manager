import { DollarLinear } from "@/components/icons/dollar-linear";
import { Save } from "@/components/icons/save";
import { User } from "@/components/icons/user";
import {
	Button,
	Card,
	Description,
	InputGroup,
	Label,
	TextField,
} from "@heroui/react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/income")({
	component: Income,
});

function Income() {
	return (
		<main className="flex-1 flex flex-col gap-6 w-full">
			<div className="grid gap-6 grid-cols-2 ">
				<Card className="gap-0">
					<Card.Header>
						<Card.Title className="flex flex-row gap-2">
							<User className="text-accent" /> Person 1
						</Card.Title>
						<Card.Description className="sr-only">
							Monthly salary or income for person 1
						</Card.Description>
					</Card.Header>
					<Card.Content className="pt-6">
						<div className="flex flex-col gap-1">
							<TextField className="w-full" defaultValue="0" name="amount">
								<Label>Monthly Salary</Label>
								<InputGroup>
									<InputGroup.Prefix>
										<DollarLinear />
									</InputGroup.Prefix>
									<InputGroup.Input className="w-full " type="number" />
									<InputGroup.Suffix>COP</InputGroup.Suffix>
								</InputGroup>
							</TextField>
							<Description id="salary-person-1-description">
								Enter montly salary or income
							</Description>
						</div>
					</Card.Content>
				</Card>

				<Card className="gap-0">
					<Card.Header>
						<Card.Title className="flex flex-row gap-2">
							<User className="text-accent" /> Person 2
						</Card.Title>
						<Card.Description className="sr-only">
							Monthly salary or income for person 2
						</Card.Description>
					</Card.Header>
					<Card.Content className="pt-6">
						<div className="flex flex-col gap-1">
							<TextField className="w-full " defaultValue="0" name="amount">
								<Label>Monthly Salary</Label>
								<InputGroup>
									<InputGroup.Prefix>
										<DollarLinear />
									</InputGroup.Prefix>
									<InputGroup.Input className="w-full " type="number" />
									<InputGroup.Suffix>COP</InputGroup.Suffix>
								</InputGroup>
							</TextField>
							<Description id="salary-person-2-description">
								Enter montly salary or income
							</Description>
						</div>
					</Card.Content>
				</Card>
			</div>

			<Card className="bg-accent/10 flex justify-between flex-row">
				<div>
					<Card.Header>
						<Card.Title>Combined Monthly Income</Card.Title>
						<Card.Description className="sr-only">
							Total monthly income from all sources
						</Card.Description>
					</Card.Header>
					<Card.Content>0.00</Card.Content>
				</div>

				<Card.Footer className="text-sm text-muted">
					<Button>
						<Save />
						Save Income
					</Button>
				</Card.Footer>
			</Card>
		</main>
	);
}

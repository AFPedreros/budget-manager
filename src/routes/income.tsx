import { useState, useCallback } from "react";
import { Save } from "@/components/icons/save";
import { PersonIncomeCard } from "@/components/person-income-card";
import { PERSONS_COUNT } from "@/config/income";
import { Button, Card } from "@heroui/react";
import { createFileRoute } from "@tanstack/react-router";
import { formatCurrency, getInitialIncomes } from "@/utils";

export const Route = createFileRoute("/income")({
	component: Income,
});

function Income() {
	const [incomes, setIncomes] = useState<number[]>(getInitialIncomes);

	const handleIncomeChange = useCallback(
		(personIndex: number, salary: number) => {
			setIncomes((prev) => {
				const newIncomes = [...prev];
				newIncomes[personIndex] = salary;
				return newIncomes;
			});
		},
		[]
	);

	const totalIncome = incomes.reduce((sum, income) => sum + income, 0);

	return (
		<main className="flex-1 flex flex-col gap-6 w-full">
			<div className="grid gap-6 grid-cols-2">
				{Array.from({ length: PERSONS_COUNT }, (_, index) => (
					<PersonIncomeCard
						key={index}
						personIndex={index}
						onIncomeChange={handleIncomeChange}
					/>
				))}
			</div>

			<Card className="bg-accent/10 flex justify-between flex-row">
				<div>
					<Card.Header>
						<Card.Title>Combined Monthly Income</Card.Title>
						<Card.Description className="sr-only">
							Total monthly income from all sources
						</Card.Description>
					</Card.Header>
					<Card.Content>{formatCurrency(totalIncome)} COP</Card.Content>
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

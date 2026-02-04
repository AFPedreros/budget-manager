import { useState, useCallback } from "react";
import { PersonIncomeCard } from "@/components/person-income-card";
import { TotalIncomeCard } from "@/components/total-income-card";
import { PERSONS } from "@/config/persons";
import { createFileRoute } from "@tanstack/react-router";
import { getInitialIncomes } from "@/utils";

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
		[],
	);

	const totalIncome = incomes.reduce((sum, income) => sum + income, 0);

	return (
		<main className="flex-1 flex flex-col gap-6 w-full">
			<div className="grid gap-6 grid-cols-2">
				{PERSONS.map((personName, index) => (
					<PersonIncomeCard
						key={personName}
						personIndex={index}
						personName={personName}
						onIncomeChange={handleIncomeChange}
					/>
				))}
			</div>

			<TotalIncomeCard totalIncome={totalIncome} />
		</main>
	);
}

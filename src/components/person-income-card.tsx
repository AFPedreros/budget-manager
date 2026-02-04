import { useForm } from "@tanstack/react-form";
import { useLocalStorage } from "usehooks-ts";
import { DollarLinear } from "@/components/icons/dollar-linear";
import { User } from "@/components/icons/user";
import { Card, Description, InputGroup, Label, TextField } from "@heroui/react";
import { STORAGE_KEYS } from "@/config/storage-keys";

type PersonIncomeCardProps = {
	personIndex: number;
	personName: string;
	onIncomeChange?: (personIndex: number, salary: number) => void;
};

export function PersonIncomeCard({
	personIndex,
	personName,
	onIncomeChange,
}: PersonIncomeCardProps) {
	const storageKey = `${STORAGE_KEYS.INCOME}-person-${personIndex}`;

	const [storedIncome, setStoredIncome] = useLocalStorage<{ salary: number }>(
		storageKey,
		{ salary: 0 },
	);

	const form = useForm({
		defaultValues: {
			salary: storedIncome.salary,
		},
		onSubmit: async ({ value }) => {
			setStoredIncome({ salary: value.salary });
			onIncomeChange?.(personIndex, value.salary);
		},
	});

	const handleBlur = () => {
		const currentSalary = form.getFieldValue("salary");
		setStoredIncome({ salary: currentSalary });
		onIncomeChange?.(personIndex, currentSalary);
	};

	return (
		<Card className="gap-0 border border-muted/25">
			<Card.Header>
				<Card.Title className="flex flex-row gap-2">
					<User className="text-accent" /> {personName}
				</Card.Title>
				<Card.Description className="sr-only">
					Monthly salary or income for {personName}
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
					<form.Field name="salary">
						{(field) => (
							<div className="flex flex-col gap-1">
								<TextField
									value={String(field.state.value)}
									onChange={(value) => field.handleChange(Number(value))}
									onBlur={handleBlur}
									name={`salary-person-${personIndex}`}
								>
									<Label>Monthly Salary</Label>
									<InputGroup>
										<InputGroup.Prefix>
											<DollarLinear />
										</InputGroup.Prefix>
										<InputGroup.Input className="w-full" type="number" />
										<InputGroup.Suffix>COP</InputGroup.Suffix>
									</InputGroup>
								</TextField>
								<Description id={`salary-person-${personIndex}-description`}>
									Enter monthly salary or income
								</Description>
							</div>
						)}
					</form.Field>
				</form>
			</Card.Content>
		</Card>
	);
}

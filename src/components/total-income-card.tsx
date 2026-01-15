import { Save } from "@/components/icons/save";
import { Button, Card } from "@heroui/react";
import { formatCurrency } from "@/utils";

interface TotalIncomeCardProps {
	totalIncome: number;
	onSave?: () => void;
}

export function TotalIncomeCard({ totalIncome, onSave }: TotalIncomeCardProps) {
	return (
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
				<Button onPress={onSave}>
					<Save />
					Save Income
				</Button>
			</Card.Footer>
		</Card>
	);
}

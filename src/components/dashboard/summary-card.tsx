import { Card, cn } from "@heroui/react";
import { formatCurrency } from "@/utils";

type SummaryCardVariant = "default" | "success" | "warning" | "danger";

type SummaryCardProps = {
	title: string;
	description: string;
	value: number;
	footer: string;
	variant?: SummaryCardVariant;
};

const variantStyles: Record<SummaryCardVariant, string> = {
	default: "border border-muted/25",
	success: "bg-success/10 text-success",
	warning: "bg-warning/10 text-warning",
	danger: "bg-danger/10 text-danger",
};

export function SummaryCard({
	title,
	description,
	value,
	footer,
	variant = "default",
}: SummaryCardProps) {
	return (
		<Card className={cn("gap-0", variantStyles[variant])}>
			<Card.Header>
				<Card.Title>{title}</Card.Title>
				<Card.Description className="sr-only">{description}</Card.Description>
			</Card.Header>
			<Card.Content className="pt-6">{formatCurrency(value)} COP</Card.Content>
			<Card.Footer className="text-sm text-muted">{footer}</Card.Footer>
		</Card>
	);
}

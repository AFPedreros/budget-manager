import { Card, cn } from "@heroui/react";
import type { ReactNode } from "react";

type ChartCardProps = {
	title: string;
	description: string;
	emptyMessage: string;
	hasData?: boolean;
	children?: ReactNode;
	className?: string;
};

export function ChartCard({
	title,
	description,
	emptyMessage,
	hasData = false,
	children,
	className = "h-105",
}: ChartCardProps) {
	return (
		<Card className={cn("border border-muted/25", className)}>
			<Card.Header>
				<Card.Title>{title}</Card.Title>
				<Card.Description>{description}</Card.Description>
			</Card.Header>
			<Card.Content className="flex items-center text-center justify-center">
				{hasData ? children : emptyMessage}
			</Card.Content>
		</Card>
	);
}

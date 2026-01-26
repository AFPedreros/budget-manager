import React from "react";
import {
	BarChart,
	Bar,
	Tooltip,
	ResponsiveContainer,
	ReferenceLine,
} from "recharts";
import { Card, cn } from "@heroui/react";

type ChartDataItem = {
	name: string;
	budget: number;
	actual: number;
};

type BudgetComparisonChartProps = {
	title: string;
	description: string;
	emptyMessage: string;
	hasData?: boolean;
	chartData: ChartDataItem[];
	className?: string;
};

const categories = ["budget", "actual"] as const;

export const BudgetComparisonChart = React.forwardRef<
	HTMLDivElement,
	BudgetComparisonChartProps
>(
	(
		{ className, title, description, emptyMessage, hasData = true, chartData },
		ref,
	) => {
		const maxValue = Math.max(
			...chartData.map((d) => Math.max(Math.abs(d.budget), Math.abs(d.actual))),
		);
		const referenceValues = [
			-Math.round(maxValue),
			0,
			Math.round(maxValue),
		].filter((v) => v !== 0 || maxValue > 0);

		return (
			<Card
				ref={ref}
				className={cn(
					"border border-transparent dark:border-default-100",
					className,
				)}
			>
				<Card.Header className="flex flex-col items-start gap-1 px-4 pt-4 pb-0">
					<Card.Title className="text-small font-medium text-default-500">
						{title}
					</Card.Title>
					<Card.Description className="text-tiny text-default-400">
						{description}
					</Card.Description>
				</Card.Header>

				<Card.Content className="px-0 pb-0">
					{!hasData ? (
						<div className="flex h-62.5 items-center justify-center">
							<p className="text-default-400">{emptyMessage}</p>
						</div>
					) : (
						<>
							<ResponsiveContainer
								className="[&_.recharts-surface]:outline-hidden"
								height={250}
								width="100%"
							>
								<BarChart
									data={chartData}
									margin={{
										top: 10,
										right: 24,
										left: 24,
										bottom: 24,
									}}
									stackOffset="sign"
								>
									<Tooltip
										content={({ payload }) => {
											const name = payload?.[0]?.payload?.name;

											return (
												<div className="flex h-auto min-w-35 flex-col gap-y-1 rounded-medium bg-background p-2 text-tiny shadow-small">
													<span className="font-medium text-foreground">
														{name}
													</span>
													{payload?.map((p, index) => {
														const dataKey = p.dataKey as string;
														const value = Math.abs(p.value as number);
														const label =
															dataKey === "budget" ? "Budget" : "Spent";

														return (
															<div
																key={`${index}-${dataKey}`}
																className="flex w-full items-center gap-x-2"
															>
																<div
																	className={cn(
																		"h-2 w-2 flex-none bg-muted/25 rounded-full",
																		{ "bg-warning": dataKey === "budget" },
																	)}
																/>
																<div className="flex w-full items-center justify-between gap-x-2 pr-1 text-xs">
																	<span className="text-default-500">
																		{label}
																	</span>
																	<span className="font-mono font-medium text-default-700">
																		${value.toLocaleString("es-CO")}
																	</span>
																</div>
															</div>
														);
													})}
												</div>
											);
										}}
										cursor={false}
									/>
									{referenceValues.map((value) => (
										<ReferenceLine
											key={value}
											stroke="hsl(var(--heroui-default-200))"
											strokeDasharray="3 3"
											y={value}
										/>
									))}
									{categories.map((category) => (
										<Bar
											key={category}
											animationDuration={300}
											animationEasing="ease"
											barSize={20}
											dataKey={category}
											fill={
												category === "budget"
													? "var(--warning)"
													: "color-mix(in oklab, var(--muted) 25%, transparent)"
												// cn({
												// 	"var(--warning)": category === "budget",
												// })
											}
											radius={[12, 12, 0, 0]}
											stackId="stack"
										/>
									))}
								</BarChart>
							</ResponsiveContainer>

							<div className="flex w-full justify-center gap-6 pb-4 text-tiny text-default-500">
								<div className="flex items-center gap-2">
									<span className="h-2 w-2 rounded-full bg-warning" />
									<span>Budget</span>
								</div>
								<div className="flex items-center gap-2">
									<span className="h-2 w-2 rounded-full bg-muted/25" />
									<span>Spent</span>
								</div>
							</div>
						</>
					)}
				</Card.Content>
			</Card>
		);
	},
);

BudgetComparisonChart.displayName = "BudgetComparisonChart";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { formatCurrency } from "@/utils";

type PieChartData = {
	name: string;
	value: number;
};

type PieChartWithLegendProps = {
	data: PieChartData[];
	color: string;
};

const getOpacity = (index: number, total: number) => {
	return Math.max(0.3, 1 - index * (0.7 / Math.max(total - 1, 1)));
};

export function PieChartWithLegend({ data, color }: PieChartWithLegendProps) {
	return (
		<div className="flex h-full w-full flex-wrap items-center justify-center gap-x-2 lg:flex-nowrap">
			<ResponsiveContainer
				className="[&_.recharts-surface]:outline-hidden"
				width="100%"
				height={250}
			>
				<PieChart
					accessibilityLayer
					margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
				>
					<Tooltip
						cursor={false}
						content={({ payload }) => {
							const dataIndex = data.findIndex(
								(d) => d.name === payload?.[0]?.name,
							);
							return (
								<div className="rounded-medium bg-background text-tiny shadow-small flex h-auto flex-col gap-y-1 p-2">
									{payload?.map((p, idx) => (
										<div
											key={`${idx}-${p.name}`}
											className="flex w-full items-center gap-x-2"
										>
											<div
												className="h-2 w-2 flex-none rounded-full"
												style={{
													backgroundColor: `var(--${color})`,
													opacity: getOpacity(dataIndex, data.length),
												}}
											/>
											<div className="text-default-700 flex w-full items-center justify-between gap-x-2 pr-1 text-xs">
												<span className="text-default-500">{p.name}</span>
												<span className="text-default-700 font-mono font-medium">
													{formatCurrency(p.value)}
												</span>
											</div>
										</div>
									))}
								</div>
							);
						}}
					/>
					<Pie
						data={data}
						cx="50%"
						cy="50%"
						innerRadius="68%"
						outerRadius="90%"
						paddingAngle={-20}
						strokeWidth={0}
						animationDuration={1000}
						animationEasing="ease"
						dataKey="value"
						nameKey="name"
					>
						{data.map((_, index) => (
							<Cell
								key={`cell-${index}`}
								fill={`var(--${color})`}
								fillOpacity={getOpacity(index, data.length)}
							/>
						))}
					</Pie>
				</PieChart>
			</ResponsiveContainer>

			<div className="text-tiny text-default-500 flex w-full flex-col justify-center gap-3 p-4 lg:p-0">
				{data.map((item, index) => (
					<div key={index} className="flex items-center gap-2">
						<span
							className="h-2 w-2 rounded-full"
							style={{
								backgroundColor: `var(--${color})`,
								opacity: getOpacity(index, data.length),
							}}
						/>
						<span className="capitalize">{item.name}</span>
					</div>
				))}
			</div>
		</div>
	);
}

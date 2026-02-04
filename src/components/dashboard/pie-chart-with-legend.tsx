import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { formatCurrency } from "@/utils";
import { CATEGORIES } from "@/config/categories";

type PieChartData = {
	name: string;
	value: number;
};

type PieChartWithLegendProps = {
	data: PieChartData[];
};

const getCategoryColor = (name: string): string => {
	const category = CATEGORIES.find(
		(cat) => cat.name.toLowerCase() === name.toLowerCase(),
	);
	return category?.color ?? "#6b7280";
};

export function PieChartWithLegend({ data }: PieChartWithLegendProps) {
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
													backgroundColor: getCategoryColor(p.name as string),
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
						{data.map((item, index) => (
							<Cell key={`cell-${index}`} fill={getCategoryColor(item.name)} />
						))}
					</Pie>
				</PieChart>
			</ResponsiveContainer>

			<div className="text-tiny text-default-500 grid w-full max-h-50 grid-cols-2 gap-2 overflow-y-auto p-4 lg:max-h-55 lg:grid-cols-1 lg:gap-3 lg:p-0">
				{data.map((item, index) => (
					<div key={index} className="flex items-center gap-2">
						<span
							className="h-2 w-2 shrink-0 rounded-full"
							style={{
								backgroundColor: getCategoryColor(item.name),
							}}
						/>
						<span className="capitalize truncate">{item.name}</span>
					</div>
				))}
			</div>
		</div>
	);
}

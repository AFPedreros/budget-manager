import { Tabs } from "@heroui/react";
import { useLocation, useNavigate } from "@tanstack/react-router";
import { paths } from "@/config/paths";
import { formatTabLabel } from "@/utils";
import React from "react";
import { CourseUp } from "./icons/course-up";
import { Dollar } from "./icons/dollar";
// import { Lightbulb } from "./icons/lightbulb";
import { PieChart } from "./icons/pie-chart";
import { Wallet } from "./icons/wallet";

const routeIcons: Record<
	keyof typeof paths,
	React.FC<{ className?: string }>
> = {
	dashboard: PieChart,
	income: Dollar,
	budget: Wallet,
	expenses: CourseUp,
	// insights: Lightbulb,
};

export const NavigationTabs = () => {
	const navigate = useNavigate();
	const location = useLocation();

	const handleSelectionChange = (key: React.Key) => {
		navigate({ to: key as string });
	};

	return (
		<Tabs
			selectedKey={location.pathname}
			onSelectionChange={handleSelectionChange}
		>
			<Tabs.ListContainer>
				<Tabs.List
					aria-label="Options"
					className="*:data-[selected=true]:text-accent-foreground"
				>
					{Object.keys(paths).map((key) => {
						const routeKey = key as keyof typeof paths;
						const href = paths[routeKey].getHref();
						const Icon = routeIcons[routeKey];
						return (
							<Tabs.Tab key={key} id={href}>
								<Icon className="size-5 mr-2" />
								{formatTabLabel(href)}
								<Tabs.Indicator className="bg-accent" />
							</Tabs.Tab>
						);
					})}
				</Tabs.List>
			</Tabs.ListContainer>
		</Tabs>
	);
};

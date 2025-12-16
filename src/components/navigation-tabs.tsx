import { Tabs } from "@heroui/react";
import { useNavigate } from "@tanstack/react-router";
import { paths } from "@/config/paths";
import { formatTabLabel } from "@/utils";
import React from "react";

export const NavigationTabs = () => {
	const navigate = useNavigate();

	const handleSelectionChange = (key: React.Key) => {
		navigate({ to: key as string });
	};

	return (
		<Tabs className="w-full" onSelectionChange={handleSelectionChange}>
			<Tabs.ListContainer>
				<Tabs.List aria-label="Options">
					{Object.keys(paths).map((key) => {
						const href = paths[key as keyof typeof paths].getHref();
						return (
							<Tabs.Tab key={key} id={href}>
								{formatTabLabel(href)}
								<Tabs.Indicator />
							</Tabs.Tab>
						);
					})}
				</Tabs.List>
			</Tabs.ListContainer>
		</Tabs>
	);
};

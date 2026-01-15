import React from "react";

export type IconSvgProps = React.SVGProps<SVGSVGElement> & {
	size?: number;
};

export type BudgetCategory = {
	id: string;
	name: string;
	icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

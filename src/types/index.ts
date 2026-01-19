import React from "react";

export type IconSvgProps = React.SVGProps<SVGSVGElement> & {
	size?: number;
};

export type BudgetCategory = {
	id: string;
	name: string;
	icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

export type Expense = {
	id: string;
	categoryId: string;
	amount: number;
	description: string;
	date: string;
};

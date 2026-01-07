import { Home } from "@/components/icons/home";
import { Cart } from "@/components/icons/cart";
import { GasStation } from "@/components/icons/gas-station";
import { Lightbulb } from "@/components/icons/lightbulb";
import { Safe } from "@/components/icons/safe";

export interface BudgetCategory {
	id: string;
	name: string;
	icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

export const BUDGET_CATEGORIES: BudgetCategory[] = [
	{
		id: "housing",
		name: "Housing",
		icon: Home,
	},
	{
		id: "groceries",
		name: "Groceries",
		icon: Cart,
	},
	{
		id: "transportation",
		name: "Transportation",
		icon: GasStation,
	},
	{
		id: "utilities",
		name: "Utilities",
		icon: Lightbulb,
	},
	{
		id: "savings",
		name: "Savings",
		icon: Safe,
	},
];

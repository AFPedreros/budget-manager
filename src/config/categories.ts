import { Home } from "@/components/icons/home";
import { Cart } from "@/components/icons/cart";
import { GasStation } from "@/components/icons/gas-station";
import { Lightbulb } from "@/components/icons/lightbulb";
import { Safe } from "@/components/icons/safe";
import type { Category } from "@/types";

export const CATEGORIES_STORAGE_KEY = "budget-manager-categories";

export const CATEGORIES: Category[] = [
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
	{
		id: "cats",
		name: "Cats",
	},
	{
		id: "healthcare",
		name: "Healthcare",
	},
	{
		id: "debt",
		name: "Debt",
	},
	{
		id: "delivery",
		name: "Delivery",
	},
	{
		id: "felipe",
		name: "Felipe",
	},
	{
		id: "laura",
		name: "Laura",
	},
	{
		id: "fun",
		name: "Fun",
	},
];

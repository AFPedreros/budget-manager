import { Home } from "@/components/icons/home";
import { Cart } from "@/components/icons/cart";
import { GasStation } from "@/components/icons/gas-station";
import { Lightbulb } from "@/components/icons/lightbulb";
import { Safe } from "@/components/icons/safe";
import type { Category } from "@/types";
import { User } from "@/components/icons/user";
import { Cat } from "@/components/icons/cat";
import { Health } from "@/components/icons/health";
import { Card } from "@/components/icons/card";
import { Scooter } from "@/components/icons/scooter";
import { Wineglass } from "@/components/icons/wineglass";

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
		icon: Cat,
	},
	{
		id: "healthcare",
		name: "Healthcare",
		icon: Health,
	},
	{
		id: "debt",
		name: "Debt",
		icon: Card,
	},
	{
		id: "delivery",
		name: "Delivery",
		icon: Scooter,
	},
	{
		id: "felipe",
		name: "Felipe",
		icon: User,
	},
	{
		id: "laura",
		name: "Laura",
		icon: User,
	},
	{
		id: "fun",
		name: "Fun",
		icon: Wineglass,
	},
];

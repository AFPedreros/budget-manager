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

export const CATEGORIES: Category[] = [
	{
		id: "savings",
		name: "Savings",
		icon: Safe,
		color: "#10b981",
	},
	{
		id: "housing",
		name: "Housing",
		icon: Home,
		color: "#3b82f6",
	},
	{
		id: "groceries",
		name: "Groceries",
		icon: Cart,
		color: "#f97316",
	},
	{
		id: "transportation",
		name: "Transportation",
		icon: GasStation,
		color: "#eab308",
	},
	{
		id: "utilities",
		name: "Utilities",
		icon: Lightbulb,
		color: "#a855f7",
	},
	{
		id: "cats",
		name: "Cats",
		icon: Cat,
		color: "#ec4899",
	},
	{
		id: "healthcare",
		name: "Healthcare",
		icon: Health,
		color: "#ef4444",
	},
	{
		id: "debt",
		name: "Debt",
		icon: Card,
		color: "#64748b",
	},
	{
		id: "delivery",
		name: "Delivery",
		icon: Scooter,
		color: "#14b8a6",
	},
	{
		id: "felipe",
		name: "Felipe",
		icon: User,
		color: "#6366f1",
	},
	{
		id: "laura",
		name: "Laura",
		icon: User,
		color: "#f43f5e",
	},
	{
		id: "fun",
		name: "Fun",
		icon: Wineglass,
		color: "#8b5cf6",
	},
];

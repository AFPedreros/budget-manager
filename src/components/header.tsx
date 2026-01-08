import { WalletLinear } from "./icons/wallet-linear";

export const Header = () => (
	<header className="flex items-center gap-3 pb-2">
		<div className="w-12 h-12 bg-linear-to-br from-blue-500 to-purple-600 rounded-xl flex items-center text-center justify-center shadow-lg">
			<WalletLinear className="size-8" />
		</div>

		<div>
			<h1 className="text-2xl font-bold">Family Budget Manager</h1>
			<p className="text-sm text-muted">
				Take control of your finances together
			</p>
		</div>
	</header>
);

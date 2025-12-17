import { createRootRoute, Outlet } from "@tanstack/react-router";
import { WalletLinear } from "@/components/icons/wallet-linear";
import { NavigationTabs } from "@/components/navigation-tabs";

const RootLayout = () => (
	<main className="min-h-screen">
		<div className="container flex space-y-6 flex-col mx-auto px-4 py-8 max-w-7xl">
			<header className="flex items-center gap-3 pb-2">
				<div className="w-12 h-12 bg-linear-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
					<WalletLinear className="size-8" />
				</div>

				<div>
					<h1 className="text-2xl font-bold">Family Budget Manager</h1>
					<p className="text-sm text-muted">
						Take control of your finances together
					</p>
				</div>
			</header>

			<NavigationTabs />

			<Outlet />
		</div>
	</main>
);

export const Route = createRootRoute({ component: RootLayout });

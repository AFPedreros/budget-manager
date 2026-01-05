import { createRootRoute, Outlet } from "@tanstack/react-router";
import { NavigationTabs } from "@/components/navigation-tabs";
import { Header } from "@/components/header";

const RootLayout = () => (
	<div className="min-h-screen flex flex-col">
		<div className="container flex space-y-6 flex-col mx-auto px-4 py-8 max-w-7xl flex-1">
			<Header />

			<NavigationTabs />

			<Outlet />
		</div>
	</div>
);

export const Route = createRootRoute({ component: RootLayout });

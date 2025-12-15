import { createRootRoute, Link, Outlet } from "@tanstack/react-router";

const RootLayout = () => (
	<main className="h-screen flex items-center flex-col justify-center">
		<div className="p-2 flex gap-2">
			<Link to="/" className="[&.active]:font-bold">
				Home
			</Link>{" "}
			<Link to="/about" className="[&.active]:font-bold">
				About
			</Link>
		</div>
		<hr />
		<Outlet />
	</main>
);

export const Route = createRootRoute({ component: RootLayout });

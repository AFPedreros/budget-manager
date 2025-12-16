import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/insights")({
	component: Insights,
});

function Insights() {
	return <div className="p-2">Hello from Insights!</div>;
}

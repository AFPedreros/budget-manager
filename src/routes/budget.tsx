import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/budget")({
	component: Budget,
});

function Budget() {
	return <div className="p-2">Hello from Budget!</div>;
}

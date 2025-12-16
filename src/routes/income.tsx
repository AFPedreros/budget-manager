import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/income")({
	component: Income,
});

function Income() {
	return <div className="p-2">Hello from Income!</div>;
}

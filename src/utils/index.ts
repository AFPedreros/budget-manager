export function formatTabLabel(href: string) {
	if (href === "/") return "Dashboard";

	const label = href.replace(/^\//, "");
	return label.charAt(0).toUpperCase() + label.slice(1);
}

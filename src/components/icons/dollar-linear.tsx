import React from "react";

import { type IconSvgProps } from "@/types";

export const DollarLinear: React.FC<IconSvgProps> = ({
	size,
	width = 24,
	height = 24,
	...props
}) => (
	<svg
		fill="none"
		height={size || height}
		viewBox="0 0 24 24"
		width={size || width}
		{...props}
	>
		<g fill="none" stroke="currentColor" strokeWidth={1.5}>
			<circle cx={12} cy={12} r={10}></circle>
			<path
				strokeLinecap="round"
				d="M12 6v12m3-8.5C15 8.12 13.657 7 12 7S9 8.12 9 9.5s1.343 2.5 3 2.5s3 1.12 3 2.5s-1.343 2.5-3 2.5s-3-1.12-3-2.5"
			></path>
		</g>
	</svg>
);

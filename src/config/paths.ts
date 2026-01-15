export const paths = {
	dashboard: {
		getHref: () => "/",
	},
	income: {
		getHref: () => "/income",
	},
	budget: {
		getHref: () => "/budget",
	},
	expenses: {
		getHref: () => "/expenses",
	},
	// insights: {
	// 	getHref: () => "/insights",
	// },
} as const;

import copy from "rollup-plugin-copy";

export default {
	input: "src/index.js",
	output: {
		file: "public/javascripts/bundle.js",
		format: "iife",
		name: "challenge",
	},
	plugins: [
		copy({
			targets: [
				{
					src: "src/template.html",
					dest: "public",
					rename: "index.html",
				},
				{
					src: [
						"node_modules/jquery/dist/jquery.slim.js",
						"node_modules/underscore/underscore-umd-min.js",
						"backbone/backbone-min.js",
					],
					dest: "public/javascripts",
				},
			],
		}),

		// html({
		// 	template: "src/template.html",
		// 	dest: "public",
		// 	filename: "index.html",
		// 		externals: [
		// 			{
		// 				type: "js",
		// 				file: "node_modules/jquery/dist/jquery.slim.js",
		// 				pos: "before",
		// 				timestamp: true,
		// 			},
		// 			{
		// 				type: "js",
		// 				file: "node_modules/underscore/underscore-umd-min.js",
		// 				pos: "before",
		// 				timestamp: true,
		// 			},
		// 			{
		// 				type: "js",
		// 				file: "backbone/backbone-min.js",
		// 				pos: "before",
		// 				timestamp: true,
		// 			},
		// 		],
		// }),
	],
};

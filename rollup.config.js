import { nodeResolve } from "@rollup/plugin-node-resolve";
import copy from "rollup-plugin-copy";

export default {
	input: "src/index.js",
	output: {
		file: "public/javascripts/bundle.js",
		format: "iife",
		globals: {
			zod: "Z", // This tells the bundler: zod = window.Z
		},
	},
	plugins: [
		nodeResolve(),
		copy({
			targets: [
				// {
				// 	src: "src/template.html",
				// 	dest: "public",
				// 	rename: "index.html",
				// },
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
	],
};

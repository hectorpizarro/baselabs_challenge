import { nodeResolve } from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";
import copy from "rollup-plugin-copy";
import { string } from "rollup-plugin-string";

export default {
	input: "src/index.js",
	output: {
		file: "public/javascripts/bundle.js",
		format: "iife",
		globals: {
			// Maps 'import _' to the global 'window._'
			underscore: "_",
		},
		sourcemap: true,
	},
	external: ["underscore"],
	plugins: [
		terser(),
		nodeResolve(),
		string({
			include: "**/*.html",
			exclude: ["**/index.html"],
		}),
		copy({
			targets: [
				{
					src: [
						"node_modules/jquery/dist/jquery.min.js",
						"node_modules/underscore/underscore-umd-min.js",
						"backbone-1.6.1-min.js",
					],
					dest: "public/javascripts",
				},
			],
		}),
	],
};

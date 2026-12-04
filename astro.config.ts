// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Keep source whitespace so spaces before inline tags that start a new
	// line (e.g. "platform\n<strong>") are not dropped.
	compressHTML: false,
	build: {
		// Inline all CSS into each page: no extra request, and the cross-document
		// view-transition opt-in is present the moment the page is parsed.
		inlineStylesheets: "always",
	},
});

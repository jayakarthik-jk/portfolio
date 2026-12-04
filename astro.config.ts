// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Keep source whitespace so spaces before inline tags that start a new
	// line (e.g. "platform\n<strong>") are not dropped.
	compressHTML: false,
});

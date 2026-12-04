// SVG icons shared by the homepage and the resume page, so icons that morph
// between the two pages during a view transition are identical.
//
// `viewBox` is tuned per icon (optical sizing): every glyph sits in the same
// 24px box, but shapes that fill the box edge to edge (LinkedIn's square,
// GitHub's circle) get more padding so they don't look bigger than the rest.

export interface Icon {
	d: string;
	viewBox: string;
	/** Use fill-rule="evenodd" (for icons with cut-out shapes). */
	evenodd?: boolean;
}

// Filled icons.
export const gmail: Icon = {
	d: "M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z",
	viewBox: "-1 -1 26 26",
};

export const linkedin: Icon = {
	d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
	viewBox: "-2.5 -2.5 29 29",
};

export const github: Icon = {
	d: "M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.6 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.1 0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3",
	viewBox: "-2 -2 28 28",
};

// Circle with a handset cut out (handset: Material Symbols "call", Apache 2.0).
export const phone: Icon = {
	d: "M12 0a12 12 0 1 0 0 24 12 12 0 1 0 0-24zM17.006 14.113c-.769 0-1.512-.125-2.206-.35a.611.611 0 0 0-.631.15l-.981 1.231c-1.769-.844-3.425-2.438-4.306-4.269l1.219-1.037c.169-.175.219-.419.15-.637c-.231-.694-.35-1.438-.35-2.206c0-.338-.281-.619-.619-.619H7.119C6.781 6.375 6.375 6.525 6.375 6.994C6.375 12.8 11.206 17.625 17.006 17.625c.444 0 .619-.394.619-.737v-2.156c0-.338-.281-.619-.619-.619z",
	viewBox: "-2.5 -2.5 29 29",
	evenodd: true,
};

// Stroked icons (use with fill="none" stroke="currentColor").
export const resumeDoc: Icon = {
	d: "M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8zM14 2.5V8h5.5M8.5 13h7M8.5 17h7",
	viewBox: "0 0 24 24",
};

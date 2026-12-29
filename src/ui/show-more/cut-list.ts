const shownFirst = 6;
const fewestHidden = 3;

/** How many things a long list shows first. A list is not cut to hide only one or two. */
export const countShown = (total: number) =>
  total >= shownFirst + fewestHidden ? shownFirst : total;

/** Scrolls the page to a place, and tells that scroll from one the reader makes. */
export function createLeadingScroll() {
  let goal: number | null = null;
  let nearest = Infinity;
  const slack = 24;

  return {
    to(top: number) {
      goal = Math.max(0, Math.min(top, document.documentElement.scrollHeight - innerHeight));
      nearest = Infinity;
      scrollTo({ top: goal });
    },
    stop() {
      goal = null;
    },
    /** Whether the page is still on its way. It is not when it moves away from the goal. */
    isUnderWay() {
      if (goal === null) return false;
      const distance = Math.abs(scrollY - goal);
      const comesCloser = distance < nearest + slack;
      nearest = Math.min(nearest, distance);
      if (!comesCloser || distance < 2) goal = null;
      return comesCloser;
    },
  };
}

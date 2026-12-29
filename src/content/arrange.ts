import {
  projectTracks,
  type Content,
  type Post,
  type Project,
  type ProjectTrack,
  type Role,
} from './schema';

/** Sorts by a date written as `2026-03` or `2026-03-15`, newest first. Entries without one come last. */
const newestFirst =
  <Item>(dateOf: (item: Item) => string | undefined) =>
  (a: Item, b: Item) =>
    (dateOf(b) ?? '').localeCompare(dateOf(a) ?? '');

/** Certificates and posts: newest first. Entries of the same day keep the order they were typed in. */
export const byDate = <Item extends { date: string }>(items: readonly Item[]): Item[] =>
  items.toSorted(newestFirst((item) => item.date));

/** The post to read after another one. The oldest leads back to the newest. */
export function postAfter(posts: readonly Post[], id: string): Post | undefined {
  const sorted = byDate(posts);
  const next = sorted[(sorted.findIndex((post) => post.id === id) + 1) % sorted.length];
  return next?.id === id ? undefined : next;
}

export interface ProjectGroup {
  track: ProjectTrack;
  projects: Project[];
}

/** Projects by track. In a track, starred ones come first, then the newest. A track without projects is left out. */
export function groupProjects(projects: readonly Project[]): ProjectGroup[] {
  const sorted = projects
    .toSorted(newestFirst((project) => project.date))
    .toSorted((a, b) => Number(b.star) - Number(a.star));
  return projectTracks
    .map((track) => ({ track, projects: sorted.filter((project) => project.track === track) }))
    .filter((group) => group.projects.length > 0);
}

export interface RoleGroup {
  /** The year the roles started in, or `null` for the ones that go on. */
  year: string | null;
  roles: Role[];
}

/** Current roles first, then the others by the year they started in, newest first. */
export function groupRoles(roles: readonly Role[]): RoleGroup[] {
  const sorted = roles
    .toSorted(newestFirst((role) => role.start))
    .toSorted((a, b) => Number(a.end !== undefined) - Number(b.end !== undefined));
  const groups = Map.groupBy(sorted, (role) => (role.end ? role.start.slice(0, 4) : null));
  return [...groups].map(([year, items]) => ({ year, roles: items }));
}

/** The projects, posts and certificates that name a role. */
export const madeIn = (content: Content, roleId: string) => ({
  projects: content.projects.filter((project) => project.role === roleId),
  posts: content.posts.filter((post) => post.role === roleId),
  certificates: content.certificates.filter((certificate) => certificate.role === roleId),
});

export interface Place {
  name: string;
  start: string;
  end?: string | undefined;
}

export interface Step {
  text: string;
  /** The school or role the step belongs to. */
  place: Place | undefined;
}

/** The steps of the biography, oldest first when every one names a school or a role, else as typed. */
export function bioSteps({
  profile,
  experience,
  education,
}: Pick<Content, 'experience' | 'education'> & {
  profile: Pick<Content['profile'], 'bio'>;
}): Step[] {
  const places = new Map<string | undefined, Place>();
  for (const { id, school, start, end } of education) places.set(id, { name: school, start, end });
  for (const { id, company, start, end } of experience)
    places.set(id, { name: company, start, end });

  const steps = profile.bio.map(({ from, text }) => ({ text, place: places.get(from) }));
  return steps.every((step) => step.place)
    ? steps.toSorted((a, b) => (a.place?.start ?? '').localeCompare(b.place?.start ?? ''))
    : steps;
}

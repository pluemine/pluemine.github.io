import { z } from 'zod';
import { findIcon } from './icons';

/**
 * The one definition of every content file. The types and the check at build time both come from
 * here, so they cannot drift apart.
 */

const id = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Use small letters, numbers and hyphens');
const text = z.string().trim().min(1, 'Must not be empty');
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Write the month as 2026-03');
const day = z.iso.date('Write the day as 2026-03-15');
const link = z.url({ protocol: /^https$/, error: 'Must be a full https address' });
const icon = z
  .string()
  .refine((name) => findIcon(name) !== undefined, 'Not an icon. Find its name at lucide.dev/icons');

/** The order here is the order of the groups on the page. */
export const projectTracks = ['open-source', 'personal', 'part-time'] as const;
export const projectKinds = [
  'model',
  'dataset',
  'app',
  'website',
  'spreadsheet',
  'design',
] as const;
export const roleTypes = ['full-time', 'part-time', 'internship', 'bootcamp'] as const;
export const services = ['github', 'huggingface', 'linkedin'] as const;
export const sectionIds = [
  'projects',
  'experience',
  'about',
  'certificates',
  'writing',
  'contact',
] as const;

const site = z.strictObject({
  url: link,
  /** The short form of the name, in the header. */
  logo: text,
  /** The order of the sections and of the menu. */
  sections: z.array(z.strictObject({ id: z.enum(sectionIds), title: text })),
});

/** A drawing that explains a project. Each kind is drawn by one component; the words come from here. */
const projectDrawing = z.discriminatedUnion('kind', [
  z.strictObject({
    kind: z.literal('reading'),
    /** Words to choose from. Each is shown as a picture, and then as text. */
    samples: z.array(text).min(1).max(3),
    /** What is happening before, during and after the reading. */
    say: z.tuple([text, text, text]),
  }),
]);

const project = z.strictObject({
  id,
  title: text,
  track: z.enum(projectTracks),
  kind: z.enum(projectKinds),
  text,
  link,
  date: month.optional(),
  tags: z.array(text).max(4).default([]),
  /** Puts a star after the title and the project first in its group. */
  star: z.boolean().default(false),
  drawing: projectDrawing.optional(),
  status: z.enum(['in-progress', 'done']).default('done'),
  /** The role this came from. */
  role: id.optional(),
});

const point = z.strictObject({
  icon: icon.optional(),
  title: text.optional(),
  /** One line, or a list of lines under the same title. */
  text: z.union([text, z.array(text).min(1)]),
});

const role = z
  .strictObject({
    id,
    title: text,
    company: text,
    type: z.enum(roleTypes),
    start: month,
    /** Left out while the role goes on. */
    end: month.optional(),
    result: text,
    points: z.array(point).min(1),
    tools: z.array(text).default([]),
  })
  .refine((value) => !value.end || value.end >= value.start, {
    path: ['end'],
    error: 'Ends before it starts',
  });

/** The picture of a certificate is `certificates/<id>.webp`. */
const certificate = z.strictObject({
  id,
  title: text,
  issuer: text,
  date: day,
  text,
  role: id.optional(),
});

const school = z
  .strictObject({
    id,
    school: text,
    degree: text,
    honors: text.optional(),
    start: month,
    end: month,
  })
  .refine((value) => value.end >= value.start, { path: ['end'], error: 'Ends before it starts' });

const wordGroup = z.strictObject({
  icon: icon.optional(),
  title: text,
  items: z.array(text).min(1),
});

const fact = z.strictObject({
  value: text,
  /** Shows "Up to" above the value: the best case, not the usual one. */
  upTo: z.boolean().default(false),
  text,
  /** What the drawing shows, or what was measured. */
  note: text,
  drawing: z.discriminatedUnion('kind', [
    z.strictObject({ kind: z.literal('lines'), count: z.int().min(2).max(60) }),
    z.strictObject({ kind: z.literal('dots'), count: z.int().min(10).max(300) }),
    z.strictObject({
      kind: z.literal('compare'),
      before: z.number().positive(),
      after: z.number().positive(),
    }),
  ]),
  /** The role the figure comes from. */
  role: id,
});

const profile = z.strictObject({
  name: text,
  headline: text,
  role: text,
  place: text,
  summary: text,
  about: text,
  /** `from` names a school or a role. Its dates and its name are shown above the text. */
  bio: z.array(z.strictObject({ from: id.optional(), text })).min(1),
  focus: z.array(wordGroup),
  stack: z.array(wordGroup),
  facts: z.array(fact).max(3),
  email: z.email(),
  resume: link,
  links: z.array(z.strictObject({ service: z.enum(services), url: link })),
});

/** A Markdown post. Its id is the name of the file. */
const post = z.strictObject({
  id,
  title: text,
  date: day,
  summary: text,
  tags: z.array(text).max(4).default([]),
  role: id.optional(),
  /** Addresses it had before. Each one leads on to the post. */
  formerIds: z.array(id).default([]),
  body: text,
});

const uniqueIds = (items: { id: string }[], context: z.RefinementCtx) => {
  const seen = new Set<string>();
  items.forEach((item, index) => {
    if (seen.has(item.id)) {
      context.addIssue({
        code: 'custom',
        path: [index, 'id'],
        message: `"${item.id}" is used twice`,
      });
    }
    seen.add(item.id);
  });
};

/** An address belongs to one post, also when it is a former one. */
const uniqueAddresses = (posts: z.infer<typeof post>[], context: z.RefinementCtx) => {
  const seen = new Set(posts.map((item) => item.id));
  posts.forEach(({ formerIds }, index) => {
    for (const former of formerIds) {
      if (seen.has(former)) {
        context.addIssue({
          code: 'custom',
          path: [index, 'formerIds'],
          message: `"${former}" is already the address of a post`,
        });
      }
      seen.add(former);
    }
  });
};

export const contentSchema = z
  .strictObject({
    site,
    profile,
    projects: z.array(project).superRefine(uniqueIds),
    experience: z.array(role).superRefine(uniqueIds),
    certificates: z.array(certificate).superRefine(uniqueIds),
    education: z.array(school).superRefine(uniqueIds),
    posts: z.array(post).superRefine(uniqueIds).superRefine(uniqueAddresses),
  })
  .superRefine((all, context) => {
    const roles = new Set(all.experience.map((item) => item.id));
    const places = new Set(roles);
    all.education.forEach((item, index) => {
      if (roles.has(item.id)) {
        context.addIssue({
          code: 'custom',
          path: ['education', index, 'id'],
          message: `A role is already called "${item.id}"`,
        });
      }
      places.add(item.id);
    });

    const mustExist = (
      known: Set<string>,
      kind: string,
      value: string | undefined,
      path: (string | number)[],
    ) => {
      if (value !== undefined && !known.has(value)) {
        context.addIssue({ code: 'custom', path, message: `No ${kind} is called "${value}"` });
      }
    };

    for (const list of ['projects', 'certificates', 'posts'] as const) {
      all[list].forEach((item, index) => {
        mustExist(roles, 'role', item.role, [list, index, 'role']);
      });
    }
    all.profile.facts.forEach((item, index) => {
      mustExist(roles, 'role', item.role, ['profile', 'facts', index, 'role']);
    });
    all.profile.bio.forEach((item, index) => {
      mustExist(places, 'school or role', item.from, ['profile', 'bio', index, 'from']);
    });
  });

export type Content = z.infer<typeof contentSchema>;
export type Site = Content['site'];
export type Profile = Content['profile'];
export type Fact = Profile['facts'][number];
export type WordGroup = Profile['focus'][number];
export type Project = Content['projects'][number];
export type ProjectTrack = Project['track'];
export type ReadingDrawing = Extract<Project['drawing'], { kind: 'reading' }>;
export type Role = Content['experience'][number];
export type Certificate = Content['certificates'][number];
export type School = Content['education'][number];
export type Post = Content['posts'][number];

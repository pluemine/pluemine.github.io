# pluemine.github.io

A personal space for selected work and writing, at [pluemine.github.io](https://pluemine.github.io).

A static site built with [Next.js](https://nextjs.org) and TypeScript.

## Running it

[mise](https://mise.jdx.dev) installs the versions of Node.js and pnpm named in `mise.toml`.

```bash
mise install
pnpm install
pnpm dev
```

The site is then at `http://127.0.0.1:3000`.

| Command       | What it does                                                    |
| ------------- | --------------------------------------------------------------- |
| `pnpm dev`    | Starts the site and updates it while files change               |
| `pnpm build`  | Writes the finished site to `out/`                              |
| `pnpm format` | Formats every file                                              |
| `pnpm test`   | Runs the tests                                                  |
| `pnpm check`  | Checks formatting, types, lint rules and tests, and then builds |

## Changing the content

Everything a visitor reads is in `content/`: lists of short facts as JSON, and posts as Markdown. The site sorts, groups and counts the entries by itself, so a new entry can go anywhere in its file.

| File                | Holds                                                      |
| ------------------- | ---------------------------------------------------------- |
| `site.json`         | The address, the logo, and the sections in their order     |
| `profile.json`      | The first screen, the biography, skills and contact links  |
| `projects.json`     | Projects                                                   |
| `experience.json`   | Roles                                                      |
| `education.json`    | Schools                                                    |
| `certificates.json` | Certificates, each with a picture `certificates/<id>.webp` |
| `posts/<id>.md`     | One post each, at the address `/blog/<id>`                 |

- A date is written as `2026-03` for projects, roles and schools, and as `2026-03-15` for certificates and posts.
- A current role has no `end`. A project may leave out `date`.
- `role` on a project, a certificate or a post names the role it came from.
- `icon` takes any name shown on [lucide.dev/icons](https://lucide.dev/icons).

Every field is defined in [`src/content/schema.ts`](src/content/schema.ts). A mistake is reported with its file, entry and field.

### Posts

A post starts with a header, and its text is Markdown.

````md
---
title: 'A new post'
date: 2026-03-15
summary: 'One line that says what the post is about.'
tags: ['Python']
---

The first paragraph.

```compare Time for 1,000,000 values
Before | 7.43s | 132 MB | 1x
* After | 1.62s | 123 MB | 4.58x
```
````

A `compare` block is drawn as lines of the right length. Each row is `label | number | notes | result`, where only the label and the number are needed. The last part is always the result. `*` marks the row to notice.

An address that a post had before goes in `formerIds`, such as `formerIds: ['old-name']`, and redirects to the post.

The cover of a post comes from its text: its first image, its first `compare` block, the short codes in its tables, or else its outline.

## Making a change

- `main` changes through pull requests, and every pull request has to pass `pnpm check`.
- Branches are named `type/short-name`, such as `feat/post-page`.
- Commits follow [Conventional Commits](https://www.conventionalcommits.org), one per logical step. Pull requests are merged with a merge commit, so each step stays in the history.

## Publishing

A change on `main` is checked, built and published to GitHub Pages by [`deploy.yml`](.github/workflows/deploy.yml). It can also be started by hand from the Actions tab.

## License

The code is under the [MIT License](LICENSE). The writing and the pictures in [`content/`](content) are © Suchut Sapsathien, all rights reserved.

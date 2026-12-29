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

| Command       | What it does                                             |
| ------------- | -------------------------------------------------------- |
| `pnpm dev`    | Starts the site and updates it while files change        |
| `pnpm build`  | Writes the finished site to `out/`                       |
| `pnpm format` | Formats every file                                       |
| `pnpm check`  | Checks formatting, types and lint rules, and then builds |

## Making a change

- `main` changes through pull requests, and every pull request has to pass `pnpm check`.
- Branches are named `type/short-name`, such as `feat/post-page`.
- Commits follow [Conventional Commits](https://www.conventionalcommits.org), one per logical step. Pull requests are merged with a merge commit, so each step stays in the history.

## License

The code is under the [MIT License](LICENSE). The writing is © Suchut Sapsathien, all rights reserved.

# Design Studio atoms: companion repo

Code for the blog series **Design Studio atoms in SitecoreAI** on
[kayee.nl](https://www.kayee.nl/en/blog/design-studio-atoms-in-sitecoreai-part-1-what-they-are-and-how-building-components-changes),
built on the
Content SDK Next.js App Router starter (`npx create-content-sdk-app@beta.atoms`).

> The atoms feature is in Early Access and the packages are beta, so details
> may change. Scaffolded from Sitecore's Content SDK starter (Apache-2.0).

> The code and the text in this repository were written with AI assistance
> (Claude Code), as described in the blog series.

Each part of the series is a tag. Check one out to see the project exactly as it
was at that point:

```
git checkout part-2-badge
```

| Part | Blog post | Tag | State of the project |
|---|---|---|---|
| 1 | [What they are and how building components changes](https://www.kayee.nl/en/blog/design-studio-atoms-in-sitecoreai-part-1-what-they-are-and-how-building-components-changes) | `part-1-starter` | The untouched atoms starter, with an empty catalog and registry |
| 2 | [Scaffold the starter and build your first atom](https://www.kayee.nl/en/blog/design-studio-atoms-in-sitecoreai-part-2-scaffold-the-starter-and-build-your-first-atom) | `part-2-badge` | A Badge atom in a single file, `src/atoms/index.tsx`, plus its lock file |
| 3 | [Install the Content Kit atoms](https://www.kayee.nl/en/blog/design-studio-atoms-in-sitecoreai-part-3-install-the-content-kit-atoms) | `part-3-content-kit` | All six Content Kit atoms installed with shadcn, with the fixes the install needs, and the Badge merged into the Content Kit files |
| 4 | [Organize your atoms in folders](https://www.kayee.nl/en/blog/design-studio-atoms-in-sitecoreai-part-4-organize-your-atoms-in-folders) | `part-4-folders` | The Badge moved into the Content Kit layout (`src/components/atoms/<name>/`), plus a new Card atom with a slot |
| 5 | [Let an AI agent build an atom](https://www.kayee.nl/en/blog/design-studio-atoms-in-sitecoreai-part-5-let-an-ai-agent-build-an-atom) | `part-5-skills` | A separate branch from `part-1-starter`: the Badge an AI agent built from the starter's atoms skills, for comparison with part 2. It is not on the path from part 1 to part 4 |
| 6 | [Use an atom in a normal component](https://www.kayee.nl/en/blog/design-studio-atoms-in-sitecoreai-part-6-use-an-atom-in-a-normal-component) | `part-6-components` | Part 4 plus a normal Next.js component, `src/components/teaser/Teaser.tsx`, that renders the Badge atom and reads its tone with the atom's own schema |
| 7 | [Site-level theming](https://www.kayee.nl/en/blog/design-studio-atoms-in-sitecoreai-part-7-site-level-theming) | `part-7-theming` | Part 6 plus `theming: { mode: 'site' }` in `sitecore.config.ts`, which turns on the site theme stylesheet and the `sc-ds-theme` body class |

## Run it

```
npm install
npm run sitecore-tools:atoms:validate
```

To connect to a SitecoreAI environment, copy `.env.remote.example` to `.env.local`
and fill it in from the Developer settings of your environment. `.env.local` is
ignored by git. See the
[Content SDK documentation](https://doc.sitecore.com/sai/en/developers/content-sdk/sitecore-content-sdk-for-sitecoreai.html).

## License

The repository is licensed under [`LICENSE`](LICENSE). Part of the code comes from other
projects under other licenses. See [`licenses/THIRD_PARTY_NOTICES.md`](licenses/THIRD_PARTY_NOTICES.md) for where
each part comes from and what license it has.

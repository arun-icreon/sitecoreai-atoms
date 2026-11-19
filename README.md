# Design Studio atoms: companion repo

Code for a blog series about **atoms in SitecoreAI Design Studio**, built on the
Content SDK Next.js App Router starter (`npx create-content-sdk-app@beta.atoms`).

> The atoms feature is in Early Access and the packages are beta, so details
> may change. Scaffolded from Sitecore's Content SDK starter (Apache-2.0).

Each part of the series is a tag. Check one out to see the project exactly as it
was at that point:

```
git checkout part-2-badge
```

| Tag | State of the project |
|---|---|
| `part-1-starter` | The untouched atoms starter, with an empty catalog and registry |
| `part-2-badge` | A Badge atom in a single file, `src/atoms/index.tsx`, plus its lock file |
| `part-3-content-kit` | All six Content Kit atoms installed with shadcn, with the fixes the install needs, and the Badge merged into the Content Kit files |
| `part-4-folders` | The Badge moved into the Content Kit layout (`src/components/atoms/<name>/`), plus a new Card atom with a slot |

More tags are added as the series goes on: installing Content Kit atoms, organizing
atoms in folders, and using AI skills.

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
projects under other licenses:

- [`LICENSE`](LICENSE): the license of this repository.
- [`LICENSE-APACHE-2.0.txt`](LICENSE-APACHE-2.0.txt): the Apache-2.0 text, for the Sitecore Content SDK starter.
- [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md): where the other code comes from (the Sitecore starter, the
  Content Kit atoms and shadcn/ui), and what license each one has.

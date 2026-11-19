# Third-party notices

This repository contains code from other projects. The `LICENSE` file in the root of the
repository is the license of the repository itself. The code below keeps its own license.

## Sitecore Content SDK starter (Apache-2.0)

The project was scaffolded with `npx create-content-sdk-app@beta.atoms`, Sitecore's
Content SDK starter for Next.js. The starter's `package.json` declares the license
Apache-2.0 and Sitecore Corporation as the author. The license text is in
[`Apache-2.0.txt`](Apache-2.0.txt); it is the copy that ships in
the `@sitecore-content-sdk/nextjs` package.

The starter's files have been changed in this repository, for example
`src/atoms/`, `sitecore.cli.config.ts`, `package.json`, `src/app/globals.css`
and `src/app/layout.tsx`. The git history shows every change. The starter did not
include a `NOTICE` file.

## Sitecore Content Kit atoms (license not stated in the installed files)

From part 3 on, the atoms in `src/components/atoms/button`, `container`, `heading`,
`image`, `number` and `paragraph`, and the files `src/atoms/index.ts`,
`src/atoms/catalog.ts` and `src/atoms/registry.tsx` as they were generated, come
from Sitecore's Content Kit registry at https://content-kit.vercel.app. The
registry files I installed do not name a license. A third-party skill describes the
Content Kit as Apache-2.0, but I have not confirmed that with Sitecore. Check the
license with Sitecore before you reuse these files outside this repository.

## shadcn/ui (MIT)

`npx shadcn@latest init`, which the Content Kit asks you to run, generated
`components.json`, `src/components/components/ui/button.tsx` and
`src/components/lib/utils.ts`. These come from shadcn/ui, which is MIT licensed:
https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

## npm dependencies

The packages in `package.json` are not included in this repository. Each one has
its own license, which you get when you run `npm install`.

*This file is a record of where the code came from. It is not legal advice.*

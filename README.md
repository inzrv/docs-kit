# Docs Kit

Run a local, docs-only Docusaurus site with Docker Compose. Projects own their
Markdown, branding and navigation. The kit supplies the theme, Mermaid, Prism,
a development server and a production build that checks links and anchors.

## Run the demo

Install Docker with the Compose plugin. The first build downloads the Node
image and npm packages. No host Node.js installation is needed.

```sh
docker compose up -d --build --wait docs
```

Open [the preview](http://127.0.0.1:3000/).

## Add to a project

From the project root, add [Docs Kit](https://github.com/inzrv/docs-kit)
as a Git submodule.

```sh
git submodule add https://github.com/inzrv/docs-kit.git third_party/docs-kit
```

```text
project/
    compose.yaml
    docs.config.js
    docs/
        index.md
        static/                 # Optional project assets
    third_party/docs-kit/
        compose.yaml             # Shared docs service
        website/                 # Dockerfile, packages, Docusaurus and CSS
        docs.config.js           # Demo settings
        docs/                    # Demo pages
```

Add the `docs` service under `services` in the project's `compose.yaml`.
The two read-only mounts replace the demo inputs.

```yaml
services:
  docs:
    extends:
      file: ./third_party/docs-kit/compose.yaml
      service: docs
    volumes:
      - ./docs:/home/node/docs:ro
      - ./docs.config.js:/home/node/docs.config.js:ro
```

Create `docs.config.js` in the project root. Only `title` is required.

```js
module.exports = {title: 'Project handbook'};
```

Create `docs/index.md` with the root route.

```markdown
---
slug: /
sidebar_label: Overview
hide_table_of_contents: true
---

# Project handbook

Start here to learn about the project.
```

Run the demo command from the project root. The `docs` profile keeps the
service out of a regular `docker compose up`. Commit `.gitmodules`, the
submodule pointer and the project files. After cloning an existing project,
run `git submodule update --init third_party/docs-kit`.

## Customize the site

The sidebar follows the directory tree by default. To set the order yourself,
use Docusaurus sidebar items and navbar items in `docs.config.js`. This example
assumes a page at `docs/guide.md` and two images under `docs/_static/`.

```js
module.exports = {
  title: 'Project handbook',
  description: 'Setup and operating instructions',
  logo: 'logo.svg',
  favicon: 'icon.svg',
  navbar: [
    {type: 'doc', docId: 'guide', label: 'Guide', position: 'right'},
  ],
  sidebar: ['index', 'guide'],
};
```

- `description` sets the Docusaurus tagline. The homepage text comes from
  `docs/index.md`. The favicon defaults to the logo, which defaults to the kit icon.
- Use paths relative to `docs/` without the extension for document IDs.
  Use relative `.md` links between pages. See the [demo config](docs.config.js)
  for a sidebar with a category.
- Each top-level bullet on [the index page](docs/index.md) becomes a card.
  Use one link per item, followed by a short description.
- Use fenced `mermaid` blocks for [diagrams](docs/diagrams.md). Code fences
  accept language names such as `bash`, `cpp` and `solidity`.

Markdown updates live. After changing `docs.config.js`, run
`docker compose up -d --force-recreate --wait docs` to reload the settings.

## Validate and stop

```sh
docker compose run --rm --build docs npm run build
docker compose stop docs
```

The build fails on broken links, missing Markdown images and invalid heading
anchors. Dependencies and generated files stay in Docker. Nothing is published.

## Update the kit

```sh
git -C third_party/docs-kit fetch --tags origin
git -C third_party/docs-kit checkout <tag-or-commit>
docker compose up -d --build --wait docs
docker compose run --rm --build docs npm run build
git add third_party/docs-kit
git commit -m "Update Docs Kit" -- third_party/docs-kit
```

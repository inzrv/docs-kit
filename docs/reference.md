# Command reference

Run these commands from the directory containing `compose.yaml`.

| Task | Command |
| --- | --- |
| Start the preview | `docker compose up -d --build --wait docs` |
| Follow the logs | `docker compose logs -f docs` |
| Stop the preview | `docker compose stop docs` |

## Change the port

The preview listens on the loopback interface. To open it at
`http://127.0.0.1:3100/`, run the command below. Put `DOCS_PORT=3100`
in `.env` to keep that port for future runs.

```bash
DOCS_PORT=3100 docker compose up -d --build --wait docs
```

## Check the handbook

```bash
docker compose run --rm --build docs npm run build
```

The build checks links, Markdown images and heading anchors. It runs in
a temporary container, so it leaves the preview running and writes no
generated files to the project.

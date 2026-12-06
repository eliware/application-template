# Application guide

Use this guide to create, configure, and run an application from this template.

## Create an application

1. Create a repository from this template.
2. Replace the package name, description, URLs, keywords, and sample behavior.
3. Update the README and user guide for the derived application.
4. Set the image visibility, access, supported platforms, and build owners in its GHCR workflow.
5. Keep each source module focused on one task and add a matching test file.

## Install the application

Install Node.js 26 or later and npm 12 or later. Run `npm ci` from the repository root.

## Configure the application

The sample has no required settings. It reads `.env` when that file exists.

Set `LOG_LEVEL` to `error`, `warn`, `info`, `http`, `verbose`, `debug`, or `silly`. The default is `info`.
Copy `.env.example` to `.env` when you require a local value. Keep `.env` out of Git.

If `LOG_LEVEL` has an unsupported value, startup throws a `TypeError` before it registers process handlers.

## Run and stop the sample

Run `node bin/application-template.mjs` from the repository root.

The launcher reads `.env`, creates the logger, and registers process error and signal handlers. The sample does not open a network listener.

The sample logs a stop message once when shutdown runs. Repeated shutdown calls do not log the message again.

Add an active task or listener to a derived application when it needs to stay available for requests or jobs.

## Build and deploy an image

Build a local image with `docker build -t application-template .`.

The template publishes a public starter image on version tags. The image demonstrates GHCR publication. It is scaffolding and may be removed.

The template maintainers own the image build inputs and workflow. The workflow leaves `platforms` unset, so the runner selects the image platform.

Use `.github/workflows/ghcr.yaml` as a starting point for a derived application's workflow. Set image visibility and pull access. Set the platforms that the derived application supports. Name the owners for build inputs and platform choices.

Publish and deploy the derived application's image from its own repository. Use an approved version tag and record its SHA-256 digest. Publication does not deploy an image.

## Validate changes

Run `npm test` before handoff. It runs tests, lint, formatting, audit, package checks, and profile checks.

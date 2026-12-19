# Changelog

This file lists important changes to BuildView. It follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Release numbers will follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Changed

- The web app is hosted on Vercel (Frankfurt) instead of Render. The API stays on Render.

### Fixed

- The 3D view fits the building itself: origin and geo-reference markers far from the building are left out, so the model no longer shows up small in a corner.
- Text the database cannot store (such as a NUL character) in a web address, email or comment is refused with 422 instead of failing with 500.

### Added

- An AI summary on the findings report: a draft in the chosen language that cites each finding and lists anything it cannot back up, for the team to check before sending.
- An AI assistant in the 3D viewer: ask about the model or explain a finding. It uses only read-only tools for the one project, every fact links to the finding or object it comes from, made-up references are removed and unsupported sentences are listed, and every answer is marked as a draft for a qualified engineer. Works with Gemini's free tier or Claude, and stays off without a key.
- BCF export: download findings as a BCF 2.1 file (checked against the buildingSMART schema) to open them in Solibri, BIMcollab, Revit and other BIM tools, with status, priority, responsible person, due date, comments and the linked objects selected.
- Findings can be edited (title and description), given a responsible member and a due date, and deleted by the person who made them or an owner. Finding numbers are never used twice, even after a delete. The report and CSV show who is responsible and when it is due.
- Automatic accessibility checks (axe-core, WCAG 2.1 AA) on the main pages and in the full-process test.
- CodeQL security scans on every pull request and Dependabot pull requests for package updates.
- Uploaded models can be kept in the PostgreSQL database when Cloudflare R2 is not set up, so uploads work on free Neon and Render without a storage account.
- Team projects can switch the clash list to the exact check of the real shapes.
- Owners can delete a project, with its findings, team and stored model files, after typing its address to confirm.
- The API brings the database tables up to date when it starts, so deploys on Render's free plan need no manual migration step.
- The clash check warns when two building systems do not share space (different origins, or one in the wrong length unit), instead of quietly finding no clashes.
- A browser test of the full process on every pull request: database, API and web app with sign-in, from upload to finding to report.
- Known-answer cases for comparing versions: a move, a resize, a rename, a new GlobalId in the same place, a removed and an added object, checked through the API.
- Speed tests and a benchmark with a made-up building where the right number of clashes is known (up to 18 000 objects), with results in docs/TESTING.md.
- A findings report for each project: choose statuses, print or save as PDF, or download a CSV for spreadsheets. Every finding links to the 3D viewer (`…/model?finding=3`), which opens it and zooms to its objects.
- Setup steps for running everything locally with sign-in, a list of known limits, and how deploys wait for the checks.
- Tests that keep projects apart and that send broken and hostile model files.
- Team projects check their own models: the 3D viewer lists clashes between the newest versions of each system and what changed in the latest upload, straight from the stored files (`GET /projects/{slug}/clashes` and `GET /projects/{slug}/models/{system}/changes`).
- Team projects in the web app: start a project from the Projects page, upload one IFC file per building system with a progress bar, see every version, and open the newest versions together in the 3D viewer with findings.
- Model versions: editors upload IFC files per building system (checked for type, size and that they open as IFC), versions count up per system, and members get 5-minute download links. Without R2, a local folder can stand in during development.
- A Team section on the project page: owners add people by email, change their role and remove them. Clashes and changes that already have a finding say so instead of offering a second one.
- A findings panel in the 3D viewer for signed-in people: start a team project for a model, save a clash or change as a finding with one click, open a finding to zoom to its objects, and change its status and priority or comment.
- API endpoints for projects, members and findings under `/projects`: make a project (you become its owner), add or remove members, list and add findings (also from a clash or a change), change priority and status, and comment. Outsiders get 404.
- The API knows who is calling: it checks the web app's sign-in token (signature, issuer, audience, expiry and a verified email address) and answers 401 otherwise. Features that are not set up answer 503 and name the missing setting.
- Sign-in with Microsoft or Google accounts (Better Auth). It stays off until it is set up, and the API gets a short signed token it can check with the web app's public keys.
- Findings can be made from a clash or a model change, with a readable title and both objects linked.
- Findings remember which model objects they are about (system and IFC GlobalId), so the viewer can show them.
- Priority, status and comments on findings, with checks on the allowed values and who may change them.
- Findings table in the API, with numbers that count up per project and access checks for creating and listing them.
- Signed links to model files that expire after 5 minutes: only for project members with the right role, kept inside each project's folder, and a public link endpoint for the demo files.
- Model file storage in the API behind a small interface, with Cloudflare R2 and an in-memory version for tests.
- Project members with roles (viewer, editor, owner) and access rules in the API, kept apart per project.
- PostgreSQL in the API with SQLAlchemy and Alembic migrations, starting with a `projects` table. Database tests run against PostgreSQL 16 in GitHub Actions.
- Exact clash check in the API (`exact=true`): keeps only objects whose shapes cross or lie inside each other. In the sample house, 27 box clashes become 1 real clash.
- When a clash or a change is shown, the rest of the model turns faint, so objects inside others can be seen.
- `/health` in the API also checks that the database and R2 storage can be reached, and answers 503 if a configured one cannot.
- Playwright end-to-end tests for the viewer, the clash and change lists and local files, run in GitHub Actions.
- Model changes in the 3D viewer: a list of added, changed and removed objects, with added objects in green and changed ones in amber. A second version of the sample house shows it.
- `POST /models/compare` in the API: added, removed and changed objects between two model versions, with the changes in plain words.
- Matching of objects between two model versions in the API, by GlobalId and, when that changed, by class, name and place.
- `render.yaml` Blueprint for the web app and the API in Frankfurt, deploying only after the GitHub Actions checks pass.
- Tests that check the clash results of the library and the API against the known answers.
- Small IFC clash cases with known answers in `api/tests/cases/`: crossing, touching, within tolerance, inside, apart and millimetre units.
- Clash list in the 3D viewer. Choosing a clash highlights both objects in their own colours and zooms to them.
- `POST /clashes/boxes` in the API: upload one IFC file per building system and get the clashes, with a tolerance from 0 to 500 mm.
- Bounding-box clash check between building systems in the API, with a tolerance and a fast sweep.
- `.env.example` and settings from environment variables in the web app and the API, with clear messages for missing settings. The API only accepts browser calls from `ALLOWED_ORIGINS`.
- Dockerfile for the API that runs as a non-root user, built and tested in GitHub Actions.
- `POST /models/summary` in the API: upload an IFC file and get its floors, units and object counts.
- IFC reading in the API with IfcOpenShell: schema, project name, length unit, floors with heights in metres and object counts per IFC class.
- FastAPI service in `api/` with `/` and `/health`, tests, Ruff and a GitHub Actions workflow.
- Building system filter in the 3D viewer: show or hide architecture, structure, HVAC and other models.
- Floor filter in the 3D viewer that shows one floor (IfcBuildingStorey) at a time.
- Click an object in the 3D viewer to select and highlight it, and see its attributes, type, property sets and quantities in a side panel. Escape or Close removes the selection.
- Camera toolbar in the 3D viewer: fit the model, jump to 3D, top, front or side view, and switch to an orthographic camera.
- Open files page: view IFC files from your own computer by choosing or dropping them. The files are not uploaded.
- Loading progress for each model in the 3D viewer, and clear error messages with a Try again button.
- 3D viewer with Three.js and That Open Engine. It loads IFC files in the browser and shows the buildingSMART sample house.
- Three small buildingSMART sample IFC models (CC BY 4.0) in `web/public/samples/`.
- Project list and project page with empty screens for the model, clashes, versions and findings.
- App shell with a header, side navigation (a top bar on small screens) and a skip link.
- Next.js web app in `web/` with TypeScript, Tailwind CSS and a start page.
- ESLint, Prettier (with Tailwind class sorting) and strict TypeScript checks, run together with `npm run check`.
- Vitest and React Testing Library, with a first test for the start page.
- GitHub Actions workflow that runs checks, tests, a security audit and the build for the web app.
- Project documents and BuildView branding.
- MIT license, contribution guide, code of conduct and security policy.
- First plans for the architecture, tests and deployment.
